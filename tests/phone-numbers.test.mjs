import test from 'node:test';
import assert from 'node:assert/strict';
import { GROUPS, NUMBERS, telOf, phoneNumbersPage } from '../sites/phone-numbers.mjs';
const html = phoneNumbersPage();
test('번호는 겹치지 않고 국내 번호 꼴이며, 화면의 번호와 거는 번호가 같다', () => {
  assert.equal(new Set(NUMBERS.map((i) => i.n)).size, NUMBERS.length);
  for (const i of NUMBERS) {
    assert.match(i.n, /^(1\d\d|1\d{3}|1[568]\d\d-\d{4}|14\d\d-\d\d|080-\d{3}-\d{4}|02-\d{4}-\d{4}|\+82-44-\d{3}-\d{4})$/, i.n);
    assert.match(telOf(i), /^tel:\+?\d+$/);
    const last = i.n.replace(/\D/g, '').replace(/^(82|0)/, '');
    assert.ok(telOf(i).endsWith(last), i.n);
  }
});
test('항목마다 상황·운영처·설명과 https 출처가 있다', () => {
  for (const i of NUMBERS) {
    for (const k of ['when', 'who', 'how', 'k']) assert.ok(i[k]?.trim(), `${i.n} ${k}`);
    assert.equal(new URL(i.src).protocol, 'https:');
    assert.match(new URL(i.src).hostname, /(\.go\.kr|\.or\.kr|\.co\.kr|korea\.kr|sbiz24\.kr|liveinkorea\.kr)$/, i.src);
  }
});
test('쪽에 모든 번호가 걸 수 있게 들어 있고 id가 겹치지 않으며 안쪽 링크가 살아 있다', () => {
  for (const i of NUMBERS) assert.ok(html.includes(`class="tel" href="${telOf(i)}"`), i.n);
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const m of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(m[1]), m[1]);
  assert.equal(GROUPS.length, 8);
  JSON.parse(html.match(/ld\+json">(.*?)<\/script>/)[1]);
});
test('찾은 말과 누른 번호를 통계로 보내지 않는다', () => {
  assert.equal([...html.matchAll(/gtag\(['"]event/g)].length, 0);
});
