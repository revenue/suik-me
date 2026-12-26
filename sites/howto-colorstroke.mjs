// colorstroke.suik.me/how-to-play/ 풀이 보기와 규칙·공략. build.mjs가 정적 HTML로 만든다.
// 규칙은 게임 코드(web-game-portals src/core, src/game)에서 확인한 것만 적는다. 게임 규칙이나 판이 바뀌면 여기도 고친다.
// 수치와 풀이는 colorstroke-stats.json (scripts/colorstroke-stats.mjs로 다시 만든다).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { GA_ID } from './sites.mjs';
import { PAGE_CSS } from './about.mjs';
import { drawLevel, readLevel } from './colorstroke-board.mjs';

const ST = JSON.parse(readFileSync(join(import.meta.dirname, 'colorstroke-stats.json'), 'utf8'));
export const PUBLISHED = '2026-12-27';
const MEASURED = ['2026-12-25', '2026년 12월 25일'];
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const num = (v) => Math.round(v).toLocaleString('en-US');

// [id, 이름, 열리는 데 필요한 깬 판 수, 새 칸 설명]
export const WORLD_TEXT = [
  ['garden', '정원', 5, '열쇠를 지나면 짝이 되는 자물쇠가 열립니다. 깃발은 나머지를 다 칠한 뒤 마지막에만 들어갑니다.'],
  ['canyon', '협곡', 12, '바람 칸에서는 화살표 방향으로만 나갈 수 있습니다.'],
  ['glacier', '빙하', 20, '얼음은 두 번 지나야 다 칠해집니다.'],
  ['harbor', '항구', 30, '다리는 가로로 한 번, 세로로 한 번 곧게 지나야 합니다. 물때 칸은 두 걸음마다 열리고 닫힙니다.'],
  ['cosmos', '별', 40, '순간이동 칸에 들어가면 짝이 되는 칸으로 나옵니다. 두 칸이 함께 칠해집니다.'],
  ['carnival', '카니발', 52, '두 색이 반씩 든 물감통은 그 두 색을 서로 바꿉니다. 다른 색은 그대로입니다.'],
];
/** 게임 화면에 나오는 월드 이름 */
const WORLD_EN = { garden: 'Bloom Garden', canyon: 'Windy Canyon', glacier: 'Crystal Glacier', harbor: 'Lantern Harbor', cosmos: 'Star Drift', carnival: 'Prism Carnival' };
const PLANS = [
  ['all', '아래 셋을 모두 지키기'],
  ['few', '이어 갈 길이 적은 칸부터 가기'],
  ['color', '남은 문의 색을 줄 물감 아껴 두기만'],
  ['split', '빈칸을 두 덩어리로 가르지 않기만'],
  ['random', '아무 데나 가기'],
];

const CSS = `
:root{--bg:#0e1622;--line:#2b3b55;--mute:#9fb0c9;--soft:#d3ddec;--accent:#ff6f95}
main p,main li{max-width:40em}
section ul{margin:0 0 14px;padding-left:20px;color:var(--soft)}
section li{margin:6px 0}
.play{display:inline-block;padding:13px 22px;border-radius:12px;background:var(--accent);color:#0e1622!important;font-weight:800;text-decoration:none}
.play:hover{background:#ff8fae}
.lead{margin-bottom:20px}
.first{margin:0 0 40px}
table{width:100%;border-collapse:collapse;margin:0 0 14px;font-variant-numeric:tabular-nums}
caption{text-align:left;color:var(--mute);font-size:15px;padding-bottom:6px}
th,td{text-align:left;padding:10px 10px 10px 0;border-top:1px solid var(--line);vertical-align:top;font-weight:400}
tbody th{font-weight:750}
td.n{text-align:right;padding-right:0;white-space:nowrap}
.nw{white-space:nowrap}
.note{color:var(--mute)!important;font-size:15px}
.bar{display:block;height:8px;border-radius:4px;background:var(--accent);margin-top:6px;min-width:2px}
.view{border:1px solid var(--line);border-radius:12px;padding:16px 18px;margin:0 0 16px}
.pick{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:end;margin-bottom:14px}
.pick label{display:grid;gap:4px;color:var(--mute);font-size:15px}
.view select,.view input[type=number]{min-height:47px;font:inherit;font-size:16px;color:inherit;background:#1a2638;border:1px solid var(--line);border-radius:8px;padding:9px 10px;color:#fff}
.view select{height:47px}
.view input[type=number]{width:88px}
.view button{font:inherit;font-weight:750;color:#fff;background:#24324a;border:0;border-radius:8px;padding:11px 14px;cursor:pointer}
.view button:hover:not(:disabled){background:#31435f}
.view button:disabled{opacity:.4;cursor:default}
.board svg,.ex svg{display:block;width:100%;max-width:380px;max-height:440px;margin:0 auto}
.ex svg{max-width:230px;margin:0 0 14px}
.view input[type=range]{width:100%;height:32px;margin:12px 0 4px;accent-color:var(--accent)}
.btns{display:flex;flex-wrap:wrap;gap:8px}
.at{margin:0 0 10px!important}
[hidden]{display:none!important}
`;

export function howtoColorstroke() {
  const url = 'https://colorstroke.suik.me/how-to-play/';
  const title = 'Color Stroke 풀이와 공략: 279판 정답 한 칸씩 보기';
  const p = ST.plans, b = ST.back, total = Object.values(ST.levels).flat().length, classic = ST.levels.classic.length;
  const desc = `색 한붓그리기 Color Stroke의 클래식 ${classic}판과 새 월드 ${total - classic}판 풀이를 한 칸씩 볼 수 있습니다. 끝나는 칸을 미리 아는 법과 막혔을 때 몇 칸을 지워야 하는지도 정리했습니다.`;
  const levels = Object.fromEntries(Object.entries(ST.levels).map(([k, v]) => [k, v.map((x) => x[0])]));
  const ex = readLevel(levels.classic[2]);
  const json = (v) => JSON.stringify(v).replace(/</g, '\\u003c');
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Article', '@id': url, url, headline: 'Color Stroke 풀이와 공략', description: desc, inLanguage: 'ko', datePublished: PUBLISHED, dateModified: PUBLISHED, image: 'https://colorstroke.suik.me/og.jpg',
      author: { '@type': 'Organization', name: '와이제이스토어', url: 'https://suik.me/about/' }, publisher: { '@type': 'Organization', name: 'suik.me', url: 'https://suik.me/' }, about: { '@type': 'VideoGame', name: 'Color Stroke', url: 'https://colorstroke.suik.me/' } },
    { '@type': 'BreadcrumbList', itemListElement: [['suik.me', 'https://suik.me/'], ['Color Stroke', 'https://colorstroke.suik.me/'], ['풀이와 공략', url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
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
<meta property="og:image" content="https://colorstroke.suik.me/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0e1622">
<link rel="icon" href="/icon.png">
<script type="application/ld+json">${json(ld)}</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","${GA_ID}",{content_group:"colorstroke"});</script>
<style>${PAGE_CSS}${CSS}</style>
</head>
<body>
<header class="wrap top"><a href="/">Color Stroke</a></header>
<main class="wrap">
<h1>Color Stroke 풀이와 공략</h1>
<p class="lead">막힌 판을 고르면 풀이를 한 칸씩 보여 줍니다. 클래식 ${classic}판과 새 월드 ${total - classic}판이 모두 있습니다.</p>
<p class="first"><a class="play" href="/play/" onclick="gtag('event','howto_play_click',{placement:'top'})">Color Stroke 바로 하기</a></p>

<section id="answer"><h2>몇 번째 판에서 막혔나요?</h2><div>
<noscript><p>풀이 보기는 자바스크립트를 켜야 움직입니다.</p></noscript>
<div class="view" id="view" hidden>
<div class="pick">
<label>월드 <select id="set"><option value="classic">클래식</option>${WORLD_TEXT.map(([id, n]) => `<option value="${id}">${n} (${WORLD_EN[id]})</option>`).join('')}</select></label>
<label>판 번호 <input type="number" id="no" min="1" max="${classic}" value="1" inputmode="numeric"></label>
<div class="btns"><button type="button" id="prev">이전 판</button><button type="button" id="next">다음 판</button></div>
</div>
<div class="board" id="board"></div>
<input type="range" id="step" min="1" value="1" aria-label="풀이를 몇 칸까지 볼지">
<p class="at" id="at" aria-live="polite"></p>
<div class="btns"><button type="button" id="more">한 칸 더</button><button type="button" id="full">끝까지 보기</button><button type="button" id="zero">처음으로</button></div>
</div>
<ul>
<li>점선 동그라미가 시작 칸, 흰 실선 동그라미가 지금 자리입니다. 색칠한 동그라미는 물감, 네모 테두리는 문입니다. 숫자가 같으면 같은 색입니다.</li>
<li>열쇠가 두 개인 판에서는 🔑가 🔒를, 🗝️가 🔐를 엽니다. 나머지 칸은 <a href="#world">새 월드 설명</a>에 있습니다.</li>
<li>판마다 풀이를 하나만 보여 줍니다. 다르게 그어도 모든 칸을 지나면 됩니다.</li>
<li>오늘의 퍼즐과 클래식 ${classic}판 뒤에 이어지는 판의 풀이는 없습니다.</li>
</ul>
</div></section>

<section id="rule"><h2>어떻게 하는 게임인가요?</h2><div>
<div class="ex">${drawLevel(ex, ex.path.length)}</div>
<ul>
<li>시작 칸에서 선을 그어 모든 칸을 한 번씩 지나면 됩니다. 위아래와 옆으로만 갈 수 있습니다.</li>
<li>물감을 밟으면 선이 그 색으로 바뀝니다.</li>
<li>문은 선이 같은 색일 때만 들어갈 수 있습니다.</li>
<li>시간 제한은 없습니다. 선을 되짚으면 지워집니다.</li>
</ul>
<p class="note">그림은 클래식 3번째 판입니다. 파란 물감을 먼저 밟아 파란 문을 지나고, 빨간 물감으로 바꿔 빨간 문에 들어갑니다.</p>
</div></section>

<section id="back"><h2>막히면 몇 칸을 지워야 하나요?</h2><div>
<p>생각보다 많이 지워야 합니다. 막힌 선 ${num(b.count)}개를 되짚어 보니, 풀 수 있던 마지막 자리까지 가운데 값으로 ${b.median}칸을 지워야 했습니다. 세 칸 안쪽만 고쳐서 풀리는 경우는 ${Math.round(b.within3)}%였습니다.</p>
<p>끝에서 한두 칸씩 바꿔 보고 있다면 열 칸 넘게 지우고 다른 길로 가 보세요.</p>
<p>어디서 틀렸는지 모르겠으면 힌트를 누르세요. 풀 수 있는 자리까지 선을 되돌린 뒤 다음 세 칸을 보여 줍니다. 대신 별은 두 개까지만 받습니다. 힌트는 판마다 세 번이고, 한 번 쓰면 30초를 기다려야 합니다.</p>
</div></section>

<section id="end"><h2>어디서 끝나는지 미리 알 수 있나요?</h2><div>
<p>끝날 수 있는 칸을 절반으로 줄일 수 있습니다. 판을 체스판처럼 번갈아 칠했다고 생각하세요. 선은 한 칸 갈 때마다 반대 무늬로 넘어갑니다.</p>
<ul>
<li>칸이 모두 홀수 개면 시작 칸과 같은 무늬에서 끝납니다.</li>
<li>칸이 모두 짝수 개면 시작 칸과 반대 무늬에서 끝납니다.</li>
<li>옆 칸이 하나뿐인 막다른 칸이 있으면 거기가 끝입니다. 들어가면 나올 수 없기 때문입니다. 클래식에는 이런 판이 ${ST.nook}개 있습니다.</li>
</ul>
<p>끝을 정했으면 거꾸로 짚어 보세요. 마지막 문의 색을 주는 물감이 무엇인지부터 찾으면 순서가 잡힙니다.</p>
<p class="note">무늬 계산은 클래식에서만 맞습니다. 얼음, 다리, 순간이동이 있는 판에서는 어긋날 수 있습니다.</p>
</div></section>

<section id="plan"><h2>어떤 순서로 가야 잘 풀리나요?</h2><div>
<table><caption>한 번도 지우지 않고 클래식을 푼 비율</caption><tbody>
${PLANS.map(([k, n]) => `<tr><th scope="row">${n}<span class="bar" style="width:${((p[k] / p.all) * 100).toFixed(1)}%"></span></th><td class="n">${p[k].toFixed(1)}%</td></tr>`).join('\n')}
</tbody></table>
<p>구석이나 벽 옆처럼 이어 갈 길이 적은 칸을 먼저 지나세요. 나중으로 미루면 들어갔다가 나오지 못하는 칸이 됩니다. 나머지 두 요령은 따로 쓰면 아무 데나 가는 것과 비슷했습니다.</p>
<table><caption>셋을 모두 지켰을 때 구간별로 푼 비율</caption><tbody>
${ST.bands.map((r) => `<tr><th scope="row">${r.from}~${r.to}번째 판</th><td class="n">${r.all.toFixed(1)}%</td></tr>`).join('\n')}
</tbody></table>
<p>91번째 판부터는 요령만으로 한 번에 풀기 어렵습니다. 끝나는 칸과 물감 순서를 먼저 정하고 긋는 편이 낫습니다.</p>
<p class="note">판마다 ${num(ST.tries)}번씩 컴퓨터가 그었습니다. 바로 다음 한 칸만 보고 고르게 했으므로 사람은 더 잘할 수 있습니다.</p>
</div></section>

<section id="world"><h2>새 월드에는 어떤 칸이 있나요?</h2><div>
<table><tbody>
${WORLD_TEXT.map(([id, n, k, t]) => `<tr><th scope="row" class="nw">${n}<br><span class="note" lang="en">${WORLD_EN[id].replace(' ', '<br>')}</span></th><td>${t} <span class="note">${k}판을 깨면 열립니다.</span></td></tr>`).join('\n')}
</tbody></table>
<p>깬 판 수가 모자라도 앞 월드를 여덟 판 깨면 다음 월드가 열립니다.</p>
<p>한 판에서 세 번 막히면 횟수를 쓰지 않는 무료 힌트가 나오고, 네 번째부터는 일곱 칸 이상 보여 줍니다. 여섯 번 막히면 건너뛸 수 있습니다.</p>
<p><a class="play" href="/play/" onclick="gtag('event','howto_play_click',{placement:'bottom'})">Color Stroke 바로 하기</a></p>
<p class="note">풀이와 비율: Color Stroke 게임 코드로 <time datetime="${MEASURED[0]}">${MEASURED[1]}</time> 계산.</p>
</div></section>
</main>
<footer><div class="wrap"><span>© 2026 suik.me</span><a href="/">Color Stroke 소개</a><a href="https://suik.me/tools/">도구 찾기</a><a href="https://suik.me/about/">소개와 운영 원칙</a></div></footer>
<script>
(()=>{const L=${json(levels)};
${readLevel.toString()}
${drawLevel.toString()}
const $=(i)=>document.getElementById(i);let lv,cur,sent=0;$('view').hidden=false;
const mate={more:'zero',full:'zero',zero:'more',prev:'next',next:'prev'},dis=(o)=>{const f=document.activeElement;for(const i in o)$(i).disabled=o[i];if(f&&f.disabled&&mate[f.id])$(mate[f.id]).focus({preventScroll:true})};
function draw(){const k=+$('step').value,n=lv.path.length;$('board').innerHTML=drawLevel(lv,k);$('at').textContent=k===1?'아직 풀이를 가렸습니다. 모두 '+n+'칸입니다.':n+'칸 중 '+k+'칸';dis({more:k>=n,full:k>=n,zero:k===1});
if(k>1&&!sent){sent=1;gtag('event','howto_answer_view',{level_set:$('set').value,level_no:+$('no').value})}}
/* typing: 번호를 치는 중이면 칸은 두고 그림만 바꾼다. 같은 판이면 다시 그리지 않아야 바로 누른 단추가 밀려나지 않는다 */
function load(typing){const a=L[$('set').value],i=Math.min(a.length,Math.max(1,Math.round(+$('no').value)||1));$('no').max=a.length;if(typing!==1)$('no').value=i;dis({prev:i===1,next:i===a.length});const key=$('set').value+i;if(key===cur)return;cur=key;lv=readLevel(a[i-1]);sent=0;$('step').max=lv.path.length;$('step').value=1;draw()}
const go=(d)=>{$('no').value=+$('no').value+d;load()},to=(v)=>{$('step').value=v;draw()};
$('set').addEventListener('change',()=>{$('no').value=1;load()});$('no').addEventListener('input',()=>load(1));$('no').addEventListener('change',load);$('step').addEventListener('input',draw);
$('prev').onclick=()=>go(-1);$('next').onclick=()=>go(1);$('more').onclick=()=>to(+$('step').value+1);$('full').onclick=()=>to(lv.path.length);$('zero').onclick=()=>to(1);load();
addEventListener('pageshow',()=>{load();draw()})})(); /* 뒤로 가기로 돌아오면 브라우저가 고르기 칸만 되살린다 */
</script>
</body>
</html>
`;
}
