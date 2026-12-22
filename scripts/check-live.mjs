// 공개된 게임 폴더 주소를 끝 빗금 없이/있이/utm 붙여 열어 보고, HTML이 부르는 js·css까지 200인지 본다.
// (빗금 없는 /play 는 HTML만 200이고 ./assets/… 가 루트에서 404 나 화면이 깨졌다, 2026-12-22)
//   node scripts/check-live.mjs [주소…]
import { SITES } from '../sites/sites.mjs';

/** 주소 하나를 열어 최종 주소와 문제 목록을 돌려준다 */
async function check(url, host) {
  const res = await fetch(url);
  const html = await res.text();
  const assets = [...html.matchAll(/<(?:script|link)\b[^>]*?\b(?:src|href)="([^"]+)"/g)]
    .map((m) => new URL(m[1], res.url)).filter((u) => u.host === host && /\.(js|css)$/.test(u.pathname));
  const fails = res.ok ? [] : [`${res.status} ${res.url}`];
  if (!assets.length) fails.push('js·css 주소를 찾지 못함');
  if (new URL(res.url).search !== new URL(url).search) fails.push(`쿼리가 사라짐: ${res.url}`);
  for (const a of assets) { const r = await fetch(a); await r.arrayBuffer(); if (!r.ok) fails.push(`${r.status} ${a}`); }
  return { to: res.url, fails };
}

const only = process.argv.slice(2);
let bad = 0;
for (const s of SITES) {
  if (only.length && !only.includes(s.host)) continue;
  for (const slug of s.games ? s.games.map((g) => g.slug) : ['play']) {
    for (const tail of ['', '/', '?utm_source=test']) {
      const url = `https://${s.host}/${slug}${tail}`;
      let r = await check(url, s.host);
      // 배포 직후에는 옛 배포본이 잠깐 답할 수 있어 5초 간격으로 두 번 더 본다
      for (let i = 0; i < 2 && r.fails.length; i++) { await new Promise((ok) => setTimeout(ok, 5000)); r = await check(url, s.host); }
      if (r.fails.length) bad++;
      console.log(r.fails.length ? '✗' : '✓', url, '→', r.to, r.fails.join(', '));
    }
  }
}
process.exit(bad ? 1 : 0);
