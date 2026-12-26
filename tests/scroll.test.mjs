import test from 'node:test';
import assert from 'node:assert/strict';
import { effectsFor, withScroll } from '../sites/scroll.mjs';
const page = '<html><head><style>a{}</style></head><body><p>글 $& 그대로</p></body></html>';
test('효과는 지원 브라우저·화면·움직임 허용 안에서만 켜지고 본문은 그대로다', () => {
  const h = withScroll(page, ['progress', 'heads']);
  assert.match(h, /\.scroll-bar\{display:none\}\n@supports \(animation-timeline:view\(\)\)\{@media screen and \(prefers-reduced-motion:no-preference\)\{/);
  assert.ok(h.includes('<p>글 $& 그대로</p></body>'));
  assert.equal(h.split('class="scroll-bar"').length, 2);
  assert.equal(withScroll(h, ['progress']), h);
  assert.throws(() => withScroll(page, ['없음']));
});
test('쪽마다 1~3개, transform·opacity(와 모서리)만 움직이고 스크롤 이벤트를 쓰지 않는다', () => {
  for (const [host, path] of [['suik.me', '/'], ['suik.me', '/tools/'], ['suik.me', '/about/'], ['suik.me', '/phone-numbers/'], ['gamtori.suik.me', '/'], ['gamtori.suik.me', '/adventure/'], ['oneline.suik.me', '/']]) {
    const e = effectsFor(host, path), h = withScroll(page, e);
    assert.ok(e.length >= 1 && e.length <= 3, host + path);
    for (const k of h.match(/@keyframes[^{]+\{(?:[^{}]*\{[^{}]*\})+\}/g)) for (const p of k.matchAll(/[{;]([a-z-]+):/g)) assert.ok(['transform', 'opacity', 'border-radius'].includes(p[1]), p[1]);
    assert.ok(!h.includes('<script'));
  }
});
