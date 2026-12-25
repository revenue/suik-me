// 모험 길 공략 쪽에 쓰는 수치를 겜토리 엔진으로 다시 재서 sites/adventure-stats.json 에 적는다. 함정 칸은 켠 기본 설정, 연패 도움은 끔.
//   node scripts/adventure-stats.mjs <boardgame-world 폴더> [판 수]
// 단계를 나눠 프로세스 여러 개로 함께 돌린다. 상대는 그 단계의 AI(실력·성격·아이템) 그대로다.
import { execFile } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { join, resolve } from 'node:path';
import { promisify } from 'node:util';

const [repo, count = '1000', only] = process.argv.slice(2);
if (!repo) { console.error('사용법: node scripts/adventure-stats.mjs <boardgame-world 폴더> [판 수]'); process.exit(1); }
const at = (p) => import(join(resolve(repo), 'src', p));
const [A, AI, { STAGES, ITEMS }, { createRng }] = await Promise.all([at('games/adventure/engine.ts'), at('games/adventure/ai.ts'), at('games/adventure/stages.ts'), at('core/rng.ts')]);
const N = Number(count);
const BAD = new Set(['gust', 'snare', 'patrol', 'flood']);

/** 그 칸이 상대가 값 하나로 닿는 자리인가 (주사위 1~6, 윷은 자주 나오는 도·개·걸) */
function danger(g, p, n) {
  if (!A.onBoard(n)) return false;
  const o = A.opp(p), top = g.stage.thrower === 'dice' ? 6 : 3;
  return g.pos[o].some((q, j) => {
    if (q === A.DONE || (A.onBoard(q) && g.stuck[o][j])) return false;
    for (let v = 1; v <= top; v++) { const w = A.walk(g, q, v, false); if (w && !w.done && w.path.at(-1) === n) return true; }
    return false;
  });
}
/** 수 하나의 성질. 복사본에서 두어 본다 (함정은 뽑지 않는다) */
function traits(g, m) {
  const p = g.current, from = g.pos[p][m.i], c = AI.clone(g), seen = c.log.length;
  AI_play(c, m);
  const ev = c.log.slice(seen);
  return {
    win: c.phase === 'over',
    catch: ev.some((e) => e.t === 'capture' && e.p === p),
    bad: !m.free && (ev.some((e) => e.t === 'stuck' || (e.t === 'slide' && e.p === p && BAD.has(e.why))) || g.traps.includes(m.to)),
    stack: ev.some((e) => e.t === 'stack'),
    short: !m.free && m.to >= 0 && m.to !== A.DONE && g.board.nodes[m.to].alt != null,
    gift: !m.free && m.to !== A.DONE && g.cells[m.to].kind === 'gift' && !g.giftBack.has(m.to),
    start: from === A.HOME,
    left: from === A.HOME ? 999 : g.board.dist[from],
    danger: !m.free && danger(c, p, c.pos[p][m.i]),
    escape: from !== A.HOME && danger(g, p, from),
  };
}
const AI_play = (g, m) => A.play(g, m.k, m.i);
/** 작전: 점수가 가장 큰 수를 고르고 같으면 무작위 */
export const PLANS = {
  order: (f) => (f.catch ? 100 : 0) - (f.bad ? 30 : 0) + (f.stack ? 20 : 0) + (f.short ? 10 : 0) + (f.escape ? 5 : 0),
  star: (f) => (f.catch ? 100 : 0) - (f.bad ? 30 : 0) + (f.escape ? 20 : 0) - (f.danger ? 15 : 0) + (f.short ? 10 : 0) + (f.stack ? 5 : 0),
  catch: (f) => (f.catch ? 1 : 0),
  stack: (f) => (f.stack ? 1 : 0),
  short: (f) => (f.short ? 1 : 0),
  safe: (f) => (f.danger ? 0 : 1) + (f.escape ? 1 : 0),
  avoid: (f) => (f.bad ? 0 : 1),
  fresh: (f) => (f.start ? 1 : 0),
  lead: (f) => -f.left,
  gift: (f) => (f.gift ? 1 : 0),
  random: () => 0,
};
function pick(g, plan, rnd) {
  const ms = A.legal(g);
  // 안개로 가려진 값은 사람도 모른다: 아무거나 고른다
  if (ms.some((m) => g.vals[m.k].veiled)) return ms[Math.floor(rnd() * ms.length)];
  let best = null, bv = -Infinity;
  for (const m of ms) {
    const f = traits(g, m), v = (f.win ? 1e6 : PLANS[plan](f)) + rnd() * 0.01;
    if (v > bv) { bv = v; best = m; }
  }
  return best;
}
/** 한 판. plan이 'ai'면 사람 자리도 게임의 AI(실력 1)가 둔다 */
function game(stage, seed, plan, items) {
  const g = A.newGame(stage, seed), rnd = createRng(seed + ':me'), foe = createRng(seed + ':foe');
  for (let n = 0; g.phase !== 'over'; n++) {
    if (n > 4000) throw new Error('끝나지 않는 판 ' + stage.id + ' ' + seed);
    if (g.current === 1) AI.step(g, stage.skill, foe);
    else if (g.phase === 'throw') A.throwIt(g);
    else {
      const it = items ? AI.pickItem(g, 1, rnd) : null;
      if (it) A.useItem(g, it.item, it);
      else if (plan === 'ai') { const m = AI.choose(g, 1, rnd); A.play(g, m.k, m.i); }
      else AI_play(g, pick(g, plan, rnd));
    }
  }
  return g;
}
/** 승률(%), 이긴 판 가운데 별 3개 비율(%), 내 차례 수 */
function rate(stage, plan, items = true, n = N) {
  let w = 0, s3 = 0, turns = 0, cap = 0, block = 0;
  for (let i = 0; i < n; i++) {
    const g = game(stage, `howto:${stage.id}:${i}`, plan, items);
    turns += g.turns[0] + (g.winner === 0 ? 1 : 0);
    if (g.winner !== 0) continue;
    w++;
    if (A.starsOf(g) === 3) s3++;
    if (g.captured[0] > 1) cap++;
    if (g.pos[1].filter((q) => q === A.DONE).length * 2 > stage.rivalPieces) block++;
  }
  return { win: (w / n) * 100, three: (s3 / n) * 100, missCatch: (cap / n) * 100, missBlock: (block / n) * 100, turns: turns / n };
}

if (only) {
  const s = STAGES[only - 1], out = { plans: {}, items: {} };
  for (const k of ['ai', ...Object.keys(PLANS)]) out.plans[k] = rate(s, k);
  out.noItem = rate(s, 'order', false).win;
  // 아이템 하나의 값어치: 보따리를 비우고 시작 아이템만 바꿔 비교 (상대도 보따리를 못 쓴다)
  const bare = { ...s, start: [], pool: [] };
  out.bare = rate(bare, 'order').win;
  for (const it of ITEMS) out.items[it] = rate({ ...bare, start: [it] }, 'order').win;
  console.log(JSON.stringify(out));
} else {
  const run = promisify(execFile), res = [], todo = STAGES.map((s) => s.id);
  await Promise.all(Array.from({ length: Math.max(1, availableParallelism() - 2) }, async () => {
    for (let id; (id = todo.shift());) res[id - 1] = JSON.parse((await run(process.execPath, [import.meta.filename, repo, String(N), String(id)], { maxBuffer: 1e7 })).stdout);
  }));
  const r1 = (v) => Math.round(v * 10) / 10, mean = (f) => r1(res.reduce((a, r) => a + f(r), 0) / res.length);
  const plans = Object.fromEntries(Object.keys(res[0].plans).map((k) => [k, { win: mean((r) => r.plans[k].win), three: mean((r) => r.plans[k].three), missCatch: mean((r) => r.plans[k].missCatch), missBlock: mean((r) => r.plans[k].missBlock) }]));
  const items = Object.fromEntries(ITEMS.map((it) => [it, mean((r) => r.items[it] - r.bare)]));
  // 판 그림: [본길 칸 수, 칸마다 x·y, 지름길마다 [시작 칸, 끝 칸, 사이 칸들], 도착 자리]
  const boards = {};
  for (const s of STAGES) { const b = A.newGame(s, 'x').board; boards[`${s.shape}-${s.size}`] = [b.len, b.nodes.map((n) => [n.x, n.y]), b.cuts.map((c) => [c.from, c.to, c.nodes]), [b.goal.x, b.goal.y]]; }
  const stages = STAGES.map((s, i) => {
    const g = A.newGame(s, 'x'), p = res[i].plans;
    return { id: s.id, theme: s.theme, rival: s.rival, thrower: s.thrower, pieces: s.pieces, rivalPieces: s.rivalPieces, len: g.board.len, myHead: s.myHead, rivalHead: s.rivalHead, hazards: s.hazards, board: `${s.shape}-${s.size}`, cells: g.cells.flatMap((c, n) => (c.kind === 'plain' ? [] : [[n, c.kind]])), traps: g.traps, bridges: g.board.cuts.flatMap((c, k) => (A.isBridge(g, k) ? [k] : [])), patrol: g.patrol ? [g.patrol.a, g.patrol.b] : null, start: s.start, intro: s.intro ?? '', boss: !!s.boss, order: r1(p.order.win), random: r1(p.random.win), three: r1(p.order.three), turns: r1(p.order.turns),
      star: r1(p.star.three),
      best: Object.fromEntries(Object.entries(p).map(([k, v]) => [k, r1(v.win)])) };
  });
  writeFileSync(join(import.meta.dirname, '..', 'sites', 'adventure-stats.json'), JSON.stringify({ games: N, plans, boards, noItem: mean((r) => r.noItem), bare: mean((r) => r.bare), items, stages }) + '\n');
  console.log(plans, 'noItem', mean((r) => r.noItem), 'bare', mean((r) => r.bare), items);
  console.table(stages.map((s) => ({ id: s.id, ...s.best, three: s.three, turns: s.turns })));
}
