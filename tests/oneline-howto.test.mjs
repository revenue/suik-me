// 한붓그리기 풀이·공략 쪽이 게임 코드와 같은지. 게임 위치: ONELINE_REPO(기본 ../puzzle-apps)
//   node --test tests/oneline-howto.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import test from 'node:test';
import { drawOneline, readOneline } from '../sites/oneline-board.mjs';
import { GATES, howtoOneline, WORLDS } from '../sites/howto-oneline.mjs';

const repo = join(resolve(process.env.ONELINE_REPO ?? join(import.meta.dirname, '..', '..', 'puzzle-apps')), 'src');
const load = (p) => import(join(repo, p));
const B = await load('puzzles/bend-line/rules.ts'), R = await load('puzzles/room-run/rules.ts');
const BL = await load('puzzles/bend-line/levels/index.ts'), RL = await load('puzzles/room-run/levels/index.ts');
const { solveBend } = await load('puzzles/bend-line/worldgen.ts'), { solveRoom } = await load('puzzles/room-run/worldgen.ts');
const { roomColors } = await load('puzzles/room-run/palette.ts');
const { DEFAULT_ASSIST } = await load('engine/assist.ts'), { ENTER } = await load('engine/progress.ts'), { TOOL_START } = await load('engine/tools.ts');
const ST = JSON.parse(readFileSync(join(import.meta.dirname, '..', 'sites', 'oneline-stats.json'), 'utf8'));
const side = (lv, c) => ((c % lv.w) + Math.floor(c / lv.w)) % 2;

test('478판의 번호·풀이가 게임과 같고 풀이가 규칙대로 끝난다', () => {
  let n = 0;
  for (const [id, game, rules, counts] of [['bend', BL.bendLevel, B, [BL.BEND_LEVEL_COUNT, ...BL.BEND_WORLD_COUNTS]], ['room', RL.roomLevel, R, [RL.ROOM_LEVEL_COUNT, ...RL.ROOM_WORLD_COUNTS]]]) {
    assert.deepEqual(ST[id].levels.map((w) => w.length), counts);
    ST[id].levels.flat().forEach((code, i) => {
      const lv = readOneline(code), g = game(i);
      assert.deepEqual([lv.w, lv.h, lv.path], [g.w, g.h, g.solution], g.id);
      assert.ok(rules.isSolution(g, lv.path), g.id);
      if (id === 'room') {
        assert.equal(lv.end, g.end); assert.deepEqual(lv.doors, g.doors ?? []); assert.deepEqual(lv.halls, g.halls ?? []); assert.deepEqual(lv.guards, g.guards ?? []);
        lv.path.forEach((c, t) => lv.guards.forEach((r, i) => { assert.equal(r[t % r.length], R.guardAt(g, i, t)); assert.notEqual(r[t % r.length], c, g.id); }));
        const last = drawOneline(lv, lv.path.length), flip = R.shuttersFlipped(g, lv.path.slice(0, -1)), shut = Object.values(lv.tile).filter((t) => t === (flip ? 2 : 3)).length;
        assert.equal(last.split('▦').length - 1, shut, g.id);
        g.room.forEach((r, c) => { assert.equal(lv.tile[c] ?? 0, R.tileOf(g, c)); if (r >= 0) assert.equal(parseInt(lv.tint[r], 12), roomColors(g).get(r)); });
      }
      for (const k of [1, lv.path.length]) assert.doesNotMatch(drawOneline(lv, k), /NaN|undefined/, g.id);
      n++;
    });
  }
  assert.equal(n, 478);
});
test('판마다 정답이 하나뿐이다', () => {
  for (let i = 0; i < BL.BEND_TOTAL; i++) { const r = solveBend(BL.bendLevel(i), { max: 2, maxNodes: 6e6 }); assert.ok(r.exact && r.solutions === 1, `bend ${i}`); }
  for (let i = 0; i < RL.ROOM_TOTAL; i++) { const r = solveRoom(RL.roomLevel(i), { max: 2, maxNodes: 6e6 }); assert.ok(r.exact && r.solutions === 1, `room ${i}`); }
});
test('Bend Line 요령: 끝나는 칸, 벽에 붙은 표시', () => {
  for (let i = 0; i < BL.BEND_LEVEL_COUNT; i++) {
    const lv = BL.bendLevel(i), s = lv.solution, end = s.at(-1);
    assert.equal(side(lv, end) === side(lv, lv.start), s.length % 2 === 1, lv.id);
    assert.equal(lv.kind[end], B.EMPTY, lv.id);
    assert.equal(lv.kind[lv.start], B.EMPTY, lv.id);
    s.forEach((c, k) => {
      if (lv.kind[c] === B.EMPTY) return;
      const x = c % lv.w, on = (o, ok) => ok && lv.kind[o] !== B.HOLE, near = [s[k - 1], s[k + 1]];
      const U = on(c - lv.w, c >= lv.w), D = on(c + lv.w, c + lv.w < lv.w * lv.h), L = on(c - 1, x > 0), Rt = on(c + 1, x < lv.w - 1);
      if (lv.kind[c] === B.BEND) { if (!U) assert.ok(near.includes(c + lv.w)); if (!D) assert.ok(near.includes(c - lv.w)); if (!L) assert.ok(near.includes(c + 1)); if (!Rt) assert.ok(near.includes(c - 1)); }
      else { if (!U || !D) assert.ok(near.includes(c - 1) && near.includes(c + 1)); if (!L || !Rt) assert.ok(near.includes(c - lv.w) && near.includes(c + lv.w)); }
    });
  }
});
test('Room Run 요령: 방 칸 수와 들어온 칸·나간 칸의 무늬', () => {
  for (let i = 0; i < RL.ROOM_LEVEL_COUNT; i++) {
    const lv = RL.roomLevel(i), runs = [];
    for (const c of lv.solution) { if (runs.at(-1)?.room !== lv.room[c]) runs.push({ room: lv.room[c], cells: [] }); runs.at(-1).cells.push(c); }
    assert.equal(new Set(runs.map((r) => r.room)).size, runs.length, lv.id);
    for (const r of runs) assert.equal(side(lv, r.cells[0]) === side(lv, r.cells.at(-1)), r.cells.length % 2 === 1, lv.id);
  }
});
test('글에 적은 규칙의 숫자가 게임과 같다', () => {
  const read = (p) => readFileSync(join(repo, p), 'utf8');
  for (const [id, dir, key] of [['bend', 'bend-line', 'BEND_GATES'], ['room', 'room-run', 'ROOM_GATES']]) {
    assert.deepEqual(JSON.parse(new RegExp(`${key}[^=]*= (\\[[^\\]]*\\])`).exec(read(`puzzles/${dir}/main.ts`))[1]), GATES);
    assert.deepEqual([...read(`puzzles/${dir}/themes.ts`).matchAll(/^ {4}name: '([^']+)'/gm)].map((m) => m[1]), WORLDS[id].map((w) => w[0]));
  }
  assert.deepEqual([DEFAULT_ASSIST.nudgeAt, DEFAULT_ASSIST.hintAt, DEFAULT_ASSIST.skipAt, ENTER, TOOL_START], [2, 3, 6, 8, 3]);
});
test('글에 적은 비교가 측정값과 맞는다', () => {
  const { bend: b, room: r } = ST;
  assert.ok(b.plans.few > b.plans.random * 5 && r.plans.few > r.plans.random * 3);
  assert.ok(b.back.median > 10 && b.back.within3 < 5 && r.back.median < 8 && r.back.within3 > 25);
  assert.ok(b.bands.slice(2).every((x) => x.from > 60 && x.all < 1));
  assert.doesNotMatch(howtoOneline(), /NaN|undefined/);
});
