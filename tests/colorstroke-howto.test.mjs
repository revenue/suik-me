// Color Stroke 풀이·공략 쪽이 게임 코드와 같은지. 게임 위치: COLORSTROKE_REPO(기본 ../web-game-portals)
//   node --test tests/colorstroke-howto.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import test from 'node:test';
import { drawLevel, readLevel } from '../sites/colorstroke-board.mjs';
import { howtoColorstroke, WORLD_TEXT } from '../sites/howto-colorstroke.mjs';

const repo = join(resolve(process.env.COLORSTROKE_REPO ?? join(import.meta.dirname, '..', '..', 'web-game-portals')), 'src');
const { campaignLevel, LEVEL_COUNT } = await import(join(repo, 'levels/index.ts'));
const { WORLDS, WORLD_SIZE, worldLevel } = await import(join(repo, 'levels/worlds.ts'));
const { validatePath, pathFromCells } = await import(join(repo, 'core/rules.ts'));
const { adjacency, cellCount } = await import(join(repo, 'core/types.ts'));
const G = await import(join(repo, 'game/progress.ts'));
const { HINT_LENGTH } = await import(join(repo, 'game/session.ts'));
const ST = JSON.parse(readFileSync(join(import.meta.dirname, '..', 'sites', 'colorstroke-stats.json'), 'utf8'));
const CL = Array.from({ length: LEVEL_COUNT }, (_, i) => campaignLevel(i));

test('279판의 번호·풀이·선 색이 게임과 같고 풀이가 규칙대로 끝난다', () => {
  assert.deepEqual(Object.keys(ST.levels), ['classic', ...WORLDS.map((w) => w.id)]);
  let n = 0;
  for (const [set, rows] of Object.entries(ST.levels)) {
    assert.equal(rows.length, set === 'classic' ? LEVEL_COUNT : WORLD_SIZE);
    rows.forEach(([code], i) => {
      const game = set === 'classic' ? CL[i] : worldLevel(set, i), lv = readLevel(code), id = `${set} ${i + 1}`;
      assert.deepEqual([lv.w, lv.h, lv.path], [game.w, game.h, game.solution], id);
      assert.deepEqual(validatePath(game, lv.path), { ok: true, complete: true }, id);
      assert.deepEqual(lv.colors, pathFromCells(game, lv.path).colors, id);
      assert.doesNotMatch(drawLevel(lv, lv.path.length), /NaN|undefined/, id);
      n++;
    });
  }
  assert.equal(n, 279);
});
test('끝나는 칸 요령: 무늬와 막다른 칸', () => {
  let nook = 0;
  for (const lv of CL) {
    const side = (c) => ((c % lv.w) + Math.floor(c / lv.w)) % 2, end = lv.solution.at(-1);
    assert.equal(side(end) === side(lv.start), cellCount(lv) % 2 === 1, lv.id);
    const dead = adjacency(lv).findIndex((a, c) => a.length === 1 && c !== lv.start);
    if (dead >= 0) { nook++; assert.equal(end, dead, lv.id); }
  }
  assert.equal(nook, ST.nook);
});
test('글에 적은 규칙의 숫자가 게임과 같다', () => {
  assert.deepEqual(WORLD_TEXT.map((w) => [w[0], w[2]]), WORLDS.map((w) => [w.id, w.unlockClears]));
  assert.deepEqual([G.PREV_WORLD_CLEARS, G.ASSIST.hintAfter, G.ASSIST.skipAfter, HINT_LENGTH, G.starsFor(1, 0), G.starsFor(0, 0)], [8, 3, 6, 3, 2, 3]);
});
test('글에 적은 비교가 측정값과 맞는다', () => {
  const p = ST.plans;
  assert.ok(p.all > p.few && p.few > p.random * 3 && Math.abs(p.color - p.random) < 1 && Math.abs(p.split - p.random) < 1);
  assert.ok(ST.back.unknown === 0 && ST.back.median > 10 && ST.back.within3 < 10);
  assert.ok(ST.bands[2].all > 10 && ST.bands.slice(3).every((b) => b.from > 90 && b.all < 10));
  assert.doesNotMatch(howtoColorstroke(), /NaN|undefined/);
});
