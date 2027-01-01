import test from 'node:test';
import assert from 'node:assert/strict';
import { JOINTS, angle, mirror, buildReference, Coach } from './logic.js';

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
