// suik.me 랜딩의 프로젝트 목록. scripts/build.mjs 가 landing/index.html 의 <!--@...--> 자리에 HTML로 미리 그려 넣는다
// (검색엔진이 자바스크립트 없이도 내용과 링크를 읽도록). 캔버스 애니메이션은 data-scene 으로 고른다.

export const PROJECTS = [
  { id: 'nalsem', name: '날셈', host: 'nalsem.suik.me', color: '#3d8bff', kind: '나이·날짜·음력 생활계산기', short: '생활계산기',
    desc: '만 나이, D-day, 음력 변환, 띠와 공휴일, 맞벌이 연말정산 몰아주기까지 34가지 계산을 한곳에서 끝내세요. 입력한 숫자는 브라우저 밖으로 나가지 않습니다.',
    tags: ['계산기 34개', '음력 1000~2050년', '2026년 귀속 연말정산'], cta: '무료로 계산하기' },
  { id: 'gamtori', name: '겜토리', host: 'gamtori.suik.me', color: '#ff9f2e', kind: '윷놀이·주사위 보드게임', short: '윷놀이 보드게임',
    desc: '전통 규칙 윷놀이부터 주사위 두 개로 겨루는 등불 레이스, AI와 붙는 30단계 모험 길까지. 혼자서도, 한 기기로 둘이서도 바로 시작할 수 있어요.',
    tags: ['윷놀이', '등불 레이스', 'AI 대전 30단계', '10개 언어'], cta: '무료로 윷 던지기' },
  { id: 'rust', name: 'Rust & Shine', host: 'rustshine.suik.me', color: '#e0612b', kind: '문질러 복원하는 방치형 게임', short: '녹 벗기기 게임',
    desc: '꾹 누른 채 문지르면 녹이 벗겨지고 금속이 반짝입니다. 번 돈으로 도구를 키워 낡은 트럭부터 우주 격납고까지 30가지 물건을 되살리세요. 자리를 비워도 2시간 동안 돈이 쌓입니다.',
    tags: ['물건 30개', '장소 6곳', '오프라인 수익 2시간'], cta: '무료로 문지르기' },
  { id: 'color', name: 'Color Stroke', host: 'colorstroke.suik.me', color: '#ff4d7d', kind: '색이 바뀌는 한붓그리기 퍼즐', short: '색 한붓 퍼즐',
    desc: '선 하나로 모든 칸을 지나세요. 물감을 밟으면 선 색이 바뀌고, 같은 색일 때만 문이 열립니다. 실패도 시간 제한도 없고, 매일 새 퍼즐이 나와요.',
    tags: ['클래식 183판', '월드 6개 × 16판', '오늘의 퍼즐'], cta: '무료로 선 긋기' },
  { id: 'oneline', name: '한붓그리기', host: 'oneline.suik.me', color: '#2fc48d', kind: '한붓 논리 퍼즐 2종', short: 'Bend Line · Room Run',
    desc: '꺾임 표시에선 꺾고 막대에선 곧게 가는 Bend Line, 방에 들어가면 다 채워야 나올 수 있는 Room Run. 규칙 하나로 끝까지 논리로 풀리는 한붓 퍼즐 두 편입니다.',
    tags: ['Bend Line 148판', 'Room Run 138판', '힌트 무료'], cta: '퍼즐 고르기' },
  { id: 'gridfit', name: 'Gridfit', host: 'gridfit.suik.me', color: '#ffc83d', kind: '끌어다 놓는 블록 퍼즐', short: '블록 퍼즐',
    desc: '블록을 판에 끌어다 놓고 가로·세로 한 줄을 채워 지우세요. 끝없이 점수를 쌓는 무한 모드와, 판 모양과 장애물이 바뀌는 36단계 여정 모드가 있습니다.',
    tags: ['여정 36단계', '판 모양 8가지', '무료 도구 6종'], cta: '무료로 블록 놓기' },
  { id: 'bizcheck', name: '거래처 지킴이', host: 'bizcheck.suik.me', color: '#6b7bff', kind: '거래처 휴·폐업·고용 급감 알림', short: '거래처 리스크 알림',
    desc: '미수금이 부실채권이 되기 전에. 거래처 사업자번호 목록만 올리면 매일 국세청 상태조회로 휴·폐업을, 매월 국민연금 가입자 추이로 고용 급감을 점검해 달라진 곳만 이메일로 알려 드립니다.',
    tags: ['매일 07:00 자동 점검', '공공데이터 기반', '설치 없음'], cta: '무료 체험 신청하기' },
];

// 첫 화면 "지금 시즌" 줄. until(그날 포함)이 지나 빌드하면 빠진다. 링크는 날셈 실제 공개 쪽만 (실험 G-1221-12)
export const SEASON = {
  label: '지금 시즌', title: '2027 설 준비', until: '2027-02-09', campaign: 'season-seollal-2027',
  links: [
    { name: '세뱃돈 계산', path: '/sebaetdon/' },
    { name: '설 선물 예산', path: '/seollal-gift-2027/' },
    { name: '차례상 비용', path: '/charye-cost/' },
    { name: '설 연휴 계산', path: '/seollal-2027/' },
  ],
};

export const EXTRA = [
  { name: 'Tested on Mac', short: 'Mac·터미널 가이드', host: 'mac.suik.me', color: '#c9c7d1' },
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const arrow = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const pad = (n) => String(n).padStart(2, '0');

export function renderLanding(html) {
  const P = PROJECTS, all = [...P, ...EXTRA];
  const quick = P.map((p) => `<a href="https://${p.host}/" style="--accent:${p.color}"><i></i>${esc(p.name)}<small>${esc(p.short)}</small></a>`).join('');
  const work = P.map((p, i) => `<section class="proj" id="${p.id}" style="--accent:${p.color}" data-color="${p.color}">
  <div class="text">
    <div class="num">${pad(i + 1)} / ${pad(P.length)}</div>
    <h3>${esc(p.name)}</h3>
    <p class="kind">${esc(p.kind)}</p>
    <p class="desc">${esc(p.desc)}</p>
    <div class="tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
    <a class="go" href="https://${p.host}/">${esc(p.cta)} <small>${p.host}</small> ${arrow}</a>
  </div>
  <a class="stage" href="https://${p.host}/" aria-label="${esc(p.name)} 열기" tabindex="-1"><canvas data-scene="${p.id}" aria-hidden="true"></canvas><span class="host"><i></i>${p.host}</span></a>
</section>`).join('\n');
  const rail = P.map((p) => `<a href="#${p.id}" title="${esc(p.name)}"></a>`).join('');
  const rows = all.map((p, i) => `<a href="https://${p.host}/" style="--accent:${p.color}"><span class="n">${pad(i + 1)}</span><span class="t">${esc(p.name)}<small>${esc(p.short)}</small></span><span class="u">${p.host} ↗</span></a>`).join('');
  const words = all.map((p) => `<span><b>${p.host.split('.')[0]}</b>.suik.me</span>`).join('');
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': 'https://suik.me/#site', url: 'https://suik.me/', name: 'suik.me', inLanguage: 'ko' },
      { '@type': 'ItemList', name: 'suik.me 웹 게임과 생활 도구', itemListElement: all.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: `https://${p.host}/` })) },
    ],
  };
  const today = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10); // 한국 날짜
  const season = SEASON && today <= SEASON.until
    ? `<div class="season" style="--accent:#ff5a4e"><span class="lb">${esc(SEASON.label)}</span><b>${esc(SEASON.title)}</b>${SEASON.links.map((l) => `<a href="https://nalsem.suik.me${l.path}?utm_source=suikme&amp;utm_medium=web&amp;utm_campaign=${SEASON.campaign}" data-season="${l.path.replace(/\//g, '')}">${esc(l.name)}</a>`).join('')}</div>`
    : '';
  const fill = (h, k, v) => { if (!h.includes(`<!--@${k}-->`)) throw new Error(`랜딩에 <!--@${k}--> 자리가 없습니다`); return h.replace(`<!--@${k}-->`, v); };
  let h = html;
  h = fill(h, 'quick', quick);
  h = fill(h, 'season', season);
  h = fill(h, 'work', work);
  h = fill(h, 'rail', rail);
  h = fill(h, 'rows', rows);
  h = fill(h, 'marquee', words + words);
  h = fill(h, 'ld', `<script type="application/ld+json">${JSON.stringify(ld)}</script>`);
  return h;
}
