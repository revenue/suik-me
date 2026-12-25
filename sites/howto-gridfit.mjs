// gridfit.suik.me/how-to-play/ 블록 퍼즐 규칙과 공략. build.mjs가 정적 HTML로 만든다.
// 규칙은 게임 코드(game-templates templates/block-puzzle/src/core)에서 확인한 것만 적는다. 게임 규칙이 바뀌면 여기도 고친다.
// 작전별 점수와 단계별 실패 비율은 gridfit-stats.json (scripts/gridfit-stats.mjs로 다시 잰다).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { GA_ID } from './sites.mjs';
import { PAGE_CSS } from './about.mjs';
import { gridfitScore } from './gridfit-score.mjs';

const ST = JSON.parse(readFileSync(join(import.meta.dirname, 'gridfit-stats.json'), 'utf8'));
export const PUBLISHED = '2026-12-26';
const MEASURED = ['2026-12-25', '2026년 12월 25일'];
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const num = (v) => Math.round(v).toLocaleString('en-US');

// [이름, 대표 모양, 45번 중 나오는 횟수, 방향을 뺀 게임 안 조각 id]
export const PIECES = [
  ['한 칸', ['#'], 2, ['dot']],
  ['두 칸 막대', ['##'], 6, ['i2h', 'i2v']],
  ['세 칸 막대', ['###'], 6, ['i3h', 'i3v']],
  ['네 칸 막대', ['####'], 4, ['i4h', 'i4v']],
  ['다섯 칸 막대', ['#####'], 2, ['i5h', 'i5v']],
  ['2×2 네모', ['##', '##'], 3, ['o2']],
  ['3×3 네모', ['###', '###', '###'], 1, ['o3']],
  ['세 칸 꺾임', ['#.', '##'], 8, ['v3a', 'v3b', 'v3c', 'v3d']],
  ['네 칸 꺾임', ['#.', '#.', '##'], 8, ['l4a', 'l4b', 'l4c', 'l4d']],
  ['T 모양', ['###', '.#.'], 4, ['t4a', 't4b']],
  ['큰 꺾임', ['#..', '#..', '###'], 1, ['big']],
];
export const PIECE_TOTAL = PIECES.reduce((a, p) => a + p[2], 0);
const shape = (rows) => `<svg class="pc" viewBox="0 ${rows.length * 6 - 18} 60 36" aria-hidden="true">${rows.flatMap((r, y) => [...r].map((c, x) => (c === '#' ? `<rect x="${x * 12 + 0.5}" y="${y * 12 + 0.5}" width="11" height="11" rx="2"/>` : ''))).join('')}</svg>`;

const PLANS = [
  ['mix', '지울 수 있으면 지우고, 3×3 자리를 남기고, 빈틈없이 붙이기'],
  ['wait', '위와 같지만 두 줄 이상 모일 때까지 기다리기'],
  ['touch', '벽과 블록에 많이 닿게 붙이기만'],
  ['clear', '지울 수 있으면 지우기만'],
  ['keep3', '3×3 자리 남기기만'],
  ['big', '큰 조각부터 놓기만'],
  ['random', '아무 데나 놓기'],
];
const OBST = [
  ['돌', '줄을 한 번 지우면 금이 가고, 두 번째에 부서집니다.', '돌이 있는 가로줄과 세로줄을 번갈아 노리세요.'],
  ['덩굴', '자르지 않고 두면 옆 빈칸으로 번집니다.', '번질 칸은 한 수 전에 표시됩니다. 그 칸을 조각으로 덮으면 번지지 않습니다.'],
  ['얼음', '얼음이 있는 가로줄과 세로줄은 꽉 차도 지워지지 않습니다.', '얼음 바로 옆 줄을 지우면 녹습니다.'],
  ['시한 블록', '놓을 때마다 숫자가 줄고, 0이 되면 돌무더기가 됩니다. 처음 숫자는 9입니다.', '제때 지우면 둘레 3×3 칸까지 함께 비워 줍니다.'],
  ['움직이는 블록', '놓을 때마다 한 칸씩 움직이고, 막히면 돌아섭니다.', '지나는 길을 막아 세운 뒤 그 줄을 채우세요.'],
];

const CSS = `
:root{--bg:#0e1230;--line:#2f3768;--mute:#a4abd6;--soft:#d5d9f2;--accent:#ffc83d}
main p,main li{max-width:40em}
h3{font-size:19px;letter-spacing:-.02em;margin:28px 0 8px}
section ul{margin:0 0 14px;padding-left:20px;color:var(--soft)}
section li{margin:6px 0}
.play{display:inline-block;padding:13px 22px;border-radius:12px;background:var(--accent);color:#0e1230!important;font-weight:800;text-decoration:none}
.play:hover{background:#ffd76d}
.lead{margin-bottom:20px}
.first{margin:0 0 40px}
table{width:100%;border-collapse:collapse;margin:0 0 14px;font-variant-numeric:tabular-nums}
caption{text-align:left;color:var(--mute);font-size:15px;padding-bottom:6px}
th,td{text-align:left;padding:10px 10px 10px 0;border-top:1px solid var(--line);vertical-align:top;font-weight:400}
thead th{color:var(--mute);font-size:14px;border-top:0}
tbody th{font-weight:750}
td.n,th.n{text-align:right;padding-right:0;white-space:nowrap}
.note{color:var(--mute)!important;font-size:15px}
.bar{display:block;height:8px;border-radius:4px;background:var(--accent);margin-top:6px;min-width:2px}
.pcs td,.pcs th{vertical-align:middle}
.pc{display:block;width:75px;height:45px}
.pc rect{fill:var(--accent)}
.calc{border:1px solid var(--line);border-radius:12px;padding:16px 18px;margin:0 0 16px}
.calc label{display:grid;grid-template-columns:1fr auto;align-items:center;gap:2px 14px;padding:6px 0}
.calc input[type=range]{grid-column:1/-1;grid-row:2;width:100%;margin:0;height:32px;accent-color:var(--accent)}
.calc input[type=checkbox]{width:22px;height:22px;accent-color:var(--accent)}
.calc output{font-weight:750}
.calc .sum{margin:10px 0 0;font-size:20px}
.fail td,.fail th{padding:9px 4px;text-align:center;border:1px solid var(--bg)}
.fail tbody td{border-radius:6px}
.fail th{font-size:14px;color:var(--mute);white-space:nowrap}
.pt th{white-space:nowrap}.pt td.n{white-space:normal;word-break:keep-all}
.fail td{white-space:nowrap}
@media(max-width:360px){.fail td,.fail th{padding:8px 1px;font-size:13px}}
[hidden]{display:none!important}
`;

export function howtoGridfit() {
  const url = 'https://gridfit.suik.me/how-to-play/';
  const title = '블록 퍼즐 공략: 콤보 점수, 조각 확률, 오래 버티는 법 | Gridfit';
  const p = ST.plans, m = p.mix, f = ST.journey.fail, top = p.mix.avg;
  const desc = `블록 퍼즐은 여러 줄을 모으는 것보다 콤보를 잇는 쪽이 점수가 큽니다. 작전마다 ${num(ST.games)}판씩 돌려 비교한 점수, 조각이 나오는 비율, 여정 36단계 난이도를 정리했습니다.`;
  const hard = f.map((v, i) => [v, i + 1]).sort((a, b) => b[0] - a[0]).slice(0, 3);
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Article', '@id': url, url, headline: '블록 퍼즐 규칙과 공략', description: desc, inLanguage: 'ko', datePublished: PUBLISHED, dateModified: PUBLISHED, image: 'https://gridfit.suik.me/og.jpg',
      author: { '@type': 'Organization', name: '와이제이스토어', url: 'https://suik.me/about/' }, publisher: { '@type': 'Organization', name: 'suik.me', url: 'https://suik.me/' }, about: { '@type': 'VideoGame', name: 'Gridfit', url: 'https://gridfit.suik.me/' } },
    { '@type': 'BreadcrumbList', itemListElement: [['suik.me', 'https://suik.me/'], ['Gridfit', 'https://gridfit.suik.me/'], ['블록 퍼즐 규칙과 공략', url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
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
<meta property="og:image" content="https://gridfit.suik.me/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0e1230">
<link rel="icon" href="/icon.png">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","${GA_ID}",{content_group:"gridfit"});</script>
<style>${PAGE_CSS}${CSS}</style>
</head>
<body>
<header class="wrap top"><a href="/">Gridfit</a></header>
<main class="wrap">
<h1>블록 퍼즐 규칙과 공략</h1>
<p class="lead">점수를 크게 올리는 것은 콤보입니다. 줄을 모아 한 번에 지우려고 기다리면 오히려 손해였습니다. Gridfit의 게임 엔진으로 작전마다 ${num(ST.games)}판씩 돌려 확인한 결과입니다.</p>
<p class="first"><a class="play" href="/play/" onclick="gtag('event','howto_play_click',{placement:'top'})">Gridfit 바로 하기</a></p>

<section id="rule"><h2>어떻게 하는 게임인가요?</h2><div>
<ul>
<li>가로세로 8칸 판에 조각 세 개를 끌어다 놓습니다. 세 개를 다 놓으면 새로 세 개가 나옵니다.</li>
<li>가로나 세로 한 줄이 꽉 차면 그 줄이 사라집니다. 위에 있던 블록이 떨어지지는 않습니다.</li>
<li>조각은 돌릴 수 없습니다. 놓는 순서는 마음대로 고릅니다.</li>
<li>남은 조각을 하나도 놓을 수 없으면 끝납니다. 한 판에 한 번은 가장 많이 찬 가로줄 세 개를 비우고 이어 할 수 있습니다.</li>
</ul>
</div></section>

<section id="score"><h2>점수는 어떻게 계산하나요?</h2><div>
<table class="pt"><tbody>
<tr><th scope="row">놓은 칸</th><td class="n">한 칸에 1점</td></tr>
<tr><th scope="row">지운 줄</th><td class="n">한 줄에 10점</td></tr>
<tr><th scope="row">여러 줄을 한 번에</th><td class="n">2줄 +10, 3줄 +30, 4줄 +60</td></tr>
<tr><th scope="row">콤보</th><td class="n">이어서 지울 때마다 +10, +20, +30…</td></tr>
<tr><th scope="row">판을 모두 비움</th><td class="n">+300</td></tr>
</tbody></table>
<p>콤보 점수에는 끝이 없습니다. 열 번째로 이어 지우면 한 줄만 지워도 콤보로 90점이 더 붙습니다. 네 줄을 한 번에 지운 보너스보다 큽니다.</p>
<p>줄을 못 지워도 두 번까지는 콤보가 살아 있습니다. 세 번 연달아 못 지우면 처음부터 다시 셉니다. 조각 세 개 안에 한 줄씩만 지우면 콤보는 계속 이어집니다.</p>
<div class="calc" id="calc" hidden>
<label>놓은 칸 <input type="range" id="c" min="1" max="9" value="4"><output id="co" for="c"></output></label>
<label>한 번에 지운 줄 <input type="range" id="l" min="0" max="6" value="1"><output id="lo" for="l"></output></label>
<label>이어서 지운 횟수 <input type="range" id="k" min="1" max="40" value="10"><output id="ko" for="k"></output></label>
<label>판을 모두 비웠나요 <input type="checkbox" id="e"></label>
<p class="sum">이번에 얻는 점수 <output id="sum"></output></p>
</div>
</div></section>

<section id="plan"><h2>어떤 작전이 점수가 높은가요?</h2><div>
<table><caption>작전별 평균 점수 (끝없는 모드, 이어 하기 없이)</caption><tbody>
${PLANS.map(([k, n]) => `<tr><th scope="row">${n}<span class="bar" style="width:${((p[k].avg / top) * 100).toFixed(1)}%"></span></th><td class="n">${num(p[k].avg)}점<br><span class="note">${num(p[k].moves)}번 놓음</span></td></tr>`).join('\n')}
</tbody></table>
<ul>
<li>지울 줄이 보이면 바로 지우세요. 두 줄 이상 모일 때까지 기다린 쪽은 점수가 ${(p.mix.avg / p.wait.avg).toFixed(1)}분의 1로 줄었습니다. 판이 먼저 막힙니다.</li>
<li>가장 잘한 작전에서 점수의 ${Math.round(m.share.combo)}%가 콤보였습니다. 여러 줄 보너스와 판 비우기를 합쳐도 ${Math.round(m.share.bonus)}%뿐입니다.</li>
<li>빈틈없이 붙이는 습관이 그다음입니다. 붙이기만 해도 지우기만 노릴 때보다 ${Math.round(p.touch.avg / p.clear.avg)}배 높았습니다.</li>
<li>3×3 자리는 따로 떼어 보면 별 도움이 안 되지만, 끝까지 가면 중요합니다. 가장 잘한 작전에서도 ${Math.round(m.left3)}%는 3×3 조각을 못 놓은 채 끝났습니다.</li>
</ul>
<p class="note">놓은 횟수는 가운데 값입니다. 컴퓨터는 지금 놓을 조각 하나만 보고 고르게 했고, 점수가 같은 자리는 무작위로 골랐습니다. 사람은 조각 세 개를 함께 보므로 더 잘할 수 있습니다.</p>
</div></section>

<section id="piece"><h2>어떤 조각이 자주 나오나요?</h2><div>
<p>가장 까다로운 3×3은 ${PIECE_TOTAL}번에 한 번꼴입니다. 드물지만 오래 버틸수록 반드시 만나게 됩니다.</p>
<table class="pcs"><thead><tr><th scope="col">모양</th><th scope="col">이름</th><th scope="col" class="n">나올 확률</th></tr></thead><tbody>
${[...PIECES].sort((a, b) => b[2] - a[2]).map(([n, r, w]) => `<tr><td>${shape(r)}</td><th scope="row">${n}</th><td class="n">${((w / PIECE_TOTAL) * 100).toFixed(1)}%</td></tr>`).join('\n')}
</tbody></table>
<p class="note">방향이 다른 것은 한데 모았습니다. 새로 나온 세 개 중 하나는 반드시 놓을 자리가 있게 나오므로, 판이 꽉 찰수록 작은 조각의 비율이 조금 올라갑니다.</p>
</div></section>

<section id="journey"><h2>여정에서 어려운 단계는 어디인가요?</h2><div>
<p>${hard.map(([, i]) => `${i}단계`).join(', ')} 순으로 어렵습니다. 장마다 다섯 번째 단계는 쉬어 가는 곳입니다.</p>
<table class="fail"><caption>서툰 컴퓨터가 단계마다 실패한 비율</caption><thead><tr><td></td>${[1, 2, 3, 4, 5, 6].map((i) => `<th scope="col">${i}번째</th>`).join('')}</tr></thead><tbody>
${[0, 1, 2, 3, 4, 5].map((c) => `<tr><th scope="row">${c + 1}장</th>${f.slice(c * 6, c * 6 + 6).map((v) => `<td style="background:rgba(255,95,126,${(v / 100 * 0.6).toFixed(2)})">${Math.round(v)}%</td>`).join('')}</tr>`).join('\n')}
</tbody></table>
<p class="note">단계마다 ${num(ST.journey.tries)}판. 세 번에 한 번은 아무 데나 놓는 컴퓨터가 도구 없이, 이어 하기 한 번만 쓴 결과입니다. 사람이 하면 더 쉽습니다.</p>
<h3>방해물 다섯 가지</h3>
<table><tbody>
${OBST.map(([n, a, b]) => `<tr><th scope="row" style="white-space:nowrap">${n}</th><td>${a} ${b}</td></tr>`).join('\n')}
</tbody></table>
<h3>막혔을 때</h3>
<ul>
<li>같은 단계에서 두 번 지면 그다음부터 조금씩 쉬워집니다. 별이 깎이지는 않습니다.</li>
<li>세 번 지면 힌트를 볼 수 있고, 여섯 번 지면 건너뛸 수 있습니다.</li>
<li>별은 놓은 횟수로 정해집니다. 적게 놓고 끝낼수록 많이 받습니다.</li>
<li>망치, 회전 같은 도구는 여정을 진행하면 하나씩 열립니다. 열린 뒤에는 줄을 여덟 개 지울 때마다 하나씩 생깁니다. 모두 무료입니다.</li>
</ul>
<p><a class="play" href="/play/" onclick="gtag('event','howto_play_click',{placement:'bottom'})">Gridfit 바로 하기</a></p>
<p class="note">점수와 비율: Gridfit 게임 엔진으로 <time datetime="${MEASURED[0]}">${MEASURED[1]}</time> 계산. 다른 블록 퍼즐은 점수 규칙과 조각이 다를 수 있습니다.</p>
</div></section>
</main>
<footer><div class="wrap"><span>© 2026 suik.me</span><a href="/">Gridfit 소개</a><a href="https://suik.me/tools/">도구 찾기</a><a href="https://suik.me/about/">소개와 운영 원칙</a></div></footer>
<script>
(()=>{${gridfitScore.toString()}
const $=(i)=>document.getElementById(i);$('calc').hidden=false;
function draw(){const c=+$('c').value,l=+$('l').value,k=+$('k').value;$('k').disabled=$('e').disabled=!l;
$('co').textContent=c+'칸';$('lo').textContent=l+'줄';$('ko').textContent=l?k+'번째':'해당 없음';$('sum').textContent=gridfitScore(c,l,k,$('e').checked).toLocaleString()+'점'}
$('calc').addEventListener('input',draw);draw()})();
</script>
</body>
</html>
`;
}
