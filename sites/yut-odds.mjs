// 윷놀이 확률 계산. 공략 쪽(/how-to-play/)이 빌드할 때와 브라우저에서 같은 함수를 쓴다(toString으로 넣으므로 바깥 값을 참조하지 않는다).
// 겜토리 엔진(boardgame-world src/games/yut/engine.ts)과 같은지는 tests/yut-odds.test.mjs가 본다.

/** 윷가락 하나가 젖혀질(평평한 면이 위로 올) 확률 q에서 결과별 확률 */
export function yutOdds(q, backDo) {
  const b = (k) => [1, 4, 6, 4, 1][k] * q ** k * (1 - q) ** (4 - k);
  return { back: backDo ? b(1) / 4 : 0, do: backDo ? (b(1) * 3) / 4 : b(1), gae: b(2), geol: b(3), yut: b(4), mo: b(0) };
}

/** 판 위의 상대 말 하나가 한 차례 안에 정확히 n칸 갈 수 있는 확률. 윷·모는 한 번 더 던지고, 나온 결과 가운데 쓸 것만 골라 그 말에 쓴다고 본다 */
export function catchOdds(odds, n) {
  const step = { back: -1, do: 1, gae: 2, geol: 3, yut: 4, mo: 5 };
  let total = 0;
  const go = (p, sums) => {
    if (p < 1e-7) return;
    for (const r of Object.keys(step)) {
      const pp = p * odds[r];
      if (!pp) continue;
      const next = new Set(sums);
      for (const s of sums) next.add(s + step[r]);
      if (next.has(n)) total += pp;
      else if (r === 'yut' || r === 'mo') go(pp, next);
    }
  };
  go(1, new Set([0]));
  return total;
}
