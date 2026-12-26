import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { BOOK, budget, PAGES, REQUEST, sajangHub, sajangPage } from '../sites/sajang.mjs';
const all = [['hub', sajangHub()], ...PAGES.map((p) => [p.slug, sajangPage(p)])];
test('쪽마다 id가 겹치지 않고 안쪽 링크, 구조화 데이터, 스크립트가 온전하다', () => {
  for (const [n, h] of all) {
    const ids = [...h.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(ids).size, ids.length, n);
    for (const m of h.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(m[1]), `${n} ${m[1]}`);
    JSON.parse(h.match(/ld\+json">(.*?)<\/script>/)[1]);
    for (const m of h.matchAll(/<script>([\s\S]*?)<\/script>/g)) new vm.Script(m[1]);
    assert.ok(!/undefined|NaN|\[object/.test(h.replace(/<script[\s\S]*?<\/script>/g, '')), n);
    assert.equal((h.match(/<h1/g) || []).length, 1);
  }
});
test('사장님 묶음 안 링크는 실제 쪽과 구역으로 간다', () => {
  const map = new Map(all.map(([n, h]) => [n === 'hub' ? '/sajang/' : `/sajang/${n}/`, h]));
  for (const [, h] of all) for (const m of h.matchAll(/href="(\/sajang\/[^"#]*)(?:#([^"]+))?"/g)) {
    assert.ok(map.has(m[1]), m[1]);
    if (m[2]) assert.ok(map.get(m[1]).includes(`id="${m[2]}"`), m[0]);
  }
});
test('글마다 확인한 곳이 있고 모두 https다', () => {
  for (const [n, h] of all.slice(1)) {
    const s = [...h.matchAll(/<p class="src">(.*?)<\/p>/g)];
    assert.ok(s.length >= 3, n);
    for (const x of s) for (const u of x[1].matchAll(/href="([^"]+)"/g)) assert.equal(new URL(u[1]).protocol, 'https:');
  }
});
test('국세청 기준과 요청 글 항목', () => {
  assert.deepEqual(BOOK.map((b) => b.limit), [30000, 15000, 7500]);
  assert.equal((REQUEST.match(/^\d\. /gm) || []).length, 8);
});
test('넣은 값은 통계로 보내지 않는다', () => {
  for (const [, h] of all) assert.equal((h.match(/gtag\('event'/g) || []).length, 1);
});
test('두 단계 아래 쪽에도 스크롤 효과를 넣는다', async () => {
  const { effectsFor } = await import('../sites/scroll.mjs');
  for (const p of PAGES) assert.equal(effectsFor('suik.me', `/sajang/${p.slug}/`).length, 2);
  const { readFileSync } = await import('node:fs');
  assert.match(readFileSync(new URL('../scripts/build.mjs', import.meta.url), 'utf8'), /\.\.\.walk\(`\$\{base\}/);
});
test('예산 칸은 만·만원을 떼고 읽고, 못 읽으면 기본값으로 바꾸지 않는다', () => {
  for (const [a, b] of [['300만', '300'], ['300만원', '300'], ['1,200만 원', '1,200'], ['80', '80'], ['', '50'], ['오십만', ''], ['50.5', ''], ['-50', ''], ['500000원', '']]) assert.equal(budget(a, '50'), b, a);
});
