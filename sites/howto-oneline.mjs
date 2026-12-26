// oneline.suik.me/how-to-play/ Bend Line·Room Run 풀이 보기와 공략. build.mjs가 정적 HTML로 만든다.
// 규칙은 게임 코드(puzzle-apps src/puzzles, src/engine)에서 확인한 것만 적는다. 게임 규칙이나 판이 바뀌면 여기도 고친다.
// 수치와 풀이는 oneline-stats.json (scripts/oneline-stats.mjs로 다시 만든다).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { GA_ID } from './sites.mjs';
import { PAGE_CSS } from './about.mjs';
import { drawOneline, readOneline } from './oneline-board.mjs';

const ST = JSON.parse(readFileSync(join(import.meta.dirname, 'oneline-stats.json'), 'utf8'));
export const PUBLISHED = '2026-12-28';
const MEASURED = ['2026-12-25', '2026년 12월 25일'];
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const num = (v) => Math.round(v).toLocaleString('en-US');

// [게임 화면에 나오는 월드 이름, 새 칸 설명]. 첫 줄은 처음 월드
export const WORLDS = {
  bend: [['Paper Garden', ''], ['Breezy Shore', '바람 칸에서는 화살표 쪽으로만 나갈 수 있습니다.'], ['Canal Town', '다리는 가로로 한 번, 세로로 한 번 곧게 지납니다.'], ['Frost Lake', '얼음에 들어가면 끝까지 곧게 미끄러집니다. 얼음은 지나지 않아도 됩니다.'], ['Lantern Night', '등불은 1번부터 차례대로 지납니다.'], ['Moss Ruins', '돌문에 들어가면 짝이 되는 문으로 나옵니다.'], ['Clockwork Loft', '숫자 칸은 곧게 지나야 하고, 그 곧은 구간의 길이가 숫자와 같아야 합니다. 꺾이는 칸도 셉니다.']],
  room: [['Pastel House', ''], ['Harbor Inn', '화살표가 있는 문은 그 방향으로만 지납니다.'], ['Old Manor', '열쇠를 먼저 지나야 같은 번호의 자물쇠 칸에 들어갑니다.'], ['Glass Garden', '복도는 다 채우지 않고 나가도 되고 다시 들어와도 됩니다.'], ['Sky Hotel', '승강기에 타면 짝이 되는 승강기에서 내립니다.'], ['Gear Works', '발판을 밟을 때마다 모든 덧문이 열리거나 닫힙니다.'], ['Night Museum', '경비는 선이 한 칸 갈 때마다 정해진 길을 한 칸 걷습니다. 경비가 있는 칸에는 들어갈 수 없습니다.']],
};
export const GATES = [8, 20, 36, 55, 80, 110];
const PLANS = [['few', '이어 갈 길이 적은 칸부터 가기'], ['split', '빈칸을 두 덩어리로 가르지 않기만'], ['random', '아무 데나 가기']];

const CSS = `
:root{--bg:#0d1714;--line:#27433a;--mute:#9bb8ad;--soft:#d2e3dc;--accent:#2fc48d}
main p,main li{max-width:40em}
h3{font-size:19px;letter-spacing:-.02em;margin:28px 0 8px}
section h3:first-child{margin-top:0}
section ul{margin:0 0 14px;padding-left:20px;color:var(--soft)}
section li{margin:6px 0}
.play{display:inline-block;padding:13px 22px;border-radius:12px;background:var(--accent);color:#0d1714!important;font-weight:800;text-decoration:none}
.play:hover{background:#56d9a8}
.plays{display:flex;flex-wrap:wrap;gap:10px}
.lead{margin-bottom:20px}
.first{margin:0 0 40px}
table{width:100%;border-collapse:collapse;margin:0 0 14px;font-variant-numeric:tabular-nums}
caption{text-align:left;color:var(--mute);font-size:15px;padding-bottom:6px}
th,td{text-align:left;padding:10px 10px 10px 0;border-top:1px solid var(--line);vertical-align:top;font-weight:400}
thead th,thead td{color:var(--mute);font-size:14px;border-top:0}
tbody th{font-weight:750;overflow-wrap:normal}
td.n,th.n{text-align:right;padding-right:0;padding-left:8px;white-space:nowrap}
.note{color:var(--mute)!important;font-size:15px}
.view{border:1px solid var(--line);border-radius:12px;padding:16px 18px;margin:0 0 16px}
.pick{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:end;margin-bottom:14px}
.pick label{display:grid;gap:4px;color:var(--mute);font-size:15px;max-width:100%}
.view select,.view input[type=number]{min-height:47px;font:inherit;font-size:16px;background:#16261f;border:1px solid var(--line);border-radius:8px;padding:9px 10px;color:#fff;max-width:100%;height:44px;box-sizing:border-box}
.view select{height:47px}
.view input[type=number]{width:88px}
.view button{font:inherit;font-weight:750;color:#fff;background:#1e3a30;border:0;border-radius:8px;padding:11px 14px;cursor:pointer}
.view button:hover:not(:disabled){background:#2a5041}
.view button:disabled{opacity:.4;cursor:default}
.board svg,.ex svg{display:block;width:100%;background:#f6f2ea;border-radius:10px}
.board svg{max-width:400px;max-height:460px;margin:0 auto}
.exs{display:flex;flex-wrap:wrap;gap:20px;margin:0 0 14px}
.ex{width:200px}
.ex p{margin:6px 0 0}
.view input[type=range]{width:100%;height:32px;margin:12px 0 4px;accent-color:var(--accent)}
.btns{display:flex;flex-wrap:wrap;gap:8px}
.at{margin:0 0 10px!important}
[hidden]{display:none!important}
`;

export function howtoOneline() {
  const url = 'https://oneline.suik.me/how-to-play/';
  const levels = { bend: ST.bend.levels, room: ST.room.levels };
  const nb = levels.bend.flat().length, nr = levels.room.flat().length;
  const title = `한붓그리기 풀이와 공략: Bend Line · Room Run ${nb + nr}판 정답`;
  const desc = `한붓그리기 퍼즐 Bend Line ${nb}판과 Room Run ${nr}판의 정답을 한 칸씩 볼 수 있습니다. 표시 칸에서 길을 확정하는 법, 방 순서를 먼저 정하는 법도 정리했습니다.`;
  const b = ST.bend, r = ST.room, first = { bend: levels.bend[0].length, room: levels.room[0].length };
  const ex = (code, cap) => { const lv = readOneline(code); return `<div class="ex">${drawOneline(lv, lv.path.length)}<p class="note">${cap}</p></div>`; };
  const json = (v) => JSON.stringify(v).replace(/</g, '\\u003c');
  const opts = (g, name) => `<optgroup label="${name}">${WORLDS[g].map(([n], i) => `<option value="${g}-${i}">${name} · ${n}</option>`).join('')}</optgroup>`;
  const plays = (at) => `<p class="${at === 'top' ? 'first ' : ''}plays">${[['bend-line', 'Bend Line'], ['room-run', 'Room Run']].map(([s, n]) => `<a class="play" href="/${s}/" onclick="gtag('event','howto_play_click',{placement:'${at}',game:'${s}'})">${n} 바로 하기</a>`).join('')}</p>`;
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Article', '@id': url, url, headline: '한붓그리기 풀이와 공략: Bend Line, Room Run', description: desc, inLanguage: 'ko', datePublished: PUBLISHED, dateModified: PUBLISHED, image: 'https://oneline.suik.me/og.jpg',
      author: { '@type': 'Organization', name: '와이제이스토어', url: 'https://suik.me/about/' }, publisher: { '@type': 'Organization', name: 'suik.me', url: 'https://suik.me/' }, about: ['bend-line', 'room-run'].map((s) => ({ '@type': 'VideoGame', name: s === 'bend-line' ? 'Bend Line' : 'Room Run', url: `https://oneline.suik.me/${s}/` })) },
    { '@type': 'BreadcrumbList', itemListElement: [['suik.me', 'https://suik.me/'], ['한붓그리기', 'https://oneline.suik.me/'], ['풀이와 공략', url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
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
<meta property="og:image" content="https://oneline.suik.me/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0d1714">
<link rel="icon" href="/icon.png">
<script type="application/ld+json">${json(ld)}</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","${GA_ID}",{content_group:"oneline"});</script>
<style>${PAGE_CSS}${CSS}</style>
</head>
<body>
<header class="wrap top"><a href="/">한붓그리기</a></header>
<main class="wrap">
<h1>한붓그리기 풀이와 공략</h1>
<p class="lead">Bend Line과 Room Run에서 막힌 판을 고르면 정답을 한 칸씩 보여 줍니다. 두 게임의 ${nb + nr}판이 모두 있습니다.</p>
${plays('top')}

<section id="answer"><h2>몇 번째 판에서 막혔나요?</h2><div>
<noscript><p>풀이 보기는 자바스크립트를 켜야 움직입니다.</p></noscript>
<div class="view" id="view" hidden>
<div class="pick">
<label>게임과 월드 <select id="set">${opts('bend', 'Bend Line')}${opts('room', 'Room Run')}</select></label>
<label>판 번호 <input type="number" id="no" min="1" value="1" inputmode="numeric"></label>
<div class="btns"><button type="button" id="prev">이전 판</button><button type="button" id="next">다음 판</button></div>
</div>
<div class="board" id="board"></div>
<input type="range" id="step" min="1" value="1" aria-label="정답을 몇 칸까지 볼지">
<p class="at" id="at" aria-live="polite"></p>
<div class="btns"><button type="button" id="more">한 칸 더</button><button type="button" id="full">끝까지 보기</button><button type="button" id="zero">처음으로</button></div>
</div>
<ul>
<li>판마다 정답은 하나뿐입니다. 다르게 그었다면 어딘가에서 막힙니다.</li>
<li>주황 동그라미가 지금 자리입니다. Bend Line은 초록 점, Room Run은 S에서 시작합니다.</li>
<li>월드마다 나오는 칸은 <a href="#world">아래 표</a>에 있습니다. 오늘의 퍼즐 정답은 없습니다.</li>
</ul>
</div></section>

<section id="rule"><h2>두 게임은 무엇이 다른가요?</h2><div>
<p>둘 다 선 하나로 모든 칸을 한 번씩 지나는 퍼즐입니다. 지켜야 할 규칙이 다릅니다.</p>
<div class="exs">${ex(levels.bend[0][2], 'Bend Line 3번째 판')}${ex(levels.room[0][2], 'Room Run 3번째 판')}</div>
<ul>
<li><b>Bend Line:</b> 꺾쇠 칸에서는 꼭 꺾고, 두 줄 칸에서는 꼭 곧게 갑니다. 표시가 있는 칸에서는 끝낼 수 없습니다.</li>
<li><b>Room Run:</b> 방에 들어가면 다 채워야 나갈 수 있습니다. 나온 방에는 다시 들어갈 수 없고, E 칸에서 끝나야 합니다.</li>
</ul>
</div></section>

<section id="bend"><h2>Bend Line은 어디부터 풀어야 하나요?</h2><div>
<h3>벽에 붙은 표시부터 봅니다</h3>
<p>판 바깥이나 빈 구멍에 붙은 표시 칸은 선을 긋기 전에 길이 정해집니다. 처음 월드에서는 두 줄 칸의 ${Math.round(b.marks.sPct)}%, 꺾쇠 칸의 ${Math.round(b.marks.bPct)}%가 여기에 해당합니다.</p>
<ul>
<li>두 줄 칸의 한쪽이 막혀 있으면 선은 벽을 따라 지나갑니다. 벽과 나란한 앞뒤 두 칸이 모두 이어집니다.</li>
<li>꺾쇠 칸의 위가 막혀 있으면 아래와는 반드시 이어집니다. 왼쪽이 막혀 있으면 오른쪽과 이어집니다.</li>
<li>구석에 있는 꺾쇠 칸은 두 길이 모두 정해집니다.</li>
</ul>
<h3>끝나는 칸을 좁힙니다</h3>
<p>판을 체스판처럼 번갈아 칠했다고 생각하세요. 칸이 모두 홀수 개면 시작 칸과 같은 무늬에서, 짝수 개면 반대 무늬에서 끝납니다. 표시가 있는 칸도 끝이 될 수 없습니다. 둘을 합치면 끝날 수 있는 칸은 ${b.ends.cells}칸짜리 판에서 ${b.ends.left}칸쯤으로 줄어듭니다.</p>
<p class="note">칸 수는 처음 월드 ${first.bend}판의 가운데 값입니다. 다리, 얼음, 돌문이 있는 판에서는 무늬 계산이 어긋날 수 있습니다.</p>
</div></section>

<section id="room"><h2>Room Run은 어디부터 풀어야 하나요?</h2><div>
<h3>방 순서를 먼저 정합니다</h3>
<p>칸은 잊고 방만 보세요. S가 있는 방에서 출발해 맞닿은 방으로만 옮겨 가며 E가 있는 방에서 끝나야 합니다. 처음 월드 ${first.room}판 중 ${r.orders.one}판은 이것만으로 순서가 하나로 정해집니다. ${r.orders.upTo3}판은 많아야 세 가지입니다.</p>
<p>맞닿은 방이 하나뿐인 방은 처음이나 마지막입니다. 거기서부터 짚으세요.</p>
<h3>나갈 칸을 고릅니다</h3>
<p>순서를 정했으면 다음 방과 맞닿은 칸만 봅니다. 방의 칸이 홀수 개면 들어온 칸과 같은 무늬 칸에서, 짝수 개면 반대 무늬 칸에서 나갑니다. 체스판 무늬로 세면 됩니다.</p>
<p class="note">방 순서와 무늬 계산은 처음 월드 기준입니다. 복도와 승강기가 있는 판에서는 다를 수 있습니다.</p>
</div></section>

<section id="back"><h2>막히면 몇 칸을 지워야 하나요?</h2><div>
<p>Bend Line은 많이 지워야 합니다. 막힌 선 ${num(b.back.count)}개를 정답과 견주니, 처음 틀린 곳까지 가운데 값으로 ${b.back.median}칸이었습니다. 끝의 세 칸 안에서 틀린 경우는 ${Math.round(b.back.within3)}%뿐입니다.</p>
<p>Room Run은 가운데 값이 ${r.back.median}칸이고, 세 칸 안에서 틀린 경우가 ${Math.round(r.back.within3)}%입니다. 지금 방과 바로 앞 방부터 다시 보세요.</p>
<p>Check를 누르면 어디까지 맞았는지 보여 줍니다. Compass는 Bend Line에서 끝나는 칸을, Room Run에서 지금 방의 나가는 문을 알려 줍니다. 처음에 세 개씩 있고 판을 깨면 다시 생깁니다.</p>
<table><caption>한 번도 지우지 않고 처음 월드를 푼 비율</caption><thead><tr><td></td><th scope="col" class="n">Bend Line</th><th scope="col" class="n">Room Run</th></tr></thead><tbody>
${PLANS.map(([k, n]) => `<tr><th scope="row">${n}</th><td class="n">${b.plans[k].toFixed(1)}%</td><td class="n">${r.plans[k].toFixed(1)}%</td></tr>`).join('\n')}
</tbody></table>
<p>길이 헷갈리면 구석처럼 이어 갈 길이 적은 칸부터 지나세요. 그래도 Bend Line은 61번째 판부터 이 요령만으로는 거의 풀리지 않습니다. 표시 칸을 먼저 풀어야 합니다.</p>
<p class="note">판마다 ${num(ST.tries)}번씩 컴퓨터가 그었습니다. 바로 다음 한 칸만 보고 고르게 했으므로 사람은 더 잘할 수 있습니다.</p>
</div></section>

<section id="world"><h2>월드마다 어떤 칸이 나오나요?</h2><div>
${[['bend', 'Bend Line'], ['room', 'Room Run']].map(([g, n]) => `<h3>${n}</h3>
<table><tbody>
${WORLDS[g].slice(1).map(([w, t], i) => `<tr><th scope="row">${w}</th><td>${t} <span class="note">처음 월드 ${GATES[i]}판</span></td></tr>`).join('\n')}
</tbody></table>`).join('\n')}
<p>끝에 적은 판 수만큼 처음 월드를 깨면 열립니다. 앞 월드를 여덟 판 깨도 다음 월드가 열립니다.</p>
<p>한 판에서 두 번 막히면 어디까지 맞았는지 저절로 보여 줍니다. 세 번째부터는 여러 칸을 그어 주는 힌트가 나오고, 여섯 번 막히면 건너뛸 수 있습니다.</p>
${plays('bottom')}
<p class="note">풀이와 비율: Bend Line과 Room Run 게임 코드로 <time datetime="${MEASURED[0]}">${MEASURED[1]}</time> 계산.</p>
</div></section>
</main>
<footer><div class="wrap"><span>© 2026 suik.me</span><a href="/">한붓그리기 소개</a><a href="https://colorstroke.suik.me/how-to-play/">Color Stroke 풀이</a><a href="https://suik.me/tools/">도구 찾기</a><a href="https://suik.me/about/">소개와 운영 원칙</a></div></footer>
<script>
(()=>{const L=${json(levels)};
${readOneline.toString()}
${drawOneline.toString()}
const $=(i)=>document.getElementById(i);let lv,cur,sent=0;$('view').hidden=false;
const mate={more:'zero',full:'zero',zero:'more',prev:'next',next:'prev'},dis=(o)=>{const f=document.activeElement;for(const i in o)$(i).disabled=o[i];if(f&&f.disabled&&mate[f.id])$(mate[f.id]).focus({preventScroll:true})};
function draw(){const k=+$('step').value,n=lv.path.length;$('board').innerHTML=drawOneline(lv,k);$('at').textContent=k===1?'아직 정답을 가렸습니다. 모두 '+n+'칸입니다.':n+'칸 중 '+k+'칸';dis({more:k>=n,full:k>=n,zero:k===1});
if(k>1&&!sent){sent=1;gtag('event','howto_answer_view',{level_set:$('set').value,level_no:+$('no').value})}}
/* typing: 번호를 치는 중이면 칸은 두고 그림만 바꾼다. 같은 판이면 다시 그리지 않아야 바로 누른 단추가 밀려나지 않는다 */
function load(typing){const [g,w]=$('set').value.split('-'),a=L[g][+w],i=Math.min(a.length,Math.max(1,Math.round(+$('no').value)||1));$('no').max=a.length;if(typing!==1)$('no').value=i;dis({prev:i===1,next:i===a.length});const key=$('set').value+i;if(key===cur)return;cur=key;lv=readOneline(a[i-1]);sent=0;$('step').max=lv.path.length;$('step').value=1;draw()}
const go=(d)=>{$('no').value=+$('no').value+d;load()},to=(v)=>{$('step').value=v;draw()};
$('set').addEventListener('change',()=>{$('no').value=1;load()});$('no').addEventListener('input',()=>load(1));$('no').addEventListener('change',load);$('step').addEventListener('input',draw);
$('prev').onclick=()=>go(-1);$('next').onclick=()=>go(1);$('more').onclick=()=>to(+$('step').value+1);$('full').onclick=()=>to(lv.path.length);$('zero').onclick=()=>to(1);load();
addEventListener('pageshow',()=>{load();draw()})})(); /* 뒤로 가기로 돌아오면 브라우저가 고르기 칸만 되살린다 */
</script>
</body>
</html>
`;
}
