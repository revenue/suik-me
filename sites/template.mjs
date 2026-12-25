// 서브도메인 소개 페이지 HTML. 외부 라이브러리 없이 CSS·JS를 한 파일에 넣는다.
import { ALL, GA_ID } from './sites.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const arrow = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const play = '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z"/></svg>';

function head(s) {
  const url = `https://${s.host}/`;
  return `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(s.seoTitle)}</title>
<meta name="description" content="${esc(s.description)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(s.seoTitle)}">
<meta property="og:locale" content="ko_KR">
<meta property="og:site_name" content="suik.me">
<meta property="og:description" content="${esc(s.description)}">
<meta property="og:image" content="${url}og.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="${s.bg}">
<link rel="icon" href="/icon.png">
<script type="application/ld+json">${JSON.stringify(ld(s))}</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","${GA_ID}",{content_group:"${s.host.split('.')[0]}"});</script>
<style>${css(s)}</style>
</head>`;
}

/** 구조화 데이터: 게임마다 VideoGame (평점·리뷰는 없으니 넣지 않는다) */
function ld(s) {
  const url = `https://${s.host}/`;
  const game = (name, path, genre, desc) => ({
    '@type': 'VideoGame', name, url: url + path.replace(/^\//, ''), description: desc, genre, inLanguage: 'ko',
    gamePlatform: ['Web browser', 'PC', 'Mobile'], applicationCategory: 'Game', operatingSystem: 'Any',
    isAccessibleForFree: true, offers: { '@type': 'Offer', price: 0, priceCurrency: 'KRW' },
    publisher: { '@type': 'Organization', name: 'suik.me', url: 'https://suik.me/' },
  });
  const graph = s.games
    ? s.games.map((g) => game(g.name, `/${g.slug}/`, ['Puzzle', 'Logic'], g.rules[0]))
    : [{ ...game(s.title, '/play/', s.genre, s.description), image: url + 'cover.jpg', alternateName: s.en !== s.title ? s.en : undefined }];
  graph.push({ '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'suik.me', item: 'https://suik.me/' },
    { '@type': 'ListItem', position: 2, name: s.title, item: url },
  ] });
  return { '@context': 'https://schema.org', '@graph': graph };
}

function css(s) {
  return `
:root{--a:${s.accent};--bg:${s.bg};--bg2:${s.bg2};--ink:#f6f3ee;--mute:rgba(246,243,238,.62);--line:rgba(246,243,238,.12);--ease:cubic-bezier(.2,.7,.1,1);
  font-family:Pretendard,"Pretendard Variable",-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",system-ui,sans-serif}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);-webkit-font-smoothing:antialiased;overflow-x:hidden;word-break:keep-all;overflow-wrap:anywhere}
a{color:inherit;text-decoration:none}
.top{position:fixed;inset:0 0 auto;z-index:30;display:flex;justify-content:space-between;align-items:center;padding:16px clamp(16px,4vw,44px);transition:background .3s,backdrop-filter .3s}
.top.solid{background:color-mix(in srgb,var(--bg) 80%,transparent);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.top .home{font-weight:800;letter-spacing:-.02em;font-size:15px;display:flex;align-items:center;gap:8px;opacity:.9}
.top .home span{opacity:.55;font-weight:600}
.top .mini{display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border-radius:99px;background:var(--a);color:#111;font-weight:800;font-size:14px;transform:translateY(-6px);opacity:0;transition:all .35s var(--ease);pointer-events:none}
.top.solid .mini{transform:none;opacity:1;pointer-events:auto}
.hero{position:relative;min-height:100svh;display:grid;align-items:end;overflow:hidden;isolation:isolate}
.hero .bgimg{position:absolute;inset:-8%;background:center/cover no-repeat;z-index:-2;filter:blur(38px) saturate(1.4) brightness(.55);animation:ken 24s ease-in-out infinite alternate;will-change:transform}
.hero.solo .inner{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:clamp(24px,4vw,64px);align-items:center;padding-top:110px}
.art{position:relative;perspective:1400px}
.art img{width:100%;height:auto;display:block;border-radius:24px;box-shadow:0 50px 120px -30px rgba(0,0,0,.85),0 0 0 1px rgba(255,255,255,.08);transform:rotateY(-12deg) rotateX(4deg);animation:float 7s ease-in-out infinite;opacity:0;animation:float 7s ease-in-out infinite,pop 1.1s .2s var(--ease) forwards}
@keyframes float{50%{translate:0 -14px}}
@keyframes pop{from{opacity:0;transform:rotateY(-30deg) rotateX(10deg) scale(.9)}to{opacity:1;transform:rotateY(-12deg) rotateX(4deg)}}
@media(max-width:860px){.hero.solo .inner{grid-template-columns:1fr;padding-top:84px}.hero.solo .art{order:-1}.art img{transform:none}}
.hero::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(0,0,0,.1) 0%,rgba(0,0,0,0) 40%,color-mix(in srgb,var(--bg) 60%,transparent) 80%,var(--bg) 100%)}
@keyframes ken{from{transform:scale(1.02) translate(0,0)}to{transform:scale(1.12) translate(-1.5%,-1%)}}
.hero .inner{width:100%;max-width:1200px;margin:0 auto;padding:0 clamp(20px,5vw,48px) clamp(48px,9vh,96px)}
.eyebrow{font-size:13px;letter-spacing:.18em;text-transform:uppercase;color:var(--a);font-weight:700}
.hero h1{margin:12px 0 0;font-size:clamp(56px,11vw,150px);line-height:.9;letter-spacing:-.055em;font-weight:900;text-shadow:0 10px 40px rgba(0,0,0,.35)}
.hero h1 .w{display:inline-block;opacity:0;transform:translateY(40px);animation:up .9s var(--ease) forwards}
@keyframes up{to{opacity:1;transform:none}}
.hero .tag{font-size:clamp(18px,2.2vw,26px);font-weight:700;margin:16px 0 0;opacity:0;animation:up .9s .35s var(--ease) forwards}
.hero .lead{max-width:36em;color:var(--mute);line-height:1.7;font-size:clamp(15px,1.3vw,17px);margin:14px 0 0;opacity:0;animation:up .9s .5s var(--ease) forwards}
.ctas{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px;opacity:0;animation:up .9s .65s var(--ease) forwards}
.btn{display:inline-flex;align-items:center;gap:12px;padding:18px 28px;border-radius:99px;font-weight:850;font-size:18px;transition:transform .3s var(--ease),box-shadow .3s}
.btn.p{background:var(--a);color:#111;box-shadow:0 18px 50px -16px var(--a)}
.btn.p:hover{transform:translateY(-3px) scale(1.02)}
.btn.g{border:1.5px solid var(--line);color:var(--ink);font-size:16px;padding:16px 22px}
.btn.g:hover{border-color:var(--ink)}
.pulse{position:relative}
.pulse::before{content:"";position:absolute;inset:0;border-radius:inherit;border:2px solid var(--a);animation:ring 2.2s infinite}
@keyframes ring{0%{opacity:.8;transform:scale(1)}100%{opacity:0;transform:scale(1.25)}}
.micro{margin:14px 0 0;font-size:13px;color:var(--mute);opacity:0;animation:up .9s .72s var(--ease) forwards}
.stats{display:flex;gap:clamp(24px,5vw,64px);margin-top:42px;opacity:0;animation:up .9s .8s var(--ease) forwards}
.stats b{display:block;font-size:clamp(26px,3vw,38px);font-weight:900;letter-spacing:-.03em}
.stats span{font-size:13px;color:var(--mute)}
section.blk{max-width:1200px;margin:0 auto;padding:clamp(70px,12vh,130px) clamp(20px,5vw,48px) 0}
.blk h2{font-size:clamp(32px,4.6vw,60px);letter-spacing:-.045em;line-height:1.02;margin:0 0 28px;font-weight:900}
.blk h2 em{font-style:normal;color:var(--a)}
.video{display:block;position:relative;border-radius:26px;overflow:hidden;border:1px solid var(--line);background:#000;aspect-ratio:16/9;box-shadow:0 40px 120px -40px var(--a)}
.video video,.video img{width:100%;height:100%;object-fit:cover;display:block}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:18px}
.card{background:linear-gradient(160deg,var(--bg2),color-mix(in srgb,var(--bg2) 60%,var(--bg)));border:1px solid var(--line);border-radius:22px;padding:28px 26px;position:relative;overflow:hidden}
.card::after{content:"";position:absolute;width:220px;height:220px;right:-80px;top:-80px;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--a) 35%,transparent),transparent 70%);opacity:.55}
.card h3{margin:0 0 14px;font-size:20px;letter-spacing:-.02em}
.card ol,.card ul{margin:0;padding-left:20px;line-height:1.75;color:rgba(246,243,238,.82);font-size:15.5px}
.card li{margin:6px 0}
.card li::marker{color:var(--a);font-weight:800}
.two{display:grid;grid-template-columns:1fr 1fr;gap:18px}
@media(max-width:760px){.two{grid-template-columns:1fr}}
.kbd li{list-style:none;margin-left:-20px;padding-left:28px;position:relative}
.kbd li::before{content:"";position:absolute;left:4px;top:.62em;width:10px;height:10px;border-radius:3px;background:var(--a)}
.chips{display:flex;flex-wrap:wrap;gap:10px}
.chips a{padding:12px 18px;border-radius:99px;border:1px solid var(--line);font-weight:700;font-size:15px;transition:all .25s}
.chips a:hover{background:var(--ink);color:#111}
.more{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}
.more a{border:1px solid var(--line);border-radius:18px;padding:20px;display:flex;flex-direction:column;gap:6px;position:relative;overflow:hidden;transition:transform .3s var(--ease),border-color .3s}
.more a:hover{transform:translateY(-4px);border-color:var(--c)}
.more a b{font-size:19px;letter-spacing:-.02em}
.more a span{font-size:13px;color:var(--mute)}
.more a i{position:absolute;left:0;right:0;bottom:0;height:3px;background:var(--c);transform:scaleX(.15);transform-origin:left;transition:transform .4s var(--ease)}
.more a:hover i{transform:scaleX(1)}
footer{max-width:1200px;margin:0 auto;padding:90px clamp(20px,5vw,48px) 50px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;color:var(--mute);font-size:13px}
footer a:hover{color:var(--ink)}
.rv{opacity:0;transform:translateY(40px);transition:opacity .9s var(--ease),transform .9s var(--ease)}
.rv.in{opacity:1;transform:none}
.sticky-play{position:fixed;left:50%;bottom:18px;transform:translate(-50%,120%);z-index:25;transition:transform .45s var(--ease)}
.sticky-play.on{transform:translate(-50%,0)}
@media(min-width:761px){.sticky-play{display:none}}
/* one-line hub */
.games{display:grid;gap:22px}
.game{display:grid;grid-template-columns:1.05fr 1fr;gap:clamp(20px,4vw,48px);align-items:center;border:1px solid var(--line);border-radius:28px;padding:clamp(20px,3vw,36px);background:linear-gradient(150deg,var(--bg2),var(--bg));position:relative;overflow:hidden}
.game:nth-child(even){grid-template-columns:1fr 1.05fr}
.game:nth-child(even) .shots{order:2}
@media(max-width:860px){.game,.game:nth-child(even){grid-template-columns:1fr}.game:nth-child(even) .shots{order:0}}
.game .icon{width:64px;height:64px;border-radius:16px;box-shadow:0 10px 30px -10px rgba(0,0,0,.6)}
.game h3{font-size:clamp(34px,4vw,52px);letter-spacing:-.045em;margin:14px 0 2px;font-weight:900}
.game .sub{color:var(--g);font-weight:700}
.shots{position:relative;height:clamp(360px,46vw,540px)}
.shots img{position:absolute;top:50%;left:50%;height:80%;width:auto;border-radius:22px;box-shadow:0 30px 80px -30px rgba(0,0,0,.8);transition:transform .8s var(--ease)}
.shots img:nth-child(1){transform:translate(-100%,-46%) rotate(-7deg)}
.shots img:nth-child(2){transform:translate(-50%,-52%);z-index:2}
.shots img:nth-child(3){transform:translate(0%,-46%) rotate(7deg)}
.game:hover .shots img:nth-child(1){transform:translate(-112%,-46%) rotate(-10deg)}
.game:hover .shots img:nth-child(3){transform:translate(12%,-46%) rotate(10deg)}
.game .btn.p{background:var(--g);color:#fff;box-shadow:0 18px 50px -16px var(--g)}
.hero.lines{align-items:center}
#lines{position:absolute;inset:0;width:100%;height:100%;z-index:-2}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.001s!important;animation-iteration-count:1!important;transition-duration:.001s!important}}
`;
}

/** Google Play 링크. Play 표준 referrer 파라미터로 유입 출처를 남긴다 (2026-12-21, 실험 G-1221-06) */
function playStore(id, campaign, label, cls = 'btn g') {
  const href = `https://play.google.com/store/apps/details?id=${id}&amp;referrer=utm_source%3Dsuikme%26utm_medium%3Dweb%26utm_campaign%3D${campaign}`;
  return `<a class="${cls}" href="${href}" rel="noopener" onclick="gtag('event','play_store_click',{app_id:'${id}',placement:'${campaign}'})">${esc(label)} ↗</a>`;
}

/**
 * 플레이 화면(/bend-line/ 등) 맨 아래 앱 설치 띠. 게임이 --banner-h만큼 아래를 비우므로(#stage) 판·단추와 겹치지 않는다.
 * 잘못 눌리지 않게 띠 전체가 아니라 가운데 알약만 링크다. 설치할 수 없는 iPhone·iPad에서는 띠를 없앤다.
 * 옛 브라우저도 여는 화면이라 inset·gap·min() 같은 새 CSS를 쓰지 않는다.
 */
export function withAppBar(html, g) {
  const href = `https://play.google.com/store/apps/details?id=${g.play}&amp;referrer=utm_source%3Dsuikme%26utm_medium%3Dweb%26utm_campaign%3D${g.slug}-play`;
  const css = `<style>html.app-bar{--banner-h:48px}#app-bar{display:none}.app-bar #app-bar{display:block;position:fixed;left:0;right:0;bottom:0;height:47px;padding-bottom:env(safe-area-inset-bottom,0px);text-align:center;background:${g.light};border-top:1px solid rgba(0,0,0,.1)}#app-bar a{display:inline-block;margin-top:6px;padding:0 18px;height:35px;line-height:35px;border-radius:18px;background:${g.color};color:#fff;font:700 14px/35px system-ui,-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;text-decoration:none}</style>
    <script>if(!/iPhone|iPad|iPod/.test(navigator.userAgent)&&!(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1))document.documentElement.className='app-bar'</script>`;
  const bar = `<div id="app-bar"><a href="${href}" target="_blank" rel="noopener">안드로이드 앱 받기 · Google Play</a></div>`;
  return html.replace('</head>', `  ${css}\n  </head>`).replace('</body>', `  ${bar}\n  </body>`);
}

function words(t) {
  return t.split(' ').map((w, i) => `<span class="w" style="animation-delay:${i * 90}ms">${esc(w)}</span>`).join(' ');
}

function moreGames(s) {
  return `<section class="blk rv"><h2>suik.me의 <em>다른 것들</em></h2><div class="more">${
    ALL.filter((g) => g.host !== s.host).map((g) => `<a href="https://${g.host}/" style="--c:${g.color}"><b>${esc(g.name)}</b><span>${esc(g.kind)} · ${g.host}</span><i></i></a>`).join('')
  }<a href="https://suik.me/" style="--c:#f6f3ee"><b>suik.me</b><span>전체 보기</span><i></i></a></div></section>`;
}

function footer(s) {
  return `<footer><span>© 2026 suik.me · ${esc(s.title)}</span><span><a href="https://suik.me/">suik.me</a> · <a href="https://mac.suik.me/contact/">문의</a></span></footer>`;
}

const SCRIPT = `<script>
(()=>{const t=document.querySelector('.top'),sp=document.querySelector('.sticky-play');
const on=()=>{const y=scrollY>innerHeight*.6;t.classList.toggle('solid',y);sp&&sp.classList.toggle('on',y)};addEventListener('scroll',on,{passive:true});on();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
const bg=document.querySelector('.bgimg');if(bg&&!matchMedia('(prefers-reduced-motion: reduce)').matches){addEventListener('scroll',()=>{bg.style.translate='0 '+(scrollY*.25)+'px'},{passive:true})}
const v=document.querySelector('video');if(v){new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?v.play().catch(()=>{}):v.pause())).observe(v)}
})();
</script>`;

/** 게임 하나짜리 사이트 (겜토리·Rust & Shine·Color Stroke) */
export function gamePage(s) {
  return `${head(s)}
<body>
<nav class="top"><a class="home" href="https://suik.me/">suik.me <span>/ ${esc(s.title)}</span></a><a class="mini" href="/play/">${play} 플레이</a></nav>
<header class="hero solo">
  <div class="bgimg" style="background-image:url(/cover.jpg)"></div>
  <div class="inner"><div>
    <div class="eyebrow">${esc(s.en)} · 무료 웹 게임</div>
    <h1>${words(s.title)}</h1>
    <p class="tag">${esc(s.tagline)}</p>
    <p class="lead">${esc(s.lead)}</p>
    <div class="ctas"><a class="btn p pulse" href="/play/">${play} 무료로 바로 플레이</a><a class="btn g" href="#how">규칙 먼저 보기 ${arrow}</a>${s.play ? playStore(s.play, s.host.split('.')[0] + '-hero', 'Google Play에서 앱 받기') : ''}</div>
    <p class="micro">가입·설치 없음 · PC와 모바일 · 진행은 이 기기에 자동 저장${s.play ? ' · 안드로이드 앱도 있어요' : ''}</p>
    <div class="stats">${s.stats.map(([b, t]) => `<div><b>${esc(b)}</b><span>${esc(t)}</span></div>`).join('')}</div>
  </div><a class="art" href="/play/" aria-label="${esc(s.title)} 플레이"><img src="/cover.jpg" width="1920" height="1080" alt="${esc(s.title)} 게임 화면 대표 그림"></a></div>
</header>
<section class="blk rv"><h2>설치 없이, <em>지금 바로</em>.</h2>
  <a class="video" href="/play/" aria-label="${esc(s.title)} 플레이"><video src="/preview.mp4" poster="/cover.jpg" muted loop playsinline preload="none"></video></a>
</section>
<section class="blk" id="how"><h2 class="rv">${esc(s.title)}, <em>이렇게 플레이</em>해요</h2>
  <div class="cards">${s.sections.map((x) => `<div class="card rv"><h3>${esc(x.h)}</h3><ol>${x.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ol></div>`).join('')}</div>
  <div class="ctas rv" style="opacity:1;animation:none;justify-content:center;margin-top:34px"><a class="btn p" href="/play/">${play} 규칙 알았으니 플레이</a>${s.howto ? `<a class="btn g" href="/how-to-play/">${esc(s.howto)} ${arrow}</a>` : ''}${(s.more ?? []).map(([h, t]) => `<a class="btn g" href="${h}">${esc(t)} ${arrow}</a>`).join('')}</div>
</section>
<section class="blk"><div class="two">
  <div class="card rv kbd"><h3>조작</h3><ul>${s.controls.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>
  <div class="card rv kbd"><h3>팁</h3><ul>${s.tips.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>
</div></section>
${s.play ? `<section class="blk rv"><h2>휴대폰에서는 <em>앱으로</em></h2><p style="color:var(--mute);margin:0 0 18px">같은 게임을 Google Play에서 안드로이드 앱으로 받을 수 있어요. 홈 화면에서 바로 열립니다. 앱 진행 기록은 웹과 따로 저장돼요.</p><div class="ctas" style="opacity:1;animation:none">${playStore(s.play, s.host.split('.')[0] + '-bottom', 'Google Play에서 다운로드', 'btn p')}</div></section>` : ''}
<section class="blk rv"><h2>게임 포털에서도 <em>만날 수 있어요</em></h2><div class="chips">${s.elsewhere.map(([n, u]) => `<a href="${u}" rel="noopener">${esc(n)} ↗</a>`).join('')}</div></section>
${moreGames(s)}
${footer(s)}
<a class="btn p sticky-play" href="/play/">${play} 무료로 바로 플레이</a>
${SCRIPT}
</body></html>`;
}

/** 한붓그리기: 퍼즐 두 편 (Bend Line · Room Run) */
export function onelinePage(s) {
  const linesJs = `<script>
(()=>{const cv=document.getElementById('lines'),c=cv.getContext('2d'),D=Math.min(devicePixelRatio||1,2),red=matchMedia('(prefers-reduced-motion: reduce)').matches;
const cols=['#2fa36b','#3a5bd9','#2fc48d','#f2b84b','#e8668a'];let W,H,cell,snakes=[];
function size(){W=cv.width=cv.clientWidth*D;H=cv.height=cv.clientHeight*D;cell=Math.max(40*D,Math.min(W,H)/10);snakes=Array.from({length:7},(_,i)=>mk(i))}
function mk(i){const x=Math.floor(Math.random()*W/cell),y=Math.floor(Math.random()*H/cell);return{p:[[x,y]],c:cols[i%cols.length],d:Math.floor(Math.random()*4),t:0}}
const dirs=[[1,0],[0,1],[-1,0],[0,-1]];
function step(s){const [x,y]=s.p[s.p.length-1];let d=s.d;if(Math.random()<.35)d=(d+(Math.random()<.5?1:3))%4;const nx=x+dirs[d][0],ny=y+dirs[d][1];
 if(nx<0||ny<0||nx>W/cell||ny>H/cell||s.p.some(([a,b])=>a===nx&&b===ny)){s.d=(d+1)%4;return}s.d=d;s.p.push([nx,ny]);if(s.p.length>26)s.p.shift()}
function draw(){c.clearRect(0,0,W,H);c.fillStyle='rgba(246,243,238,.08)';for(let x=0;x<W/cell+1;x++)for(let y=0;y<H/cell+1;y++){c.beginPath();c.arc(x*cell+cell/2,y*cell+cell/2,1.5*D,0,7);c.fill()}
 c.lineCap='round';c.lineJoin='round';for(const s of snakes){c.strokeStyle=s.c;c.lineWidth=cell*.2;c.globalAlpha=.55;c.beginPath();s.p.forEach(([x,y],i)=>i?c.lineTo(x*cell+cell/2,y*cell+cell/2):c.moveTo(x*cell+cell/2,y*cell+cell/2));c.stroke();
 const [hx,hy]=s.p[s.p.length-1];c.globalAlpha=1;c.fillStyle=s.c;c.beginPath();c.arc(hx*cell+cell/2,hy*cell+cell/2,cell*.16,0,7);c.fill()}c.globalAlpha=1}
size();addEventListener('resize',size);let last=0;function loop(n){if(n-last>130){snakes.forEach(step);last=n}draw();if(!red)requestAnimationFrame(loop)}requestAnimationFrame(loop)})();
</script>`;
  return `${head(s)}
<body>
<nav class="top"><a class="home" href="https://suik.me/">suik.me <span>/ ${esc(s.title)}</span></a><a class="mini" href="#games">${play} 퍼즐 고르기</a></nav>
<header class="hero lines">
  <canvas id="lines" aria-hidden="true"></canvas>
  <div class="inner">
    <div class="eyebrow">${esc(s.en)} · 무료 웹 퍼즐</div>
    <h1>${words(s.title)}</h1>
    <p class="tag">${esc(s.tagline)}</p>
    <p class="lead">${esc(s.lead)}</p>
    <div class="ctas">${s.games.map((g) => `<a class="btn p" style="--a:${g.color}" href="/${g.slug}/">${play} ${esc(g.name)} 플레이</a>`).join('')}</div>
    <p class="micro">가입·설치 없음 · PC와 모바일 · 무료 힌트 · 진행은 이 기기에 자동 저장${s.games.some((g) => g.play) ? ' · 두 퍼즐 모두 안드로이드 앱도 있어요' : ''}</p>
    <div class="stats">${s.stats.map(([b, t]) => `<div><b>${esc(b)}</b><span>${esc(t)}</span></div>`).join('')}</div>
  </div>
</header>
<section class="blk" id="games"><h2 class="rv">규칙 하나, <em>선 하나</em>. 어느 퍼즐부터 할까요?</h2><div class="games">
${s.games.map((g) => `<article class="game rv" style="--g:${g.color}">
  <div class="shots">${g.media.shots.map((_, i) => `<img src="/img/${g.slug}-${i + 1}.jpg" width="506" height="900" alt="${esc(g.name)} 퍼즐 화면 ${i + 1}" loading="lazy">`).join('')}</div>
  <div>
    <img class="icon" src="/img/${g.slug}-icon.png" width="64" height="64" alt="">
    <h3>${esc(g.name)}</h3><div class="sub">${esc(g.sub)}</div>
    <ol style="margin:18px 0 0;padding-left:20px;line-height:1.75;color:rgba(246,243,238,.82)">${g.rules.map((r) => `<li>${esc(r)}</li>`).join('')}</ol>
    <p style="color:var(--mute);margin:14px 0 0">팁: ${esc(g.tip)}</p>
    <div class="ctas" style="opacity:1;animation:none"><a class="btn p" href="/${g.slug}/">${play} ${esc(g.name)} 플레이</a>${g.play ? playStore(g.play, g.slug, 'Google Play 앱') : ''}</div>
  </div>
</article>`).join('')}
</div></section>
<section class="blk"><div class="card rv kbd"><h3>공통</h3><ul>${s.controls.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>${s.howto ? `<div class="ctas rv" style="opacity:1;animation:none;justify-content:center;margin-top:34px"><a class="btn g" href="/how-to-play/">${esc(s.howto)} ${arrow}</a></div>` : ''}</section>
${moreGames(s)}
${footer(s)}
${SCRIPT}
${linesJs}
</body></html>`;
}
