// Color Stroke 공략 쪽에 쓰는 수치와 판별 풀이를 게임 코드로 다시 만들어 sites/colorstroke-stats.json 에 적는다.
//   node scripts/colorstroke-stats.mjs <web-game-portals 폴더> [판마다 시도 수, 기본 1000]
// 시도 한 번 = 시작 칸에서 지우지 않고 끝까지 긋기. 레벨을 여섯 묶음으로 나눠 함께 돌린다.
import { execFile, execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const [repo, count = '1000', shard] = process.argv.slice(2);
if (!repo) { console.error('사용법: node scripts/colorstroke-stats.mjs <web-game-portals 폴더> [시도 수]'); process.exit(1); }
const src = (p) => import(join(resolve(repo), 'src', p));
const { campaignLevel, LEVEL_COUNT } = await src('levels/index.ts');
const { WORLDS, WORLD_SIZE, worldLevel } = await src('levels/worlds.ts');
const { encodeLevel } = await src('core/codec.ts');
const { extend, isComplete, legalMoves, newPath, pathFromCells, undo, currentColor, headOf } = await src('core/rules.ts');
const { adjacency, GATE, PAINT, HOLE } = await src('core/types.ts');
const { xsolve } = await src('core/xsolver.ts');
const { createRng } = await src('core/rng.ts');
const N = Number(count), SHARDS = 6;
const LEVELS = [...Array.from({ length: LEVEL_COUNT }, (_, i) => ['classic', i, campaignLevel(i)]),
  ...WORLDS.flatMap((w) => Array.from({ length: WORLD_SIZE }, (_, i) => [w.id, i, worldLevel(w.id, i)]))];

/** 다음 칸으로 갔을 때 거기서 이어 갈 수 있는 길의 수. 다 채우면 가장 좋다 */
const exits = (lv, st) => (isComplete(lv, st) ? -1 : legalMoves(lv, st).length || 9);
/** 남은 빈칸이 두 덩어리로 갈라지는지 */
function split(lv, st) {
  const adj = adjacency(lv), seen = new Set(st.path), q = [headOf(st)];
  while (q.length) for (const o of adj[q.pop()]) if (!seen.has(o)) { seen.add(o); q.push(o); }
  return lv.kind.some((k, c) => k !== HOLE && !seen.has(c));
}
/** 남은 문의 색을 줄 물감이 없어졌는지 */
function colorLost(lv, st) {
  const seen = new Set(st.path), paint = new Set([currentColor(st)]), gate = new Set();
  lv.kind.forEach((k, c) => { if (!seen.has(c)) { if (k === PAINT) paint.add(lv.color[c]); if (k === GATE) gate.add(lv.color[c]); } });
  return [...gate].some((g) => !paint.has(g));
}
const PLANS = {
  random: () => 0,
  color: (lv, st) => (colorLost(lv, st) ? 100 : 0),
  split: (lv, st) => (split(lv, st) ? 100 : 0),
  few: exits,
  all: (lv, st) => exits(lv, st) + (split(lv, st) ? 100 : 0) + (colorLost(lv, st) ? 100 : 0),
};
function play(lv, plan, rnd) {
  const st = newPath(lv);
  while (!isComplete(lv, st)) {
    const moves = legalMoves(lv, st);
    if (!moves.length) return st;
    let best = moves[0], bv = Infinity;
    if (moves.length > 1) for (const m of moves) {
      extend(lv, st, m); const v = PLANS[plan](lv, st) + rnd.next() * 0.01; undo(st, lv);
      if (v < bv) { bv = v; best = m; }
    }
    extend(lv, st, best);
  }
  return st;
}
/** 막힌 선에서, 풀 수 있던 마지막 자리까지 몇 칸을 지워야 하는지 */
function backTo(lv, st) {
  let lo = 1, hi = st.path.length;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1, r = xsolve(lv, { from: pathFromCells(lv, st.path.slice(0, mid)), maxSolutions: 1, maxNodes: 300000, heuristic: true });
    if (r.timedOut) return null;
    if (r.solutions) lo = mid; else hi = mid;
  }
  return st.path.length - lo;
}
if (shard !== undefined) {
  const out = [];
  LEVELS.forEach(([set, i, lv], n) => {
    if (n % SHARDS !== +shard) return;
    const classic = set === 'classic', wins = {}, back = [];
    for (const plan of classic ? Object.keys(PLANS) : ['few']) {
      let w = 0;
      const rnd = createRng(`${plan}:${lv.id}`);
      for (let t = 0; t < N; t++) {
        const st = play(lv, plan, rnd);
        if (isComplete(lv, st)) w++;
        else if (classic && plan === 'few' && back.length < 40) back.push(backTo(lv, st));
      }
      wins[plan] = w;
    }
    const all = xsolve(lv, { maxSolutions: 2000, maxNodes: 3e6 }), row = { n, set, i, code: encodeLevel(lv), wins, back, solutions: all.solutions, exact: all.exact };
    if (classic) {
      const free = xsolve(lv, { maxSolutions: 2000, maxNodes: 3e6, ignore: new Set([GATE]) });
      row.free = free.solutions; row.freeExact = free.exact;
      row.nook = adjacency(lv).findIndex((a, c) => a.length === 1 && c !== lv.start);
    }
    out.push(row);
  });
  console.log(JSON.stringify(out));
  process.exit(0);
}
const parts = await Promise.all(Array.from({ length: SHARDS }, (_, s) => new Promise((ok, no) =>
  execFile(process.execPath, [import.meta.filename, repo, count, String(s)], { maxBuffer: 1 << 28 }, (e, o) => (e ? no(e) : ok(JSON.parse(o)))))));
const rows = parts.flat().sort((a, b) => a.n - b.n), cl = rows.filter((r) => r.set === 'classic');
const pct = (a, b) => +((a / b) * 100).toFixed(1), sum = (a) => a.reduce((x, y) => x + y, 0), med = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];
const backs = cl.flatMap((r) => r.back), ok = backs.filter((b) => b !== null).sort((a, b) => a - b);
const both = cl.filter((r) => r.exact && r.freeExact);
const stats = {
  engine: `web-game-portals:${execFileSync('git', ['-C', resolve(repo), 'log', '-1', '--format=%h', '--', 'src/core', 'src/levels'], { encoding: 'utf8' }).trim()}`,
  tries: N,
  plans: Object.fromEntries(Object.keys(PLANS).map((p) => [p, pct(sum(cl.map((r) => r.wins[p])), N * cl.length)])),
  back: { count: ok.length, unknown: backs.length - ok.length, median: med(ok), p75: ok[Math.floor(ok.length * 0.75)], p90: ok[Math.floor(ok.length * 0.9)], within3: pct(ok.filter((b) => b <= 3).length, ok.length) },
  unique: cl.filter((r) => r.exact && r.solutions === 1).length,
  upTo5: cl.filter((r) => r.exact && r.solutions <= 5).length,
  gates: { compared: both.length, medianRatio: +med(both.map((r) => r.free / r.solutions)).toFixed(1), matter: cl.filter((r) => r.free > r.solutions).length },
  nook: cl.filter((r) => r.nook >= 0).length,
  bands: [0, 1, 2, 3, 4, 5].map((b) => cl.slice(b * 30, b === 5 ? cl.length : b * 30 + 30)).map((b) => ({ from: b[0].i + 1, to: b.at(-1).i + 1, few: pct(sum(b.map((r) => r.wins.few)), N * b.length), all: pct(sum(b.map((r) => r.wins.all)), N * b.length) })),
  // [레벨 문자열(풀이 포함), 길 좁은 칸부터 갈 때 성공률 %]
  levels: Object.fromEntries(['classic', ...WORLDS.map((w) => w.id)].map((s) => [s, rows.filter((r) => r.set === s).map((r) => [r.code, pct(r.wins.few, N)])])),
};
writeFileSync(join(import.meta.dirname, '..', 'sites', 'colorstroke-stats.json'), JSON.stringify(stats).replace(/"levels":|\],\[/g, (m) => (m === '],[' ? '],\n[' : '\n' + m)) + '\n');
const { levels, ...show } = stats;
console.log(JSON.stringify(show, null, 1));
for (const [s, l] of Object.entries(levels)) if (s !== 'classic') console.log(s, l.map((x) => x[1]).join(' '));
console.log('어려운 클래식', levels.classic.map((x, i) => [x[1], i + 1]).sort((a, b) => a[0] - b[0]).slice(0, 12).map((x) => x[1] + ':' + x[0]).join(' '));
