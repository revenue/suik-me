// Gridfit 공략 쪽의 점수·조각 비율·콤보 규칙이 게임 엔진과 같은지. 엔진 위치: GRIDFIT_REPO(기본 ../game-templates)
//   node --test tests/gridfit-howto.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import test from 'node:test';
import { gridfitScore } from '../sites/gridfit-score.mjs';
import { PIECES, PIECE_TOTAL, howtoGridfit } from '../sites/howto-gridfit.mjs';

const core = join(resolve(process.env.GRIDFIT_REPO ?? join(import.meta.dirname, '..', '..', 'game-templates')), 'templates/block-puzzle/src/core');
const { DEFAULT_SCORING, scoreMove } = await import(join(core, 'scoring.js'));
const { DEFAULT_SHAPES } = await import(join(core, 'shapes.js'));
const { BOMB_TIME } = await import(join(core, 'journey.js'));
const P = await import(join(core, 'progress.js'));

test('점수 계산이 엔진과 같다', () => {
  for (let cells = 1; cells <= 9; cells++) for (let lines = 0; lines <= 7; lines++) for (const combo of [1, 2, 10, 40]) for (const boardEmpty of [false, true]) {
    if (!lines && boardEmpty) continue;
    assert.equal(gridfitScore(cells, lines, combo, boardEmpty), scoreMove({ cells, lines, boardEmpty }, { combo: combo - 1, miss: 0 }, DEFAULT_SCORING).points);
  }
});
test('콤보는 두 번 못 지워도 살고 세 번째에 끊긴다', () => {
  let s = { combo: 5, miss: 0 };
  const seen = [1, 2, 3].map(() => (s = scoreMove({ cells: 1, lines: 0, boardEmpty: false }, s, DEFAULT_SCORING)).combo);
  assert.deepEqual(seen, [5, 5, 0]);
});
test('조각 비율이 엔진과 같고 빠진 조각이 없다', () => {
  const w = Object.fromEntries(DEFAULT_SHAPES.map((s) => [s.id, s.weight]));
  assert.deepEqual(PIECES.flatMap((p) => p[3]).sort(), Object.keys(w).sort());
  for (const [n, , k, ids] of PIECES) assert.equal(ids.reduce((a, i) => a + w[i], 0), k, n);
  assert.equal(PIECE_TOTAL, Object.values(w).reduce((a, b) => a + b));
});
test('글에 적은 여정 규칙의 숫자가 엔진과 같다', () => {
  assert.deepEqual([BOMB_TIME, P.HELP_AFTER, P.HINT_AFTER, P.SKIP_AFTER], [9, 2, 3, 6]);
});
test('글에 적은 비교가 측정값과 맞는다', () => {
  const { plans: p, journey: j } = JSON.parse(readFileSync(join(import.meta.dirname, '..', 'sites', 'gridfit-stats.json'), 'utf8'));
  assert.ok(['wait', 'touch', 'clear', 'keep3', 'big', 'random'].every((k, i, a) => p[k].avg < p[a[i - 1] ?? 'mix'].avg), '표가 높은 점수 순');
  for (let c = 0; c < 6; c++) assert.ok(j.fail[c * 6 + 4] < j.fail[c * 6 + 5], `${c + 1}장 다섯 번째가 마지막보다 쉽다`);
  assert.doesNotMatch(howtoGridfit(), /NaN|undefined/);
});
