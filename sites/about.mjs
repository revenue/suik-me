// suik.me/about/ 소개·운영 원칙. build.mjs 가 정적 HTML로 만든다.
// 적힌 내용은 실제 동작과 같아야 한다: 통계·광고 코드, 저장 방식, 계산 기준이 바뀌면 여기도 고치고 UPDATED 를 올린다.
import { GA_ID } from './sites.mjs';

const N = 'https://nalsem.suik.me';
export const UPDATED = '2026-12-23';

// [분야, 기준으로 삼는 자료, 알아 둘 한계, 관련 쪽]
const BASIS = [
  ['음력·양력 변환', '한국천문연구원 음양력 자료를 따르는 korean-lunar-calendar', '1000년부터 2050년까지만 됩니다.', '/solar-to-lunar/'],
  ['24절기', '한국천문연구원 달력자료의 절기 시각을 그대로 옮김', '2026년부터 2028년까지 있습니다.', '/24-solar-terms/'],
  ['공휴일', '「관공서의 공휴일에 관한 규정」과 대체공휴일 규칙', '정부가 따로 정하는 임시공휴일은 들어 있지 않습니다.', '/holidays/'],
  ['나이', '2023년 6월 28일 시행된 만 나이 규정(행정기본법 제7조의2)', '세는나이와 연나이는 따로 표시합니다.', '/age/'],
  ['맞벌이 연말정산', '2026년 귀속 소득세법·조세특례제한법과 국세청 신고안내', '추정치입니다. 실제 세액은 홈택스에서 확인하세요.', '/dual-income/'],
  ['띠궁합·삼재·손없는 날', '전해 오는 민속 규칙', '과학적 근거가 없습니다. 재미로만 보세요.', '/son-eomneun-nal/'],
];

// 날셈 저장소 커밋에서 확인한 실제 수정: 1023fe3, f609da1, 890c64b
const FIXES = [
  ['2026-12-23', '퇴직금', '근무 기간에 2월 29일이 끼면, 1년에서 하루가 모자란데도 퇴직금 대상으로 나왔습니다. 365일을 세는 대신 달력으로 1년을 따지게 바꿨습니다.', '/severance/'],
  ['2026-12-23', '일용직 세금', '일한 날 수에 2.5를 넣으면 25일로 읽었습니다. 소수점을 제대로 읽도록 고쳤습니다.', '/daily-worker-tax/'],
  ['2026-12-23', '공휴일', '12월 26일부터 31일 사이에는 다음 공휴일이 없다고 나왔습니다. 이듬해 1월 1일을 찾도록 고쳤습니다.', '/holidays/'],
];

// [곳, 넣은 값, 방문 통계와 광고, 안내 링크]
const PRIVACY = [
  ['날셈', '넣은 값은 브라우저 안에서 계산합니다. 마지막으로 넣은 생년월일과 화면 테마는 쓰는 기기에만 저장합니다.', 'Google 애널리틱스, Google 애드센스', N + '/privacy/'],
  ['웹 게임', '진행 기록과 설정은 쓰는 기기의 브라우저에 저장합니다. 브라우저 데이터를 지우면 함께 사라집니다.', '소개 페이지에 Google 애널리틱스', ''],
  ['거래처 지킴이', '휴·폐업을 대신 조회해야 하므로 거래처 사업자번호 목록과 알림받을 이메일을 받습니다.', '', 'https://bizcheck.suik.me/'],
  ['Tested on Mac', '글을 읽는 데 넣을 정보가 없습니다.', 'Vercel 웹 분석, Microsoft Clarity, Google 애드센스', 'https://mac.suik.me/privacy/'],
  ['suik.me', '회원가입이 없습니다. 도구 찾기의 검색과 아미구루미 계산은 브라우저 안에서 처리합니다.', 'Google 애널리틱스, Google 애드센스', ''],
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ko = (d) => d.replace(/^(\d+)-0?(\d+)-0?(\d+)$/, '$1년 $2월 $3일');

/** 소개·업데이트 기록이 같이 쓰는 글 페이지 모양 */
export const PAGE_CSS = `
:root{--bg:#0b0b10;--ink:#f3f1ec;--soft:#cfcdd6;--mute:#a3a1ad;--line:#2b2a35;--accent:#ff4d7d;
  font-family:Pretendard,"Pretendard Variable",-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",system-ui,sans-serif}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--ink);font-size:17px;line-height:1.7;-webkit-font-smoothing:antialiased;word-break:keep-all;overflow-wrap:anywhere}
a{color:inherit}
:focus-visible{outline:3px solid var(--accent);outline-offset:2px;border-radius:4px}
.wrap{max-width:1120px;margin:0 auto;padding:0 clamp(18px,4vw,40px)}
.top{padding-top:18px}
.top a{display:inline-block;padding:8px 0;font-weight:800;font-size:18px;letter-spacing:-.02em;text-decoration:none}
h1{font-size:clamp(38px,6.4vw,68px);line-height:1.08;letter-spacing:-.05em;font-weight:900;margin:26px 0 12px}
.lead{margin:0 0 32px;color:var(--soft);max-width:36em}
section{padding:32px 0;border-top:1px solid var(--line)}
h2{font-size:26px;line-height:1.3;letter-spacing:-.035em;font-weight:850;margin:0 0 14px}
section p{margin:0 0 14px;max-width:40em;color:var(--soft)}
section p:last-child{margin-bottom:0}
section a{color:var(--ink);text-underline-offset:3px}
section a:hover{color:var(--accent)}
dl{margin:0 0 18px}
dl>div{padding:14px 0;border-top:1px solid var(--line)}
dl>div:first-child{border-top:0;padding-top:0}
dt{font-weight:750;font-size:18px;letter-spacing:-.02em}
dd{margin:0;color:var(--soft);max-width:40em}
dd.m{color:var(--mute);font-size:15px}
footer{color:var(--mute);font-size:14px;border-top:1px solid var(--line)}
footer .wrap{display:flex;flex-wrap:wrap;gap:4px 20px;padding-top:16px;padding-bottom:44px}
footer a{padding:6px 0;text-decoration:none}
footer a:hover{color:var(--ink)}
@media(min-width:900px){
  section{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:0 40px;padding:44px 0}
  h2{margin:0}
}
`;

export function aboutPage() {
  const url = 'https://suik.me/about/';
  const title = '소개와 운영 원칙 | suik.me';
  const desc = 'suik.me를 누가 만드는지, 계산기는 어떤 공식 자료를 따르는지, 넣은 값은 어디에 남는지, 틀린 계산은 어떻게 고치는지 적었습니다.';
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'AboutPage', '@id': url, url, name: '소개와 운영 원칙', description: desc, inLanguage: 'ko', dateModified: UPDATED, isPartOf: { '@id': 'https://suik.me/#site' }, about: { '@id': 'https://suik.me/#org' } },
    { '@type': 'Organization', '@id': 'https://suik.me/#org', name: '와이제이스토어', url: 'https://suik.me/', email: 'suik79@gmail.com', founder: { '@type': 'Person', name: '정수익' } },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'suik.me', item: 'https://suik.me/' }, { '@type': 'ListItem', position: 2, name: '소개와 운영 원칙', item: url }] },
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
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","${GA_ID}",{content_group:"suik_about"});</script>
<style>${PAGE_CSS}</style>
</head>
<body>
<header class="wrap top"><a href="/">suik.me</a></header>
<main class="wrap">
<h1>소개와 운영 원칙</h1>
<p class="lead">suik.me는 생활 계산기와 웹 게임을 만들어 공개하는 곳입니다. 누가 만드는지, 계산은 무엇을 따르는지, 넣은 값은 어디에 남는지 적어 둡니다.</p>

<section id="who"><h2>누가 만드나</h2><div>
<p>개인사업자 와이제이스토어(대표 정수익)가 운영합니다. 2026년 9월에 생활계산기 날셈으로 시작했고, 지금은 게임과 거래처 휴·폐업 알림, Mac 사용법 블로그도 함께 있습니다. 전체 목록은 <a href="/tools/">도구 찾기</a>에 있습니다.</p>
<p>코드와 글을 만들 때 AI 도구를 씁니다. 날셈 계산기는 공개하기 전에 자동 시험을 돌리고, 정답을 아는 값과 결과가 다르면 공개하지 않습니다.</p>
</div></section>

<section id="basis"><h2>계산은 무엇을 따르나</h2><div>
<dl>
${BASIS.map(([a, b, c, p]) => `<div><dt><a href="${N}${p}">${esc(a)}</a></dt><dd>${esc(b)}</dd><dd class="m">${esc(c)}</dd></div>`).join('\n')}
</dl>
<p>다른 계산기의 기준과 출처는 각 페이지에 적혀 있습니다. 법률, 세무, 의료 판단은 담당 기관이나 전문가에게 확인하세요.</p>
</div></section>

<section id="fixes"><h2>틀리면 어떻게 하나</h2><div>
<p>공식 자료와 대조해서 고칩니다. 최근에 찾아서 고친 오류입니다. 더 많은 내역은 <a href="/updates/">업데이트 기록</a>에 있습니다.</p>
<dl>
${FIXES.map(([d, a, b, p]) => `<div><dt><a href="${N}${p}">${esc(a)}</a></dt><dd>${esc(b)}</dd><dd class="m"><time datetime="${d}">${ko(d)}</time> 수정</dd></div>`).join('\n')}
</dl>
</div></section>

<section id="privacy"><h2>넣은 값은 어디에 남나</h2><div>
<dl>
${PRIVACY.map(([a, b, c, u]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd>${c ? `<dd class="m">방문 통계와 광고: ${esc(c)}</dd>` : ''}${u ? `<dd class="m"><a href="${u}">${u.includes('/privacy/') ? `${esc(a)} 개인정보처리방침` : `${esc(a)} 안내`}</a></dd>` : ''}</div>`).join('\n')}
</dl>
<p>날셈의 일부 계산기는 결과를 다시 열 수 있도록 넣은 값을 주소에 담습니다. 그 주소를 남에게 보내면 값도 함께 전해지니, 생년월일이 들어 있는지 확인하고 보내세요.</p>
</div></section>

<section id="money"><h2>운영비는 어떻게 버나</h2><div>
<p>광고와 제휴 링크, 유료 서비스로 운영비를 마련합니다. 쿠팡 파트너스 같은 제휴 링크로 물건을 사면 수수료를 받으며, 링크가 있는 곳에 그 사실을 적습니다. 광고나 제휴 때문에 계산 결과를 바꾸지 않습니다.</p>
</div></section>

<section id="contact"><h2>문의</h2><div>
<p>틀린 계산, 고장 난 화면, 개인정보 문의는 <a href="mailto:suik79@gmail.com">suik79@gmail.com</a>으로 보내 주세요. 도구 이름과 넣은 값, 기대한 결과를 적어 주시면 찾기 쉽습니다. 주민등록번호 같은 개인정보는 적지 마세요.</p>
<p>사업자등록번호와 주소는 <a href="${N}/about/">날셈 소개 페이지</a> 아래쪽에 있습니다. Mac 글을 어떻게 시험하는지는 <a href="https://mac.suik.me/about/">Tested on Mac 소개</a>(영어)에 있습니다.</p>
<p>마지막 확인일: <time datetime="${UPDATED}">${ko(UPDATED)}</time></p>
</div></section>
</main>
<footer><div class="wrap"><span>© 2026 suik.me</span><a href="/">처음으로</a><a href="/tools/">도구 찾기</a><a href="/updates/">업데이트 기록</a><a href="${N}/">날셈</a></div></footer>
</body>
</html>
`;
}
