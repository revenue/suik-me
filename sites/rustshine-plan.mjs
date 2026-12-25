/** Rust & Shine 업그레이드 값과 추천 순서. 화면 스크립트에도 그대로 실리므로 바깥 것을 쓰지 않는다. 값은 tests/rustshine-howto.test.mjs가 게임과 대조한다 */
export const UPGRADES = [
  // [id, 화면 이름, 뜻, 첫 값, 값이 오르는 배수, 끝 단계, 추천 배수(작을수록 먼저)]
  ['size', 'Bigger Pad', '패드 크기', 25, 1.75, 10, 1],
  ['power', 'Grit', '벗기는 힘', 40, 1.9, 25, 0.5],
  ['value', 'Scrap Deals', '녹 가루 값', 70, 1.95, 30, 0.5],
  ['polisher', 'Auto Polisher', '자동 연마기', 150, 2.8, 8, 1],
  ['bonus', 'Shine Bonus', '판매 보너스', 120, 2.3, 15, 1],
];
/** 지금 단계에서 다음에 살 n개. [업그레이드 자리, 살 단계, 값] */
export function nextBuys(list, levels, n) {
  const now = [...levels], out = [];
  while (out.length < n) {
    let best = -1, low = Infinity;
    list.forEach((u, i) => { const c = Math.round(u[3] * Math.pow(u[4], now[i])); if (now[i] < u[5] && c * u[6] < low) { low = c * u[6]; best = i; } });
    if (best < 0) break;
    out.push([best, ++now[best], Math.round(list[best][3] * Math.pow(list[best][4], now[best] - 1))]);
  }
  return out;
}
/** 게임 화면과 같은 짧은 돈 표기 */
export function money(v) {
  const u = ['', 'K', 'M', 'B', 'T']; let i = 0;
  while (v >= 1000 && i < 4) { v /= 1000; i++; }
  const d = i ? (v < 10 ? 2 : v < 100 ? 1 : 0) : 0, t = Math.pow(10, d);
  return '$' + (Math.floor(v * t) / t).toFixed(d) + u[i];
}
