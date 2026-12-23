import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LeafShape, W, H, UNIT, leafTurn, coverTurn, pivotFor, sidesAt, toPage, hitItem } from '../src/book/geometry.js';
import { SIDES, CHAPTERS, LEAVES, LAST_SPREAD } from '../src/data/album.js';
import { PAINTERS } from '../src/art/painters.js';
import { STICKERS } from '../src/data/stickers.js';
import { SCENES } from '../studio/scenes.js';
import { existsSync } from 'node:fs';

test('a resting leaf lies flat on the right, a turned one on the left', () => {
  const l = new LeafShape();
  l.solve(0, 0.05, 0);
  assert.ok(Math.abs(l.sample(1, 0.5).x - W) < 0.03); assert.ok(Math.abs(l.sample(1, 0.5).a) < 0.01);
  l.solve(1, 0.05, 0);
  assert.ok(Math.abs(l.sample(1, 0.5).x + W) < 0.03); assert.ok(Math.abs(l.sample(1, 0.5).a - Math.PI) < 0.01);
});
test('a turning leaf never sinks below its hinge', () => {
  const l = new LeafShape();
  for (let t = 0; t <= 1; t += 0.05) for (const lead of [-1, 0, 1]) { l.solve(t, 0, lead); for (let s = 0; s <= 1.3; s += 0.1) for (const v of [0, 0.5, 1]) assert.ok(l.sample(s, v).z >= -0.012, `t=${t} s=${s}: ${l.sample(s, v).z}`); }
});
test('only one leaf turns at a time and the stacks keep their order', () => {
  for (let p = 0; p <= LAST_SPREAD; p += 0.25) { const moving = Array.from({ length: LEAVES }, (_, i) => leafTurn(p, i)).filter((t) => t > 0 && t < 1); assert.ok(moving.length <= 1); }
  assert.equal(coverTurn(3), 1);
  for (let i = 1; i < LEAVES; i++) { assert.ok(pivotFor(i, LEAVES, 0) < pivotFor(i - 1, LEAVES, 0)); assert.ok(pivotFor(i, LEAVES, 1) > pivotFor(i - 1, LEAVES, 1)); }
});
test('spreads map to the right sides', () => {
  assert.deepEqual(sidesAt(0), { left: null, right: null });
  assert.deepEqual(sidesAt(1), { left: null, right: 1 });
  assert.deepEqual(sidesAt(2), { left: 2, right: 3 });
  assert.equal(SIDES.length % 2, 1);
  assert.equal(CHAPTERS.length, LAST_SPREAD + 1);
});
test('world positions convert to page positions', () => {
  assert.deepEqual(toPage(W / 2, H / 2), { half: 'right', px: 50, py: 0 });
  const l = toPage(-10 * UNIT, 0); assert.equal(l.half, 'left'); assert.ok(Math.abs(l.px - 90) < 1e-6); assert.equal(l.py, 65);
});
test('hit testing respects order, rotation and scale', () => {
  const a = { x: 50, y: 50, w: 40, h: 10, r: 0 }, b = { x: 50, y: 50, w: 10, h: 10, r: 45 };
  assert.equal(hitItem([a, b], 50, 50), b); assert.equal(hitItem([a, b], 65, 50), a); assert.equal(hitItem([a], 50, 60), null);
  assert.equal(hitItem([{ ...a, r: 90 }], 50, 65)?.w, 40); assert.equal(hitItem([{ ...a, scale: 2 }], 85, 50)?.w, 40);
});
test('every cut-out has a painter and every photograph exists', () => {
  const items = [...SIDES.flatMap((s) => s || []), ...STICKERS];
  for (const it of items) { assert.ok(PAINTERS[it.type], it.type); if (it.img) { assert.ok(SCENES[it.img], it.img); assert.ok(existsSync(`public/photos/${it.img}.webp`), it.img); } }
});
