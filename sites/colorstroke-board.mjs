/** Color Stroke 판 읽기와 그리기. 두 함수는 화면 스크립트에도 그대로 실리므로 바깥 것을 쓰지 않는다. 게임의 src/core/codec.ts와 같아야 한다 (tests/colorstroke-howto.test.mjs가 대조) */
export function readLevel(code) {
  const [size, cells, s, dirs] = code.split('|'), [w, h] = size.split('x').map(Number);
  const pairs = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]], path = [+s], colors = [];
  const after = (now, c) => { const ch = cells[c], i = 'abcd'.indexOf(ch); if (i >= 0) return i; if (ch >= '0' && ch <= '5') { const [a, b] = pairs[+ch]; return now === a ? b : now === b ? a : now; } return now; };
  colors.push(after(-1, +s));
  for (const d of dirs) {
    const c = path.at(-1) + { U: -w, R: 1, D: w, L: -1 }[d];
    colors.push(after(colors.at(-1), c)); path.push(c);
    if ('pqr'.includes(cells[c])) { path.push([...cells].findIndex((x, i) => x === cells[c] && i !== c)); colors.push(colors.at(-1)); }
  }
  return { w, h, cells, path, colors };
}
/** 앞에서부터 k칸까지 그은 판의 SVG */
export function drawLevel(lv, k) {
  const C = ['#ff5a6a', '#4aa8ff', '#ffc93c', '#3ddc97'], N = '#eef2fb', S = 40, x = (c) => (c % lv.w) * S + S / 2, y = (c) => Math.floor(c / lv.w) * S + S / 2;
  const mark = { k: '🔑', l: '🗝️', K: '🔒', L: '🔐', '^': '↑', '>': '→', v: '↓', '<': '←', p: '◎', q: '◉', r: '◈', i: '❄', '+': '╋', s: '≈', S: '≋', '*': '⚑' };
  const pairs = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
  let o = '', line = '';
  [...lv.cells].forEach((ch, c) => {
    if (ch === '#') return;
    const X = x(c), Y = y(c), a = 'abcd'.indexOf(ch), A = 'ABCD'.indexOf(ch);
    o += `<rect x="${X - 18}" y="${Y - 18}" width="36" height="36" rx="7" fill="#24324a"/>`;
    if (A >= 0) o += `<rect x="${X - 14}" y="${Y - 14}" width="28" height="28" rx="5" fill="none" stroke="${C[A]}" stroke-width="4"/>`;
  });
  for (let i = 1; i < k; i++) {
    const a = lv.path[i - 1], b = lv.path[i];
    if (Math.abs(x(a) - x(b)) + Math.abs(y(a) - y(b)) !== S) continue;
    line += `<path d="M${x(a)} ${y(a)}L${x(b)} ${y(b)}" stroke="${lv.colors[i - 1] < 0 ? N : C[lv.colors[i - 1]]}"/>`;
  }
  o += `<g stroke-width="11" stroke-linecap="round" fill="none">${line}</g>`;
  const text = (c, t, f, z) => `<text x="${x(c)}" y="${y(c)}" text-anchor="middle" dominant-baseline="central" font-size="${z}" font-weight="800" fill="${f}">${t}</text>`;
  [...lv.cells].forEach((ch, c) => {
    const a = 'abcd'.indexOf(ch), A = 'ABCD'.indexOf(ch);
    if (a >= 0) o += `<circle cx="${x(c)}" cy="${y(c)}" r="12" fill="${C[a]}"/>` + text(c, a + 1, '#0e1622', 14);
    else if (A >= 0) o += `<circle cx="${x(c)}" cy="${y(c)}" r="9" fill="#24324a"/>` + text(c, A + 1, C[A], 14);
    else if (ch >= '0' && ch <= '5') { const [p, q] = pairs[+ch]; o += `<path d="M${x(c)} ${y(c) - 13}a13 13 0 0 0 0 26z" fill="${C[p]}"/><path d="M${x(c)} ${y(c) - 13}a13 13 0 0 1 0 26z" fill="${C[q]}"/>` + text(c, '⇄', '#0e1622', 15); }
    else if (mark[ch]) o += `<circle cx="${x(c)}" cy="${y(c)}" r="13" fill="#0e1622"/>` + text(c, mark[ch], '#fff', 'kKlL'.includes(ch) ? 15 : 20);
  });
  const st = lv.path[0], hd = lv.path[k - 1];
  o += `<circle cx="${x(st)}" cy="${y(st)}" r="16" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="4 3"/>`;
  if (k > 1) o += `<circle cx="${x(hd)}" cy="${y(hd)}" r="16" fill="none" stroke="#fff" stroke-width="3"/>`;
  return `<svg viewBox="0 0 ${lv.w * S} ${lv.h * S}" role="img" aria-label="${k}칸까지 그은 판">${o}</svg>`;
}
