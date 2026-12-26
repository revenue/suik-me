// 자동 시험(navigator.webdriver)은 GA4 방문으로 세지 않는다. 2026-12-26 하루 86명 중 약 80명이 우리 시험이었다.
// build.mjs 가 글 쪽마다 마지막에 한 번 넣는다. 실제 방문자에게는 아무 변화가 없다.
export function skipTests(html) {
  const id = html.match(/gtag\/js\?id=(G-[A-Z0-9]+)/)?.[1];
  const head = '<script>window.dataLayer=';
  if (!id || html.includes(`ga-disable-${id}`)) return html;
  if (!html.includes(head)) throw new Error('GA4 시작 코드를 찾지 못함');
  return html.replace(head, () => `<script>if(navigator.webdriver)window["ga-disable-${id}"]=true;window.dataLayer=`);
}
