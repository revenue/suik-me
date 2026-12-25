// Rust & Shine 공략 쪽이 게임 코드와 같은지. 게임 위치: RUST_REPO(기본 ../rust-shine)
//   node --test tests/rustshine-howto.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import test from 'node:test';
import { loadGame } from '../scripts/rustshine-play.mjs';
import { HAZARDS, howtoRustshine, ITEMS, PLACES } from '../sites/howto-rustshine.mjs';
import { money, nextBuys, UPGRADES } from '../sites/rustshine-plan.mjs';

const repo = resolve(process.env.RUST_REPO ?? join(import.meta.dirname, '..', '..', 'rust-shine'));
const G = await loadGame(repo), { formatCoins } = await import(join(repo, 'src/core/format.ts'));
const ST = JSON.parse(readFileSync(join(import.meta.dirname, '..', 'sites', 'rustshine-stats.json'), 'utf8'));

test('업그레이드 이름·값·끝 단계와 돈 표기가 게임과 같다', () => {
  assert.deepEqual(UPGRADES.map((u) => u[0]), [...G.UPGRADE_IDS]);
  for (const [id, name, , base, growth, max] of UPGRADES) {
    const g = G.UPGRADES[id];
    assert.deepEqual([name, base, growth, max], [g.name, g.base, g.growth, g.max]);
  }
  for (const [i, lv, cost] of nextBuys(UPGRADES, [0, 0, 0, 0, 0], 999)) {
    assert.equal(cost, G.upgradeCost(UPGRADES[i][0], lv - 1));
    assert.equal(money(cost), '$' + formatCoins(cost));
  }
  assert.equal(nextBuys(UPGRADES, [0, 0, 0, 0, 0], 999).length, UPGRADES.reduce((a, u) => a + u[5], 0));
  assert.deepEqual(nextBuys(UPGRADES, UPGRADES.map((u) => u[5]), 3), []);
});
test('추천 순서가 잰 작전과 같다', () => {
  const src = readFileSync(join(import.meta.dirname, '..', 'scripts', 'rustshine-stats.mjs'), 'utf8');
  const rule = Function(`return ${/rule: (\{[^}]*\})/.exec(src)[1]}`)();
  for (const u of UPGRADES) assert.equal(u[6], rule[u[0]] ?? 1);
});
test('물건 30개·장소·방해·희귀품 자리가 게임과 같다', () => {
  assert.equal(PLACES.flatMap((p) => p[2]).length, 30);
  PLACES.forEach((p, i) => assert.equal(p[1], G.PLACES[i].name));
  ST.objects.forEach((o, i) => {
    const s = G.objectSpec(i);
    assert.deepEqual([o.name, o.kind, o.size, o.hazards], [s.shape.name, s.shape.kind, s.shape.size, G.hazardPlan(i).map((e) => [e.id, e.n])]);
  });
  assert.deepEqual(HAZARDS.map((h) => [h[0], h[2]]), G.HAZARDS.map((h) => [h.id, h.name]));
  for (const h of G.HAZARDS) assert.equal(ST.objects.findIndex((o) => o.hazards.some((e) => e[0] === h.id)), h.from);
  assert.deepEqual(ST.rare, Array.from({ length: 90 }, (_, i) => i).filter(G.isRareIndex).map((i) => i + 1));
});
test('글에 적은 규칙의 숫자가 게임과 같다', () => {
  assert.deepEqual([G.COMBO.gap, G.COMBO.rampSeconds, G.COMBO.maxMul], [0.7, 10, 1.5]);
  assert.deepEqual([G.DAILY.unlockAfter, G.DAILY.valueMul, G.streakMultiplier(2), G.streakMultiplier(11), G.streakMultiplier(30)], [3, 3, 1.1, 2, 2]);
  assert.ok(G.DAILY.bonusRate > G.objectSpec(0).bonusRate);
  assert.deepEqual([G.OFFLINE.maxSeconds, G.OFFLINE.efficiency, G.RARE.valueMul], [7200, 0.5, 3]);
  const plan = [{ id: 'crust', n: 1 }];
  assert.deepEqual([0, 1, 2, 4, 5].map((m) => G.gradeOf(plan, m)), [3, 3, 2, 2, 1]);
  assert.deepEqual([...G.GRADE_BONUS, G.GEM_BONUS], [0, 0, 0.1, 0.2, 0.15]);
  assert.ok(Math.abs(G.collectionMultiplier(6) - 1.3) < 1e-9 && Math.abs(G.collectionMultiplier(7) - 1.31) < 1e-9);
  assert.deepEqual([G.ITEM_FX.deepMul, G.ITEM_FX.wideMul, G.ITEM_FX.waxMul, G.ITEM_FX.bots], [4, 2, 2, 3]);
  assert.deepEqual(['deep', 'wide', 'bots'].map((id) => G.itemDef(id).seconds), [8, 8, 15]);
  assert.deepEqual(ITEMS.map((i) => [i[0], i[1]]).sort(), G.ITEMS.map((i) => [i.id, i.name]).sort());
});
test('부재 수익: 절반·두 시간, 희귀품을 닦는 중이면 세 배', () => {
  const now = () => new Date(2026, 11, 25, 12);
  const rate = (luckyNext) => {
    const base = new G.Game(null, {}, { now }).toSave();
    const g = new G.Game({ ...base, luckyNext, objectIndex: 10, daily: { last: '2026-12-25', streak: 1 }, levels: { size: 5, power: 7, value: 6, polisher: 4, bonus: 3 } }, {}, { seed: 'x', now });
    for (let i = 0; i < 60 * 12; i++) g.tick(1 / 60);
    assert.equal(g.spec.rare, luckyNext); assert.equal(g.objectIndex, 10);
    return g.toSave();
  };
  const a = rate(false), b = rate(true);
  assert.ok(Math.abs(b.autoRate / a.autoRate - 3) < 0.01);
  assert.equal(G.offlineEarnings(a, a.savedAt + 5 * 3600e3).coins, a.autoRate * 7200 * 0.5);
});
test('돋보기는 오늘의 골동품을 건너뛰고 다음 물건에 듣는다', () => {
  const base = new G.Game(null).toSave();
  const g = new G.Game({ ...base, luckyNext: true, objectIndex: 5 }, {}, { now: () => new Date(2026, 11, 25, 12) });
  assert.ok(g.isDaily && g.luckyNext);
});
test('글에 적은 비교가 측정값과 맞는다', () => {
  const p = ST.plans, t = (k) => p[k].at30;
  assert.ok(t('four') < t('loupe') && t('loupe') < t('rule') && t('rule') < t('cheap') && t('cheap') < t('polisher') && t('polisher') < t('pad'));
  for (const k of ['cheap', 'pad', 'polisher']) assert.equal(p[k].won, ST.runs, `추천 순서가 ${k}보다 늘 더 벌었는지`);
  for (const id of ['loupe', 'wax', 'deep', 'wide']) assert.ok(ST.items[id][1] > 2);
  for (const id of ['bots', 'spray']) assert.ok(ST.items[id][0] < 1 && ST.items[id][1] < 1);
  assert.ok(ST.auto[2] === Math.max(...ST.auto) && ST.rare[0] === 30);
  assert.doesNotMatch(howtoRustshine(), /NaN|undefined/);
});
