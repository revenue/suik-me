// gamtori.suik.me/how-to-play/ 윷놀이 규칙과 공략. build.mjs가 정적 HTML로 만든다.
// 규칙은 게임 코드(boardgame-world src/games/{yut,lantern}/engine.ts, src/core/traps.ts)에서 확인한 것만 적는다. 게임 규칙이 바뀌면 여기도 고친다.
// 작전 비교 등 수치는 yut-stats.json (scripts/yut-stats.mjs로 다시 잰다), 확률표는 yut-odds.mjs.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { GA_ID } from './sites.mjs';
import { PAGE_CSS } from './about.mjs';
import { yutOdds, catchOdds } from './yut-odds.mjs';

const ST = JSON.parse(readFileSync(join(import.meta.dirname, 'yut-stats.json'), 'utf8'));
export const UPDATED = '2026-12-25';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const Q = 0.6;
const f1 = (v) => v.toFixed(1);
const pct = (v) => f1(v * 100) + '%';

// [열쇠, 이름, 젖혀진 가락, 가는 칸]
const THROWS = [
  ['do', '도', '1개', '1칸'], ['gae', '개', '2개', '2칸'], ['geol', '걸', '3개', '3칸'],
  ['yut', '윷', '4개 모두', '4칸, 한 번 더'], ['mo', '모', '없음(모두 엎어짐)', '5칸, 한 번 더'], ['back', '빽도', '표시한 1개만', '뒤로 1칸'],
];
const DIST = [-1, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const distName = (n) => (n < 0 ? '상대 바로 뒤' : `상대보다 ${n}칸 앞`);
const PLANS = [
  ['mix', '잡기, 지름길, 업기 순으로 고르기'], ['catch', '잡을 수 있으면 잡기'], ['stack', '업을 수 있으면 업기'],
  ['fresh', '새 말부터 내보내기'], ['short', '모서리와 방에 멈추기'], ['lead', '맨 앞 말만 몰고 가기'],
];

// 말판: 참먹이(오른쪽 아래)에서 위로 출발해 시계 반대 방향
const NODE = (() => {
  const o = {}, a = 30, b = 330, s = (b - a) / 5, m = (a + b) / 2;
  for (let i = 0; i < 5; i++) { o['o' + i] = [b, b - s * i]; o['o' + (5 + i)] = [b - s * i, a]; o['o' + (10 + i)] = [a, a + s * i]; o['o' + (15 + i)] = [a + s * i, b]; }
  const mid = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], c = [m, m];
  o.X = c;
  [['a', 'o5'], ['c', 'o10']].forEach(([k, n]) => { o[k + 1] = mid(o[n], c, 1 / 3); o[k + 2] = mid(o[n], c, 2 / 3); });
  [['b', 'o15'], ['d', 'o0']].forEach(([k, n]) => { o[k + 1] = mid(c, o[n], 1 / 3); o[k + 2] = mid(c, o[n], 2 / 3); });
  return o;
})();
const seq = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => 'o' + (a + i));
// 엔진 ROUTES와 같은 길 (끝의 났음 자리는 뺌). tests/yut-odds.test.mjs가 대조한다
export const PATHS = {
  short: [...seq(1, 5), 'a1', 'a2', 'X', 'd1', 'd2', 'o0'],
  mo: [...seq(1, 5), 'a1', 'a2', 'X', 'b1', 'b2', ...seq(15, 19), 'o0'],
  dwit: [...seq(1, 10), 'c1', 'c2', 'X', 'd1', 'd2', 'o0'],
  outer: [...seq(1, 19), 'o0'],
};
const ROUTE_INFO = [
  ['short', '모와 방에 모두 멈춤', '모에서 꺾고, 방에서 다시 꺾습니다. 가장 짧은 길입니다.'],
  ['mo', '모에만 멈춤', '방을 지나쳐 찌모 쪽으로 내려갑니다.'],
  ['dwit', '뒷모에 멈춤', '뒷모에서 꺾어 방을 지나 곧장 참먹이로 갑니다.'],
  ['outer', '어디에도 멈추지 않음', '바깥을 한 바퀴 돕니다.'],
];
const pts = (k) => ['o0', ...PATHS[k]].map((n) => NODE[n].map((v) => Math.round(v * 10) / 10).join(',')).join(' ');
function board() {
  const big = { o0: '참먹이', o5: '모', o10: '뒷모', o15: '찌모', X: '방' };
  const at = { o0: [330, 364], o5: [330, 7], o10: [30, 7], o15: [30, 364], X: [180, 154] };
  return `<svg viewBox="0 -8 360 380" role="img" aria-label="윷판 29칸. 오른쪽 아래 참먹이에서 출발해 오른쪽 위 모, 왼쪽 위 뒷모, 왼쪽 아래 찌모를 거쳐 돌아옵니다. 가운데가 방입니다.">
<path class="ln" d="M330 330V30H30V330ZM330 30L30 330M30 30L330 330"/>
<polyline id="route" points="${pts('short')}"/>
${Object.entries(NODE).map(([n, [x, y]]) => `<circle cx="${Math.round(x * 10) / 10}" cy="${Math.round(y * 10) / 10}" r="${big[n] ? 14 : 8}"${big[n] ? ' class="big"' : ''}/>`).join('')}
${Object.entries(big).map(([n, t]) => `<text x="${at[n][0]}" y="${at[n][1]}">${t}</text>`).join('')}
</svg>`;
}

const CSS = `
:root{--bg:#1d1020;--line:#46304a;--mute:#b7a6b8;--soft:#ddd2dc;--accent:#ff9f2e}
main p,main li{max-width:40em}
h3{font-size:19px;letter-spacing:-.02em;margin:28px 0 8px}
section ul{margin:0 0 14px;padding-left:20px;color:var(--soft)}
section li{margin:6px 0}
.play{display:inline-block;padding:13px 22px;border-radius:12px;background:var(--accent);color:#1d1020!important;font-weight:800;text-decoration:none}
.play:hover{background:#ffb458}
.lead{margin-bottom:20px}
.first{margin:0 0 40px}
table{width:100%;border-collapse:collapse;margin:0 0 14px;font-variant-numeric:tabular-nums}
caption{text-align:left;color:var(--mute);font-size:15px;padding-bottom:6px}
th,td{text-align:left;padding:10px 10px 10px 0;border-top:1px solid var(--line);vertical-align:top;font-weight:400}
thead th{color:var(--mute);font-size:14px;border-top:0}
tbody th{font-weight:750;white-space:nowrap}
td.n,th.n{text-align:right;padding-right:0;white-space:nowrap}
.aff{border:1px solid var(--line);border-radius:12px;padding:16px 18px;margin-top:18px}
.aff .note{margin-bottom:4px}
.aff a{display:block;padding:10px 0;font-weight:700}
.note{color:var(--mute)!important;font-size:15px}
.board{display:block;max-width:400px;margin:0 0 12px}
.board svg{display:block;width:100%;height:auto;overflow:visible}
.ln{fill:none;stroke:#6b4f6e;stroke-width:2}
#route{fill:none;stroke:var(--accent);stroke-width:7;stroke-linejoin:round;stroke-linecap:round}
circle{fill:#1d1020;stroke:#cdbccf;stroke-width:2}
circle.big{fill:#46304a;stroke:#f3f1ec}
.board text{fill:var(--ink);font-size:15px;font-weight:700;text-anchor:middle}
.pick{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}
.pick button{font:inherit;font-size:15px;color:var(--ink);background:none;border:1px solid #6b4f6e;border-radius:10px;padding:9px 13px;cursor:pointer}
.pick button[aria-pressed=true]{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent)}
.set{display:flex;flex-wrap:wrap;gap:10px 26px;align-items:center;margin:0 0 16px}
.set label{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px}
.set input[type=range]{width:200px;max-width:100%;height:32px;accent-color:var(--accent)}
.set input[type=checkbox]{width:22px;height:22px;accent-color:var(--accent)}
.bar{display:block;height:8px;border-radius:4px;background:var(--accent);margin-top:6px;min-width:2px}
[hidden]{display:none!important}
`;

export function howtoGamtori() {
  const url = 'https://gamtori.suik.me/how-to-play/';
  const title = '윷놀이 규칙과 공략: 지름길, 업기, 잡힐 확률 | 겜토리';
  const desc = '윷놀이 규칙을 말판 그림으로 정리하고, 상대보다 몇 칸 앞이 위험한지와 어떤 작전이 많이 이기는지 게임 엔진으로 계산했습니다. 등불 레이스 규칙도 있습니다.';
  const odds = yutOdds(Q, true), d = Object.fromEntries(DIST.map((n) => [n, catchOdds(odds, n)]));
  const top = Math.max(...Object.values(d));
  const s = ST.solo, p = ST.plans;
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Article', '@id': url, url, headline: '윷놀이 규칙과 공략', description: desc, inLanguage: 'ko', datePublished: '2026-12-25', dateModified: UPDATED, image: 'https://gamtori.suik.me/og.jpg',
      author: { '@type': 'Organization', name: '와이제이스토어', url: 'https://suik.me/about/' }, publisher: { '@type': 'Organization', name: 'suik.me', url: 'https://suik.me/' }, about: { '@type': 'VideoGame', name: '겜토리', url: 'https://gamtori.suik.me/' } },
    { '@type': 'BreadcrumbList', itemListElement: [['suik.me', 'https://suik.me/'], ['겜토리', 'https://gamtori.suik.me/'], ['윷놀이 규칙과 공략', url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  ] };
  return `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:locale" content="ko_KR">
<meta property="og:site_name" content="suik.me">
<meta property="og:image" content="https://gamtori.suik.me/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#1d1020">
<link rel="icon" href="/icon.png">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","${GA_ID}",{content_group:"gamtori"});</script>
<style>${PAGE_CSS}${CSS}</style>
</head>
<body>
<header class="wrap top"><a href="/">겜토리</a></header>
<main class="wrap">
<h1>윷놀이 규칙과 공략</h1>
<p class="lead">말 네 개를 먼저 모두 내보내면 이깁니다. 규칙은 말판 그림으로 정리했고, 확률과 작전별 승률은 겜토리 윷놀이의 게임 엔진으로 계산했습니다.</p>
<p class="first"><a class="play" href="/play/" onclick="gtag('event','howto_play_click',{placement:'top'})">윷놀이 바로 하기</a></p>

<section id="throw"><h2>도개걸윷모는 몇 칸씩 가나요?</h2><div>
<p>윷가락 네 개를 던져, 평평한 면이 위로 온(젖혀진) 가락을 셉니다.</p>
<table><thead><tr><th scope="col">이름</th><th scope="col">젖혀진 가락</th><th scope="col">가는 칸</th><th scope="col" class="n">확률</th></tr></thead><tbody>
${THROWS.map(([k, n, c, v]) => `<tr><th scope="row">${n}</th><td>${c}</td><td>${v}</td><td class="n" data-odds="${k}">${pct(odds[k])}</td></tr>`).join('\n')}
</tbody></table>
<p class="note">확률은 가락 하나가 젖혀질 확률을 <span data-q>60</span>%로 보고 계산했습니다. 겜토리가 쓰는 값입니다. 실제 윷은 모양과 바닥에 따라 다릅니다.</p>
<p>윷이나 모가 나오면 한 번 더 던집니다. 나온 결과를 모아 두었다가 원하는 순서로, 서로 다른 말에 나눠 써도 됩니다.</p>
<p>빽도는 가락 하나에 표시를 해 두고 그것만 젖혀졌을 때 뒤로 한 칸 가는 규칙입니다. 아래 백과사전 설명에는 나오지 않으니, 넣을지 말지 시작 전에 정하세요. 겜토리에는 들어 있습니다. 판 위에 말이 없을 때 나온 빽도는 그냥 넘어갑니다.</p>
</div></section>

<section id="board"><h2>지름길은 언제 타나요?</h2><div>
<p>모, 뒷모, 방에 정확히 멈췄을 때만 꺾습니다. 지나치면 가던 길로 계속 갑니다.</p>
<div class="board">${board()}</div>
<div class="pick" id="pick" hidden>${ROUTE_INFO.map(([k, n], i) => `<button type="button" data-r="${k}" aria-pressed="${!i}">${n}</button>`).join('')}</div>
<table><caption>출발해서 말이 날 때까지 필요한 칸 수</caption><tbody>
${ROUTE_INFO.map(([k, n, t]) => `<tr><th scope="row" style="white-space:normal">${n}</th><td>${t}</td><td class="n">${PATHS[k].length + 1}칸</td></tr>`).join('\n')}
</tbody></table>
<p>참먹이에 멈춘 말은 아직 난 것이 아닙니다. 한 칸이라도 더 가서 참먹이를 지나야 납니다. 남는 칸 수는 버립니다.</p>
<p>말 하나를 혼자 보내면 나기까지 평균 ${f1(s.throws.start)}번을 던져야 합니다. 모에 멈춘 말은 ${f1(s.throws.mo)}번, 뒷모는 ${f1(s.throws.dwit)}번, 모를 거쳐 방에 멈춘 말은 ${f1(s.throws.bang)}번이 남습니다. 새로 나간 말이 모에 멈출 확률은 ${Math.round(s.hit.mo)}%입니다.</p>
</div></section>

<section id="catch"><h2>잡기와 업기는 어떻게 하나요?</h2><div>
<ul>
<li>상대 말이 있는 칸에 멈추면 잡습니다. 잡힌 말은 처음부터 다시 가고, 잡은 쪽은 한 번 더 던집니다.</li>
<li>내 말이 있는 칸에 멈추면 업습니다. 그때부터 한 덩어리로 움직입니다.</li>
<li>업힌 말이 잡히면 모두 함께 처음으로 돌아갑니다.</li>
<li>지나가기만 해서는 잡거나 업지 않습니다.</li>
</ul>
<p>겜토리에서는 내 말이 있는 칸에 멈추면 저절로 업힙니다. 문화체육관광부 설명처럼 따로 갈 수 있게 하는 집도 있으니, 모여서 할 때는 먼저 정하세요.</p>
<aside class="aff"><p class="note">아래 쿠팡 링크는 쿠팡 파트너스 활동의 일환으로, 구매가 일어나면 suik.me가 일정액의 수수료를 받습니다. 구매 가격은 같습니다.</p>
<a href="https://link.coupang.com/a/jLhAR0jO0W" target="_blank" rel="sponsored nofollow noopener" onclick="gtag('event','affiliate_click',{page:'gamtori-howto',item:'yut-set'})">집에 윷이 없다면: 쿠팡에서 윷놀이 세트 보기</a></aside>
</div></section>

<section id="danger"><h2>상대보다 몇 칸 앞이 위험한가요?</h2><div>
<p>두세 칸 앞이 가장 위험합니다. 개와 걸이 가장 자주 나오기 때문입니다. 젖혀질 확률이 60%일 때, 세 칸 앞에서 네 칸 앞으로 옮겨 서면 잡힐 확률이 ${Math.round(d[3] * 100)}%에서 ${Math.round(d[4] * 100)}%로 떨어집니다.</p>
<div class="set" id="set" hidden>
<label>가락이 젖혀질 확률 <input type="range" id="q" min="40" max="70" value="60"><output id="qv" for="q">60%</output></label>
<label><input type="checkbox" id="bd" checked> 빽도 넣기</label>
</div>
<table><caption>상대 말 하나가 다음 차례에 내 말을 잡을 확률</caption><tbody>
${DIST.map((n) => `<tr><th scope="row">${distName(n)}</th><td style="width:50%"><span class="bar" data-bar="${n}" style="width:${f1((d[n] / top) * 100)}%"></span></td><td class="n" data-d="${n}">${pct(d[n])}</td></tr>`).join('\n')}
</tbody></table>
<p class="note">상대 말이 이미 판 위에 있고, 둘 사이에서 길이 갈리지 않을 때의 값입니다. 윷이나 모로 더 던지는 경우도 넣었습니다. 상대 말이 여럿이면 더 위험합니다.</p>
</div></section>

<section id="plan"><h2>어떤 작전이 많이 이기나요?</h2><div>
<p>작전마다 한 가지 기준만 지키게 하고, 아무 말이나 움직이는 상대와 ${(ST.games / 10000).toFixed(0)}만 판씩 붙였습니다.</p>
<table><caption>아무 말이나 움직이는 상대를 이긴 비율</caption><tbody>
${PLANS.map(([k, n]) => `<tr><th scope="row" style="white-space:normal">${n}<span class="bar" style="width:${f1(p[k])}%"></span></th><td class="n">${f1(p[k])}%</td></tr>`).join('\n')}
</tbody></table>
<ul>
<li>잡을 수 있으면 잡으세요. 상대를 돌려보내고 한 번 더 던지기까지 합니다.</li>
<li>맨 앞 말 하나만 몰고 가면 아무렇게나 두는 것보다 못했습니다(${f1(p.lead)}%). 새 말을 함께 내보내세요.</li>
<li>한 기준을 고집하는 것보다 잡기, 지름길, 업기를 차례로 따지는 쪽이 훨씬 많이 이겼습니다.</li>
<li>첫 칸에 있는 말에 빽도가 나오면 참먹이로 물러납니다. 다음에 도만 나와도 그 말은 납니다.</li>
</ul>
<p class="note">함정 칸은 끄고 빽도는 켠 2인전, 먼저 던지는 쪽은 번갈아. 기준에 맞는 수가 없거나 여럿이면 무작위로 골랐습니다. 게임의 ‘어려움’ AI끼리 붙이면 한 판에 평균 ${Math.round(ST.ai.throws)}번 던지고 ${f1(ST.ai.caught)}번 잡으며, 먼저 던진 쪽이 ${f1(ST.ai.first)}% 이겼습니다.</p>
</div></section>

<section id="gamtori"><h2>겜토리 윷놀이는 무엇이 다른가요?</h2><div>
<p>혼자서 AI와 하거나, 휴대폰 한 대로 둘이서 합니다. ‘여럿이’를 고르면 3명, 4명, 2:2 팀전도 됩니다. 팀전은 같은 편이 말 네 개를 함께 씁니다.</p>
<p>전통 규칙에 없는 함정 칸이 네 곳 있습니다. ? 칸에 멈추면 앞뒤로 1~3칸 움직이거나, 다른 함정 칸이나 출발점으로 가거나, 드물게(4%) 바로 납니다. 함정으로 옮겨 간 칸에서도 잡기와 업기는 그대로 일어납니다.</p>
<p>둘이 하는 판과 AI 대전은 함정이 켜진 채로 시작하고, 여럿이 하는 판은 꺼진 채로 시작합니다. 설정의 ‘함정 칸’에서 바꿀 수 있습니다.</p>
</div></section>

<section id="lantern"><h2>등불 레이스는 어떻게 하나요?</h2><div>
<p>겜토리에 함께 들어 있는 주사위 경주입니다. 등불 세 개를 36칸 길 끝의 등불탑에 먼저 모두 넣으면 이깁니다.</p>
<ul>
<li>주사위 두 개를 하나씩 씁니다. 한 등불에 둘 다 써도, 두 등불에 나눠도 됩니다.</li>
<li>같은 눈이 나오면 한 번 더 굴립니다. 상대를 잡아도 한 번 더 굴립니다. 각각 차례마다 한 번까지입니다.</li>
<li>내 등불끼리 같은 칸에 서면 업혀서 함께 갑니다. 상대가 그 칸에 멈추면 모두 출발점으로 돌아갑니다.</li>
<li>바람 칸은 3칸 더, 다리 칸은 6칸을 건너뜁니다. ? 칸은 윷놀이와 같은 함정입니다.</li>
<li>사당 칸에 멈추면 불씨 카드를 받습니다. 두 장까지 갖고, 차례마다 한 장 씁니다. 방패 카드를 쓴 등불은 내 다음 차례까지 잡히지 않습니다.</li>
</ul>
<p><a class="play" href="/play/" onclick="gtag('event','howto_play_click',{placement:'bottom'})">겜토리 바로 하기</a></p>
</div></section>

<section id="more"><h2>설에 함께 볼 것</h2><div>
<ul>
<li><a href="https://nalsem.suik.me/seollal-2027/">2027 설 연휴와 연차 계산</a></li>
<li><a href="https://nalsem.suik.me/sebaetdon/">세뱃돈 계산기</a></li>
<li><a href="https://nalsem.suik.me/folk-holidays-2027/">정월대보름과 음력 명절 날짜</a></li>
</ul>
<h3>출처</h3>
<p>윷가락 읽기, 말판 칸 이름, 지름길, 잡기와 업기: <a href="https://encykorea.aks.ac.kr/Article/E0042794">한국민족문화대백과사전 ‘윷놀이’</a>, <a href="https://www.mcst.go.kr/usr/child/enter/play/yutnori.jsp">문화체육관광부 어린이 누리집 ‘윷놀이’</a>. 집과 지역마다 규칙이 조금씩 다릅니다.</p>
<p class="note">확률과 승률: 겜토리 게임 엔진으로 <time datetime="${UPDATED}">2026년 12월 25일</time> 계산.</p>
</div></section>
</main>
<footer><div class="wrap"><span>© 2026 suik.me</span><a href="/">겜토리 소개</a><a href="/adventure/">모험 길 공략</a><a href="https://suik.me/tools/">도구 찾기</a><a href="https://suik.me/about/">소개와 운영 원칙</a></div></footer>
<script>
(()=>{${yutOdds.toString()}
${catchOdds.toString()}
const $=(i)=>document.getElementById(i),R=${JSON.stringify(Object.fromEntries(Object.keys(PATHS).map((k) => [k, pts(k)])))};
$('pick').hidden=$('set').hidden=false;
$('pick').addEventListener('click',(e)=>{const b=e.target.closest('button');if(!b)return;$('route').setAttribute('points',R[b.dataset.r]);for(const x of $('pick').children)x.setAttribute('aria-pressed',x===b)});
const pc=(v)=>(v*100).toFixed(1)+'%';
function draw(){const q=+$('q').value,o=yutOdds(q/100,$('bd').checked);$('qv').textContent=q+'%';document.querySelectorAll('[data-q]').forEach((e)=>e.textContent=q);
document.querySelectorAll('[data-odds]').forEach((e)=>e.textContent=pc(o[e.dataset.odds]));
const cells=[...document.querySelectorAll('[data-d]')],v=cells.map((e)=>catchOdds(o,+e.dataset.d)),m=Math.max(...v);
cells.forEach((e,i)=>{e.textContent=pc(v[i]);document.querySelector('[data-bar="'+e.dataset.d+'"]').style.width=(v[i]/m*100).toFixed(1)+'%'})}
$('q').addEventListener('input',draw);$('bd').addEventListener('change',draw);draw()})();
</script>
</body>
</html>
`;
}
