import { frameAngles, mirror, buildReference, distance, Coach, report } from './logic.js';

// На странице Claude внешние запросы запрещены, поэтому MediaPipe и модель лежат рядом с приложением
const HOSTED = Boolean(window.claude);
const local = path => new URL(path, import.meta.url).href;
const CDN = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14';
const BUNDLE = HOSTED ? local('mp/vision_bundle.js') : CDN + '/vision_bundle.mjs';
const WASM = HOSTED ? local('mp') : CDN + '/wasm';
const MODEL = HOSTED ? local('mp/pose.bin')
  : 'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task';
const BONES = [[11, 12], [11, 13], [13, 15], [12, 14], [14, 16], [11, 23], [12, 24], [23, 24], [23, 25], [25, 27], [24, 26], [26, 28]];
const MAX_SECONDS = 60, FPS = 10;

const $ = id => document.getElementById(id);
const say = text => { $('status').textContent = text; };

let landmarkerPromise, ref, refFrames, refTempo, coach, stream, facing = 'user', running = false, sound = true;
let stamp = 0;

function landmarker() {
  return landmarkerPromise ??= (async () => {
    const { PoseLandmarker, FilesetResolver } = await import(BUNDLE);
    const files = await FilesetResolver.forVisionTasks(WASM);
    const create = delegate => PoseLandmarker.createFromOptions(files, {
      baseOptions: { modelAssetPath: MODEL, delegate }, runningMode: 'VIDEO', numPoses: 1,
    });
    return create('GPU').catch(() => create('CPU'));
  })().catch(e => { landmarkerPromise = null; throw e; });
}

// Метки времени для модели должны строго расти
const detect = (model, video) => model.detectForVideo(video, stamp = Math.max(stamp + 1, performance.now()));

const once = (el, event) => new Promise((resolve, reject) => {
  const done = fn => arg => { clearTimeout(timer); fn(arg); };
  const timer = setTimeout(done(reject), 10000, new Error('видео не открывается'));
  el.addEventListener(event, done(resolve), { once: true });
  el.addEventListener('error', done(() => reject(new Error('этот формат видео не открывается'))), { once: true });
});

function videoState(done) {
  $('pick').classList.toggle('done', done);
  $('pickText').textContent = done ? '✓ Видео загружено · заменить' : '2. Выбрать видео';
}

async function analyse(file) {
  videoState(false);
  $('start').hidden = true;
  say('Загружаю модель…');
  const model = await landmarker();
  const video = $('ref');
  if (video.src) URL.revokeObjectURL(video.src);
  const loaded = once(video, 'loadeddata');
  video.src = URL.createObjectURL(file);
  video.load();
  video.play().then(() => video.pause()).catch(() => {}); // iOS грузит кадры только после play()
  await loaded;

  const length = Math.min(Number.isFinite(video.duration) ? video.duration : MAX_SECONDS, MAX_SECONDS);
  const frames = [];
  for (let t = 0.05; t < length; t += 1 / FPS) {
    const seeked = once(video, 'seeked');
    video.currentTime = t;
    await seeked;
    const r = detect(model, video);
    if (r.landmarks[0]) frames.push(frameAngles(r.worldLandmarks[0], r.landmarks[0]));
    say(`Разбираю видео: ${Math.round(t / length * 100)}%`);
  }
  ref = buildReference(frames);
  if (!ref) throw new Error('не вижу человека целиком — попробуй другое видео');
  refFrames = frames;
  ref.maxSeconds = Infinity;
  const sample = new Coach(ref);
  frames.forEach((f, i) => sample.update(f, i / FPS));
  refTempo = sample.history.length ? sample.history.reduce((a, r) => a + r.seconds, 0) / sample.history.length : null;
  // Дольше трёх повторов образца (но не меньше 12 с) — это уже не повтор, а отдых
  ref.maxSeconds = Math.max(12, (refTempo ?? 0) * 3);
  video.currentTime = 0;
  say(ref.isHold ? 'Готово: это удержание позы.' : 'Готово: буду считать повторы.');
  videoState(true);
  $('start').hidden = false;
}

// Голос: системный (из телефона) или голос Claude, если эта страница может им говорить
let speaking = null, claudeVoice = null, voiceChosen = '';
try { voiceChosen = localStorage.getItem('voice') ?? ''; } catch {}

function fillVoices() {
  const quality = v => (/premium|премиум/i.test(v.name + v.voiceURI) ? 2 : /enhanced|улучш|siri/i.test(v.name + v.voiceURI) ? 1 : 0);
  const system = (window.speechSynthesis?.getVoices() ?? [])
    .filter(v => v.lang.toLowerCase().startsWith('ru')).sort((a, b) => quality(b) - quality(a));
  const options = system.map(v => new Option(v.name, v.voiceURI));
  if (!options.length) options.push(new Option('Голос телефона', ''));
  if (claudeVoice) options.push(new Option('Голос Claude', 'claude'));
  $('voice').replaceChildren(...options);
  if (options.some(o => o.value === voiceChosen)) $('voice').value = voiceChosen;
}

function hush() {
  speaking = null;
  window.speechSynthesis?.cancel();
  claudeVoice?.stop().catch(() => {});
}

// Фразы не перебивают друг друга: пока говорим одну, новую пропускаем (на экране она всё равно видна)
function speak(text, interrupt = false) {
  const useClaude = claudeVoice && $('voice').value === 'claude';
  if (!sound || (!useClaude && !('speechSynthesis' in window))) return false;
  if (interrupt) hush();
  // Ограничение по времени — на случай, если браузер не сообщит о конце фразы
  if (speaking && performance.now() < speaking.until) return false;
  const mine = speaking = { until: performance.now() + 2500 + text.length * 120 };
  const done = () => { if (speaking === mine) speaking = null; };
  if (useClaude) {
    claudeVoice.speak(text, { language: 'ru' }).then(done, e => { console.warn(e); done(); });
    return true;
  }
  const u = mine.u = new SpeechSynthesisUtterance(text);
  u.lang = 'ru-RU';
  const voice = window.speechSynthesis.getVoices().find(v => v.voiceURI === $('voice').value);
  if (voice) u.voice = voice;
  u.onend = u.onerror = done;
  speechSynthesis.speak(u);
  return true;
}

async function openCamera() {
  stream?.getTracks().forEach(t => t.stop());
  stream = await navigator.mediaDevices.getUserMedia({
    video: { facingMode: facing, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false,
  });
  $('cam').srcObject = stream;
  await $('cam').play();
  $('view').classList.toggle('back', facing !== 'user');
}

function draw(points) {
  const canvas = $('overlay'), video = $('cam');
  if (canvas.width !== video.videoWidth) { canvas.width = video.videoWidth; canvas.height = video.videoHeight; }
  const g = canvas.getContext('2d');
  g.clearRect(0, 0, canvas.width, canvas.height);
  if (!points) return;
  g.strokeStyle = '#c8f560'; g.lineWidth = canvas.width / 150; g.lineCap = 'round';
  for (const [a, b] of BONES) {
    if (points[a].visibility < 0.5 || points[b].visibility < 0.5) continue;
    g.beginPath();
    g.moveTo(points[a].x * canvas.width, points[a].y * canvas.height);
    g.lineTo(points[b].x * canvas.width, points[b].y * canvas.height);
    g.stroke();
  }
}

async function train() {
  coach = null;
  // Первый вызов речи должен идти прямо из нажатия — так требует iOS
  speak('Встань в исходное положение', true);
  say('Включаю камеру…');
  const model = await landmarker();
  await openCamera();
  $('setup').hidden = true; $('stage').hidden = false;
  $('ref').play().catch(() => {});
  navigator.wakeLock?.request('screen').catch(() => {});

  // Повторяет ли человек зеркально, решаем по первым кадрам: что ближе к эталону
  const coaches = [{ c: new Coach(ref), flip: false }, { c: new Coach(ref), flip: true }];
  coach = coaches[0];
  let armed = false, saidCue = null, saidRep = 0, rejectedAt = -10000;
  let last = -1, held = 0, prev = performance.now(), bad = null, badSince = 0, spoken = 0;
  let directError = 0, mirrorError = 0;
  running = true;
  const loop = () => {
    if (!running) return;
    requestAnimationFrame(loop);
    const video = $('cam');
    if (video.readyState < 2 || video.currentTime === last) return;
    last = video.currentTime;
    const now = performance.now(), dt = (now - prev) / 1000; prev = now;
    const r = detect(model, video);
    draw(r.landmarks[0]);
    if (!r.landmarks[0]) { $('cue').textContent = 'Встань в кадр целиком'; return; }
    const frame = frameAngles(r.worldLandmarks[0], r.landmarks[0]);
    if (!armed) {
      armed = coaches.map(x => x.c.arm(x.flip ? mirror(frame) : frame, now / 1000)).some(Boolean);
      $('cue').textContent = armed ? 'Поехали!' : 'Встань в исходное положение, как в начале видео';
      if (armed) { speak('Поехали', true); $('ref').currentTime = 0; }
      return;
    }
    directError += distance(frame, refFrames); mirrorError += distance(mirror(frame), refFrames);
    const results = coaches.map(x => x.c.update(x.flip ? mirror(frame) : frame, now / 1000));
    const pick = mirrorError < directError ? 1 : 0;
    coach = coaches[pick];
    const res = results[pick];

    if (ref.isHold) {
      if (res.ok) held += dt;
      $('count').textContent = Math.floor(held) + 'с';
      // подсказка только если ошибка держится, и не чаще раза в 4 секунды
      if (res.cue !== bad) { bad = res.cue; badSince = now; }
      $('cue').textContent = res.cue ?? 'Держи так';
      if (bad && now - badSince > 1000 && now - spoken > 6000 && speak(bad)) spoken = now;
    } else {
      $('count').textContent = coach.c.reps;
      if (res.rejected) {
        $('cue').textContent = res.cue;
        if (now - rejectedAt > 6000 && speak('Не считаю')) rejectedAt = now;
      } else if (res.rep) {
        $('cue').textContent = res.cue;
        // Замечание вслух — только новое или раз в 4 повтора, иначе просто номер повтора
        const n = coach.c.reps;
        if (!res.ok && (res.cue !== saidCue || n - saidRep >= 4) && speak(res.cue)) { saidCue = res.cue; saidRep = n; }
        else speak(String(n));
      } else if (res.cue) $('cue').textContent = res.cue;
    }
  };
  $('count').textContent = ref.isHold ? '0с' : '0';
  $('cue').textContent = 'Встань в исходное положение, как в начале видео';
  loop();
}

function stop() {
  running = false;
  stream?.getTracks().forEach(t => t.stop());
  $('ref').pause();
  hush();
  $('stage').hidden = true;
  if (!coach) { $('setup').hidden = false; say(''); return; }
  showReport(report(coach.c, refTempo));
}

function showReport({ title, sections }) {
  const el = (tag, text) => Object.assign(document.createElement(tag), { textContent: text });
  $('summary').textContent = title;
  $('details').replaceChildren(...sections.flatMap(s => {
    const list = el('ul', '');
    list.append(...s.lines.map(line => el('li', line)));
    return [el('h2', s.title), list];
  }));
  $('report').hidden = false;
  scrollTo(0, 0);
}

const fail = prefix => e => {
  console.error(e);
  say(e.name === 'NotAllowedError' ? 'Нет доступа к камере. Открой ссылку в Safari (не в приложении Claude) и разреши камеру.' : `${prefix}: ${e.message}`);
};

$('file').addEventListener('change', e => { const f = e.target.files[0]; if (f) analyse(f).catch(fail('Не получилось')); e.target.value = ''; });
$('start').addEventListener('click', () => train().catch(fail('Камера не включилась')));
$('stop').addEventListener('click', stop);
$('again').addEventListener('click', () => { $('report').hidden = true; train().catch(e => { $('setup').hidden = false; fail('Камера не включилась')(e); }); });
$('back').addEventListener('click', () => { $('report').hidden = true; $('setup').hidden = false; say(''); });
$('flip').addEventListener('click', () => { facing = facing === 'user' ? 'environment' : 'user'; openCamera().catch(e => { stop(); fail('Камера не переключилась')(e); }); });
$('sound').addEventListener('click', () => { sound = !sound; $('sound').textContent = 'Звук: ' + (sound ? 'вкл' : 'выкл'); if (!sound) hush(); });

// Разрешение камеры на странице Claude перезагружает её, поэтому просим до выбора видео
$('allow').addEventListener('click', async () => {
  try {
    const test = await navigator.mediaDevices.getUserMedia({ video: true });
    test.getTracks().forEach(t => t.stop());
    cameraReady();
    say('Теперь выбери видео.');
  } catch (e) { fail('Камера не включилась')(e); }
});

function cameraReady() {
  $('allow').textContent = '✓ Камера подключена';
  $('allow').classList.add('done');
  $('allow').disabled = true;
}
// Если разрешение уже выдано раньше, показываем это сразу (не все браузеры умеют отвечать)
navigator.permissions?.query({ name: 'camera' }).then(p => { if (p.state === 'granted') cameraReady(); }).catch(() => {});

fillVoices();
window.speechSynthesis?.addEventListener('voiceschanged', fillVoices);
window.claude?.use?.('tts').then(t => { claudeVoice = t; fillVoices(); }).catch(() => {});
// В Safari звук голоса Claude включается кнопкой, которую рисует сама площадка
function soundControl() {
  if (!claudeVoice) return;
  const on = $('voice').value === 'claude';
  $('soundSlot').hidden = !on;
  claudeVoice.soundButton?.(on ? $('soundSlot') : null)
    .then(platform => { if (platform && on) say('Включи звук кнопкой внизу справа.'); }).catch(() => {});
}
$('voice').addEventListener('change', () => {
  voiceChosen = $('voice').value;
  try { localStorage.setItem('voice', voiceChosen); } catch {}
  soundControl();
});
$('preview').addEventListener('click', () => { speak('Отлично! Садись глубже, полнее разгибай колени.', true); });
