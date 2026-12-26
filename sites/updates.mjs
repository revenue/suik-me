// suik.me/updates/ 제품별 업데이트 기록. build.mjs 가 정적 HTML로 만든다.
// 실제 커밋에서 확인한, 쓰는 사람이 알아볼 변경만 적는다. 날짜는 커밋한 날이 아니라 공개한 날(한국 시간).
// 항목: [공개일, 종류, 무엇이, 어떻게 바뀌었나, 링크, 근거 커밋 '저장소:해시']
// 고친 뒤 `node scripts/check-updates.mjs` 로 커밋·날짜 순서·링크를 확인한다.
import { GA_ID } from './sites.mjs';
import { PAGE_CSS } from './about.mjs';

const N = 'https://nalsem.suik.me';
const G = 'https://gamtori.suik.me/';
const NEW = '추가', FIX = '바로잡음', UP = '개선';

export const PRODUCTS = [
  { id: 'nalsem', name: '날셈', about: '생활 계산기', url: N + '/', items: [
    ['2026-12-25', NEW, '프리랜서 3.3% 계산기', '2027년 1월 1일 지급분부터 2.2%로 바뀌는 세율까지 넣어 실수령액과 세전 금액을 계산합니다.', N + '/freelancer-tax/', 'nalsem:16c20ff4'],
    ['2026-12-23', FIX, '금액을 한글로 넣었을 때', '급여 계산기에서 ‘250만’을 250원으로, 맞벌이 연말정산에서 ‘5천만’을 5만 원으로 읽었습니다. 이제 바르게 읽고, 뜻이 분명하지 않은 값은 다시 묻습니다.', N + '/minimum-wage/', 'nalsem:aa738b1 nalsem:56502ac'],
    ['2026-12-23', FIX, '세뱃돈·차례상·설 선물의 쉼표와 단위', '‘50,000원’이나 ‘1만5천’처럼 쓰면 금액이 크게 틀리던 것을 고쳤습니다.', N + '/sebaetdon/', 'nalsem:e1e8482'],
    ['2026-12-23', FIX, '캠핑 전력·도배와 페인트·TV 크기의 단위', '‘1시간 30분’을 130시간으로, TV 폭 ‘1.5m’를 2cm로 읽던 것을 고쳤습니다.', N + '/camping-power/', 'nalsem:31dece0'],
    ['2026-12-23', FIX, '퇴직금의 1년 기준', '근무 기간에 2월 29일이 끼면, 1년에서 하루가 모자란데도 퇴직금 대상으로 나왔습니다. 달력으로 1년을 따지게 바꿨습니다.', N + '/severance/', 'nalsem:1023fe3'],
    ['2026-12-23', FIX, '해가 바뀔 때의 날짜', '12월 26일부터 31일 사이에 다음 공휴일이 없다고 나오던 것과, 1~2월에 3월 입학 예정인 학교가 재학 중으로 나오던 것을 고쳤습니다.', N + '/holidays/', 'nalsem:890c64b'],
    ['2026-12-23', UP, '알바 인건비', '퇴사하는 주의 주휴수당을 빼고, 하루 계약시간을 넘겨 일한 시간의 가산을 더해 계산할 수 있습니다.', N + '/alba-pay/', 'nalsem:07a3066'],
    ['2026-12-23', UP, '휴대폰에서 결과 보기', '계산을 누르면 위쪽 메뉴가 결과 첫 줄을 가리던 것을 고쳤습니다.', '', 'nalsem:7be1f19'],
    ['2026-12-22', FIX, '삼재 쪽의 2028년 띠', '설명 글에 2028년 들삼재 띠가 잘못 적혀 있어 호랑이·말·개띠로 바로잡았습니다. 계산 결과는 처음부터 맞았습니다.', N + '/samjae/', 'nalsem:c6836e8'],
    ['2026-12-22', FIX, '설 계산기의 소수점', '1인 ‘7.5만 원’을 75만 원으로 읽던 것을 고쳤습니다.', N + '/charye-cost/', 'nalsem:d690fc4'],
    ['2026-12-21', NEW, '설 선물 예산, 차례상 비용, 명절과 정월대보름 날짜', '선물은 청탁금지법 상한과 비교하고, 차례상은 전통시장과 대형마트 비용을 나눠 보여 줍니다.', N + '/seollal-gift-2027/', 'nalsem:72f45dc nalsem:a07d392 nalsem:b11a6f1'],
    ['2026-12-20', NEW, '2027년 달력, 새해 인사말, 설 연휴 계산, 24절기 달력', '달력은 공휴일과 음력, 손없는 날을 담았고 A4로 인쇄할 수 있습니다.', N + '/calendar-2027/', 'nalsem:f8af7af nalsem:d0881db nalsem:1baeb18 nalsem:8aef75d'],
    ['2026-12-20', NEW, '연장·야간·휴일수당, 일용직 세금', '계산기 두 개를 추가했습니다.', N + '/overtime-pay/', 'nalsem:c39a010 nalsem:39a2f36'],
    ['2026-12-16', NEW, '겨울방학 돌봄 공백의 학교 찾기', '초등학교 이름을 고르면 나이스 학사일정에서 가져온 방학 날짜가 채워집니다. 12월 16일 기준 6,180곳입니다.', N + '/school-break/', 'nalsem:64bd648'],
    ['2026-12-16', NEW, '2027 4대보험 인상 비교', '2026년과 2027년의 공제액 차이를 봅니다.', N + '/insurance-2027-change/', 'nalsem:1eb8247'],
    ['2026-12-02', NEW, '12월에 쓰는 도구 7개', '겨울방학 돌봄 공백, 대형폐기물 값, 알바 근로계약서, 자격증 공부 계획표, 캠핑 전력, 도배와 페인트 양, TV 크기.', N + '/exam-planner/', 'nalsem:ee4270d'],
    ['2026-11-26', FIX, '2026년에 바뀐 공휴일', '노동절과 제헌절, 선거일, 평일에 겹친 공휴일의 대체 규칙을 반영했습니다.', N + '/holidays/', 'nalsem:422fc12'],
    ['2026-11-26', NEW, '연차 황금연휴, 세뱃돈, 최저임금, 연차수당, 난방기 전기요금', '계산기 다섯 개를 추가했습니다.', N + '/holiday-leave/', 'nalsem:422fc12 nalsem:b0d6668 nalsem:65397b5 nalsem:8c19bd5 nalsem:3cb68c5'],
    ['2026-11-25', NEW, '4대보험, 퇴직금, 결혼 결제 일정', '계산기 세 개를 추가했습니다.', N + '/insurance/', 'nalsem:2866c76 nalsem:07da052 nalsem:9e05e62'],
    ['2026-11-24', NEW, '알바 인건비, 주휴수당, 간이과세 부가세, 결혼식 식대, 양가 분담', '계산기 다섯 개를 추가했습니다.', N + '/juhyu-pay/', 'nalsem:589b282 nalsem:d2e8f40 nalsem:e439247 nalsem:4f1f13a'],
    ['2026-11-22', NEW, '맞벌이 연말정산, 한전 고효율 가전 지원금', '맞벌이 부부가 부양가족과 의료비, 카드를 누구에게 모을지 비교합니다.', N + '/dual-income/', 'nalsem:a055017 nalsem:0599a3d'],
    ['2026-09-28', NEW, '날셈 공개', '나이와 띠, 음력, 날짜 계산기로 nalsem.suik.me를 열었습니다.', N + '/', 'nalsem:036d7ee'],
  ] },
  { id: 'gamtori', name: '겜토리', about: '윷놀이와 보드게임', url: G, items: [
    ['2026-12-30', NEW, '모험 길 30단계 공략', '단계마다 방해 칸 지도와 승률, 별 3개 받는 법, 값어치가 큰 아이템을 정리했습니다.', G + 'adventure/', 'suik-me:b4f88ba'],
    ['2026-12-25', NEW, '윷놀이 규칙과 공략', '말판의 지름길, 상대보다 몇 칸 앞이 위험한지, 작전별 승률을 게임 엔진으로 계산해 정리했습니다.', G + 'how-to-play/', 'suik-me:7eea1d4'],
    ['2026-12-25', FIX, '등불 레이스 소개 글', '함께 있는 등불은 잡히지 않는다고 적혀 있었습니다. 지금 규칙대로 함께 잡힌다고 바로잡았습니다.', G, 'suik-me:7eea1d4'],
    ['2026-12-23', NEW, '윷놀이 여럿이 하기', '휴대폰 한 대로 3명이나 4명이 따로, 또는 2:2로 편을 나눠 할 수 있습니다.', G, 'boardgame-world:9b64e04'],
    ['2026-12-23', FIX, '옛 브라우저에서 멈춤', '오래된 안드로이드 브라우저에서 윷이나 주사위를 던지는 순간 게임이 멈추던 것을 고쳤습니다.', G, 'boardgame-world:5a27800 boardgame-world:a17d73e'],
    ['2026-12-23', FIX, '가로로 눕힌 휴대폰', '굴리기 버튼이 화면 밖으로 밀려 누를 수 없던 배치를 고쳤습니다.', G, 'boardgame-world:fa4e1b7'],
    ['2026-12-07', NEW, '함정 칸과 말 업기', '밟으면 효과가 드러나는 ? 칸이 세 게임에 생겼습니다. 등불 레이스에서도 말을 업을 수 있습니다.', G, 'boardgame-world:bbea51a boardgame-world:44ea77d'],
    ['2026-12-06', NEW, 'gamtori.suik.me 공개', '설치하지 않고 브라우저에서 바로 할 수 있습니다.', G, 'suik-me:70eb5b3'],
  ] },
  { id: 'games', name: '퍼즐과 방치형 게임', about: '한붓그리기, Gridfit, Color Stroke, Rust & Shine', url: '/tools/', items: [
    ['2026-12-29', NEW, 'Rust & Shine 공략', '다음에 살 업그레이드를 골라 주고, 값보다 더 벌어 주는 아이템을 알려 줍니다. 소개 쪽의 구매 순서 요령도 측정에 맞게 고쳤습니다.', 'https://rustshine.suik.me/how-to-play/', 'suik-me:277b8d4'],
    ['2026-12-28', NEW, '한붓그리기 풀이와 공략', 'Bend Line 244판과 Room Run 234판의 정답을 한 칸씩 볼 수 있습니다. 표시 칸과 방 순서로 푸는 법도 정리했습니다.', 'https://oneline.suik.me/how-to-play/', 'suik-me:da55245'],
    ['2026-12-27', NEW, 'Color Stroke 풀이와 공략', '클래식 183판과 새 월드 96판의 풀이를 한 칸씩 볼 수 있습니다. 끝나는 칸을 찾는 법도 정리했습니다.', 'https://colorstroke.suik.me/how-to-play/', 'suik-me:14beda3'],
    ['2026-12-26', NEW, '블록 퍼즐 규칙과 공략', '콤보 점수 계산기와 작전별 평균 점수, 조각이 나올 확률, 여정 단계별 난이도를 정리했습니다.', 'https://gridfit.suik.me/how-to-play/', 'suik-me:b3ad655'],
    ['2026-12-26', FIX, 'Gridfit 소개의 점수 요령', '여러 줄을 모아 지우라고 적혀 있었습니다. 계산해 보니 콤보를 잇는 쪽이 점수가 훨씬 커서 바로잡았습니다.', 'https://gridfit.suik.me/', 'suik-me:b3ad655'],
    ['2026-12-25', NEW, 'Rust & Shine 안드로이드 앱', 'Google Play에 공개했습니다. 소개 쪽에서 바로 받을 수 있습니다.', 'https://rustshine.suik.me/', 'suik-me:b8e9f8d'],
    ['2026-12-23', FIX, '한붓그리기의 옛 안드로이드 화면', 'Bend Line과 Room Run이 오래된 안드로이드에서 빈 화면으로 뜨던 것을 고쳤습니다.', 'https://oneline.suik.me/', 'puzzle-apps:f197c2d puzzle-apps:47d1672 suik-me:82b68b0'],
    ['2026-12-22', FIX, '게임 주소', '게임 주소를 끝 빗금 없이 열면 화면이 깨지던 것을 고쳤습니다. 다섯 사이트 모두 해당합니다.', '', 'suik-me:c98aec8'],
    ['2026-12-06', NEW, 'Gridfit 공개', '블록을 채워 줄을 지우는 퍼즐입니다.', 'https://gridfit.suik.me/', 'suik-me:f2e06fd'],
    ['2026-12-06', NEW, '한붓그리기, Color Stroke, Rust & Shine 공개', '게임마다 소개 페이지와 바로 하는 화면을 열었습니다.', 'https://oneline.suik.me/', 'suik-me:70eb5b3'],
  ] },
  { id: 'suik', name: 'suik.me', about: '이 사이트', url: '/', items: [
    ['2026-12-27', NEW, '사장님 가이드', '마케팅 업체 요청 글, 세무 기장 선택, 직원 문제 사례, 2027년 날짜와 혜택을 모았습니다.', '/sajang/', 'suik-me:a4701d3'],
    ['2026-12-27', NEW, '알아 두면 쓸모 있는 전화번호', '고속도로 무료 견인, 층간소음 상담, 폐가전 수거처럼 잘 알려지지 않은 공공 전화번호 40개를 상황별로 모았습니다.', '/phone-numbers/', 'suik-me:bfacadf'],
    ['2026-12-24', NEW, '업데이트 기록', '지금 보고 있는 페이지입니다.', '', ''],
    ['2026-12-23', NEW, '소개와 운영 원칙', '계산이 따르는 자료와 넣은 값이 남는 곳을 적었습니다.', '/about/', 'suik-me:14708ab'],
    ['2026-12-22', NEW, '도구 찾기', '계산기와 게임을 하려는 일별로 나누고 검색 칸을 달았습니다.', '/tools/', 'suik-me:f018aa7'],
    ['2026-12-22', NEW, '아미구루미 도안 계산기', '공, 원, 원통의 코바늘 도안을 단마다 계산합니다. 영어 페이지입니다.', '/amigurumi-calculator/', 'suik-me:5e6cee7'],
    ['2026-12-06', UP, '첫 화면', 'suik.me를 전체 목록 페이지로 바꾸고, 있던 Mac 블로그는 mac.suik.me로 옮겼습니다. 예전 글 주소는 새 주소로 이어집니다.', 'https://mac.suik.me/', 'suik-me:70eb5b3 testedonmac:fd5419c'],
  ] },
];

export const UPDATED = PRODUCTS.flatMap((p) => p.items.map((i) => i[0])).sort().at(-1);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ko = (d) => d.replace(/^(\d+)-0?(\d+)-0?(\d+)$/, '$1년 $2월 $3일');
const item = ([d, kind, name, text, url]) =>
  `<li><span class="k">${kind}</span><h4>${url ? `<a href="${url}">${esc(name)}</a>` : esc(name)}</h4><p>${esc(text)}</p></li>`;
const days = (items) => [...new Set(items.map((i) => i[0]))].map((d) =>
  `<div class="day"><h3><time datetime="${d}">${ko(d)}</time></h3><ul>\n${items.filter((i) => i[0] === d).map(item).join('\n')}\n</ul></div>`).join('\n');

export function updatesPage() {
  const url = 'https://suik.me/updates/';
  const title = '업데이트 기록 | suik.me';
  const desc = '날셈 계산기와 겜토리, 퍼즐 게임, suik.me에서 새로 생긴 것과 바로잡은 오류를 공개한 날짜별로 적었습니다.';
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': url, url, name: '업데이트 기록', description: desc, inLanguage: 'ko', dateModified: UPDATED, isPartOf: { '@id': 'https://suik.me/#site' } },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'suik.me', item: 'https://suik.me/' }, { '@type': 'ListItem', position: 2, name: '업데이트 기록', item: url }] },
  ] };
  return `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:locale" content="ko_KR">
<meta property="og:site_name" content="suik.me">
<meta property="og:image" content="https://suik.me/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0b0b10">
<meta name="google-adsense-account" content="ca-pub-2298882938781262">
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2298882938781262" crossorigin="anonymous"></script>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","${GA_ID}",{content_group:"suik_updates"});</script>
<style>${PAGE_CSS}
.jump{display:flex;flex-wrap:wrap;gap:4px 22px;margin:0 0 32px}
.jump a{padding:8px 0;text-underline-offset:4px}
.jump a:hover{color:var(--accent)}
section{scroll-margin-top:12px}
.day+.day{margin-top:26px;padding-top:26px;border-top:1px solid var(--line)}
h3{margin:0 0 12px;font-size:15px;font-weight:600;color:var(--mute)}
ul{list-style:none;margin:0;padding:0}
li+li{margin-top:20px}
.k{display:block;font-size:14px;line-height:1.5;color:var(--mute)}
h4{margin:0;font-size:18px;line-height:1.45;font-weight:750;letter-spacing:-.02em}
section li p{margin:2px 0 0}
section h2{margin-bottom:4px}
section .sub:last-child{margin-bottom:22px}
</style>
</head>
<body>
<header class="wrap top"><a href="/">suik.me</a></header>
<main class="wrap">
<h1>업데이트 기록</h1>
<p class="lead">새로 생긴 것과 바로잡은 오류를 공개한 날짜별로 적습니다. 틀린 값을 보여 준 적이 있으면 무엇이 틀렸는지도 남깁니다.</p>
<nav class="jump" aria-label="제품별로 보기">${PRODUCTS.map((p) => `<a href="#${p.id}">${esc(p.name)}</a>`).join('')}</nav>

${PRODUCTS.map((p) => `<section id="${p.id}"><div><h2><a href="${p.url}">${esc(p.name)}</a></h2><p class="sub">${esc(p.about)}</p></div><div>
${days(p.items)}
</div></section>`).join('\n\n')}

<section id="report"><h2>틀린 곳을 찾았다면</h2><div>
<p><a href="mailto:suik79@gmail.com">suik79@gmail.com</a>으로 도구 이름과 넣은 값, 기대한 결과를 보내 주세요. 계산이 따르는 자료는 <a href="/about/#basis">소개와 운영 원칙</a>에 있습니다.</p>
</div></section>
</main>
<footer><div class="wrap"><span>© 2026 suik.me</span><a href="/">처음으로</a><a href="/tools/">도구 찾기</a><a href="/about/">소개와 운영 원칙</a><a href="${N}/">날셈</a></div></footer>
</body>
</html>
`;
}
