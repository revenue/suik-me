// The web calculator must give the same pattern as the Android app's Kotlin engine.
//   node --test tests/amigurumi/engine.test.mjs
// golden.jsonl is Kotlin output. To regenerate: put Golden.kt next to Shapes.kt in a copy of the crochet-app engine
// module and run its main() (argument = number of extra random cases). GOLDEN=<file> compares another output file.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { makePattern, maxStitches, patternLines, patternRows, gaugeToPer10cm, lengthToCm } from '../../landing/amigurumi-calculator/engine.js';

const at = (p) => new URL(p, import.meta.url);
const cases = readFileSync(process.env.GOLDEN ?? at('./golden.jsonl'), 'utf8').trim().split('\n').map(JSON.parse);
const USE = { sc: [1, 1], inc: [1, 2], dec: [2, 1] };

test(`same round-by-round text as the Kotlin engine (${cases.length} cases)`, () => {
  assert.ok(cases.length >= 600);
  for (const c of cases) {
    const p = makePattern(c.shape, { diameter: c.d, height: c.h }, { stitches: c.s, rows: c.r });
    const counts = p.rounds.map((r) => r.count);
    const sha = createHash('sha256').update(patternLines(p).join('\n')).digest('hex').slice(0, 16);
    assert.deepEqual([counts.length, Math.max(...counts), counts.reduce((a, b) => a + b), sha], [c.rounds, c.max, c.total, c.sha], JSON.stringify(c));
  }
});

test('expected values from the Kotlin unit tests', () => {
  const g = { stitches: 20, rows: 20 };
  assert.equal(maxStitches(5.7, 20), 36);
  assert.equal(maxStitches(0.3, 20), 6);
  const ball = patternLines(makePattern('ball', { diameter: 5.7 }, g));
  assert.equal(ball[0], 'Rnd 1: 6 sc in MR [6]');
  assert.equal(ball[2], 'Rnd 3: (sc, inc) x6 [18]');
  assert.ok(ball.includes('Rnd 7-13: 36 sc [36]'));
  assert.equal(ball.at(-1), 'Rnd 18: dec x6 [6]');
  assert.deepEqual(makePattern('circle', { diameter: 6 }, g).rounds.map((r) => r.count), [6, 12, 18, 24, 30, 36]);
  const tube = makePattern('tube', { diameter: 5.7, height: 4 }, g).rounds;
  assert.equal(tube.length, 14);
  assert.match(tube[6].body, /^BLO /);
  assert.throws(() => makePattern('ball', { diameter: 0 }, g), RangeError);
});

test('every written round uses all stitches of the round before and adds up to its total', () => {
  for (const c of cases) {
    let prev = 0;
    for (const r of makePattern(c.shape, { diameter: c.d, height: c.h }, { stitches: c.s, rows: c.r }).rounds) {
      const text = r.body.replace('BLO ', '').replace(/ \[\d+\]$/, '');
      const group = text.match(/^\((.+)\) x(\d+)$/);
      const single = text.match(/^(inc|dec) x(\d+)$/);
      let used = 0, made = 0;
      const add = (st, n) => { used += USE[st][0] * n; made += USE[st][1] * n; };
      if (group) for (const part of group[1].split(', ')) { const m = part.match(/^(?:(\d+) )?(sc|inc|dec)$/); add(m[2], (m[1] ?? 1) * group[2]); }
      else if (single) add(single[1], +single[2]);
      else { const n = +text.match(/^(\d+) sc/)[1]; made = n; used = r.kind === 'ring' ? 0 : n; }
      assert.deepEqual([used, made], [prev, r.count], r.body);
      prev = r.count;
    }
  }
});

test('numbers printed in the page match the engine', { skip: !existsSync(at('../../landing/amigurumi-calculator/index.html')) }, () => {
  const html = readFileSync(at('../../landing/amigurumi-calculator/index.html'), 'utf8');
  const g = gaugeToPer10cm(20, 'in');
  const ball = (inches) => makePattern('ball', { diameter: lengthToCm(inches, 'in') }, { stitches: g, rows: g });
  const table = [...html.matchAll(/<tr><td>(\d+) in<\/td><td>[\d.]+ cm<\/td><td>(\d+)<\/td><td>(\d+)<\/td><td>(\d+)<\/td><\/tr>/g)];
  assert.ok(table.length >= 5);
  for (const [, inches, max, rounds, total] of table) {
    const counts = ball(+inches).rounds.map((r) => r.count);
    assert.deepEqual([+max, +rounds, +total], [Math.max(...counts), counts.length, counts.reduce((a, b) => a + b)], `${inches} in`);
  }
  const first = [...html.matchAll(/<li><b>(Rnd [\d-]+)<\/b> <span>([^<]+)<\/span><\/li>/g)].map((m) => `${m[1]}: ${m[2]}`);
  assert.deepEqual(first, patternRows(ball(3)).map((r) => `${r.label}: ${r.body}`));
});
