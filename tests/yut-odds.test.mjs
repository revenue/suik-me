// 공략 쪽의 확률·길이 겜토리 엔진과 같은지. 엔진 위치: YUT_REPO(기본 ../boardgame-world-app-1226)
//   node --test tests/yut-odds.test.mjs
import assert from 'node:assert/strict';
import { join, resolve } from 'node:path';
import test from 'node:test';
import { yutOdds, catchOdds } from '../sites/yut-odds.mjs';
import { PATHS } from '../sites/howto-gamtori.mjs';

const repo = resolve(process.env.YUT_REPO ?? join(import.meta.dirname, '..', '..', 'boardgame-world-app-1226'));
const Y = await import(join(repo, 'src/games/yut/engine.ts'));

test('결과 확률이 엔진과 같고 합이 1', () => {
  const o = yutOdds(Y.P_FLAT, true);
  for (const r of Object.keys(Y.PROB)) assert.ok(Math.abs(o[r] - Y.PROB[r]) < 1e-12, r);
  for (const b of [true, false]) assert.ok(Math.abs(Object.values(yutOdds(0.47, b)).reduce((a, x) => a + x) - 1) < 1e-12);
});
test('말판 길이 엔진과 같다', () => {
  const [outer, mo, dwit, short] = Y.ROUTES.map((r) => r.slice(0, -1));
  assert.deepEqual(PATHS, { short, mo, dwit, outer });
});
test('잡힐 확률이 엔진으로 직접 던져 본 비율과 맞는다', () => {
  // 바깥 길 o11에 상대 말을 두고 n칸 앞(뒷모를 지난 곧은 길)에 닿을 수 있는지 엔진의 이동으로 모두 따진다
  const reach = (q, res, goal) => Y.nodeOf(q) === goal || res.some((r, i) => { const t = Y.target(q, r); return t && t.idx !== Y.DONE && reach(t, res.filter((_, j) => j !== i), goal); });
  const N = 60000, g = Y.newGame({ seed: 'catch-test' }), turns = [];
  for (let i = 0; i < N; i++) { const res = []; let r; do { g.phase = 'throw'; g.pieces[0][0] = { r: 0, idx: 10 }; r = Y.throwSticks({ ...g, current: 0, pending: [], log: [] }); res.push(r); } while (r === 'yut' || r === 'mo'); turns.push(res); }
  const o = yutOdds(Y.P_FLAT, true);
  for (const n of [1, 2, 3, 4, 5, 6, 7, 8]) {
    const seen = turns.filter((res) => reach({ r: 0, idx: 10 }, res, 'o' + (11 + n))).length / N;
    assert.ok(Math.abs(seen - catchOdds(o, n)) < 0.01, `${n}칸: ${seen} / ${catchOdds(o, n)}`);
  }
});
