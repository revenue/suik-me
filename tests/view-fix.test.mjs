import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
// 풀이 보기: 번호를 치고 바로 단추를 눌러도 먹고, 뒤로 가기로 돌아와도 고른 판과 그림이 같아야 한다 (12-27 QA가 찾은 결함)
for (const f of readdirSync(new URL('../sites/', import.meta.url)).filter((x) => /^howto-(colorstroke|oneline)\.mjs$/.test(x))) test(`${f} 풀이 보기`, async () => {
  const m = await import(`../sites/${f}`), html = Object.values(m).find((v) => typeof v === 'function' && /^howto/.test(v.name))();
  assert.match(html, /addEventListener\('input',\(\)=>load\(1\)\)/);
  assert.match(html, /if\(key===cur\)return/);
  assert.match(html, /addEventListener\('pageshow'/);
});
