// 윷놀이 공략 쪽에 쓰는 수치를 겜토리 엔진으로 다시 재서 sites/yut-stats.json 에 적는다. 함정 칸은 끄고 빽도는 켠 2인전.
//   node scripts/yut-stats.mjs <boardgame-world 폴더> [판 수]
// 작전마다 따로 프로세스를 띄워 함께 돌린다.
import { execFile, execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const [repo, count = '40000', only] = process.argv.slice(2);
if (!repo) { console.error('사용법: node scripts/yut-stats.mjs <boardgame-world 폴더> [판 수]'); process.exit(1); }
const Y = await import(join(resolve(repo), 'src/games/yut/engine.ts'));
const { createRng } = await import(join(resolve(repo), 'src/core/rng.ts'));
const N = Number(count);
const left = (q) => (q.idx === Y.DONE ? 0 : q.idx === Y.HOME ? 21 : Y.ROUTES[q.r].length - 1 - q.idx);

/** 수 하나의 성질 */
function traits(g, m) {
  const p = g.current, mine = g.pieces[p], pc = mine[m.i], start = pc.idx === Y.HOME;
  const group = start ? [m.i] : Y.stackOf(g, p, m.i);
  const at = (q) => m.node && Y.nodeOf(q) === m.node;
  const after = m.to.idx === Y.DONE ? 0 : Y.ROUTES[m.to.r].length - 1 - m.to.idx;
  return {
    start, left: left(pc),
    catch: g.pieces[1 - p].some(at),
    stack: mine.some((q, j) => !group.includes(j) && at(q)),
    short: m.to.idx !== Y.DONE && left(pc) - after > Y.VAL[m.res] && Y.VAL[m.res] > 0,
  };
}
/** 작전: 이 기준으로 가장 나은 수를 고르고, 같으면 무작위 */
const PLANS = {
  mix: (f) => (f.catch ? 100 : 0) + (f.short ? 10 : 0) + (f.stack ? 1 : 0),
  catch: (f) => (f.catch ? 1 : 0),
  stack: (f) => (f.stack ? 1 : 0),
  fresh: (f) => (f.start ? 1 : 0),
  short: (f) => (f.short ? 1 : 0),
  lead: (f) => -f.left,
  random: () => 0,
};
function pick(g, plan, rnd) {
  let best = null, bv = -Infinity;
  for (const m of Y.legalMoves(g)) { const v = PLANS[plan](traits(g, m)) + rnd() * 0.01; if (v > bv) { bv = v; best = m; } }
  return best;
}
/** 작전 plan이 무작위 상대를 이긴 비율(%). 먼저 던지는 쪽은 번갈아 */
function winRate(plan) {
  let w = 0;
  for (let i = 0; i < N; i++) {
    const g = Y.newGame({ seed: 'c' + i, traps: false }), rnd = createRng('n' + i), me = i % 2;
    while (g.phase !== 'over') {
      if (g.phase === 'throw') Y.throwSticks(g);
      else { const m = pick(g, g.current === me ? plan : 'random', rnd); Y.move(g, m.k, m.i); }
    }
    if (g.winner === me) w++;
  }
  return (w / N) * 100;
}
/** 어려움 AI끼리 */
function aiGames() {
  let turns = 0, first = 0, throws = 0, caught = 0;
  for (let i = 0; i < N; i++) {
    const g = Y.newGame({ seed: 'h' + i, traps: false }), rnd = createRng('n' + i);
    while (g.phase !== 'over') Y.aiStep(g, 'hard', rnd);
    turns += (g.turnNo[0] + g.turnNo[1]) / 2; first += g.winner === 0;
    for (const e of g.log) { if (e.t === 'throw') throws++; if (e.t === 'move' && e.capture) caught++; }
  }
  return { turns: turns / N, first: (first / N) * 100, throws: throws / N, caught: caught / N };
}
/** 말 하나만 혼자 갈 때: 나기까지 평균 던지는 횟수, 모서리에 멈출 확률 (반복법) */
function alone() {
  const key = (q) => q.r + ':' + q.idx, home = { r: 0, idx: Y.HOME }, all = new Map([[key(home), home]]), todo = [home];
  while (todo.length) { const q = todo.pop(); for (const r of Object.keys(Y.PROB)) { const t = Y.target(q, r); if (t && t.idx !== Y.DONE && !all.has(key(t))) { all.set(key(t), t); todo.push(t); } } }
  const solve = (cost, end) => {
    let v = new Map([...all.keys()].map((k) => [k, 0]));
    for (let n = 0; n < 2000; n++) v = new Map([...all].map(([k, q]) => {
      if (end && end(q)) return [k, 1];
      let s = cost;
      for (const [r, p] of Object.entries(Y.PROB)) { const t = Y.target(q, r); s += p * (!t ? v.get(k) : t.idx === Y.DONE ? 0 : v.get(key(t))); }
      return [k, s];
    }));
    return v;
  };
  const e = solve(1), hit = (node) => solve(0, (q) => Y.nodeOf(q) === node).get('0:-1') * 100;
  return { throws: { start: e.get('0:-1'), mo: e.get('1:4'), dwit: e.get('2:9'), bang: e.get('3:7'), jji: e.get('0:14') }, hit: { mo: hit('o5'), dwit: hit('o10'), bang: hit('X') } };
}

if (only) console.log(JSON.stringify(only === 'ai' ? aiGames() : only === 'alone' ? alone() : winRate(only)));
else {
  const jobs = ['ai', 'alone', ...Object.keys(PLANS)];
  const res = await Promise.all(jobs.map((j) => new Promise((ok, no) => execFile(process.execPath, [import.meta.filename, repo, count, j], (e, o) => (e ? no(e) : ok(JSON.parse(o)))))));
  const by = Object.fromEntries(jobs.map((j, i) => [j, res[i]]));
  const { ai, alone: solo, ...plans } = by;
  const commit = execFileSync('git', ['-C', repo, 'rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim();
  const out = { engine: 'boardgame-world:' + commit, games: N, ai, solo, plans };
  writeFileSync(join(import.meta.dirname, '..', 'sites', 'yut-stats.json'), JSON.stringify(out, (_, v) => (typeof v === 'number' ? Math.round(v * 1e4) / 1e4 : v), 2) + '\n');
  console.log(JSON.stringify(out, null, 1));
}
