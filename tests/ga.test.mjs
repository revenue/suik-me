import test from 'node:test';
import assert from 'node:assert/strict';
import { skipTests } from '../sites/ga.mjs';
import { toolsPage } from '../sites/tools.mjs';

test('자동 시험 제외 코드는 GA 설정보다 앞에 한 번만 들어간다', () => {
  const h = skipTests(toolsPage());
  assert.equal(h.split('ga-disable-').length, 2);
  assert.ok(h.indexOf('ga-disable-') < h.indexOf('gtag("config"'));
  assert.equal(skipTests(h), h);
  assert.equal(skipTests('<p>GA 없음</p>'), '<p>GA 없음</p>');
});
