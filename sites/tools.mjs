// suik.me/tools/ "도구 찾기" 색인. build.mjs 가 정적 HTML로 만든다 (JS 없이도 전부 읽힌다. JS는 검색 거르기만).
// 도구마다 한 곳에만 둔다. [경로, 이름, 넣을 것(없으면 ''), 나오는 것, 검색에만 쓰는 다른 말]
// 날셈에 쪽이 늘거나 없어지면 `node scripts/check-tools.mjs` 가 빠진 것·죽은 링크를 알려 준다.
import { GA_ID } from './sites.mjs';

const N = 'https://nalsem.suik.me';
export const UPDATED = '2026-12-27';

export const GROUPS = [
  { id: 'newyear', name: '새해·설 준비', items: [
    [N + '/calendar-2027/', '2027년 달력', '', '공휴일, 음력, 손없는 날을 표시한 열두 달. A4로 인쇄할 수 있습니다.', '캘린더 프린트 pdf 2027'],
    [N + '/new-year-greeting/', '새해 인사말 만들기', '받는 사람, 말투, 길이', '부모님·거래처·친구에게 보낼 문구를 골라 복사합니다.', '신년 덕담 카톡 문자 연하장'],
    [N + '/seollal-2027/', '2027 설 연휴 계산', '쓸 연차 일수', '연차를 붙였을 때 가장 길게 쉬는 날짜.', '설날 구정 귀성 휴가'],
    [N + '/sebaetdon/', '세뱃돈 계산기', '조카 나이대별 인원, 부모님 수', '세뱃돈과 용돈 합계, 준비할 신권 장수.', '설날 용돈 봉투'],
    [N + '/seollal-gift-2027/', '설 선물 예산', '받는 사람별 인원과 금액', '선물 합계와 청탁금지법 상한을 넘는지.', '김영란법 선물세트 명절'],
    [N + '/charye-cost/', '차례상 비용', '인원, 상 수, 차릴 품목', '전통시장과 대형마트에서 살 때의 비용 비교.', '제사상 설날 장보기'],
    [N + '/saju-2027-career/', '2027 이직운·부업운 사주', '생년월일, 태어난 시각', '사주로 보는 일 흐름. 재미로 보는 참고용입니다.', '신년운세 직업운'],
  ] },
  { id: 'age', name: '나이와 띠', items: [
    [N + '/age/', '나이 계산기', '생년월일', '만나이, 세는나이, 연나이를 한 번에.', '한국나이 몇살'],
    [N + '/man-age/', '만나이 계산기', '생년월일, 기준일', '생일이 지났는지 따져 만나이와 개월 수까지.', '만 나이 통일법'],
    [N + '/age-table/', '올해 나이표', '기준 연도', '출생연도별 나이를 한 표에.', '연도별 나이'],
    [N + '/birthyear-age/', '출생년도별 나이 일람표', '출생연도', '환갑, 칠순, 팔순이 되는 해.', '잔치 부모님 몇살'],
    [N + '/age-terms/', '나이별 용어', '', '약관, 불혹, 고희 같은 말의 뜻과 해당 출생연도.', '환갑 칠순 희수 미수 백수'],
    [N + '/adult/', '성년 나이 계산기', '생년월일', '성년이 되는 날, 투표와 운전면허가 되는 날.', '미성년자 술 담배 선거권'],
    [N + '/birthyear-zodiac/', '출생년도별 띠', '출생연도', '무슨 띠인지와 육십갑자 간지.', '12간지 십이지'],
    [N + '/zodiac-age/', '띠별 나이', '띠', '같은 띠의 출생연도와 올해 나이.', '양띠 말띠 몇년생'],
    [N + '/zodiac-gap/', '띠동갑 계산기', '출생연도', '12살, 24살 차이 나는 띠동갑 연도.', '나이 차이'],
    [N + '/zodiac-match/', '띠궁합', '두 사람의 출생연도', '삼합, 육합, 충, 원진. 민속 규칙이라 과학적 근거는 없습니다.', '궁합 커플'],
    [N + '/samjae/', '삼재 계산기', '출생연도', '들삼재, 눌삼재, 날삼재 연도. 민속 규칙입니다.', '삼재띠'],
  ] },
  { id: 'lunar', name: '음력과 절기', items: [
    [N + '/solar-to-lunar/', '양력을 음력으로', '양력 날짜', '음력 날짜와 육십갑자 간지.', '음력 변환 생일'],
    [N + '/lunar-to-solar/', '음력을 양력으로', '음력 날짜, 윤달 여부', '양력 날짜와 요일.', '음력 생일 제사 기일 변환'],
    [N + '/lunar-yearly/', '음력 날짜, 해마다 양력으로', '음력 월·일', '음력 생일이나 제사가 해마다 양력 며칠인지.', '기일 부모님 생신'],
    [N + '/today-lunar/', '오늘은 음력 며칠', '', '오늘 음력 날짜와 이번 달 음력 달력.', '음력 오늘'],
    [N + '/24-solar-terms/', '24절기 달력', '', '입춘부터 대한까지 날짜와 시각.', '입춘 동지 하지 춘분 추분'],
    [N + '/folk-holidays-2027/', '명절과 정월대보름 날짜', '', '단오, 칠석, 복날, 추석이 며칠인지.', '초복 중복 말복 한식 백중'],
    [N + '/son-eomneun-nal/', '손없는 날', '', '이사나 개업 날짜로 고르는 손없는 날. 민속 기준입니다.', '이사 날짜 길일'],
  ] },
  { id: 'date', name: '날짜와 휴일', items: [
    [N + '/d-day/', '디데이 계산기', '목표 날짜', '남은 날과 지난 날. 링크로 저장해 둘 수 있습니다.', 'dday 며칠 남았나'],
    [N + '/date-diff/', '날짜 차이 계산기', '시작일, 종료일', '두 날짜 사이가 며칠, 몇 주, 몇 개월인지.', '기간 일수'],
    [N + '/date-add/', '날짜 더하기·빼기', '기준일, 더하거나 뺄 기간', '며칠 뒤나 몇 달 전의 날짜와 요일.', '100일 후'],
    [N + '/anniversary/', '기념일 계산기', '시작한 날', '100일, 1000일, 주년이 되는 날짜.', '커플 연애 결혼기념일'],
    [N + '/today/', '오늘 날짜 정보', '', '올해 며칠째인지, 몇 주차인지, 간지는 무엇인지.', '주차 요일'],
    [N + '/holidays/', '우리나라 공휴일', '', '대체공휴일을 포함한 공휴일과 다음 휴일까지 남은 날.', '빨간날 쉬는날'],
    [N + '/holiday-leave/', '연차 황금연휴 계산기', '쓸 수 있는 연차', '어느 날에 연차를 붙여야 길게 쉬는지.', '휴가 꿀조합 연휴'],
  ] },
  { id: 'kids', name: '아이와 학교', items: [
    [N + '/baby-100/', '아기 100일 계산기', '아기 생년월일', '백일과 돌 날짜, 생후 일수와 개월 수.', '돌잔치 백일상'],
    [N + '/school/', '입학·졸업 년도 계산기', '출생연도', '초등학교부터 대학교까지 입학·졸업 연도와 학번.', '이력서 학력'],
    [N + '/student-age/', '학년별 나이', '', '초1부터 대학 4학년까지 출생연도와 나이.', '몇학년 몇살'],
    [N + '/school-break/', '겨울방학 돌봄 공백', '방학식·개학식 날짜', '돌봄이 필요한 평일 수와 주별 돌봄표.', '맞벌이 육아휴직 돌봄교실'],
    [N + '/suneung/', '수능 디데이', '', '다음 수능까지 남은 날.', '대입 시험'],
    [N + '/exam-planner/', '자격증 공부 계획표', '볼 시험, 공부 시작일', '하루에 공부할 시간과 주별 목표.', '기사 기능사 한국사 시험일정'],
  ] },
  { id: 'work', name: '월급과 알바', items: [
    [N + '/minimum-wage/', '최저임금 계산기', '시급이나 월급, 근무시간', '주급·월급 환산과 최저임금에 못 미치는지.', '시급 연봉 2027'],
    [N + '/juhyu-pay/', '주휴수당 계산기', '시급, 1주 근무시간', '한 주와 한 달 주휴수당.', '알바 15시간'],
    [N + '/overtime-pay/', '연장·야간·휴일수당', '시급이나 월급, 초과한 시간', '가산수당이 얼마인지.', '야근 잔업 특근'],
    [N + '/annual-leave/', '연차수당 계산기', '입사일, 월급, 쓴 연차', '남은 연차와 수당.', '연차 개수 며칠'],
    [N + '/severance/', '퇴직금 계산기', '입사일, 마지막 근무일, 월급', '평균임금과 예상 퇴직금.', '퇴사'],
    [N + '/insurance/', '4대보험 계산기', '월급', '월급에서 떼는 금액과 사업주가 내는 금액.', '국민연금 건강보험 고용보험 실수령'],
    [N + '/insurance-2027-change/', '2027년 4대보험, 얼마나 더 떼나', '', '2026년 12월과 2027년 1월 공제액 차이.', '인상 요율 국민연금'],
    [N + '/freelancer-tax/', '프리랜서 3.3% 계산기', '받을 금액, 지급일', '떼는 세금과 실수령액. 2027년 지급분은 2.2%로 계산합니다.', '원천징수 2.2 사업소득 외주 알바 역산'],
    [N + '/daily-worker-tax/', '일용직 세금 계산기', '일당, 일한 날 수', '떼는 세금과 실수령액.', '일당 원천징수 3.3'],
    [N + '/work-contract/', '알바 근로계약서 만들기', '요일별 근무시간, 시급', '법정 기준을 점검한 계약서를 PDF로.', '단시간 표준근로계약서'],
  ] },
  { id: 'tax', name: '세금과 사업', items: [
    [N + '/dual-income/', '맞벌이 연말정산 몰아주기', '부부 총급여, 가족, 지출', '부부 합산 세금이 가장 적은 배분.', '13월의 월급 환급'],
    [N + '/dual-income-dependents/', '부양가족, 누구에게 올릴까', '부부 총급여, 자녀·부모님', '남편과 아내 중 누가 공제받을 때 유리한지.', '연말정산 인적공제 자녀'],
    [N + '/dual-income-medical/', '맞벌이 의료비 몰아주기', '부부 총급여, 의료비', '의료비를 누가 내고 공제받을지.', '연말정산 병원비'],
    [N + '/dual-income-card/', '12월 카드, 누구 걸로 쓸까', '부부 총급여, 지금까지 쓴 카드값', '남은 지출을 누구 카드로 나눌지.', '연말정산 신용카드 체크카드 소득공제'],
    [N + '/simple-vat/', '간이과세자 부가세', '업종, 매출, 매입', '납부면제인지, 내야 하면 얼마인지.', '부가가치세 신고 4800만원 자영업'],
    [N + '/alba-pay/', '알바 인건비 계산기', '시급, 근무일, 근무시간', '주휴수당과 보험료까지 더한 사장님 월 비용.', '사장 자영업 고용'],
    ['https://suik.me/sajang/', '사장님 가이드', '', '마케팅 업체 요청 글, 세무 기장 선택, 직원 문제 대응, 2027년 챙길 날짜와 혜택.', '소상공인 자영업 세무사 기장료 해고 무단결근 위생교육 노란우산 광고대행'],
    ['https://bizcheck.suik.me/', '거래처 지킴이', '거래처 사업자번호 목록', '거래처의 휴·폐업과 고용 급감을 이메일로 알려 줍니다.', '미수금 사업자 조회'],
  ] },
  { id: 'home', name: '집과 생활비', items: [
    [N + '/heater-electricity/', '전기장판·난방기 전기요금', '기기, 소비전력, 사용 시간', '한 달 전기요금이 얼마나 늘어나는지.', '온수매트 히터 누진세 전기세'],
    [N + '/kepco-appliance/', '고효율 가전 지원금', '복지할인 유형, 품목, 구매가', '한전에서 받을 지원금과 실제로 내는 값.', '한전 환급 냉장고 에어컨 1등급'],
    [N + '/bulky-waste/', '대형폐기물 스티커 값', '사는 지역, 버릴 물건', '수수료 합계와 무료로 버릴 수 있는 가전.', '가구 버리기 매트리스 소파 이사'],
    [N + '/wallpaper-paint/', '도배·페인트 양', '방 크기, 문과 창문 수', '벽지 롤 수나 페인트 통 수.', '셀프 인테리어'],
    [N + '/tv-size/', 'TV 크기와 거리', '소파에서 TV까지 거리', '거리에 맞는 TV 인치.', '인치 거실'],
    ['https://suik.me/phone-numbers/', '알아 두면 쓸모 있는 전화번호', '', '고속도로 무료 견인, 층간소음 상담, 폐가전 수거처럼 상황별로 걸 곳.', '콜센터 신고 상담 민원 견인 층간소음 환불 치매'],
    [N + '/camping-power/', '캠핑 파워뱅크 사용시간', '파워뱅크 용량, 쓸 기기', '몇 시간 쓸 수 있는지, 얼마나 큰 용량이 필요한지.', '차박 전기매트 배터리'],
  ] },
  { id: 'wedding', name: '결혼 준비', items: [
    [N + '/wedding-meal/', '결혼식 식대·축의금', '하객 수, 식대, 보증인원', '식대 총액과 축의금을 뺀 손익.', '예식장 보증인원'],
    [N + '/wedding-split/', '양가 비용 분담', '항목별 금액, 분담 방식', '양가가 낼 금액과 서로 정산할 금액.', '반반 예단 예물 신혼여행'],
    [N + '/wedding-payment/', '결혼 결제 일정', '업체별 총액, 계약금, 날짜', '다음에 낼 돈과 달마다 나갈 돈.', '잔금 스드메 예산'],
  ] },
  // 값이 있는 것만 모은 묶음(paid). 개수·제목의 '무료'와 섞이지 않게 따로 센다. 값은 판매 화면에서 확인하고 적는다 (2026-12-26 확인).
  { id: 'paid', name: '유료 앱과 서비스', paid: true, items: [
    ['https://cuesand.suik.me/', '무대 타이머 큐샌드', '순서와 시간', '연사 앞 화면에 남은 시간을 띄우고 폰으로 조종합니다. 30분까지 무료, 행사 1회권 9달러, 월 15달러.', '강연 예배 설교 방송 발표 카운트다운 cuesand'],
    ['https://filmday-henna.vercel.app/?from=suikme', '필름데이', '', '찍는 순간 필름 색이 입혀지는 안드로이드 카메라 앱. 웨딩 필터 포함, 3,300원 한 번 결제.', '필름 카메라 감성 사진 날짜 셀프웨딩'],
    ['https://suikster0.gumroad.com/l/payroll-leave-2027', '2027 급여대장·연차관리대장 엑셀', '근무 기록, 입사일', '주휴수당, 4대보험, 남은 연차를 직원별로 계산합니다. 두 파일 묶음 13,900원.', '알바 급여 사장 자영업 월급 양식'],
    ['https://suikster0.gumroad.com/l/szoblx', '결혼 결제 일정·양가 분담 엑셀', '업체별 총액, 결제 날짜', '다음에 낼 돈, 양가 정산, 하객 식대 손익을 한 파일로 봅니다. 9,900원.', '예식장 스드메 웨딩 체크리스트 양식'],
    ['https://aisleroll.suik.me/', 'AisleRoll (영어)', '앨범 이름, 행사 날짜', '하객이 QR 코드로 결혼식 사진을 올리는 앨범. 사진 50장까지 무료, 그다음 39달러부터.', '웨딩 하객 사진 공유'],
    ['https://hectoline.suik.me/', 'Hectoline (영어)', '사진이나 스케치', '사진을 타투 스텐실로 바꿔 실제 크기로 인쇄합니다. 편집기는 무료로 열리고, Pro는 월 7.99달러나 한 번 결제 99달러.', '문신 도안 전사지 tattoo stencil'],
  ] },
  { id: 'games', name: '게임', items: [
    ['https://gamtori.suik.me/', '겜토리', '', '윷놀이와 주사위 보드게임. 혼자, 또는 한 기기로 둘이서.', '보드게임 명절 가족'],
    ['https://gamtori.suik.me/how-to-play/', '윷놀이 규칙과 공략', '', '말판 지름길과 칸별로 잡힐 확률, 작전별 승률.', '도개걸윷모 빽도 업기 말판 설날'],
    ['https://gamtori.suik.me/adventure/', '모험 길 30단계 공략', '단계 번호', '방해 칸 지도와 단계별 승률, 값어치가 큰 아이템.', '겜토리 보드게임 공략 별 3개'],
    ['https://colorstroke.suik.me/', 'Color Stroke', '', '물감을 밟으면 선 색이 바뀌는 한붓그리기 퍼즐.', '컬러 스트로크'],
    ['https://colorstroke.suik.me/how-to-play/', 'Color Stroke 풀이와 공략', '월드, 판 번호', '279판의 풀이를 한 칸씩. 끝나는 칸 찾는 법.', '컬러 스트로크 정답 한붓그리기 색'],
    ['https://oneline.suik.me/', '한붓그리기', '', '꺾임 규칙의 Bend Line과 방을 채우는 Room Run.', '벤드라인 룸런 논리 퍼즐'],
    ['https://oneline.suik.me/how-to-play/', '한붓그리기 풀이와 공략', '게임, 판 번호', 'Bend Line과 Room Run 478판의 정답을 한 칸씩.', '벤드라인 룸런 정답 힌트'],
    ['https://gridfit.suik.me/', 'Gridfit', '', '끌어다 놓고 줄을 채워 지우는 블록 퍼즐.', '그리드핏 테트리스'],
    ['https://gridfit.suik.me/how-to-play/', '블록 퍼즐 규칙과 공략', '', '콤보 점수 계산, 작전별 평균 점수, 조각이 나올 확률.', '그리드핏 테트리스 콤보 고득점'],
    ['https://rustshine.suik.me/how-to-play/', 'Rust & Shine 공략', '업그레이드 단계', '다음에 살 업그레이드와 값보다 더 벌어 주는 아이템.', '러스트 샤인 업그레이드 순서 아이템 추천'],
    ['https://rustshine.suik.me/', 'Rust & Shine', '', '녹슨 물건을 문질러 되살리는 방치형 게임.', '러스트 샤인 청소'],
  ] },
  { id: 'etc', name: '재미와 취미', items: [
    [N + '/joseon-name/', '조선식 이름 짓기', '성, 생년월일', '재미로 지어 보는 옛날 이름.', '이름 생성기'],
    [N + '/indian-name/', '인디언식 이름 짓기', '생년월일', '생년월일 숫자를 조합한 재미용 이름.', '이름 생성기'],
    ['https://suik.me/amigurumi-calculator/', '아미구루미 도안 계산기 (영어)', '완성 크기, 게이지', '공·원·원통 모양의 단별 코바늘 도안.', '뜨개질 코바늘 crochet amigurumi'],
    ['https://mac.suik.me/', 'Tested on Mac', '', 'Mac과 터미널 사용법을 다룬 글.', '맥북 맥 git 블로그'],
  ] },
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function toolsPage() {
  const all = GROUPS.flatMap((g) => g.items);
  const free = GROUPS.filter((g) => !g.paid).flatMap((g) => g.items).length;
  const url = 'https://suik.me/tools/';
  const title = `도구 찾기: 생활 계산기와 무료 웹 게임 ${free}가지 | suik.me`;
  const desc = '나이, 음력, 연말정산, 월급, 세뱃돈, 전기요금 계산기와 웹 게임을 하려는 일별로 찾으세요. 도구마다 무엇을 넣으면 무엇이 나오는지 적었습니다.';
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', '@id': url, url, name: '도구 찾기', description: desc, inLanguage: 'ko', dateModified: UPDATED, isPartOf: { '@id': 'https://suik.me/#site' },
      mainEntity: { '@type': 'ItemList', numberOfItems: all.length, itemListElement: all.map(([u, name], i) => ({ '@type': 'ListItem', position: i + 1, name, url: u })) } },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'suik.me', item: 'https://suik.me/' }, { '@type': 'ListItem', position: 2, name: '도구 찾기', item: url }] },
  ] };
  const item = ([u, name, inp, res, words]) => `<li data-k="${esc(words)}"><a href="${u}"><b>${esc(name)}</b><span class="d">${esc(res)}</span>${inp ? `<span class="in">넣을 것: ${esc(inp)}</span>` : ''}</a></li>`;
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
<meta property="og:title" content="도구 찾기 | suik.me">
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
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","${GA_ID}",{content_group:"suik_tools"});</script>
<style>
:root{--bg:#0b0b10;--ink:#f3f1ec;--mute:#a3a1ad;--line:#2b2a35;--field:#16161f;--accent:#ff4d7d;
  font-family:Pretendard,"Pretendard Variable",-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",system-ui,sans-serif}
*{box-sizing:border-box}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--ink);font-size:16px;line-height:1.6;-webkit-font-smoothing:antialiased;word-break:keep-all;overflow-wrap:anywhere}
a{color:inherit;text-decoration:none}
:focus-visible{outline:3px solid var(--accent);outline-offset:2px;border-radius:4px}
.wrap{max-width:1120px;margin:0 auto;padding:0 clamp(18px,4vw,40px)}
.top{padding-top:18px}
.top a{display:inline-block;padding:8px 0;font-weight:800;font-size:18px;letter-spacing:-.02em}
h1{font-size:clamp(38px,6.4vw,68px);line-height:1.08;letter-spacing:-.05em;font-weight:900;margin:26px 0 12px}
.lead{margin:0;color:var(--mute);max-width:36em}
.lead a{color:var(--ink);text-decoration:underline;text-underline-offset:3px}
.find{margin:26px 0 0;max-width:560px}
.find label{display:block;font-weight:700;margin-bottom:8px}
.find input{width:100%;min-height:54px;padding:12px 16px;font:inherit;font-size:18px;color:var(--ink);background:var(--field);border:1px solid #6d6a7a;border-radius:14px}
.find input::placeholder{color:var(--mute);opacity:1}
.find p{margin:8px 0 0;min-height:1.6em;color:var(--mute);font-size:15px}
.body{display:grid;gap:8px 56px;margin-top:20px}
.cats{display:flex;flex-wrap:wrap;gap:0 18px;border-block:1px solid var(--line);padding:8px 0}
.cats a{padding:8px 0;color:var(--mute);font-weight:600;font-size:15px}
.cats a:hover{color:var(--ink)}
section{padding:36px 0 0;scroll-margin-top:0}
h2{font-size:26px;line-height:1.25;letter-spacing:-.035em;font-weight:850;margin:0 0 10px}
.list{list-style:none;margin:0;padding:0;border-bottom:1px solid var(--line)}
.list a{display:block;padding:14px 0;border-top:1px solid var(--line)}
.list b{display:block;font-size:18px;line-height:1.4;letter-spacing:-.02em;font-weight:750}
.list .d{display:block;color:#cfcdd6}
.list .in{display:block;color:var(--mute);font-size:14.5px}
.list a:hover b{color:var(--accent)}
.note{margin:56px 0 0;padding-top:20px;border-top:1px solid var(--line);color:var(--mute);font-size:15px;max-width:44em}
.note p{margin:0 0 10px}
.note a{color:var(--ink);text-decoration:underline;text-underline-offset:3px}
[hidden]{display:none!important}
footer{margin-top:30px;color:var(--mute);font-size:14px}
footer .wrap{display:flex;flex-wrap:wrap;gap:4px 20px;padding-top:16px;padding-bottom:44px}
footer a{padding:6px 0}
footer a:hover{color:var(--ink)}
@media(min-width:900px){
  .body{grid-template-columns:150px minmax(0,1fr);margin-top:36px}
  .cats{position:sticky;top:20px;align-self:start;flex-direction:column;border:0;padding:0}
  .cats a{padding:6px 0}
  section:first-of-type{padding-top:0}
  .list a{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,8fr);gap:0 28px}
  .list b{grid-row:span 2}
  .list .d,.list .in{grid-column:2}
}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
</style>
</head>
<body>
<header class="wrap top"><a href="/">suik.me</a></header>
<main class="wrap">
<h1>도구 찾기</h1>
<p class="lead">suik.me의 계산기와 게임 ${free}가지를 하려는 일별로 나눴습니다. 모두 브라우저에서 바로 열립니다. 값이 있는 앱과 서비스는 <a href="#paid">따로 모았습니다</a>.</p>
<div class="find" id="find" hidden>
  <label for="q">무엇을 하려고 하나요?</label>
  <input id="q" type="search" autocomplete="off" placeholder="예: 제사, 연차, 퇴직금" aria-describedby="count">
  <p id="count" role="status"></p>
</div>
<div class="body">
<nav class="cats" id="cats" aria-label="분류">${GROUPS.map((g) => `<a href="#${g.id}">${esc(g.name)}</a>`).join('')}</nav>
<div id="groups">
${GROUPS.map((g) => `<section id="${g.id}">
<h2>${esc(g.name)}</h2>
<ul class="list">
${g.items.map(item).join('\n')}
</ul>
</section>`).join('\n')}
</div>
</div>
<div class="note">
  <p>날셈 계산기에 넣은 값은 서버로 보내지 않고 브라우저 안에서 계산합니다. 거래처 지킴이는 알림을 보내려고 사업자번호 목록을 받습니다.</p>
  <p>세금과 급여 계산은 참고용 추정입니다. 기준 연도와 출처는 각 도구 페이지에 적혀 있습니다. 틀린 곳을 찾으면 <a href="https://nalsem.suik.me/contact/">알려 주세요</a>.</p>
  <p>유료 앱과 서비스의 값은 목록 확인일 기준이고, 결제는 각 판매 화면에서 합니다.</p>
  <p>목록 확인일: <time datetime="${UPDATED}">${UPDATED.replace(/^(\d+)-0?(\d+)-0?(\d+)$/, '$1년 $2월 $3일')}</time></p>
</div>
</main>
<footer><div class="wrap"><span>© 2026 suik.me</span><a href="/">처음으로</a><a href="/about/">소개와 운영 원칙</a><a href="/updates/">업데이트 기록</a><a href="https://nalsem.suik.me/">날셈</a><a href="https://mac.suik.me/contact/">문의</a></div></footer>
<script>
(function(){
  var q=document.getElementById('q'),count=document.getElementById('count'),cats=document.getElementById('cats'),t;
  var norm=function(s){return s.toLowerCase().normalize('NFC').replace(/[\\s·,.]/g,'')};
  var secs=[].map.call(document.querySelectorAll('#groups section'),function(s){
    var name=s.querySelector('h2').textContent;
    return {el:s,rows:[].map.call(s.querySelectorAll('li'),function(li){return {el:li,text:norm(name+' '+li.textContent.replace('넣을 것:','')+' '+li.dataset.k)}})};
  });
  function run(){
    var words=q.value.split(/\\s+/).map(norm).filter(Boolean),n=0;
    secs.forEach(function(s){var m=0;s.rows.forEach(function(r){var ok=words.every(function(w){return r.text.indexOf(w)>=0});r.el.hidden=!ok;if(ok)m++});s.el.hidden=!m;n+=m});
    cats.hidden=!!words.length;
    count.textContent=!words.length?'':n?n+'개를 찾았습니다.':'맞는 도구가 없습니다. 더 짧은 낱말로 찾아 보세요.';
    clearTimeout(t);
    if(words.length)t=setTimeout(function(){gtag('event','tool_search',{results:n})},1200);
  }
  document.getElementById('find').hidden=false;
  q.addEventListener('input',run);
  if(q.value)run();
  document.getElementById('groups').addEventListener('click',function(e){
    var a=e.target.closest('a');if(a)gtag('event','tool_open',{target:a.href.replace('https://',''),transport_type:'beacon'});
  });
})();
</script>
</body>
</html>
`;
}
