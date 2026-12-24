// 업데이트 기록(/updates/)이 실제 커밋과 맞는지 본다: 커밋이 origin/main에 있는지, 공개일이 커밋일보다 빠르지 않은지, 최신순인지, 링크가 열리는지.
//   node scripts/check-updates.mjs
import { execFileSync } from 'node:child_process';
import { join, resolve } from 'node:path';
import { PRODUCTS } from '../sites/updates.mjs';

const games = resolve(process.env.GAMES_DIR ?? join(import.meta.dirname, '..', '..'));
const git = (repo, ...a) => execFileSync('git', ['-C', join(games, repo), ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], env: { ...process.env, TZ: 'Asia/Seoul' } }).trim();
const bad = [];
let commits = 0;
for (const p of PRODUCTS) {
  p.items.forEach((it, i) => {
    const [date, , name, , , refs] = it;
    if (i && p.items[i - 1][0] < date) bad.push(`최신순이 아님: ${p.name} ${name}`);
    if (!refs && p.id !== 'suik') bad.push(`근거 커밋 없음: ${name}`);
    for (const ref of refs.split(' ').filter(Boolean)) {
      const [repo, hash] = ref.split(':');
      try {
        git(repo, 'merge-base', '--is-ancestor', hash, 'origin/main');
        const day = git(repo, 'show', '-s', '--date=format-local:%Y-%m-%d', '--format=%ad', hash);
        if (day > date) bad.push(`공개일 ${date} < 커밋일 ${day}: ${ref} ${name}`);
        commits++;
      } catch { bad.push(`origin/main에 없음: ${ref} ${name}`); }
    }
  });
}
const urls = [...new Set(PRODUCTS.flatMap((p) => [p.url, ...p.items.map((i) => i[4])]).filter(Boolean).map((u) => new URL(u, 'https://suik.me').href))];
for (const u of urls) {
  let s;
  for (let i = 0; i < 3 && s !== 200; i++) {
    if (i) await new Promise((ok) => setTimeout(ok, 2000));
    s = await fetch(u).then(async (r) => { await r.arrayBuffer(); return r.status; }, (e) => e.message);
  }
  if (s !== 200) bad.push(`${s} ${u}`);
}
console.log(`항목 ${PRODUCTS.flatMap((p) => p.items).length}개, 커밋 ${commits}개, 링크 ${urls.length}개`);
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log('✓ 커밋·날짜·링크 이상 없음');
