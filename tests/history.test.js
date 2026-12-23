import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { CUPS, ERAS, SCORERS, TITLES, eraOf } from '../src/data/cups.js';
import { NATIONS, family } from '../src/data/nations.js';
import { KINDS, MOMENTS } from '../src/data/moments.js';
import { PLAYERS } from '../src/data/players.js';
import { ROUND, newRound } from '../src/data/quiz.js';
import { POSTER_YEARS, posterArt } from '../src/art/posters.js';

const years = CUPS.map((c) => c.year), sorted = (a) => a.every((v, i) => !i || a[i - 1] <= v);
const picture = (id) => assert.ok(existsSync(new URL(`../public/photos/${id}.webp`, import.meta.url)), `missing picture ${id}`);

test('all 23 tournaments are there, in order, four years apart except for the war', () => {
  assert.equal(CUPS.length, 23); assert.equal(years[0], 1930); assert.equal(years.at(-1), 2026);
  years.slice(1).forEach((y, i) => assert.equal(y - years[i], years[i] === 1938 ? 12 : 4));
  years.forEach((y) => assert.ok(eraOf(y), `no era for ${y}`)); assert.equal(ERAS.length, 5);
});
test('the totals agree with the official counts', () => {
  assert.equal(CUPS.reduce((n, c) => n + c.matches, 0), 1068); assert.equal(CUPS.reduce((n, c) => n + c.goals, 0), 3028);
  assert.equal(TITLES.length, 8); assert.equal(TITLES.reduce((n, t) => n + t.years.length, 0), 23);
});
test('every tournament is complete and names known teams', () => {
  CUPS.forEach((c) => {
    [c.champion, c.runner, c.third, c.fourth].forEach((k) => assert.ok(NATIONS[k], `${c.year}: ${k}`)); assert.equal(new Set([c.champion, c.runner, c.third, c.fourth]).size, 4);
    ['host', 'dates', 'teams', 'crowd', 'score', 'venue', 'city', 'title'].forEach((k) => assert.ok(c[k], `${c.year} has no ${k}`)); assert.ok(c.ball.name && c.ball.text && c.story.length);
  });
});
test('players point at real tournaments, real titles and existing pictures', () => {
  assert.equal(new Set(PLAYERS.map((p) => p.id)).size, PLAYERS.length); assert.ok(sorted(PLAYERS.map((p) => p.cups[0])));
  PLAYERS.forEach((p) => {
    assert.ok(NATIONS[p.code], p.id); assert.ok(sorted(p.cups), p.id); p.cups.forEach((y) => assert.ok(years.includes(y), `${p.id} ${y}`)); p.pics.forEach((x) => picture(typeof x === 'string' ? x : x[0]));
    p.won.forEach((y) => { assert.ok(p.cups.includes(y), p.id); assert.equal(family(CUPS.find((c) => c.year === y).champion), family(p.code), `${p.id} ${y}`); });
    const list = SCORERS.find((s) => s[0] === p.name); if (list) assert.equal(p.goals, list[2], `${p.id} goals`);
  });
});
test('moments are in order and complete', () => {
  assert.ok(sorted(MOMENTS.map((m) => m.year))); assert.equal(new Set(MOMENTS.map((m) => m.id)).size, MOMENTS.length);
  MOMENTS.forEach((m) => { assert.ok(KINDS[m.kind], m.id); assert.ok(years.includes(m.year) || m.year === 1942, m.id); if (m.img) picture(Array.isArray(m.img) ? m.img[0] : m.img); });
});
test('every tournament has a poster in solid colours', () => {
  assert.deepEqual([...POSTER_YEARS].map(Number).sort(), years); years.forEach((y) => { const svg = JSON.stringify(posterArt(y)); assert.ok(svg.length > 200); assert.ok(!/gradient/i.test(svg), y); });
});
test('200 quiz rounds have ten questions with four different options', () => {
  for (let i = 0; i < 200; i++) { const r = newRound(); assert.equal(r.length, ROUND); r.forEach((q) => { assert.equal(q.options.length, 4, q.q); assert.equal(new Set(q.options).size, 4, q.q); assert.ok(q.options.includes(q.right)); assert.ok(years.includes(q.year)); }); }
});
