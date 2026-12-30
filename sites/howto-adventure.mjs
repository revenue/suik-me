// gamtori.suik.me/adventure/ 모험 길 30단계 지도와 공략. build.mjs가 정적 HTML로 만든다.
// 규칙은 게임 코드(boardgame-world src/games/adventure, src/core/traps.ts)에서 확인한 것만 적는다. 게임 규칙이 바뀌면 여기도 고친다.
// 수치와 지도는 adventure-stats.json (scripts/adventure-stats.mjs로 다시 잰다).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { GA_ID } from './sites.mjs';
import { PAGE_CSS } from './about.mjs';
import { mapSvg } from './adventure-map.mjs';

const ST = JSON.parse(readFileSync(join(import.meta.dirname, 'adventure-stats.json'), 'utf8'));
export const PUBLISHED = '2026-12-30';
const MEASURED = ['2026-12-26', '2026년 12월 26일'];
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const r0 = Math.round;

export const REGIONS = { spring: ['봄 들녘', '깡충 토끼'], summer: ['여름 강가', '느긋 거북'], autumn: ['가을 산길', '호령 호랑이'], winter: ['겨울 섬', '고요 두루미'], night: ['밤의 성곽', '부엉 대감'], mist: ['도깨비 숲', '도깨비 왕'] };
// [이름, 지도 글자, 무슨 일이 생기나, 어떻게 하나]
export const HAZARDS = {
  gust: ['역풍', '역', '멈추면 3칸 뒤로 밀립니다.', '지나가는 것은 괜찮습니다. 멈추지만 않으면 됩니다.'],
  snare: ['늪', '늪', '멈추면 빠집니다. 다음 값 하나를 빠져나오는 데 씁니다.', '빠졌다면 가장 작은 값으로 나오세요. 어떤 값이든 똑같이 빠져나옵니다.'],
  ice: ['얼음', '얼', '멈추면 얼음이 끝나는 칸까지 미끄러집니다.', '앞으로 가는 칸이라 대개 이득입니다. 끝나는 칸에 상대가 있으면 잡습니다.'],
  fog: ['안개', '안', '내 등불이 안개 안에 있으면 던진 값이 가려집니다.', '안개 안에 멈추지 말고 한 번에 건너가세요.'],
  bridge: ['흔들다리', '점선', '지름길 다리를 누가 건너면 무너지고, 3라운드 뒤에 다시 놓입니다.', '먼저 건너면 상대는 돌아가야 합니다.'],
  gate: ['관문', '문', '값이 남아도 문 앞에서 멈춥니다.', '큰 값을 쓰면 남는 칸을 버립니다. 문까지는 작은 값으로 가세요.'],
  goblin: ['도깨비 씨름', '씨', '멈추면 가장 가까운 상대와 자리를 바꿉니다.', '가까운 상대가 나보다 앞에 있을 때만 멈추세요.'],
  flood: ['밀물', '밀', '4라운드마다 물이 차서 그 위의 등불이 물가로 쓸려 갑니다.', '한 라운드 전에 알려 줍니다. 그때 물 위의 등불부터 옮기세요.'],
  patrol: ['순라꾼', '고리', '라운드마다 두 칸씩 움직이고, 마주치면 4칸 물러납니다.', '지도에서 고리로 표시한 구간만 오갑니다. 그 안에 오래 서 있지 마세요.'],
};
export const ITEMS = [
  ['rope', '밧줄', '맨 뒤 등불을 바로 앞 내 등불 곁으로 당깁니다.'],
  ['shield', '부적', '가장 앞선 등불이 다음 내 차례까지 잡히지 않습니다.'],
  ['pouch', '복주머니', '고른 값을 두 배로 만듭니다.'],
  ['lamp', '청사초롱', '가려진 값을 드러내고 잠시 안개를 걷습니다.'],
  ['boots', '나막신', '이번 차례에 길의 방해를 모두 무시합니다. ? 칸은 그대로입니다.'],
  ['drum', '북소리', '가장 앞선 상대를 3칸 물러나게 합니다.'],
  ['reroll', '다시 던지기', '고른 값을 다시 던집니다.'],
  ['plus', '짚신', '고른 값을 2 늘립니다.'],
];
const PLANS = [
  ['order', '잡기, 나쁜 칸 피하기, 업기, 지름길 순으로 고르기'],
  ['star', '잡을 것이 없으면 잡힐 자리부터 피하기'],
  ['stack', '업을 수 있으면 업기'],
  ['catch', '잡을 수 있으면 잡기'],
  ['short', '지름길 입구에 멈추기'],
  ['fresh', '새 등불부터 내보내기'],
  ['lead', '맨 앞 등불만 몰고 가기'],
  ['random', '아무거나 고르기'],
];
/** 주사위 두 개로 n칸 앞에 멈출 수 있는 경우(36 가운데). 하나만 쓰거나 둘을 이어 쓴다 */
export const reach = (n) => { let c = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a === n || b === n || a + b === n) c++; return c; };

const CSS = `
:root{--bg:#1d1020;--line:#46304a;--mute:#b7a6b8;--soft:#ddd2dc;--accent:#ff9f2e}
main p,main li{max-width:40em}
h3{font-size:19px;letter-spacing:-.02em;margin:28px 0 8px}
section ul,section ol{margin:0 0 14px;padding-left:22px;color:var(--soft)}
section li{margin:6px 0}
.play{display:inline-block;padding:13px 22px;border-radius:12px;background:var(--accent);color:#1d1020!important;font-weight:800;text-decoration:none}
.play:hover{background:#ffb458}
.lead{margin-bottom:20px}
.first{margin:0 0 40px}
table{width:100%;border-collapse:collapse;margin:0 0 14px;font-variant-numeric:tabular-nums}
caption{text-align:left;color:var(--mute);font-size:15px;padding-bottom:6px}
th,td{text-align:left;padding:10px 10px 10px 0;border-top:1px solid var(--line);vertical-align:top;font-weight:400;overflow-wrap:normal}
thead th,thead td{color:var(--mute);font-size:14px;border-top:0;vertical-align:bottom}
tbody th{font-weight:750}
td.n,th.n{text-align:right;padding-right:0;padding-left:10px;white-space:nowrap}
.note{color:var(--mute)!important;font-size:15px;font-weight:400}
th .note,td .note{display:block}
.st th:first-child{white-space:nowrap;width:4.2em}
.bar{display:block;height:8px;border-radius:4px;background:var(--accent);margin-top:6px;min-width:2px}
.go{display:flex;gap:8px;align-items:center;margin:0 0 14px}
.go select,.go button{font:inherit;font-weight:700;color:var(--ink);background:#33203a;border:1px solid #6b4f6e;border-radius:10px;height:46px;padding:0 14px}
.go select{flex:1;min-width:0;max-width:320px}
.go button{min-width:46px;cursor:pointer}
.go button:disabled{opacity:.4;cursor:default}
.map{max-width:460px;margin:0 0 14px}
.map svg{display:block;width:100%;height:auto;max-height:520px}
.ln{fill:none;stroke:#6b4f6e;stroke-width:1}
.cut{stroke:#ffd166;stroke-width:.9}
.br{stroke-dasharray:2 1.4}
circle{stroke-width:.6}
.plain{fill:#1d1020;stroke:#cdbccf}
.fork{stroke:#ffd166;stroke-width:1.2}
.bad{fill:#a92f4b;stroke:#ff9db0}
.trap{fill:#5a3b9c;stroke:#c9b3ff}
.gift{fill:#1f7a55;stroke:#8fe3bd}
.pat{fill:none;stroke:#7cc7ff;stroke-width:.7}
.goal{fill:var(--accent)}
.map text{fill:#fff;font-size:3.7px;font-weight:800;text-anchor:middle}
.map .gt{fill:#1d1020}
.say{margin:0;padding:0;list-style:none!important}
[hidden]{display:none!important}
`;

/** 단계 한 줄 설명. 화면 스크립트에도 실린다 */
export function setup(s) {
  return [`${s.thrower === 'dice' ? '주사위 두 개' : '윷'}`, `내 등불 ${s.pieces}개, 상대 ${s.rivalPieces}개`, s.myHead ? `내가 ${s.myHead}칸 먼저 출발` : s.rivalHead ? `상대가 ${s.rivalHead}칸 먼저 출발` : ''].filter(Boolean).join(' · ');
}

export function howtoAdventure() {
  const url = 'https://gamtori.suik.me/adventure/', p = ST.plans, S = ST.stages;
  const title = '모험 길 공략: 30단계 지도, 승률, 별 3개 받는 법 | 겜토리';
  const desc = `겜토리 모험 길 30단계의 방해 칸 지도와 단계별 승률입니다. 등불을 고르는 순서만 바꿔도 평균 승률이 ${r0(p.random.win)}%에서 ${r0(p.order.win)}%로 올랐습니다. 값어치가 큰 아이템과 별 3개 받는 법도 정리했습니다.`;
  const itemName = (id) => ITEMS.find((i) => i[0] === id)[1];
  const hz = (s) => Object.entries(s.hazards).map(([k, n]) => (['ice', 'fog', 'flood'].includes(k) ? `${HAZARDS[k][0]} ${n}칸` : k === 'patrol' ? HAZARDS[k][0] : `${HAZARDS[k][0]} ${n}`)).join(', ');
  const hard = [...S].sort((a, b) => a.order - b.order).slice(0, 3);
  const max = p.order.win, json = (v) => JSON.stringify(v).replace(/</g, '\\u003c');
  const gain = (v) => (Math.abs(v) < 1 ? '1%p 미만' : `+${r0(v)}%p`);
  const client = S.map((s) => ({ id: s.id, board: s.board, cells: s.cells, traps: s.traps, bridges: s.bridges, patrol: s.patrol, t: setup(s), h: Object.keys(s.hazards), i: s.start.map(itemName), w: r0(s.order), z: r0(s.star) }));
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Article', '@id': url, url, headline: '모험 길 30단계 공략', description: desc, inLanguage: 'ko', datePublished: PUBLISHED, dateModified: PUBLISHED, image: 'https://gamtori.suik.me/og.jpg',
      author: { '@type': 'Organization', name: '와이제이스토어', url: 'https://suik.me/about/' }, publisher: { '@type': 'Organization', name: 'suik.me', url: 'https://suik.me/' }, about: { '@type': 'VideoGame', name: '겜토리', url: 'https://gamtori.suik.me/' } },
    { '@type': 'BreadcrumbList', itemListElement: [['suik.me', 'https://suik.me/'], ['겜토리', 'https://gamtori.suik.me/'], ['모험 길 공략', url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  ] };
  const s1 = S[0];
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
<script type="application/ld+json">${json(ld)}</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","${GA_ID}",{content_group:"gamtori"});</script>
<style>${PAGE_CSS}${CSS}</style>
</head>
<body>
<header class="wrap top"><a href="/">겜토리</a></header>
<main class="wrap">
<h1>모험 길 30단계 공략</h1>
<p class="lead">아무 등불이나 움직이면 평균 ${r0(p.random.win)}%를 이기고, 아래 순서대로 고르면 ${r0(p.order.win)}%를 이깁니다. 30단계를 단계마다 ${ST.games.toLocaleString('ko-KR')}판씩 게임 엔진으로 돌린 결과입니다.</p>
<p class="first"><a class="play" href="/play/" onclick="gtag('event','howto_play_click',{placement:'adventure_top'})">모험 길 하러 가기</a></p>

<section id="map"><h2>몇 단계를 하고 있나요?</h2><div>
<div class="go" id="go" hidden><button type="button" id="prev" aria-label="앞 단계">‹</button><select id="pick" aria-label="단계 고르기">${S.map((s) => `<option value="${s.id}">${s.id}단계 ${REGIONS[s.theme][0]}${s.boss ? ' 우두머리' : ''}</option>`).join('')}</select><button type="button" id="next" aria-label="다음 단계">›</button></div>
<div class="map" id="svg">${mapSvg(ST.boards[s1.board], s1)}</div>
<div id="info" aria-live="polite"><p>1단계: ${setup(s1)}. 승률 ${r0(s1.order)}%, 별을 노리면 별 3개 ${r0(s1.star)}%.</p></div>
<p class="note">출은 출발, 노란 테두리는 지름길 입구, 점선은 흔들다리입니다. 빨간 칸은 방해, ?는 함정, 초록 칸(보)은 아이템 보따리입니다. 방해와 보따리 자리는 다시 해도 바뀌지 않습니다.</p>
</div></section>

<section id="plan"><h2>어떤 등불을 움직여야 하나요?</h2><div>
<p>던질 때마다 위에서부터 보고, 처음 맞는 것을 고르세요.</p>
<ol>
<li>상대를 잡을 수 있으면 잡습니다. 한 번 더 던집니다.</li>
<li>역풍, 늪, 물이 찬 밀물, ? 칸에 멈추거나 순라꾼과 마주치는 수는 뺍니다.</li>
<li>내 등불끼리 업을 수 있으면 업습니다.</li>
<li>지름길 입구에 정확히 멈춥니다.</li>
<li>상대 바로 앞에 서 있는 등불을 옮깁니다.</li>
</ol>
<table><caption>작전별 평균 승률 (30단계)</caption><tbody>
${PLANS.map(([k, n]) => `<tr><th scope="row">${n}<span class="bar" style="width:${((p[k].win / max) * 100).toFixed(1)}%"></span></th><td class="n">${r0(p[k].win)}%</td></tr>`).join('\n')}
</tbody></table>
<p>한 가지만 고집하면 ${r0(p.stack.win)}%를 넘지 못했습니다. 맨 앞 등불만 모는 것은 아무거나 고르는 것과 비슷합니다.</p>
<p class="note">상대는 그 단계의 AI 그대로이고, 함정 칸은 켠 기본 설정입니다. 아이템은 모든 작전이 같은 방식으로 썼습니다.</p>
</div></section>

<section id="star"><h2>별 3개는 어떻게 받나요?</h2><div>
<p>이기고, 상대 등불을 절반 이하로 막고, 내 등불이 한 개까지만 잡히면 별 3개입니다. 이기고도 별을 놓친 까닭은 대부분 등불이 두 개 이상 잡혀서였습니다.</p>
<p>그래서 별을 노릴 때는 업기보다 안전한 자리를 먼저 고르세요. 승률은 ${r0(p.order.win)}%에서 ${r0(p.star.win)}%로 조금 내려가지만, 별 3개를 받는 비율은 ${r0(p.order.three)}%에서 ${r0(p.star.three)}%로 올라갑니다.</p>
<table><caption>주사위 판에서 상대가 내 등불을 잡을 확률</caption><thead><tr><th scope="col">상대보다 앞선 칸</th><th scope="col" class="n">잡힐 확률</th></tr></thead><tbody>
${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<tr><th scope="row">${n}칸</th><td class="n">${r0((reach(n) / 36) * 100)}%</td></tr>`).join('\n')}
</tbody></table>
<p>6칸 앞이 가장 위험하고, 7칸부터는 크게 줄어듭니다. 윷 판은 <a href="/how-to-play/#danger">윷놀이 확률표</a>를 보세요.</p>
<p class="note">상대 등불 하나가 주사위 하나를 쓰거나 둘을 이어 쓰는 경우입니다. 같은 눈이 나와 한 번 더 던지는 경우와 중간의 방해 칸은 넣지 않았습니다.</p>
</div></section>

<section id="item"><h2>어떤 아이템이 좋은가요?</h2><div>
<p>밧줄입니다. 맨 뒤 등불을 바로 앞 내 등불 곁으로 당기고, 아직 출발하지 않은 등불도 당겨 옵니다. 판 위에 내 등불이 하나뿐이고 그 등불이 멀리 갔을 때 이득이 가장 큽니다.</p>
<table><caption>하나를 쥐고 시작했을 때 승률 변화</caption><tbody>
${ITEMS.map(([id, n, t]) => `<tr><th scope="row">${n}<span class="note">${t}</span></th><td class="n">${gain(ST.items[id])}</td></tr>`).join('\n')}
</tbody></table>
<ul>
<li>아이템은 던진 뒤에, 차례마다 하나만 쓸 수 있습니다. 두 개까지 갖습니다.</li>
<li>아이템을 전혀 쓰지 않으면 평균 승률이 ${r0(p.order.win)}%에서 ${r0(ST.noItem)}%로 내려갑니다.</li>
<li>두 개를 다 들고 있으면 보따리에 멈춰도 더 받지 못합니다. 아끼지 말고 쓰세요.</li>
</ul>
<p class="note">보따리를 없애고 비교했습니다. 아이템을 쓰는 때는 게임 AI의 방식을 따랐으니, 사람이 더 잘 쓰면 차이가 클 수 있습니다.</p>
</div></section>

<section id="hazard"><h2>방해 칸에서는 무슨 일이 생기나요?</h2><div>
<table><tbody>
${Object.entries(HAZARDS).map(([k, [n, , a, b]]) => `<tr><th scope="row">${n}<span class="note">${S.find((s) => s.hazards[k]).id}단계부터</span></th><td>${a}<span class="note">${b}</span></td></tr>`).join('\n')}
</tbody></table>
<h3>? 칸에 멈추면</h3>
<p>1~3칸 앞으로 28%, 1~3칸 뒤로 28%, 다음 함정 칸으로 16%, 이전 함정 칸으로 16%, 처음으로 8%, 바로 골인 4%입니다. 많이 간 등불일수록 손해가 크니, 갓 출발한 등불로만 밟으세요.</p>
</div></section>

<section id="stages"><h2>어느 단계가 어렵나요?</h2><div>
<p>${hard.map((s) => `${s.id}단계(${r0(s.order)}%)`).join(', ')} 순으로 많이 졌습니다. 대체로 지역 뒤쪽 단계가 어렵고, 다음 지역 첫 단계에서 다시 쉬워집니다.</p>
${Object.entries(REGIONS).map(([k, [n, rival]]) => `<h3>${n} <span class="note">상대 ${rival}</span></h3>
<table class="st"><thead><tr><td></td><td>구성</td><th scope="col" class="n">승률</th></tr></thead><tbody>
${S.filter((s) => s.theme === k).map((s) => `<tr><th scope="row">${s.id}${s.boss ? '<span class="note">우두머리</span>' : ''}</th><td>${setup(s)}<span class="note">${hz(s) || '방해 없음'}${s.start.length ? ` / 시작 아이템 ${s.start.map(itemName).join(', ')}` : ''}</span></td><td class="n">${r0(s.order)}%</td></tr>`).join('\n')}
</tbody></table>`).join('\n')}
<h3>자꾸 지면</h3>
<p>같은 단계에서 두 번 이어 지면 그다음부터 게임이 조금씩 쉬워집니다. 상대가 약해지고, 더 지면 내 등불이 앞에서 출발합니다. 별은 깎이지 않습니다. 여섯 번 이어 지면 그 단계를 무료로 건너뛸 수 있습니다(마지막 30단계는 빼고).</p>
<p><a class="play" href="/play/" onclick="gtag('event','howto_play_click',{placement:'adventure_bottom'})">모험 길 하러 가기</a></p>
<p class="note">승률: 겜토리 게임 엔진으로 <time datetime="${MEASURED[0]}">${MEASURED[1]}</time> 측정. 연패했을 때의 도움은 뺐습니다.</p>
</div></section>
</main>
<footer><div class="wrap"><span>© 2026 suik.me</span><a href="/">겜토리 소개</a><a href="/how-to-play/">윷놀이 규칙과 공략</a><a href="https://suik.me/tools/">도구 찾기</a><a href="https://suik.me/about/">소개와 운영 원칙</a></div></footer>
<script>
(()=>{const S=${json(client)},B=${json(ST.boards)},H=${json(Object.fromEntries(Object.entries(HAZARDS).map(([k, v]) => [k, [v[0], v[2] + ' ' + v[3]]])))};
${mapSvg.toString()}
const $=(i)=>document.getElementById(i);let n=1,sent=0;
try{n=Math.min(30,Math.max(1,Math.floor(+localStorage.getItem('adventure-howto'))||1))}catch{}
function draw(){const s=S[n-1];$('pick').value=n;$('prev').disabled=n<2;$('next').disabled=n>29;$('svg').innerHTML=mapSvg(B[s.board],s);
$('info').innerHTML='<p>'+s.t+'. 승률 '+s.w+'%, 별을 노리면 별 3개 '+s.z+'%.'+(s.i.length?' 시작 아이템: '+s.i.join(', ')+'.':'')+'</p>'+(s.h.length?'<ul>'+s.h.map((h)=>'<li><b>'+H[h][0]+':</b> '+H[h][1]+'</li>').join('')+'</ul>':'')}
function set(v){n=v;try{localStorage.setItem('adventure-howto',n)}catch{}draw();if(!sent){sent=1;gtag('event','howto_map_use')}}
$('pick').onchange=(e)=>set(+e.target.value);$('prev').onclick=()=>set(n-1);$('next').onclick=()=>set(n+1);$('go').hidden=false;draw()})();
</script>
</body>
</html>
`;
}
