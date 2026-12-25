/** Gridfit에서 한 번 놓아 얻는 점수. 게임의 src/core/scoring.js와 같아야 한다 (tests/gridfit-howto.test.mjs가 대조). 화면에도 그대로 실린다 */
export function gridfitScore(cells, lines, combo, empty) {
  if (!lines) return cells;
  return cells + lines * 10 + [0, 0, 10, 30, 60, 100, 150][Math.min(lines, 6)] + 10 * (combo - 1) + (empty ? 300 : 0);
}
