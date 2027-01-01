import test from 'node:test';
import assert from 'node:assert/strict';
import { JOINTS, angle, mirror, buildReference, Coach, report } from './logic.js';

const frame = ({ knee = 175, hip = 175, elbow = 170, shoulder = 20, kneeR } = {}) => ({
  elbowL: elbow, elbowR: elbow, shoulderL: shoulder, shoulderR: shoulder,
  hipL: hip, hipR: hip, kneeL: knee, kneeR: kneeR ?? knee,
});
// n повторов приседа: колени 175 → bottom, таз 175 → 80
const squats = (n, bottom = 80) => Array.from({ length: n * 30 }, (_, i) => {
  const k = (1 - Math.cos((i % 30) / 30 * 2 * Math.PI)) / 2;
  return frame({ knee: 175 - (175 - bottom) * k, hip: 175 - 95 * k });
}).concat(Array(5).fill(frame()));

const run = (coach, frames) => frames.map(f => coach.update(f)).filter(r => r.rep);

test('угол в суставе', () => {
  assert.equal(Math.round(angle({ x: 1, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 1 })), 90);
  assert.equal(angle({ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 1 }), null);
});

test('зеркало меняет стороны', () => {
  const f = Object.fromEntries(JOINTS.map(([n], i) => [n, i]));
  assert.equal(mirror(f).kneeL, f.kneeR);
});

test('правильные приседы считаются без замечаний', () => {
  const ref = buildReference(squats(3));
  assert.equal(ref.isHold, false);
  const reps = run(new Coach(ref), squats(4));
  assert.equal(reps.length, 4);
  assert.ok(reps.every(r => r.ok), JSON.stringify(reps));
});

test('мелкий присед получает подсказку', () => {
  const reps = run(new Coach(buildReference(squats(3))), squats(2, 115));
  assert.equal(reps.length, 2);
  assert.match(reps[0].cue, /глубже/);
});

test('поочерёдное движение считает каждую сторону', () => {
  const lunge = n => Array.from({ length: n * 40 }, (_, i) => {
    const p = i % 40;
    const k = (1 - Math.cos((p % 20) / 20 * 2 * Math.PI)) / 2;
    return frame({ knee: p < 20 ? 175 - 90 * k : 175, kneeR: p < 20 ? 175 : 175 - 90 * k });
  }).concat(Array(5).fill(frame()));
  const ref = buildReference(lunge(3));
  assert.equal(ref.joints.knee.alternating, true);
  assert.equal(run(new Coach(ref), lunge(2)).length, 4);
});

test('статичная поза: верная и неверная', () => {
  const ref = buildReference(Array(40).fill(frame({ knee: 90, hip: 90 })));
  assert.equal(ref.isHold, true);
  assert.equal(new Coach(ref).update(frame({ knee: 95, hip: 90 })).ok, true);
  assert.equal(new Coach(ref).update(frame({ knee: 150, hip: 90 })).ok, false);
});

test('без видимых суставов эталона нет', () => {
  const empty = Object.fromEntries(JOINTS.map(([n]) => [n, null]));
  assert.equal(buildReference(Array(30).fill(empty)), null);
});

const train = (coach, frames) => frames.forEach((f, i) => coach.update(f, i / 10));

test('разбор: ошибки по повторам, углы и темп', () => {
  const coach = new Coach(buildReference(squats(3)));
  train(coach, squats(2).concat(squats(1, 115)));
  const r = report(coach, coach.history[0].seconds);
  assert.equal(r.title, 'Повторов: 3, чистых: 2');
  const text = JSON.stringify(r.sections);
  assert.match(text, /глубже, сгибай колени — повторы 3/);
  assert.match(text, /в образце/);
  assert.match(text, /совпадает/);
});

test('разбор: неполные повторы', () => {
  const coach = new Coach(buildReference(squats(3)));
  // и колени, и таз проходят меньше половины амплитуды
  train(coach, squats(2).map(f => Object.fromEntries(Object.entries(f).map(([k, v]) =>
    [k, /knee|hip/.test(k) ? 175 - (175 - v) * 0.43 : v]))));
  const r = report(coach, null);
  assert.equal(r.title, 'Повторов нет');
  assert.match(r.sections[0].lines[0], /2 раза/);
});

test('разбор удержания позы', () => {
  const coach = new Coach(buildReference(Array(40).fill(frame({ knee: 90, hip: 90 }))));
  train(coach, Array(31).fill(frame({ knee: 90, hip: 90 })).concat(Array(20).fill(frame({ knee: 160, hip: 90 }))));
  assert.match(report(coach).title, /^Верно [34] из 5 с$/);
});

const standing = o => ({ ...frame(o), trunk: 5 });
const sitUps = n => squats(n).map(f => ({ ...f, trunk: 5 + (175 - f.kneeL) / 95 * 40 }));
const attempt = frames => { const c = new Coach(buildReference(sitUps(3))); train(c, frames); return c; };

test('лёг отдохнуть — не повтор', () => {
  const lying = { ...frame({ knee: 90, hip: 100 }), trunk: 90 };
  const c = attempt([...Array(5).fill(standing()), ...Array(40).fill(lying), ...Array(10).fill(standing())]);
  assert.equal(c.reps, 0);
  assert.equal(c.partial, 0);
});

test('присед с потягиванием рук — не повтор', () => {
  const c = attempt(sitUps(2).map(f => f.kneeL < 165 ? { ...f, shoulderL: 170, shoulderR: 170, elbowL: 70, elbowR: 70 } : f));
  assert.equal(c.reps, 0);
  assert.ok(c.rejected >= 1);
});

test('согнул только колени — не повтор', () => {
  const c = attempt(sitUps(2).map(f => ({ ...f, hipL: 175, hipR: 175, trunk: 5 })));
  assert.equal(c.reps, 0);
});

test('долгая пауза внизу — не повтор, следующие считаются', () => {
  const down = sitUps(1)[15];
  const c = attempt([...sitUps(1).slice(0, 15), ...Array(200).fill(down), ...sitUps(1).slice(15), ...sitUps(2)]);
  assert.equal(c.reps, 2);
  assert.equal(c.rejected, 1);
  assert.match(JSON.stringify(report(c).sections), /Другие движения/);
});

test('обычные повторы с наклоном корпуса считаются', () => {
  const c = attempt(sitUps(4));
  assert.equal(c.reps, 4);
  assert.equal(c.rejected, 0);
});

test('удержание: лежать вместо стоять не засчитывается', () => {
  const c = new Coach(buildReference(Array(40).fill(standing())));
  assert.equal(c.update({ ...frame(), trunk: 88 }).ok, false);
});

test('старт только после 1,5 с в исходном положении', () => {
  const c = new Coach(buildReference(sitUps(3)));
  const walking = { ...frame({ knee: 120, hip: 130 }), trunk: 20 };
  assert.equal(c.arm(walking, 0), false);
  assert.equal(c.arm(standing(), 1), false);
  assert.equal(c.arm(standing(), 2), false);
  assert.equal(c.arm(walking, 2.2), false); // отошёл — отсчёт заново
  assert.equal(c.arm(standing(), 3), false);
  assert.equal(c.arm(standing(), 4.6), true);
});
