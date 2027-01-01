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

function speak(text) {
  if (!sound || !('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ru-RU';
  speechSynthesis.speak(u);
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
  speak('Начали');
  say('Включаю камеру…');
  const model = await landmarker();
  await openCamera();
  $('setup').hidden = true; $('stage').hidden = false;
  $('ref').play().catch(() => {});
  navigator.wakeLock?.request('screen').catch(() => {});

  // Повторяет ли человек зеркально, решаем по первым кадрам: что ближе к эталону
  const coaches = [{ c: new Coach(ref), flip: false }, { c: new Coach(ref), flip: true }];
  coach = coaches[0];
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
      if (bad && now - badSince > 1000 && now - spoken > 4000) { speak(bad); spoken = now; }
    } else {
      $('count').textContent = coach.c.reps;
      if (res.rejected) {
        $('cue').textContent = res.cue;
        speak('Не считаю');
      } else if (res.rep) {
        $('cue').textContent = res.cue;
        speak(res.ok ? String(coach.c.reps) : res.cue);
      } else if (res.cue) $('cue').textContent = res.cue;
    }
  };
  $('count').textContent = ref.isHold ? '0с' : '0';
  $('cue').textContent = 'Повторяй за видео';
  loop();
}

function stop() {
  running = false;
  stream?.getTracks().forEach(t => t.stop());
  $('ref').pause();
  speechSynthesis?.cancel();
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
$('sound').addEventListener('click', () => { sound = !sound; $('sound').textContent = 'Звук: ' + (sound ? 'вкл' : 'выкл'); if (!sound) speechSynthesis?.cancel(); });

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
