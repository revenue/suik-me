import test from 'node:test';
import assert from 'node:assert/strict';
import { GROUPS, toolsPage } from '../sites/tools.mjs';

test('유료 묶음은 무료 개수에 들어가지 않고, 묶음과 값 안내가 화면에 있다', () => {
  const html = toolsPage(), free = GROUPS.filter((g) => !g.paid).flatMap((g) => g.items).length;
  assert.match(html, new RegExp(`<title>[^<]*무료 웹 게임 ${free}가지`));
  assert.ok(html.includes(`계산기와 게임 ${free}가지`));
  assert.ok(html.includes('href="#paid"') && html.includes('<section id="paid">'));
  for (const [url, name, , desc] of GROUPS.find((g) => g.paid).items) {
    assert.ok(html.includes(`href="${url}"`), name);
    assert.match(desc, /\d(달러|원)|유료/, `${name}: 값이나 유료 표시가 없음`);
  }
});
