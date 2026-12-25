/** 모험 길 판 그림. 화면 스크립트에도 그대로 실리므로 바깥 것을 쓰지 않는다. b는 adventure-stats.json의 boards 한 칸, s는 stages 한 칸 */
export function mapSvg(b, s) {
  const [len, xy, cuts, goal] = b, P = (n) => xy[n].join(',');
  const TAG = { gust: '역', snare: '늪', ice: '얼', fog: '안', gate: '문', goblin: '씨', flood: '밀', gift: '보' };
  const kind = {};
  s.cells.forEach(([n, k]) => { kind[n] = k; });
  s.traps.forEach((n) => { kind[n] = 'trap'; });
  const x = xy.map((p) => p[0]).concat(goal[0]), y = xy.map((p) => p[1]).concat(goal[1]);
  const x0 = Math.min(...x) - 7, y0 = Math.min(...y) - 7, w = Math.max(...x) - x0 + 7, h = Math.max(...y) - y0 + 7;
  let o = `<polyline class="ln" points="${xy.slice(0, len).map((p) => p.join(',')).join(' ')} ${goal.join(',')}"/>`;
  cuts.forEach(([a, z, mids], i) => { o += `<polyline class="ln cut${s.bridges.includes(i) ? ' br' : ''}" points="${[a, ...mids, z].map(P).join(' ')}"/>`; });
  xy.forEach((p, n) => {
    const k = kind[n], fork = cuts.some((c) => c[0] === n), pat = s.patrol && n >= s.patrol[0] && n <= s.patrol[1];
    const text = k === 'trap' ? '?' : k ? TAG[k] : n === 0 ? '출' : '';
    o += (pat ? `<circle class="pat" cx="${p[0]}" cy="${p[1]}" r="4.6"/>` : '') + `<circle class="${k ? (k === 'gift' ? 'gift' : k === 'trap' ? 'trap' : 'bad') : 'plain'}${fork ? ' fork' : ''}" cx="${p[0]}" cy="${p[1]}" r="${text || fork ? 3.5 : 2.4}"/>` + (text ? `<text x="${p[0]}" y="${p[1] + 1.35}">${text}</text>` : '');
  });
  o += `<rect class="goal" x="${goal[0] - 5}" y="${goal[1] - 4}" width="10" height="8" rx="2"/><text class="gt" x="${goal[0]}" y="${goal[1] + 1.35}">누각</text>`;
  return `<svg viewBox="${[x0, y0, w, h].map((v) => Math.round(v * 10) / 10).join(' ')}" role="img" aria-label="${s.id}단계 길 지도">${o}</svg>`;
}
