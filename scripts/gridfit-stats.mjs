// Gridfit 공략 쪽에 쓰는 수치를 게임 엔진으로 다시 재서 sites/gridfit-stats.json 에 적는다. 끝없는 모드(8×8), 다시 기회 없이.
//   node scripts/gridfit-stats.mjs <game-templates 폴더> [판 수]
// 같은 번호의 판은 어느 작전이나 같은 시드로 시작한다. 작전마다 따로 프로세스를 띄워 함께 돌린다.
import { execFile, execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const [repo, count = '2000', only] = process.argv.slice(2);
if (!repo) { console.error('사용법: node scripts/gridfit-stats.mjs <game-templates 폴더> [판 수]'); process.exit(1); }
const core = join(resolve(repo), 'templates/block-puzzle/src/core');
const { BlockPuzzleGame } = await import(join(core, 'game.js'));
const { legalMoves, rateMove } = await import(join(core, 'bot.js'));
const { createRng } = await import(join(core, 'rng.js'));
const { canPlace, countFilled } = await import(join(core, 'board.js'));
const N = Number(count), CAP = 30000;

const lines = (g, m) => { const l = g.preview(m.index, m.row, m.col); return l.rows.length + l.cols.length; };
/** 놓는 조각이 벽이나 이미 놓인 블록과 맞닿는 변의 수 */
function touch(g, m) {
  const n = g.size, s = g.shapeOf(m.index), own = new Set(s.cells.map(([r, c]) => (m.row + r) * n + m.col + c));
  let k = 0;
  for (const [dr, dc] of s.cells) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const r = m.row + dr + a, c = m.col + dc + b;
    if (r < 0 || c < 0 || r >= n || c >= n || (!own.has(r * n + c) && g.board.cells[r * n + c] !== 0)) k++;
  }
  return k;
}
const o3 = { cells: [0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => [r, c])) };
/** 두고 난 뒤 3×3 조각이 들어갈 자리가 남는지 */
function keeps3(g, m) {
  const t = Object.assign(Object.create(BlockPuzzleGame.prototype), g, { tray: g.tray.slice(), rng: createRng(1), refill() { this.tray = [null]; } });
  t.place(m.index, m.row, m.col);
  for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) if (canPlace(t.board, o3, r, c)) return true;
  return false;
}
const PLANS = {
  random: () => 0,
  clear: (g, m) => lines(g, m),
  touch: (g, m) => touch(g, m),
  keep3: (g, m) => (keeps3(g, m) ? 1 : 0),
  big: (g, m) => g.shapeOf(m.index).cells.length,
  mix: (g, m) => lines(g, m) * 100 + (keeps3(g, m) ? 30 : 0) + touch(g, m),
  // mix와 같지만 한 줄짜리는 콤보가 끊기기 직전에만 지우고 두 줄 이상을 노린다
  wait: (g, m) => { const l = lines(g, m); return (l === 1 ? (g.miss >= 2 ? 100 : -100) : l * 100) + (keeps3(g, m) ? 30 : 0) + touch(g, m); },
  bot: (g, m) => rateMove(g, m),
};
function run(plan) {
  const scores = [], moves = [], end = {}, multi = [0, 0, 0, 0, 0, 0, 0];
  let combo = 0, fill = 0, capped = 0, left3 = 0, pts = { cell: 0, line: 0, bonus: 0, combo: 0 };
  for (let i = 0; i < N; i++) {
    const g = new BlockPuzzleGame({ seed: 1000 + i * 77, maxRevives: 0 }), rnd = createRng(i ^ 0x5555);
    while (!g.over && g.moves < CAP) {
      let best = null, bv = -Infinity;
      for (const m of legalMoves(g)) { const v = PLANS[plan](g, m) + rnd.next() * 0.01; if (v > bv) { bv = v; best = m; } }
      const cells = g.shapeOf(best.index).cells.length, r = g.place(best.index, best.row, best.col), k = r.cleared.rows.length + r.cleared.cols.length;
      multi[Math.min(6, k)]++;
      combo = Math.max(combo, r.combo);
      pts.cell += cells; pts.line += k * 10; pts.bonus += r.bonusPoints; pts.combo += r.comboPoints;
    }
    if (g.moves >= CAP) capped++;
    fill += countFilled(g.board);
    if (g.tray.some((p) => p && g.shapes[p.shape].id === 'o3')) left3++;
    for (const p of g.tray) if (p) end[g.shapes[p.shape].id] = (end[g.shapes[p.shape].id] ?? 0) + 1;
    scores.push(g.score); moves.push(g.moves);
  }
  const avg = (a) => a.reduce((x, y) => x + y, 0) / a.length, med = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];
  const total = Object.values(pts).reduce((a, b) => a + b);
  return { avg: +avg(scores).toFixed(1), median: med(scores), moves: med(moves), fill: +(fill / N).toFixed(1), combo, capped, multi, end, left3: +((left3 / N) * 100).toFixed(1),
    share: Object.fromEntries(Object.entries(pts).map(([k, v]) => [k, +((v / total) * 100).toFixed(1)])) };
}
/** 여정: 초보 봇(다시 기회 1번, 숨은 도움·도구 없이)이 단계마다 실패한 비율(%) */
async function journey() {
  const { JourneyGame } = await import(join(core, 'journey.js'));
  const { DEFAULT_STAGES } = await import(join(core, 'stages.js'));
  const { beginnerMove } = await import(join(core, 'bot.js'));
  const T = Math.max(40, Math.round(N / 4));
  return { tries: T, fail: DEFAULT_STAGES.map((stage) => {
    let lost = 0;
    for (let k = 0; k < T; k++) {
      const g = new JourneyGame({ stage, assist: 0, seed: 5000 + k * 91, colors: 7, maxRevives: 1 }), rng = createRng((5000 + k * 91) ^ 0x5555);
      while (!g.won && g.moves < 400) {
        if (g.over) { if (!g.canRevive()) break; g.revive(); continue; }
        const m = beginnerMove(g, rng);
        if (!m) break;
        g.place(m.index, m.row, m.col);
      }
      if (!g.won) lost++;
    }
    return +((lost / T) * 100).toFixed(1);
  }) };
}
if (only === 'journey') { console.log(JSON.stringify(await journey())); process.exit(0); }
if (only) { console.log(JSON.stringify(run(only))); process.exit(0); }
const plans = Object.fromEntries(await Promise.all([...Object.keys(PLANS), 'journey'].map((p) => new Promise((ok, no) => execFile(process.execPath, [import.meta.filename, repo, count, p], { maxBuffer: 1e8 }, (e, o) => (e ? no(e) : ok([p, JSON.parse(o)])))))));
const trip = plans.journey;
delete plans.journey;
const engine = 'game-templates:' + execFileSync('git', ['-C', resolve(repo), 'log', '-1', '--format=%h', '--', 'templates/block-puzzle/src/core'], { encoding: 'utf8' }).trim();
writeFileSync(join(import.meta.dirname, '..', 'sites', 'gridfit-stats.json'), JSON.stringify({ engine, games: N, plans, journey: trip }, null, 1) + '\n');
console.log(engine, N, Object.entries(plans).map(([k, v]) => `${k} 평균 ${v.avg} 가운데 ${v.median} 수 ${v.moves}`).join('\n'));
