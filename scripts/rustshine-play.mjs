// Rust & Shine을 게임 코드로 대신 플레이하는 봇. rustshine-stats.mjs가 쓴다.
import { join, resolve } from 'node:path';

export async function loadGame(repo) {
  const src = (p) => import(join(resolve(repo), 'src/core', p));
  const names = ['economy', 'game', 'hazards', 'items', 'finds', 'places', 'race', 'assist', 'orders', 'shapes', 'rng'];
  return Object.assign({}, ...(await Promise.all(names.map((n) => src(`${n}.ts`)))));
}
const box = (m) => {
  let x0 = m.size, y0 = m.size, x1 = 0, y1 = 0;
  for (let i = 0; i < m.size * m.size; i++) if (m.inside[i]) {
    const x = i % m.size, y = Math.floor(i / m.size);
    if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
  }
  return { x0, y0, x1: x1 + 1, y1: y1 + 1 };
};
/**
 * 가로로 오가며 문지르고, 벌레·물방울·번지는 녹은 먼저 쫓고, 도는 부품은 가만히 누르고, 보석 위에서는 천천히, 기름은 닦는다.
 * o: { seconds, speed(칸/초), active(10초 중 문지르는 비율), weights(업그레이드별 값 배수, 작을수록 먼저 산다), items(아이템 쓰는 함수), onSecond, save }
 */
export function play(G, o) {
  const game = new G.Game(o.save ?? null, o.listener ?? {}, { seed: o.seed ?? 'howto', now: () => new Date(2026, 11, 25, 12) });
  const dt = 1 / 60, w = o.weights;
  let mask = null, b, x, y, dir = 1, ydir = 1;
  for (let s = 1; s <= o.seconds * 60; s++) {
    if (game.mask !== mask) { mask = game.mask; b = box(mask); x = b.x0; y = b.y0; }
    if ((s * dt) % 10 < 10 * o.active && game.phase === 'play') {
      let v = o.speed, goal = null;
      const live = game.hazards.list.filter((h) => h.state !== 'done');
      if (live.length) {
        goal = live.find((h) => h.id === 'spinner') ?? live.find((h) => h.id === 'bug' || (h.id === 'drip' && h.state === 'warn') || h.id === 'creep');
        if (live.some((h) => h.id === 'gem' && Math.hypot(h.x - x, h.y - y) < h.r + game.radius)) v = Math.min(v, 70);
      }
      if (game.padOil > 0.5) game.wipePad();
      const ax = x, ay = y;
      if (goal) {
        const d = Math.hypot(goal.x - x, goal.y - y);
        if (d > 1.5) { x += ((goal.x - x) / d) * Math.min(d, v * dt); y += ((goal.y - y) / d) * Math.min(d, v * dt); }
        else if (goal.id !== 'spinner') { x += dir * 1.6; dir = -dir; }
      } else {
        x += dir * v * dt;
        if (x > b.x1 || x < b.x0) {
          x = Math.max(b.x0, Math.min(b.x1, x)); dir = -dir; y += ydir * game.radius * 1.4;
          if (y > b.y1 || y < b.y0) { y = Math.max(b.y0, Math.min(b.y1, y)); ydir = -ydir; }
        }
      }
      game.setPad(x, y, true); game.handScrub(ax, ay, x, y);
    } else game.setPad(x, y, false);
    game.tick(dt);
    o.items?.(game);
    if (w) for (;;) {
      // 값에 배수를 곱해 가장 싼 것을 정하고, 그것을 살 돈이 모일 때까지 기다린다
      let best = null, bv = Infinity;
      for (const id of G.UPGRADE_IDS) if (!game.isMaxed(id)) { const c = game.cost(id) * (w[id] ?? 1); if (c < bv) { bv = c; best = id; } }
      if (!best || !game.buy(best)) break;
    }
    if (s % 60 === 0) o.onSecond?.(game, s / 60);
  }
  return game;
}
export const PLAYERS = [110, 150, 190].flatMap((speed) => [0.6, 0.85].map((active) => ({ speed, active })));
