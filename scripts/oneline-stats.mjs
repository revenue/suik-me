// 한붓그리기(Bend Line·Room Run) 공략 쪽에 쓰는 수치와 판별 풀이를 게임 코드로 다시 만들어 sites/oneline-stats.json 에 적는다.
//   node scripts/oneline-stats.mjs <puzzle-apps 폴더> [판마다 시도 수, 기본 1000]
// 시도 한 번 = 시작 칸에서 지우지 않고 끝까지 긋기. 판마다 풀이가 하나뿐이라(puzzle-apps의 단위 시험이 확인) 풀이와 갈라진 곳이 곧 틀린 곳이다.
import { execFile, execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const [repo, count = '1000', shard] = process.argv.slice(2);
if (!repo) { console.error('사용법: node scripts/oneline-stats.mjs <puzzle-apps 폴더> [시도 수]'); process.exit(1); }
const src = (p) => import(join(resolve(repo), 'src', p));
const B = await src('puzzles/bend-line/rules.ts'), R = await src('puzzles/room-run/rules.ts');
const BL = await src('puzzles/bend-line/levels/index.ts'), RL = await src('puzzles/room-run/levels/index.ts');
const { roomColors, roomNeighbors } = await src('puzzles/room-run/palette.ts');
const { createRng } = await src('engine/rng.ts');
const N = Number(count), SHARDS = 6;
const near = (lv, c) => [c - lv.w, c + 1, c + lv.w, c - 1].filter((o) => o >= 0 && o < lv.w * lv.h && B.isAdjacent(lv.w, c, o) && open(lv, o));
const open = (lv, c) => (lv.room ? lv.room[c] >= 0 : lv.kind[c] !== B.HOLE);
const GAMES = {
  bend: { classic: BL.BEND_LEVEL_COUNT, worlds: BL.BEND_WORLD_COUNTS, level: BL.bendLevel, code: B.encodeBend, rules: B },
  room: { classic: RL.ROOM_LEVEL_COUNT, worlds: RL.ROOM_WORLD_COUNTS, level: RL.roomLevel, code: (l) => R.encodeRoomRun(l) + '~' + Array.from({ length: Math.max(...l.room) + 1 }, (_, r) => (roomColors(l).get(r) ?? 0).toString(12)).join(''), rules: R },
};
/** 남은 칸이 머리에서 한 덩어리로 닿지 않는가. room이면 지금 방 안에서만 본다 */
function split(lv, path, room) {
  const seen = new Set(path), head = path.at(-1), q = [head], ok = (c) => room === undefined || lv.room[c] === room;
  while (q.length) for (const o of near(lv, q.pop())) if (!seen.has(o) && ok(o)) { seen.add(o); q.push(o); }
  for (let c = 0; c < lv.w * lv.h; c++) if (open(lv, c) && ok(c) && !seen.has(c)) return true;
  return false;
}
const PLANS = {
  random: () => 0,
  split: (g, lv, p) => (split(lv, p) ? 100 : 0),
  room: (g, lv, p) => (split(lv, p, lv.room[p.at(-1)]) ? 100 : 0),
  few: (g, lv, p) => (p.length === lv.solution.length ? -1 : g.rules.legalMoves(lv, p).length || 9),
  all: (g, lv, p) => PLANS.few(g, lv, p) + PLANS.split(g, lv, p) + (lv.room ? PLANS.room(g, lv, p) : 0),
};
const plansOf = (id) => Object.keys(PLANS).filter((p) => p !== 'room' || id === 'room');
function play(g, lv, plan, rnd) {
  const path = [lv.start];
  while (path.length < lv.solution.length) {
    const moves = g.rules.legalMoves(lv, path);
    if (!moves.length) break;
    let best = moves[0], bv = Infinity;
    if (moves.length > 1) for (const m of moves) {
      path.push(m); const v = PLANS[plan](g, lv, path) + rnd.next() * 0.01; path.pop();
      if (v < bv) { bv = v; best = m; }
    }
    path.push(best);
  }
  return path;
}
const same = (a, b) => { let i = 0; while (i < a.length && a[i] === b[i]) i++; return i; };
if (shard !== undefined) {
  const out = [];
  for (const [id, g] of Object.entries(GAMES)) for (let i = +shard; i < g.classic; i += SHARDS) {
    const lv = g.level(i), wins = {}, back = [];
    for (const plan of plansOf(id)) {
      const rnd = createRng(`${plan}:${lv.id}`);
      wins[plan] = 0;
      for (let t = 0; t < N; t++) {
        const p = play(g, lv, plan, rnd);
        if (g.rules.isSolution(lv, p)) wins[plan]++;
        else if (plan === 'few' && back.length < 40) back.push(p.length - same(p, lv.solution));
      }
    }
    out.push({ id, i, wins, back });
  }
  console.log(JSON.stringify(out));
  process.exit(0);
}
const parts = await Promise.all(Array.from({ length: SHARDS }, (_, s) => new Promise((ok, no) =>
  execFile(process.execPath, [import.meta.filename, repo, count, String(s)], { maxBuffer: 1 << 28 }, (e, o) => (e ? no(e) : ok(JSON.parse(o)))))));
const rows = parts.flat().sort((a, b) => a.i - b.i);
const pct = (a, b) => +((a / b) * 100).toFixed(1), sum = (a) => a.reduce((x, y) => x + y, 0), med = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];
const stats = { engine: `puzzle-apps:${execFileSync('git', ['-C', resolve(repo), 'log', '-1', '--format=%h', '--', 'src/puzzles/bend-line', 'src/puzzles/room-run'], { encoding: 'utf8' }).trim()}`, tries: N };
for (const [id, g] of Object.entries(GAMES)) {
  const rs = rows.filter((r) => r.id === id), lvs = rs.map((r) => g.level(r.i)), backs = rs.flatMap((r) => r.back);
  const s = stats[id] = {
    plans: Object.fromEntries(plansOf(id).map((p) => [p, pct(sum(rs.map((r) => r.wins[p])), N * rs.length)])),
    back: { count: backs.length, median: med(backs), within3: pct(backs.filter((b) => b <= 3).length, backs.length) },
    bands: [0, 1, 2, 3, 4].map((b) => rs.slice(b * 30, b === 4 ? rs.length : b * 30 + 30)).map((b) => ({ from: b[0].i + 1, to: b.at(-1).i + 1, all: pct(sum(b.map((r) => r.wins.all)), N * b.length) })),
  };
  const side = (lv, c) => ((c % lv.w) + Math.floor(c / lv.w)) % 2;
  if (id === 'bend') {
    const m = { b: 0, s: 0, bForced: 0, sForced: 0 };
    const ends = lvs.map((lv) => {
      const cells = lv.kind.map((k, c) => c).filter((c) => open(lv, c));
      for (const c of cells) {
        const k = lv.kind[c], blocked = near(lv, c).length < 4;
        if (k === B.BEND) { m.b++; if (blocked) m.bForced++; }
        if (k === B.STRAIGHT) { m.s++; if (blocked) m.sForced++; }
      }
      const want = cells.length % 2 ? side(lv, lv.start) : 1 - side(lv, lv.start);
      return [cells.length, cells.filter((c) => c !== lv.start && lv.kind[c] === B.EMPTY && side(lv, c) === want).length];
    });
    s.marks = { ...m, bPct: pct(m.bForced, m.b), sPct: pct(m.sForced, m.s) };
    s.ends = { cells: med(ends.map((e) => e[0])), left: med(ends.map((e) => e[1])), share: pct(sum(ends.map((e) => e[1])), sum(ends.map((e) => e[0] - 1))) };
  } else {
    // 방 이웃 관계만 보고 S의 방에서 E의 방까지 모든 방을 한 번씩 지나는 순서의 수
    const orders = lvs.map((lv) => {
      const nb = roomNeighbors(lv), n = new Set(lv.room.filter((r) => r >= 0)).size, end = lv.room[lv.end];
      const go = (r, seen) => (seen.size === n ? +(r === end) : r === end ? 0 : sum([...(nb.get(r) ?? [])].filter((o) => !seen.has(o)).map((o) => go(o, new Set(seen).add(o)))));
      return [n, go(lv.room[lv.start], new Set([lv.room[lv.start]]))];
    });
    s.orders = { one: orders.filter((o) => o[1] === 1).length, upTo3: orders.filter((o) => o[1] <= 3).length, median: med(orders.map((o) => o[1])), rooms: med(orders.map((o) => o[0])) };
  }
  let at = g.classic;
  s.levels = [Array.from({ length: g.classic }, (_, i) => g.code(g.level(i))), ...g.worlds.map((n) => Array.from({ length: n }, () => g.code(g.level(at++))))];
}
writeFileSync(join(import.meta.dirname, '..', 'sites', 'oneline-stats.json'), JSON.stringify(stats).replace(/"levels":|"(,)"(?=\d+x)/g, (m) => (m === '","' ? '",\n"' : '\n' + m)) + '\n');
console.log(JSON.stringify(stats, (k, v) => (k === 'levels' ? v.map((x) => x.length).join(',') : v), 1));
