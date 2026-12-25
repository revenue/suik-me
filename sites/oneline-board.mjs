/** Bend Line·Room Run 판 읽기와 그리기. 두 함수는 화면 스크립트에도 그대로 실리므로 바깥 것을 쓰지 않는다. 게임의 encodeBend·encodeRoomRun 형식이고, Room Run은 뒤에 "~방 색 번호(12진수)"가 붙는다 (tests/oneline-howto.test.mjs가 대조) */
export function readOneline(code) {
  const [text, tint] = code.split('~'), room = tint != null, f = text.split('|'), [w, h] = f[0].split('x').map(Number), cells = [...f[1]];
  const lv = { room, w, h, cells, tile: {}, doors: [], halls: [], guards: [], tint, end: room ? +f[3] : -1 };
  for (const part of (room && f[5] ? f[5].split(';') : [])) {
    const v = part.slice(2).split(',');
    if (part[0] === 't') for (const e of v) { const [c, t] = e.split(':'); lv.tile[c] = +t; }
    if (part[0] === 'd') lv.doors = v.map((e) => e.split('>').map(Number));
    if (part[0] === 'h') lv.halls = v.map(Number);
    if (part[0] === 'g') lv.guards = v.map((e) => e.split('.').map(Number));
  }
  const path = [+f[2]], kind = (c) => (room ? lv.tile[c] : cells[c]);
  for (const d of f[room ? 4 : 3]) {
    const at = path.at(-1);
    path.push(d === 'T' ? cells.findIndex((_, c) => c !== at && kind(c) === kind(at)) : at + { U: -w, R: 1, D: w, L: -1 }[d]);
  }
  lv.path = path; lv.jumps = [...f[room ? 4 : 3]].map((d) => d === 'T');
  return lv;
}
/** 앞에서부터 k칸까지 그은 판의 SVG */
export function drawOneline(lv, k) {
  const S = 40, P = 6, X = (c) => (c % lv.w) * S + S / 2 + P, Y = (c) => Math.floor(c / lv.w) * S + S / 2 + P, ink = '#252a4a';
  const base = ['#ffd6e0', '#ffe2c6', '#fff1ad', '#e2f4b6', '#c8f1da', '#c3ebef', '#cfe5ff', '#dcdcff', '#ecd9ff', '#f8d3f1', '#efe3d1', '#d9e8d1'];
  const ch = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ', roomOf = (c) => ch.indexOf(lv.cells[c]);
  const text = (x, y, t, z, fill) => `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="${z}" font-weight="800" fill="${fill || ink}">${t}</text>`;
  const chip = (c, t, z, bg, fg) => `<circle cx="${X(c)}" cy="${Y(c)}" r="13" fill="${bg || '#fff'}" stroke="${ink}" stroke-width="1.5"/>` + text(X(c), Y(c), t, z, fg);
  const tag = (c, t) => `<circle cx="${X(c) + 11}" cy="${Y(c) + 10}" r="7.5" fill="${ink}"/>` + text(X(c) + 11, Y(c) + 10, t, 11, '#fff');
  const mark = (d, on) => (on ? `<path d="${d}" fill="none" stroke="#0c4a3b" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>` : '') + `<path d="${d}" fill="none" stroke="${on ? '#fff' : '#2d2a26'}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  let floor = '', wall = '', line = '', top = '';
  const open = (c) => lv.cells[c] !== '#';
  lv.cells.forEach((v, c) => {
    if (!open(c)) return;
    const x = X(c), y = Y(c), hall = lv.room && lv.halls.includes(roomOf(c));
    const fill = lv.room ? (hall ? '#e3e5ea' : base[parseInt(lv.tint[roomOf(c)], 12)]) : v === 'i' ? '#c6e8f7' : '#e6dfd2';
    floor += `<rect x="${x - (lv.room ? 20 : 18)}" y="${y - (lv.room ? 20 : 18)}" width="${lv.room ? 40 : 36}" height="${lv.room ? 40 : 36}" rx="${lv.room ? 0 : 6}" fill="${fill}"/>`;
    if (lv.room) {
      floor += `<rect x="${x - 19.5}" y="${y - 19.5}" width="39" height="39" fill="none" stroke="#fff" stroke-opacity=".7"/>`;
      const no = (o, ok) => !ok || !open(o) || lv.cells[o] !== v, col = c % lv.w;
      if (no(c - lv.w, c >= lv.w)) wall += `M${x - 20} ${y - 20}h40`;
      if (no(c + lv.w, c + lv.w < lv.w * lv.h)) wall += `M${x - 20} ${y + 20}h40`;
      if (no(c - 1, col > 0)) wall += `M${x - 20} ${y - 20}v40`;
      if (no(c + 1, col < lv.w - 1)) wall += `M${x + 20} ${y - 20}v40`;
      const t = lv.tile[c];
      if (t === 1) top += chip(c, '◆', 14, '#ffe08a');
      if (t === 2 || t === 3) { let n = 0; for (let i = 0; i < k; i++) if (lv.tile[lv.path[i]] === 1) n++; top += (t === 2) === (n % 2 === 0) ? chip(c, '▢', 17) : chip(c, '▦', 17, '#c9cdd8'); }
      if (t >= 10 && t < 20) top += chip(c, '🔑', 12) + tag(c, t - 9);
      if (t >= 20 && t < 30) top += chip(c, '🔒', 12) + tag(c, t - 19);
      if (t >= 30) top += chip(c, '⇅' + (t - 29), 13, '#d6f0ff');
    } else {
      const on = lv.path.indexOf(c) >= 0 && lv.path.indexOf(c) < k;
      if (v === 'b') top += mark(`M${x - 6} ${y - 9}v15h15`, on);
      if (v === 's') top += mark(`M${x - 9} ${y - 4}h18M${x - 9} ${y + 4}h18`, on);
      if ('^>v<'.includes(v)) top += chip(c, { '^': '↑', '>': '→', v: '↓', '<': '←' }[v], 18);
      if (v === '+') top += chip(c, '╋', 16);
      if (v === 'i') top += text(x + 11, y - 10, '❄', 12, '#3b87a8');
      if (v >= '1' && v <= '9') top += chip(c, v, 15, '#ffd76a');
      if (v >= 'A' && v <= 'E') top += chip(c, '문' + v, 11, '#d5d2cb');
      if (v >= 'K' && v <= 'P') top += chip(c, 'KLMNOP'.indexOf(v) + 3 + '칸', 11, '#d9e6ff');
    }
  });
  let d = `M${X(lv.path[0])} ${Y(lv.path[0])}`;
  for (let i = 1; i < k; i++) d += (lv.jumps[i - 1] ? 'M' : 'L') + X(lv.path[i]) + ' ' + Y(lv.path[i]);
  const edge = (w, c) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  if (k > 1) line = lv.room ? edge(14, ink) + edge(9, '#fff') : edge(13, '#1f8a70');
  const st = lv.path[0], hd = lv.path[k - 1];
  for (const [a, b] of lv.doors) top += `<circle cx="${(X(a) + X(b)) / 2}" cy="${(Y(a) + Y(b)) / 2}" r="9" fill="#ffb14a" stroke="${ink}" stroke-width="1.5"/>` + text((X(a) + X(b)) / 2, (Y(a) + Y(b)) / 2, b - a === 1 ? '→' : b - a === -1 ? '←' : b > a ? '↓' : '↑', 13);
  top += lv.room ? chip(st, 'S', 15, ink, '#fff') + chip(lv.end, 'E', 15) : `<circle cx="${X(st)}" cy="${Y(st)}" r="10" fill="#1f8a70" stroke="#fff" stroke-width="3"/>`;
  lv.guards.forEach((g) => { const c = g[(k - 1) % g.length]; top += `<circle cx="${X(c)}" cy="${Y(c)}" r="9" fill="#e0344b" stroke="#fff" stroke-width="2.5"/>`; });
  if (k > 1) top += `<circle cx="${X(hd)}" cy="${Y(hd)}" r="16" fill="none" stroke="#e8590c" stroke-width="3"/>`;
  return `<svg viewBox="0 0 ${lv.w * S + 2 * P} ${lv.h * S + 2 * P}" role="img" aria-label="${k}칸까지 그은 판">${floor}${wall ? `<path d="${wall}" stroke="${ink}" stroke-width="4" stroke-linecap="square"/>` : ''}${line}${top}</svg>`;
}
