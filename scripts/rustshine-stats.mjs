// Rust & Shine 공략 쪽에 쓰는 수치를 게임 코드로 다시 재서 sites/rustshine-stats.json 에 적는다. 약 1분.
//   node scripts/rustshine-stats.mjs <rust-shine 폴더>
import { execFile, execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { loadGame, play, PLAYERS } from './rustshine-play.mjs';

const [repo, shard] = process.argv.slice(2);
if (!repo) { console.error('사용법: node scripts/rustshine-stats.mjs <rust-shine 폴더>'); process.exit(1); }
const G = await loadGame(repo);
const SHARDS = 9, SEEDS = ['a', 'b'], MARKS = [600, 1200, 1800], WINDOW = 240;
/** 값에 곱하는 배수. 작을수록 먼저 산다 */
const PLANS = { rule: { power: 0.5, value: 0.5 }, cheap: {}, pad: { size: 0.1, power: 0.1, polisher: 0.5 }, polisher: { polisher: 0.25 } };
/** 추천 순서로 사면서, 11번째 물건부터 물건마다 하나씩 사서 쓰는 아이템 */
const USE = { loupe: ['loupe'], four: ['loupe', 'wax', 'deep', 'wide'] };
for (const k of Object.keys(USE)) PLANS[k] = PLANS.rule;
const useEach = (ids) => { let at = -1, done; return (g) => {
  if (g.objectIndex < 10 || g.isDaily || g.phase !== 'play') return;
  if (at !== g.objectIndex) { at = g.objectIndex; done = new Set(); }
  for (const id of ids) if (!done.has(id) && (g.inventory[id] > 0 || g.buyItem(id)) && g.useItem(id)) done.add(id);
}; };
const heavy = (q) => +(q.plan === 'rule' && q.seed === 'a');
const runs = Object.keys(PLANS).flatMap((plan) => PLAYERS.flatMap((p) => SEEDS.map((seed) => ({ plan, p, seed })))).sort((a, b) => heavy(b) - heavy(a));

if (shard !== undefined) {
  const out = { plans: [], items: [], auto: [], idle: [] };
  {
    const { plan, p, seed } = runs[+shard];
    const money = [], objects = [], saves = new Map(), rates = new Map();
    let at30 = null;
    const use = USE[plan] && useEach(USE[plan]);
    play(G, { ...p, seed, seconds: 2400, weights: PLANS[plan], items: (g) => {
      use?.(g);
      if (plan === 'rule' && seed === 'a' && g.phase === 'enter' && g.stage === 0 && !g.isDaily && !saves.has(g.objectIndex)) saves.set(g.objectIndex, g.toSave());
    }, onSecond: (g, s) => {
      if (MARKS.includes(s)) { money.push(g.total); objects.push(g.objectIndex); }
      if (at30 === null && g.objectIndex >= 30) at30 = s;
      if (plan !== 'rule' || g.isDaily) return;
      if (g.levels.polisher > 0 && g.objectIndex >= 5 && g.objectIndex < 30) {
        const r = rates.get(g.objectIndex) ?? rates.set(g.objectIndex, []).get(g.objectIndex);
        r.push([g.phase === 'sold' ? 5 : Math.min(4, Math.floor(g.mask.cleanRatio * 5)), g.autoRate]);
      }
    } });
    out.plans.push({ plan, money, objects, at30 });
    for (const r of rates.values()) {
      const mean = r.reduce((a, b) => a + b[1], 0) / r.length;
      if (mean > 0) for (const [b, v] of r) out.auto.push([b, v / mean]);
    }
    if (plan === 'rule' && seed === 'a') for (const [i, save] of saves) {
      if (i < 5 || i >= 30) continue;
      const run = (id, active = p.active) => {
        let used = false;
        const s = { ...save, inventory: { ...save.inventory, [id]: 1 } };
        return play(G, { ...p, active, seed: 'x', seconds: WINDOW, save: s, items: (g) => {
          if (used || !id || g.phase !== 'play') return;
          used = g.useItem(id, { x: g.mask.size / 2, y: g.mask.size / 2 });
        } }).total - save.total;
      };
      const base = run(null), tier = Math.floor(i / 2);
      out.idle.push([i, run(null, 0) / base]);
      for (const id of G.ITEM_IDS) out.items.push([id, i, (run(id) - base) / G.itemPrice(id, tier)]);
    }
  }
  process.stdout.write(JSON.stringify(out), () => process.exit(0));
  await new Promise(() => {});
}
const parts = [];
let next = 0;
const one = (s) => new Promise((ok, no) =>
  execFile(process.execPath, [import.meta.filename, repo, String(s)], { maxBuffer: 1 << 28 }, (e, o) => (e ? no(e) : ok(JSON.parse(o)))));
await Promise.all(Array.from({ length: SHARDS }, async () => { while (next < runs.length) { const s = next++; parts[s] = await one(s); } }));
const all = (k) => parts.flatMap((p) => p[k]);
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length, geo = (a) => Math.exp(mean(a.map(Math.log)));
const med = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)], r = (v, d = 1) => +v.toFixed(d);
const stats = {
  engine: `rust-shine:${execFileSync('git', ['-C', resolve(repo), 'log', '-1', '--format=%h', '--', 'src/core'], { encoding: 'utf8' }).trim()}`,
  runs: PLAYERS.length * SEEDS.length,
  plans: Object.fromEntries(Object.keys(PLANS).map((plan) => {
    const x = all('plans').filter((q) => q.plan === plan);
    return [plan, { money: MARKS.map((_, i) => Math.round(geo(x.map((q) => q.money[i])))), objects: MARKS.map((_, i) => r(mean(x.map((q) => q.objects[i])))), at30: r(med(x.map((q) => q.at30 ?? 9999)) / 60), won: 0 }];
  })),
  // 물건 6~15번, 16~30번에서 하나를 바로 썼을 때 4분 동안 더 번 돈 ÷ 아이템 값
  items: Object.fromEntries(G.ITEM_IDS.map((id) => [id, [[5, 14], [15, 29]].map(([a, b]) => r(med(all('items').filter((q) => q[0] === id && q[1] >= a && q[1] <= b).map((q) => q[2]))))])),
  // 물건이 닦인 정도(0~20%, …, 80%~, 팔린 뒤)별 자동 연마기 평균 수입. 그 물건 평균이 1
  auto: [0, 1, 2, 3, 4, 5].map((b) => r(mean(all('auto').filter((q) => q[0] === b).map((q) => q[1])), 2)),
  idle: r(100 * med(all('idle').filter((q) => q[0] >= 15).map((q) => q[1])), 0),
  rare: Array.from({ length: 90 }, (_, i) => i).filter(G.isRareIndex).map((i) => i + 1),
  objects: Array.from({ length: 30 }, (_, i) => { const s = G.objectSpec(i); return { name: s.shape.name, kind: s.shape.kind, size: s.shape.size, layers: s.layers, hazards: G.hazardPlan(i).map((e) => [e.id, e.n]), find: G.FINDS.find((f) => f.from === i)?.id ?? null }; }),
};
for (const [plan, v] of Object.entries(stats.plans)) {
  // 같은 사람·같은 난수끼리 견줘 추천 규칙이 30분에 더 많이 번 횟수
  const by = (n) => new Map(runs.flatMap((q, k) => (q.plan === n ? [[`${q.p.speed}/${q.p.active}/${q.seed}`, parts[k].plans[0].money[2]]] : [])));
  const a = by('rule'), b = by(plan);
  v.won = [...a].filter(([k, m]) => m > b.get(k)).length;
}
writeFileSync(join(import.meta.dirname, '..', 'sites', 'rustshine-stats.json'), JSON.stringify(stats).replace(/("(?:plans|items|auto|idle|rare|objects)":|\{"name")/g, '\n$1') + '\n');
console.log(JSON.stringify({ ...stats, objects: stats.objects.length }, null, 1).replace(/\n\s+(?=[\d\]])/g, ' '));
