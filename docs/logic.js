// Сравнение движения пользователя с эталоном по углам в суставах.
// Чистые функции без DOM — тестируются в Node (logic.test.mjs).

// [название, точка A, вершина угла, точка C] — индексы MediaPipe Pose
export const JOINTS = [
  ['elbowL', 11, 13, 15], ['elbowR', 12, 14, 16],
  ['shoulderL', 13, 11, 23], ['shoulderR', 14, 12, 24],
  ['hipL', 11, 23, 25], ['hipR', 12, 24, 26],
  ['kneeL', 23, 25, 27], ['kneeR', 24, 26, 28],
];
export const TYPES = ['elbow', 'shoulder', 'hip', 'knee'];
const MIN_VIS = 0.5;
const MOVING = 35;   // размах (градусы), с которого сустав считается рабочим
const SHORT = 20;    // на сколько можно не дойти до крайней точки
const STATIC = 35;   // допустимое отклонение неподвижного сустава

export function angle(a, b, c) {
  const u = [a.x - b.x, a.y - b.y, (a.z || 0) - (b.z || 0)];
  const v = [c.x - b.x, c.y - b.y, (c.z || 0) - (b.z || 0)];
  const len = Math.hypot(...u) * Math.hypot(...v);
  if (!len) return null;
  const cos = (u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / len;
  return Math.acos(Math.min(1, Math.max(-1, cos))) * 180 / Math.PI;
}

// world — 3D-координаты (меньше зависят от ракурса), screen — для видимости точек
export function frameAngles(world, screen) {
  const out = {};
  for (const [name, a, b, c] of JOINTS) {
    const visible = [a, b, c].every(i => (screen[i].visibility ?? 1) >= MIN_VIS);
    out[name] = visible ? angle(world[a], world[b], world[c]) : null;
  }
  return out;
}

// Пользователь может повторять «как в зеркале» — тогда лево и право меняются местами.
export function mirror(frame) {
  const out = {};
  for (const [name] of JOINTS) {
    out[name] = frame[name.slice(0, -1) + (name.endsWith('L') ? 'R' : 'L')];
  }
  return out;
}

const present = xs => xs.filter(x => x != null);
const mean = xs => (xs.length ? xs.reduce((s, x) => s + x, 0) / xs.length : null);
function quantile(xs, q) {
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.round((s.length - 1) * q)];
}

// Один сигнал на тип сустава: симметричное движение — среднее сторон,
// поочерёдное (выпады, подъёмы по одной руке) — более согнутая сторона.
function signal(frame, type, alternating) {
  const xs = present([frame[type + 'L'], frame[type + 'R']]);
  if (!xs.length) return null;
  return alternating ? Math.min(...xs) : mean(xs);
}

function isAlternating(frames, type) {
  const pairs = frames.filter(f => f[type + 'L'] != null && f[type + 'R'] != null)
    .map(f => [f[type + 'L'], f[type + 'R']]);
  if (pairs.length < 5) return false;
  const ml = mean(pairs.map(p => p[0])), mr = mean(pairs.map(p => p[1]));
  let cov = 0, vl = 0, vr = 0;
  for (const [l, r] of pairs) {
    cov += (l - ml) * (r - mr); vl += (l - ml) ** 2; vr += (r - mr) ** 2;
  }
  return cov / Math.sqrt(vl * vr || 1) < -0.2;
}

export function buildReference(frames) {
  const joints = {};
  for (const type of TYPES) {
    const alternating = isAlternating(frames, type);
    const xs = present(frames.map(f => signal(f, type, alternating)));
    if (xs.length < Math.max(5, frames.length * 0.4)) continue; // сустава почти не видно
    const lo = quantile(xs, 0.05), hi = quantile(xs, 0.95);
    const start = mean(xs.slice(0, 5));
    joints[type] = {
      alternating, lo, hi, range: hi - lo, mid: quantile(xs, 0.5),
      restHigh: hi - start <= start - lo, // исходное положение ближе к разогнутому
    };
  }
  const names = Object.keys(joints);
  if (!names.length) return null;
  const main = names.reduce((a, b) => (joints[b].range > joints[a].range ? b : a));
  return { joints, main, isHold: joints[main].range < MOVING };
}

const CUES = {
  elbow: ['Сильнее сгибай локти', 'Полнее разгибай руки', 'Руки держи как в образце'],
  shoulder: ['Руки ближе к корпусу', 'Поднимай руки выше', 'Положение плеч как в образце'],
  hip: ['Наклоняйся глубже в тазу', 'Выпрямляйся в тазу полностью', 'Держи корпус как в образце'],
  knee: ['Садись глубже, сгибай колени', 'Полнее разгибай колени', 'Колени держи как в образце'],
};

export class Coach {
  constructor(ref) {
    this.ref = ref;
    this.reps = 0;
    this.smooth = {};
    this.resetRep();
    this.working = false;
  }

  resetRep() { this.seen = {}; }

  // Возвращает { cue, rep, ok } на каждый кадр камеры
  update(frame) {
    const values = {};
    for (const [type, j] of Object.entries(this.ref.joints)) {
      const raw = signal(frame, type, j.alternating);
      if (raw == null) continue;
      const prev = this.smooth[type];
      values[type] = this.smooth[type] = prev == null ? raw : prev * 0.5 + raw * 0.5;
    }
    if (this.ref.isHold) return this.hold(values);

    const main = this.ref.joints[this.ref.main];
    const v = values[this.ref.main];
    if (v == null) return { cue: 'Отойди, чтобы тебя было видно целиком', rep: false };
    // 0 — исходное положение, 1 — крайняя точка эталона
    const travel = (main.restHigh ? main.hi - v : v - main.lo) / main.range;

    for (const [type, x] of Object.entries(values)) {
      const s = this.seen[type] ??= { min: x, max: x, sum: 0, n: 0 };
      s.min = Math.min(s.min, x); s.max = Math.max(s.max, x); s.sum += x; s.n++;
    }
    if (!this.working && travel > 0.5) this.working = true;
    else if (this.working && travel < 0.25) {
      this.working = false;
      this.reps++;
      const cue = this.judge();
      this.resetRep();
      return { cue: cue ?? 'Отлично', rep: true, ok: !cue };
    }
    return { cue: null, rep: false };
  }

  // Самая большая ошибка за повтор или null
  judge() {
    let worst = null;
    const add = (excess, text) => { if (excess > 0 && (!worst || excess > worst.excess)) worst = { excess, text }; };
    for (const [type, j] of Object.entries(this.ref.joints)) {
      const s = this.seen[type];
      if (!s) continue;
      if (j.range >= MOVING) {
        add(s.min - j.lo - SHORT, CUES[type][0]);
        add(j.hi - s.max - SHORT, CUES[type][1]);
      } else {
        add(Math.abs(s.sum / s.n - j.mid) - STATIC, CUES[type][2]);
      }
    }
    return worst?.text ?? null;
  }

  hold(values) {
    let worst = null;
    for (const [type, v] of Object.entries(values)) {
      const j = this.ref.joints[type];
      const excess = Math.abs(v - j.mid) - 25;
      if (excess > 0 && (!worst || excess > worst.excess)) {
        worst = { excess, text: CUES[type][v > j.mid ? 0 : 1] };
      }
    }
    if (!Object.keys(values).length) return { cue: 'Отойди, чтобы тебя было видно целиком', rep: false };
    return { cue: worst?.text ?? null, rep: false, ok: !worst };
  }
}
