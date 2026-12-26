// 공개 쪽 스크롤 효과 (2026-12-26 대표 지시). 기준과 견본: 본부 setup/claude/skills/supanova/references/scroll.md
// 빌드 마지막에 완성된 HTML에 한 번 넣는다(scripts/build.mjs). 새 글 쪽도 따로 손대지 않아도 들어간다.
// CSS만 쓴다. 지원하지 않는 브라우저와 '움직임 줄이기'에서는 아무것도 바뀌지 않는다.

const CSS = {
  // 5 읽기 진행 막대
  progress: `.scroll-bar{display:block;position:fixed;inset:0 0 auto;height:4px;background:var(--accent,var(--a));transform-origin:0 50%;z-index:40;pointer-events:none;animation:sc-grow linear both;animation-timeline:scroll(root)}
@keyframes sc-grow{from{transform:scaleX(0)}to{transform:none}}`,
  // 1 줌 아웃: 첫 화면이 작아지며 카드가 된다
  hero: `.hero{animation:sc-out linear both;animation-timeline:view();animation-range:exit 0% exit 70%}
@keyframes sc-out{to{transform:scale(.86);border-radius:40px}}`,
  // 4 글자 채우기: 루트 첫 구역의 큰 글자
  intro: `.intro h2{animation:sc-fill linear both;animation-timeline:view();animation-range:entry 90% cover 45%}
@keyframes sc-fill{from{opacity:.35}to{opacity:1}}`,
  // 4 글자 채우기: 긴 글의 구역 제목. 마지막 구역도 끝까지 또렷해지게 일찍 끝낸다
  heads: `main h2{animation:sc-fill linear both;animation-timeline:view();animation-range:entry 0% cover 16%}
@keyframes sc-fill{from{opacity:.35}to{opacity:1}}`,
  // 8 이미지 확대: 플레이 영상
  video: `.video{animation:sc-in linear both;animation-timeline:view();animation-range:entry 20% cover 45%}
@keyframes sc-in{from{transform:scale(.72)}to{transform:none}}`,
  // 8 이미지 확대: 퍼즐 화면 묶음. overflow:hidden 안에서는 view()가 멈춰서 clip으로 바꾼다
  shots: `.game{overflow:clip}.shots{animation:sc-in linear both;animation-timeline:view();animation-range:entry 20% cover 45%}
@keyframes sc-in{from{transform:scale(.72)}to{transform:none}}`,
};

/** 쪽마다 넣을 효과. 약관·개인정보와 게임 화면은 빌드가 부르지 않는다 */
export function effectsFor(host, path) {
  if (host === 'suik.me') {
    if (path === '/') return ['hero', 'intro'];
    return path.startsWith('/sajang/') || ['/about/', '/updates/', '/phone-numbers/'].includes(path) ? ['progress', 'heads'] : ['progress'];
  }
  if (path !== '/') return ['progress', 'heads'];
  return host === 'oneline.suik.me' ? ['progress', 'shots'] : ['progress', 'video'];
}

export function withScroll(html, effects) {
  if (html.includes('id="scroll-fx"')) return html;
  const bar = effects.includes('progress');
  const css = `<style id="scroll-fx">${bar ? '.scroll-bar{display:none}\n' : ''}@supports (animation-timeline:view()){@media screen and (prefers-reduced-motion:no-preference){
${effects.map((e) => { if (!CSS[e]) throw new Error(`모르는 효과: ${e}`); return CSS[e]; }).join('\n')}
}}</style>`;
  const out = html.replace('</head>', () => `${css}\n</head>`);
  return bar ? out.replace('<body>', () => '<body>\n<div class="scroll-bar" aria-hidden="true"></div>') : out;
}
