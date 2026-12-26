// suik.me 랜딩과 게임 서브도메인 사이트를 .out/<host>/ 에 조립한다.
// 게임 코드는 각 게임 저장소(비공개)에서 빌드해 가져온다. 저장소 위치: GAMES_DIR(기본 이 저장소의 부모 폴더).
//   node scripts/build.mjs              모두 (게임 빌드 포함)
//   node scripts/build.mjs --no-games   소개 페이지·랜딩만 (이미 빌드된 dist를 복사)
//   node scripts/build.mjs --pages-only gamtori.suik.me   게임·그림은 그대로 두고 글 쪽만
//   node scripts/build.mjs suik.me      하나만
// 필요: ImageMagick(convert), ffmpeg
import { execSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { SITES } from '../sites/sites.mjs';
import { gamePage, onelinePage, withAppBar } from '../sites/template.mjs';
import { renderLanding } from '../sites/landing.mjs';
import { toolsPage } from '../sites/tools.mjs';
import { aboutPage } from '../sites/about.mjs';
import { updatesPage } from '../sites/updates.mjs';
import { phoneNumbersPage } from '../sites/phone-numbers.mjs';
import { PAGES as SAJANG, sajangHub, sajangPage } from '../sites/sajang.mjs';
import { howtoGamtori } from '../sites/howto-gamtori.mjs';
import { howtoGridfit } from '../sites/howto-gridfit.mjs';
import { howtoColorstroke } from '../sites/howto-colorstroke.mjs';
import { howtoOneline } from '../sites/howto-oneline.mjs';
import { howtoRustshine } from '../sites/howto-rustshine.mjs';
import { howtoAdventure } from '../sites/howto-adventure.mjs';
import { effectsFor, withScroll } from '../sites/scroll.mjs';
import { skipTests } from '../sites/ga.mjs';

const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' }); // 한국 날짜. UTC로 쓰면 오전 9시 전 조립이 하루 전으로 적힌다
/** 검색엔진용 robots.txt와 sitemap.xml */
function seoFiles(dir, host, paths) {
  writeFileSync(join(dir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: https://${host}/sitemap.xml\n`);
  writeFileSync(join(dir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${
    paths.map((p) => `  <url><loc>https://${host}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
}
/** 게임 빌드의 index.html(포털용, 영어 제목뿐)은 소개 페이지와 겹치므로 검색 결과에서 빼고 소개 페이지로 잇는다.
 * 탭 제목은 게임 이름만 쓴다: 해외 사용권 구매자도 이 주소를 연다 */
function tagPlay(file, host, intro, title) {
  let h = readFileSync(file, 'utf8');
  h = h.replace('<head>', `<head>\n    <meta name="robots" content="noindex, follow">`);
  h = h.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`);
  writeFileSync(file, h);
}

const root = resolve(import.meta.dirname, '..');
const gamesDir = resolve(process.env.GAMES_DIR ?? join(root, '..'));
const out = join(root, '.out');
const args = process.argv.slice(2);
const buildGames = !args.includes('--no-games');
const only = args.filter((a) => !a.startsWith('--'));
const want = (h) => only.length === 0 || only.includes(h);

const sh = (cmd, cwd) => execSync(cmd, { cwd, stdio: 'inherit', env: { ...process.env } });
const img = (src, dst, opts) => execSync(`convert "${src}" ${opts} "${dst}"`);
/** 소개 페이지용 영상: 720p로 줄이고 앞부분부터 재생되게 한다 */
const webVideo = (src, dst) => execSync(`ffmpeg -v error -y -i "${src}" -an -vf "scale=1280:-2:out_range=tv,format=yuv420p" -r 30 -c:v libx264 -crf 25 -preset slow -movflags +faststart "${dst}"`);
const vercelJson = (extra = {}) => JSON.stringify(extra, null, 2);
const CACHE = { headers: [{ source: '/(.*)\\.(jpg|png|mp4|js|css|webp|ogg|mp3|wav)', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400' }] }] };

/** 끝 빗금 없는 /play 는 HTML의 ./assets/… 를 루트에서 찾아 화면이 깨지므로 /play/ 로 보낸다 (utm 쿼리는 Vercel이 유지) */
const slashRedirects = (slugs) => ({ redirects: slugs.map((p) => ({ source: `/${p}`, destination: `/${p}/`, permanent: true })) });

/** 완성된 글 쪽(첫 화면과 바로 아래 폴더)에 스크롤 효과를 넣는다. 게임 화면과 apps/(개인정보처리방침)는 뺀다 */
function scrollPages(dir, host, skip) {
  // 두 단계 아래(/sajang/marketing/)까지 돈다
  const walk = (base) => readdirSync(join(dir, base), { withFileTypes: true }).filter((d) => d.isDirectory() && !(base === '/' && skip.includes(d.name))).flatMap((d) => [`${base}${d.name}/`, ...walk(`${base}${d.name}/`)]);
  for (const path of ['/', ...walk('/')]) {
    const file = join(dir, path, 'index.html');
    if (existsSync(file)) writeFileSync(file, skipTests(withScroll(readFileSync(file, 'utf8'), effectsFor(host, path))));
  }
}

function fresh(dir) { rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true }); return dir; }

function gameBuild(repoDir, build) {
  if (buildGames) sh(build.cmd, repoDir);
  const dist = join(repoDir, build.dist);
  if (!existsSync(join(dist, 'index.html'))) throw new Error(`빌드 결과가 없습니다: ${dist}`);
  return dist;
}

// ---- suik.me (랜딩) ----
if (want('suik.me')) {
  const dir = fresh(join(out, 'suik.me'));
  cpSync(join(root, 'landing'), dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), renderLanding(readFileSync(join(root, 'landing', 'index.html'), 'utf8')));
  mkdirSync(join(dir, 'tools'), { recursive: true });
  writeFileSync(join(dir, 'tools', 'index.html'), toolsPage());
  mkdirSync(join(dir, 'about'), { recursive: true });
  writeFileSync(join(dir, 'about', 'index.html'), aboutPage());
  mkdirSync(join(dir, 'updates'), { recursive: true });
  writeFileSync(join(dir, 'updates', 'index.html'), updatesPage());
  mkdirSync(join(dir, 'phone-numbers'), { recursive: true });
  writeFileSync(join(dir, 'phone-numbers', 'index.html'), phoneNumbersPage());
  mkdirSync(join(dir, 'sajang'), { recursive: true });
  writeFileSync(join(dir, 'sajang', 'index.html'), sajangHub());
  for (const p of SAJANG) {
    mkdirSync(join(dir, 'sajang', p.slug), { recursive: true });
    writeFileSync(join(dir, 'sajang', p.slug, 'index.html'), sajangPage(p));
  }
  seoFiles(dir, 'suik.me', ['/', '/tools/', '/sajang/', ...SAJANG.map((p) => `/sajang/${p.slug}/`), '/phone-numbers/', '/about/', '/updates/', '/amigurumi-calculator/']);
  // Tested on Mac 이전(2026-12-05): 예전 suik.me 글 주소는 mac.suik.me 같은 경로로 301.
  // /about/ 은 2026-12-23부터 suik.me 자체 소개 쪽이라 뺐다 (블로그 소개는 그 안에서 링크)
  writeFileSync(join(dir, 'vercel.json'), JSON.stringify({
    redirects: [
      // :rest(.*) 는 끝 슬래시까지 받는다 (/posts/git-undo/ 처럼). :rest* 는 끝 슬래시 경로를 놓쳐 404가 났다.
      { source: '/:section(posts|contact|privacy|terms|projects)', destination: 'https://mac.suik.me/:section/', statusCode: 301 },
      { source: '/:section(posts|contact|privacy|terms|projects)/:rest(.*)', destination: 'https://mac.suik.me/:section/:rest', statusCode: 301 },
      { source: '/:file(rss.xml|sitemap-index.xml|sitemap-0.xml)', destination: 'https://mac.suik.me/:file', statusCode: 301 },
    ],
  }, null, 2));
  scrollPages(dir, 'suik.me', ['apps']);
  console.log('✓ suik.me');
}

// ---- 게임 사이트 ----
/** IndexNow 소유 확인 파일 (주소마다 있어야 한다) */
const INDEXNOW_KEY = 'de2c9e45d939f5e3972ab8d7abbcc047.txt';
/** 규칙·공략 쪽이 있는 게임 */
const HOWTO = { 'gamtori.suik.me': howtoGamtori, 'gridfit.suik.me': howtoGridfit, 'colorstroke.suik.me': howtoColorstroke, 'oneline.suik.me': howtoOneline, 'rustshine.suik.me': howtoRustshine };
/** 규칙·공략 말고 더 있는 글 쪽 [경로, 만드는 함수] */
const EXTRA = { 'gamtori.suik.me': [['adventure', howtoAdventure]] };
/** 게임 사이트의 글 쪽(소개, 규칙·공략)과 검색 파일 */
function gamePages(dir, s) {
  writeFileSync(join(dir, 'index.html'), s.games ? onelinePage(s) : gamePage(s));
  if (HOWTO[s.host]) {
    mkdirSync(join(dir, 'how-to-play'), { recursive: true });
    writeFileSync(join(dir, 'how-to-play', 'index.html'), HOWTO[s.host]());
  }
  const extra = EXTRA[s.host] ?? [];
  for (const [path, page] of extra) {
    mkdirSync(join(dir, path), { recursive: true });
    writeFileSync(join(dir, path, 'index.html'), page());
  }
  cpSync(join(root, 'landing', INDEXNOW_KEY), join(dir, INDEXNOW_KEY));
  seoFiles(dir, s.host, ['/', ...(HOWTO[s.host] ? ['/how-to-play/'] : []), ...extra.map(([path]) => `/${path}/`)]);
}
const gameDirs = (s) => (s.games ? s.games.map((g) => g.slug) : ['play']);
for (const s of SITES) {
  if (!want(s.host)) continue;
  // --pages-only: 이미 조립된 .out 의 게임·그림은 그대로 두고 글 쪽만 다시 쓴다 (게임이 공개본과 달라질 걱정이 없다)
  if (args.includes('--pages-only')) {
    const dir = join(out, s.host);
    if (!(s.games ? s.games.map((g) => g.slug) : ['play']).every((p) => existsSync(join(dir, p, 'index.html')))) throw new Error(`--pages-only 를 쓸 수 없습니다: ${s.host}`);
    gamePages(dir, s);
    scrollPages(dir, s.host, gameDirs(s));
    console.log('✓', s.host, '(글 쪽만)');
    continue;
  }
  const dir = fresh(join(out, s.host));
  const repo = join(gamesDir, s.repo);
  if (s.games) {
    for (const g of s.games) {
      cpSync(gameBuild(repo, g.build), join(dir, g.slug), { recursive: true });
      tagPlay(join(dir, g.slug, 'index.html'), s.host, '/', g.name);
      const page = join(dir, g.slug, 'index.html');
      if (g.play) writeFileSync(page, withAppBar(readFileSync(page, 'utf8'), g));
      mkdirSync(join(dir, 'img'), { recursive: true });
      g.media.shots.forEach((p, i) => img(join(repo, p), join(dir, 'img', `${g.slug}-${i + 1}.jpg`), '-resize x900 -quality 82'));
      img(join(repo, g.media.icon), join(dir, 'img', `${g.slug}-icon.png`), '-resize 128x128');
    }
    img(join(repo, s.games[0].media.icon), join(dir, 'icon.png'), '-resize 64x64');
    const [a, b] = s.games.map((g) => join(repo, g.media.feature));
    execSync(`convert "${a}" "${b}" -resize 1200x -append -gravity center -crop 1200x630+0+0 +repage -quality 85 "${join(dir, 'og.jpg')}"`);
    gamePages(dir, s);
  } else {
    cpSync(gameBuild(repo, s.build), join(dir, 'play'), { recursive: true });
    tagPlay(join(dir, 'play', 'index.html'), s.host, '/', s.title);
    img(join(repo, s.media.cover), join(dir, 'cover.jpg'), '-resize 1920x -quality 80');
    img(join(repo, s.media.cover), join(dir, 'og.jpg'), '-resize 1200x630^ -gravity center -extent 1200x630 -quality 85');
    img(join(repo, s.media.square), join(dir, 'icon.png'), '-resize 64x64');
    webVideo(join(repo, s.media.video), join(dir, 'preview.mp4'));
    gamePages(dir, s);
  }
  writeFileSync(join(dir, 'vercel.json'), vercelJson({ ...CACHE, ...slashRedirects(s.games ? s.games.map((g) => g.slug) : ['play']) }));
  scrollPages(dir, s.host, gameDirs(s));
  console.log('✓', s.host);
}
