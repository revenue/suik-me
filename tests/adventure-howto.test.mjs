// 모험 길 공략 쪽이 게임 코드와 같은지. 게임 위치: BGW_REPO(기본 ../boardgame-world)
//   node --test tests/adventure-howto.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import test from 'node:test';
import { mapSvg } from '../sites/adventure-map.mjs';
import { HAZARDS, howtoAdventure, ITEMS, reach, REGIONS } from '../sites/howto-adventure.mjs';

const repo = resolve(process.env.BGW_REPO ?? join(import.meta.dirname, '..', '..', 'boardgame-world'));
const at = (p) => import(join(repo, 'src', p));
const [A, G, P, T] = await Promise.all([at('games/adventure/engine.ts'), at('games/adventure/stages.ts'), at('games/adventure/progress.ts'), at('core/traps.ts')]);
const words = readFileSync(join(repo, 'src/i18n/adventure.ts'), 'utf8');
const ko = (key) => new RegExp(`^  ${key}: \\['([^']*)'`, 'm').exec(words)[1];
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const ST = JSON.parse(readFileSync(join(import.meta.dirname, '..', 'sites', 'adventure-stats.json'), 'utf8'));
const html = howtoAdventure();

test('30단계 구성과 지도의 칸 자리가 게임과 같다', () => {
  assert.equal(ST.stages.length, G.LAST_STAGE);
  for (const s of ST.stages) {
    const def = G.stageOf(s.id), g = A.newGame(def, 'x'), b = g.board;
    for (const k of ['theme', 'rival', 'thrower', 'pieces', 'rivalPieces', 'myHead', 'rivalHead', 'hazards', 'start']) assert.deepEqual(s[k], def[k], `${s.id} ${k}`);
    assert.deepEqual(s.cells, g.cells.flatMap((c, n) => (c.kind === 'plain' ? [] : [[n, c.kind]])));
    assert.deepEqual([s.traps, s.patrol], [g.traps, g.patrol && [g.patrol.a, g.patrol.b]]);
    assert.deepEqual(ST.boards[s.board], JSON.parse(JSON.stringify([b.len, b.nodes.map((n) => [n.x, n.y]), b.cuts.map((c) => [c.from, c.to, c.nodes]), [b.goal.x, b.goal.y]])));
    const n = s.cells.length + s.traps.length, svg = mapSvg(ST.boards[s.board], s);
    assert.equal((svg.match(/class="(bad|gift|trap)/g) ?? []).length, n, `${s.id} 지도 칸 수`);
    assert.doesNotMatch(svg, /undefined|NaN/);
    // 약속한 방해 칸이 판에 실제로 그만큼 있다
    for (const [k, want] of Object.entries(s.hazards)) assert.equal(k === 'patrol' ? +!!s.patrol : k === 'bridge' ? s.bridges.length : s.cells.filter((c) => c[1] === k).length, want, `${s.id} ${k}`);
  }
});
test('지역·상대·방해·아이템 이름이 게임 문구와 같다', () => {
  assert.deepEqual(Object.keys(REGIONS), [...G.THEMES]);
  for (const [k, [n, r]] of Object.entries(REGIONS)) assert.deepEqual([n, r], [ko('theme' + cap(k)), ko('rival' + cap(ST.stages.find((s) => s.theme === k).rival))]);
  assert.deepEqual(Object.keys(HAZARDS).sort(), [...G.OBSTACLES].sort());
  for (const [k, [n]] of Object.entries(HAZARDS)) assert.equal(n, ko('obs' + cap(k)));
  assert.deepEqual(ITEMS.map((i) => i[0]).sort(), [...G.ITEMS].sort());
  for (const [k, n] of ITEMS) assert.equal(n, ko('it' + cap(k)));
});
test('글에 적은 규칙의 숫자가 게임과 같다', () => {
  assert.deepEqual([A.GUST_BACK, A.PATROL_BACK, A.DRUM_BACK, A.FLOOD_PERIOD, A.BRIDGE_DOWN, A.HAND_MAX], [3, 4, 3, 4, 3, 2]);
  assert.deepEqual([P.AID_FROM, P.SKIP_AT], [2, 6]);
  const w = (f) => T.TRAP_TABLE.filter(([e]) => f(e)).reduce((a, [, n]) => a + n, 0);
  assert.deepEqual([w((e) => e.n > 0), w((e) => e.n < 0), ...['next', 'prev', 'start', 'goal'].map((k) => w((e) => e.kind === k))], [28, 28, 16, 16, 8, 4]);
  assert.deepEqual([1, 6, 7, 12].map(reach), [11, 16, 6, 1]);
});
test('글에 적은 비교가 측정값과 맞는다', () => {
  const p = ST.plans, others = Object.entries(p).filter(([k]) => !['order', 'star', 'ai'].includes(k)).map(([, v]) => v.win);
  assert.ok(p.order.win > p.star.win && p.star.three > p.order.three && p.star.win > Math.max(...others) + 5);
  assert.equal(Math.max(...others), p.stack.win);
  assert.ok(Math.abs(p.lead.win - p.random.win) < 3 && p.order.missCatch > p.order.missBlock * 2);
  assert.ok(ST.items.rope > 10 && Object.entries(ST.items).every(([k, v]) => k === 'rope' || (v > -1 && v < 2)));
  for (let r = 0; r < 6; r++) assert.ok(ST.stages[r * 5 + 3].order < ST.stages[r * 5].order - 8);
  for (let r = 1; r < 6; r++) assert.ok(ST.stages[r * 5].order > ST.stages[r * 5 - 2].order + 8);
});
test('밧줄은 맨 앞이 아니라 바로 앞 내 등불 자리로 당긴다', () => {
  const g = A.newGame(G.stageOf(14), 'x'), far = g.board.dist.map((d, n) => [d, n]).filter(([, n]) => A.onBoard(n)).sort((a, b) => a[0] - b[0]);
  const lead = far[2][1], mid = far.at(-3)[1];
  g.pos[0] = [lead, mid, ...g.pos[0].slice(2).map(() => A.HOME)];
  assert.equal(A.ropePair(g, 0).to, mid);
});
test('쪽이 온전하다', () => {
  assert.doesNotMatch(html, /undefined|NaN|—|맨 앞 등불 곁/);
  for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) new Function(m[1]);
});
