// 도구 찾기(/tools/) 목록이 공개된 날셈과 맞는지 본다: 빠진 쪽, 죽은 링크, 중복.
//   node scripts/check-tools.mjs
import { GROUPS } from '../sites/tools.mjs';

const INFO = ['', 'about', 'contact', 'privacy', 'terms', 'refund']; // 도구가 아닌 쪽
const urls = GROUPS.flatMap((g) => g.items.map((i) => i[0]));
const bad = urls.filter((u, i) => urls.indexOf(u) !== i).map((u) => `중복 ${u}`);
const map = await (await fetch('https://nalsem.suik.me/sitemap.xml')).text();
const live = [...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => !INFO.includes(new URL(u).pathname.replace(/\//g, '')));
if (live.length < 30) bad.push(`날셈 사이트맵을 제대로 읽지 못함 (${live.length}쪽)`);
for (const u of live) if (!urls.includes(u)) bad.push(`목록에 없음 ${u}`);
// 한꺼번에 열면 GitHub Pages가 가끔 503을 주므로 차례로 열고, 실패하면 2초 쉬고 두 번 더 본다
const status = (u) => fetch(u).then(async (r) => { await r.arrayBuffer(); return r.redirected ? `→ ${r.url}` : r.status; }, (e) => e.message);
for (const u of urls) {
  let s = await status(u);
  for (let i = 0; i < 2 && s !== 200; i++) { await new Promise((ok) => setTimeout(ok, 2000)); s = await status(u); }
  if (s !== 200) bad.push(`${s} ${u}`);
}
console.log(`도구 ${urls.length}개, 날셈 공개 ${live.length}쪽`);
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log('✓ 빠진 쪽·죽은 링크 없음');
