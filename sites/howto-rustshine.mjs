// rustshine.suik.me/how-to-play/ 무엇부터 살지, 어떤 아이템이 남는지. build.mjs가 정적 HTML로 만든다.
// 규칙은 게임 코드(rust-shine src/core)에서 확인한 것만 적는다. 게임 규칙이 바뀌면 여기도 고친다.
// 수치는 rustshine-stats.json (scripts/rustshine-stats.mjs로 다시 잰다).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { GA_ID } from './sites.mjs';
import { PAGE_CSS } from './about.mjs';
import { money, nextBuys, UPGRADES } from './rustshine-plan.mjs';

const ST = JSON.parse(readFileSync(join(import.meta.dirname, 'rustshine-stats.json'), 'utf8'));
export const PUBLISHED = '2026-12-29';
const MEASURED = ['2026-12-25', '2026년 12월 25일'];
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const min = (n) => Math.round(n);

export const ITEMS = [
  ['loupe', 'Lucky Loupe', '다음 물건을 희귀품으로 바꿉니다. 희귀품은 값이 3배입니다.'],
  ['wax', 'Shine Wax', '이번 물건의 판매 보너스를 2배로 올립니다.'],
  ['deep', 'Deep Grit', '8초 동안 힘이 4배입니다.'],
  ['wide', 'Wide Sander', '8초 동안 패드가 2배로 커집니다.'],
  ['blast', 'Sandblaster', '물건 전체에서 녹을 한 겹 벗깁니다. 딱지를 깨고 도는 부품도 멈춥니다.'],
  ['bots', 'Helper Bots', '15초 동안 연마기 3대가 더 돕니다.'],
  ['spray', 'Rust Dissolver', '누른 곳 둘레의 녹을 녹입니다.'],
];
// [id, 이름, 화면 이름, 하는 법]
export const HAZARDS = [
  ['crust', '딱지', 'Thick Crust', '그 위를 오가며 세 번 지나면 깨집니다.'],
  ['bug', '녹벌레', 'Rust Beetle', '패드로 덮으면 바로 잡힙니다. 그냥 두면 멈춰 서서 녹을 뱉습니다.'],
  ['drip', '물방울', 'Leaky Pipe', '떨어질 자리가 1초쯤 먼저 보입니다. 그 자리를 누르고 있으면 막힙니다.'],
  ['oil', '기름', 'Oil Slick', '패드에 기름이 묻으면 힘이 줄어듭니다. 걸레에 닦으세요.'],
  ['creep', '번지는 녹', 'Creeping Rust', '붉은 가운데를 문질러 없애세요. 두면 둘레로 번집니다.'],
  ['spinner', '도는 부품', 'Spinning Part', '문지르지 말고 그 위에서 가만히 누르세요. 1초쯤이면 멈춥니다.'],
  ['gem', '보석', 'Fragile Gem', '천천히 문지르세요. 빠르게 문지르면 깨집니다.'],
  ['static', '자석 조각', 'Magnet Shards', '패드에 붙으면 빠르게 좌우로 흔들어 떼세요.'],
];
export const PLACES = [
  ['시골 차고', 'Country Garage', ['낡은 간판', '톱니바퀴', '구리 팬', '휠캡', '농장 트럭']],
  ['난파선', 'Shipwreck Deck', ['자물쇠', '배의 키', '선장의 보물', '잠수 헬멧', '큰 닻']],
  ['온실', 'Rooftop Greenhouse', ['물뿌리개', '해시계', '정원 도구', '폭풍 랜턴', '철문']],
  ['시계탑', 'Clock Tower', ['놋쇠 종', '시계판', '톱니 묶음', '회중시계', '천문 시계판']],
  ['오페라하우스', 'Opera Backstage', ['연극 가면', '무대 왕관', '보석 세트', '오르골', '금빛 하프']],
  ['우주 격납고', 'Orbital Hangar', ['중계 위성', '정비 로봇', '승무원 장비', '비행 기록 장치', '로켓 엔진']],
];
const PLANS = [
  ['four', '추천 순서로 사고, 11번째 물건부터 아이템 네 가지 쓰기'],
  ['loupe', '추천 순서로 사고, 11번째 물건부터 Lucky Loupe만 쓰기'],
  ['rule', '추천 순서로 사기만'],
  ['cheap', '가장 싼 것부터 사기'],
  ['polisher', 'Auto Polisher부터 사기'],
  ['pad', 'Bigger Pad와 Grit부터 사기'],
];

const CSS = `
:root{--bg:#160f0b;--line:#463022;--mute:#c0a694;--soft:#eadbd0;--accent:#ff7a3d}
main p,main li{max-width:40em}
h3{font-size:19px;letter-spacing:-.02em;margin:28px 0 8px}
section ul{margin:0 0 14px;padding-left:20px;color:var(--soft)}
section li{margin:6px 0}
.play{display:inline-block;padding:13px 22px;border-radius:12px;background:var(--accent);color:#160f0b!important;font-weight:800;text-decoration:none}
.play:hover{background:#ff965f}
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
.bar{display:block;height:8px;border-radius:4px;background:var(--accent);margin-top:6px;min-width:2px}
.calc{border:1px solid var(--line);border-radius:12px;padding:8px 18px 16px;margin:0 0 16px}
.row{display:grid;grid-template-columns:1fr auto;align-items:center;gap:4px 12px;padding:10px 0;border-bottom:1px solid var(--line)}
.row b{display:block;font-weight:750}
.row span{color:var(--mute);font-size:15px}
.step{display:flex;align-items:center;gap:6px}
.step output{min-width:2.2em;text-align:center;font-weight:750;color:#fff}
.calc button{font:inherit;font-weight:750;color:#fff;background:#4a2c1c;border:0;border-radius:8px;min-width:44px;height:44px;padding:0 12px;cursor:pointer}
.calc button:hover:not(:disabled){background:#643c26}
.calc button:disabled{opacity:.4;cursor:default}
.calc .sum{margin:16px 0 4px;font-size:20px;color:#fff}
.calc ol{margin:0 0 14px;padding-left:22px;color:var(--soft)}
[hidden]{display:none!important}
`;

export function howtoRustshine() {
  const url = 'https://rustshine.suik.me/how-to-play/';
  const p = ST.plans, first = nextBuys(UPGRADES, [0, 0, 0, 0, 0], 8), max = p.pad.at30;
  const title = 'Rust & Shine 공략: 무엇부터 살까, 남는 아이템, 방해 요소 푸는 법';
  const desc = `녹 벗기기 게임 Rust & Shine에서 다음에 살 업그레이드를 골라 줍니다. 물건 30개를 되살리는 시간을 ${min(p.pad.at30)}분에서 ${min(p.four.at30)}분으로 줄인 순서와, 값보다 더 벌어 주는 아이템을 정리했습니다.`;
  const nameOf = (id) => HAZARDS.find((h) => h[0] === id)[1];
  const from = (id) => ST.objects.findIndex((o) => o.hazards.some((h) => h[0] === id)) + 1;
  const ratio = (v) => (v < 0.05 ? '거의 0' : `${v >= 10 ? Math.round(v) : v.toFixed(1)}배`);
  const json = (v) => JSON.stringify(v).replace(/</g, '\\u003c');
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Article', '@id': url, url, headline: 'Rust & Shine 공략', description: desc, inLanguage: 'ko', datePublished: PUBLISHED, dateModified: PUBLISHED, image: 'https://rustshine.suik.me/og.jpg',
      author: { '@type': 'Organization', name: '와이제이스토어', url: 'https://suik.me/about/' }, publisher: { '@type': 'Organization', name: 'suik.me', url: 'https://suik.me/' }, about: { '@type': 'VideoGame', name: 'Rust & Shine', url: 'https://rustshine.suik.me/' } },
    { '@type': 'BreadcrumbList', itemListElement: [['suik.me', 'https://suik.me/'], ['Rust & Shine', 'https://rustshine.suik.me/'], ['공략', url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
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
<meta property="og:image" content="https://rustshine.suik.me/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#160f0b">
<link rel="icon" href="/icon.png">
<script type="application/ld+json">${json(ld)}</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","${GA_ID}",{content_group:"rustshine"});</script>
<style>${PAGE_CSS}${CSS}</style>
</head>
<body>
<header class="wrap top"><a href="/">Rust &amp; Shine</a></header>
<main class="wrap">
<h1>Rust &amp; Shine 공략</h1>
<p class="lead">물건 30개를 모두 되살리는 데 걸리는 시간은 돈 쓰는 순서에 따라 ${min(p.four.at30)}분에서 ${min(p.pad.at30)}분까지 벌어졌습니다. 게임 코드로 직접 돌려 잰 결과입니다.</p>
<p class="first"><a class="play" href="/play/" onclick="gtag('event','howto_play_click',{placement:'top'})">Rust &amp; Shine 바로 하기</a></p>

<section id="buy"><h2>다음에 무엇을 살까요?</h2><div>
<p>Grit과 Scrap Deals는 값이 두 배여도 먼저 사세요. 나머지는 싼 것부터 사면 됩니다.</p>
<div class="calc" id="calc" hidden>
${UPGRADES.map(([, n, k], i) => `<div class="row"><div><b>${n}</b><span>${k}, 다음 값 <span id="c${i}"></span></span></div><div class="step"><button type="button" data-i="${i}" data-d="-1" aria-label="${n} 한 단계 내리기">−</button><output id="l${i}"></output><button type="button" data-i="${i}" data-d="1" aria-label="${n} 한 단계 올리기">+</button></div></div>`).join('\n')}
<p class="sum" id="sum" aria-live="polite"></p>
<ol id="more" start="2"></ol>
<button type="button" id="buy1">샀어요</button> <button type="button" id="zero">처음부터</button>
</div>
<p>게임에 나오는 Lv 숫자를 맞추면 다음에 살 것을 알려 줍니다. 처음 시작했다면 ${first.map(([i]) => UPGRADES[i][1]).slice(0, 5).join(', ')} 순서입니다.</p>
</div></section>

<section id="plan"><h2>순서에 따라 얼마나 차이가 나나요?</h2><div>
<table><caption>물건 30개를 되살리는 데 걸린 시간</caption><tbody>
${PLANS.map(([k, n]) => `<tr><th scope="row">${n}<span class="bar" style="width:${((p[k].at30 / max) * 100).toFixed(1)}%"></span></th><td class="n">${min(p[k].at30)}분</td></tr>`).join('\n')}
</tbody></table>
<ul>
<li>패드 크기부터 키우면 손은 편하지만 돈이 늦게 붙습니다. 30분 동안 번 돈이 추천 순서의 ${Math.round(p.rule.money[2] / p.pad.money[2])}분의 1이었습니다.</li>
<li>가장 싼 것부터 사도 나쁘지 않습니다. 추천 순서는 그보다 30분 동안 ${(p.rule.money[2] / p.cheap.money[2]).toFixed(1)}배를 벌었습니다.</li>
<li>차이를 가장 크게 만든 것은 아이템입니다.</li>
</ul>
<p class="note">손 빠르기와 쉬는 시간을 바꿔 가며 작전마다 ${ST.runs}번씩 돌렸습니다. 시간은 가운데 값, 돈은 기하평균입니다. 컴퓨터는 일정한 빠르기로 가로로 오가며 문지르고 방해 요소를 먼저 처리합니다. 사람이 하면 시간이 다를 수 있습니다.</p>
</div></section>

<section id="item"><h2>어떤 아이템을 사야 남나요?</h2><div>
<p>11번째 물건부터는 물건마다 Lucky Loupe, Shine Wax, Deep Grit, Wide Sander를 하나씩 쓰세요. 아이템 값은 업그레이드를 하지 않은 물건값에 맞춰져 있어서, 업그레이드할수록 싸집니다.</p>
<table><caption>아이템 하나로 더 번 돈이 아이템 값의 몇 배인지</caption><thead><tr><td></td><th scope="col" class="n">6~15번째<br>물건</th><th scope="col" class="n">16~30번째<br>물건</th></tr></thead><tbody>
${ITEMS.map(([id, n, t]) => `<tr><th scope="row">${n}<span class="note">${t}</span></th><td class="n">${ratio(ST.items[id][0])}</td><td class="n">${ratio(ST.items[id][1])}</td></tr>`).join('\n')}
</tbody></table>
<ul>
<li>1배보다 작으면 산 값도 못 건집니다. Helper Bots와 Rust Dissolver는 선물로 받은 것만 쓰세요.</li>
<li>저절로 나오는 희귀품은 자리가 정해져 있고, 첫 번째가 ${ST.rare[0]}번째 물건입니다. 그전에는 Lucky Loupe로만 만날 수 있습니다.</li>
<li>Lucky Loupe는 다음 물건에 듣습니다. 물건이 나오면 바로 쓰고, 오늘의 골동품이 나올 차례라면 그다음 물건에 듣습니다.</li>
</ul>
<p class="note">물건이 나오자마자 아이템 하나를 썼을 때와 쓰지 않았을 때, 4분 동안 번 돈을 비교한 가운데 값입니다.</p>
</div></section>

<section id="money"><h2>돈을 더 버는 방법이 있나요?</h2><div>
<ul>
<li><b>콤보:</b> 녹 위를 쉬지 않고 10초 문지르면 손으로 버는 돈이 1.5배가 됩니다. 0.7초 넘게 쉬면 처음부터 다시 쌓습니다.</li>
<li><b>오늘의 골동품:</b> 물건 3개를 판 뒤부터 하루에 하나 나옵니다. 녹 값이 3배이고 판매 보너스도 큽니다. 날마다 이어서 팔면 보너스가 10%씩 늘어 11일째에 2배가 됩니다.</li>
<li><b>별 3개:</b> 실수를 한 번까지만 하면 판매 보너스의 20%를 더 받습니다. 네 번까지는 10%입니다.</li>
<li><b>보석:</b> 깨뜨리지 않고 닦으면 하나마다 판매 보너스의 15%가 붙습니다.</li>
<li><b>진열장:</b> 처음 되살린 종류가 여섯 가지가 될 때까지 버는 돈이 5%씩 늘고, 그 뒤로는 1%씩 늡니다.</li>
<li><b>주간 레이스:</b> 하루 첫 판을 마치면 아이템을 하나 받습니다. 이번 주 기록을 깨면 하나 더 받습니다. 업그레이드와 상관없이 모두 같은 도구를 씁니다.</li>
</ul>
<h3>자리를 비울 때</h3>
<p>Auto Polisher가 있으면 창을 닫아 둔 동안에도 돈이 쌓입니다. 연마기가 벌던 돈의 절반씩, 최대 2시간까지입니다. 다시 열면 받습니다. 탭만 옮겼다가 돌아오면 쌓이지 않으니 창을 닫으세요.</p>
<p>닫기 직전 20초쯤 벌던 속도가 기준입니다. 물건을 절반쯤 닦았을 때가 가장 좋고, 팔린 직후나 새 물건이 막 나왔을 때는 그보다 ${Math.round((1 - ST.auto[5] / ST.auto[2]) * 100)}%쯤 적습니다. 희귀품을 닦는 중이면 3배입니다.</p>
<p>창을 켜 둔 채 손만 떼도 됩니다. 연마기를 산 뒤 16~30번째 물건에서는 문지를 때의 ${ST.idle}%를 벌었습니다.</p>
</div></section>

<section id="hazard"><h2>방해 요소는 어떻게 푸나요?</h2><div>
<table><tbody>
${HAZARDS.map(([id, n, en, t]) => `<tr><th scope="row">${n}<span class="note">${en}</span></th><td>${t}<span class="note">${from(id)}번째 물건부터</span></td></tr>`).join('\n')}
</tbody></table>
<p>처음 만난 방해 요소에서는 실수해도 별이 깎이지 않습니다. 돈이나 업그레이드를 빼앗기는 일도 없습니다.</p>
<p>한 물건에서 시간이 오래 걸리면 게임이 조금씩 쉬워집니다. 힘이 세지고, 덜 닦여도 완성됩니다.</p>
</div></section>

<section id="object"><h2>몇 번째에 무엇이 나오나요?</h2><div>
${PLACES.map(([n, en, names], a) => `<h3>${n} <span class="note">${en}</span></h3>
<table><tbody>
${names.map((k, b) => { const i = a * 5 + b, o = ST.objects[i]; return `<tr><th scope="row">${i + 1}. ${k}<span class="note">${esc(o.name)}</span></th><td>${o.hazards.length ? o.hazards.map(([h, c]) => `${nameOf(h)} ${c}`).join(', ') : '방해 없음'}${o.size === 'L' ? '<span class="note">화면보다 큰 물건</span>' : o.kind === 'flip' ? '<span class="note">겉을 닦으면 열리고 속을 한 번 더 닦음</span>' : ''}</td></tr>`; }).join('\n')}
</tbody></table>`).join('\n')}
<p>30개를 다 되살리면 같은 장소가 다른 시간과 날씨로 다시 나옵니다. 녹은 더 질기고 값은 더 비쌉니다.</p>
<p><a class="play" href="/play/" onclick="gtag('event','howto_play_click',{placement:'bottom'})">Rust &amp; Shine 바로 하기</a></p>
<p class="note">시간과 배수: Rust &amp; Shine 게임 코드로 <time datetime="${MEASURED[0]}">${MEASURED[1]}</time> 측정.</p>
</div></section>
</main>
<footer><div class="wrap"><span>© 2026 suik.me</span><a href="/">Rust &amp; Shine 소개</a><a href="https://gridfit.suik.me/how-to-play/">블록 퍼즐 공략</a><a href="https://suik.me/tools/">도구 찾기</a><a href="https://suik.me/about/">소개와 운영 원칙</a></div></footer>
<script>
(()=>{const U=${json(UPGRADES)},K='rustshine-howto';
${nextBuys.toString()}
${money.toString()}
const $=(i)=>document.getElementById(i);let lv=[0,0,0,0,0],sent=0;
try{const s=JSON.parse(localStorage.getItem(K));if(Array.isArray(s)&&s.length===5)lv=s.map((v,i)=>Math.min(U[i][5],Math.max(0,Math.floor(+v)||0)))}catch{}
function draw(){const n=nextBuys(U,lv,5);U.forEach((u,i)=>{$('l'+i).textContent=lv[i];$('c'+i).textContent=lv[i]<u[5]?money(Math.round(u[3]*Math.pow(u[4],lv[i]))):'없음(끝 단계)'});
document.querySelectorAll('[data-i]').forEach((b)=>{const v=lv[+b.dataset.i]+ +b.dataset.d;b.disabled=v<0||v>U[+b.dataset.i][5]});
const t=([i,l,c])=>U[i][1]+' Lv '+l+' ('+money(c)+')';$('sum').textContent=n.length?'다음에 살 것: '+t(n[0]):'업그레이드를 모두 샀습니다';$('more').innerHTML=n.slice(1).map((x)=>'<li>'+t(x)+'</li>').join('');$('buy1').disabled=!n.length}
function set(){try{localStorage.setItem(K,JSON.stringify(lv))}catch{}draw();if(!sent){sent=1;gtag('event','howto_plan_use')}}
document.querySelectorAll('[data-i]').forEach((b)=>b.addEventListener('click',()=>{lv[+b.dataset.i]+= +b.dataset.d;set()}));
$('buy1').onclick=()=>{lv[nextBuys(U,lv,1)[0][0]]++;set()};$('zero').onclick=()=>{lv=[0,0,0,0,0];set()};$('calc').hidden=false;draw()})();
</script>
</body>
</html>
`;
}
