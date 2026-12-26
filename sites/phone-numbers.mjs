// suik.me/phone-numbers/ 알아 두면 쓸모 있는 국내 전화번호. build.mjs 가 정적 HTML로 만든다 (JS 없이도 전부 읽히고 전화가 걸린다. JS는 거르기만).
// 싣는 기준: 운영 기관이나 정부 누리집에서 번호를 눈으로 확인한 것만. 시간·요금은 출처에 적힌 것만 쓰고, 없으면 비운다.
// 번호를 고치거나 다시 확인하면 UPDATED 를 올린다. 석 달에 한 번 전부 다시 확인한다.
import { GA_ID } from './sites.mjs';
import { PAGE_CSS } from './about.mjs';

export const UPDATED = '2026-12-27';

// 항목: { n 번호, tel 걸 번호(다를 때만), when 이럴 때, who 운영처, how 무엇을 해 주나, note 시간·요금·주의, src 출처, k 검색어 }
export const GROUPS = [
  { id: 'money', name: '돈과 사기', items: [
    { n: '1394', when: '보이스피싱이나 스미싱이 의심될 때', who: '전기통신금융사기 통합대응단', how: '피싱 피해 신고와 상담을 한 번호로 받습니다. 이미 돈을 보냈다면 112나 보낸 은행에 지급정지부터 요청하세요.', note: '2026년 2월부터 대표번호로 운영', src: 'https://www.counterscam112.go.kr/', k: '사기 문자 링크 피싱 계좌 노쇼' },
    { n: '1332', when: '돌아가신 가족의 계좌나 빚을 찾을 때, 불법 사채에 시달릴 때', who: '금융감독원', how: '연결 뒤 2번은 상속인 금융거래 조회, 3번은 불법사금융 피해 상담입니다.', note: '통화료는 거는 사람이 냄', src: 'https://www.fss.or.kr/fss/s1332/s1332Index/sub.do?menuNo=200037', k: '상속 사망 대출 사채 금감원 은행 보험 민원' },
    { n: '1375', when: '빚을 갚기 어려워졌을 때', who: '신용회복위원회', how: '이자를 낮추거나 갚는 기간을 늘리는 채무조정을 상담합니다. 2026년 10월부터 쓰는 대표번호입니다(전에는 1600-5500).', note: '평일 9시~18시. 통화 무료', src: 'https://www.ccrs.or.kr/main.do', k: '연체 채무 개인워크아웃 카드값 대출 빚 파산 회생 1600-5500' },
    { n: '1397', when: '은행 대출이 막혀 정책 대출을 알아볼 때', who: '서민금융진흥원', how: '서민 맞춤 대출과 지원 제도를 안내합니다.', note: '', src: 'https://www.kinfa.or.kr/', k: '햇살론 서민금융 생활비 저신용' },
    { n: '132', when: '변호사를 만나기 전에 법률 문제를 물어볼 때', who: '대한법률구조공단', how: '간단한 법률상담을 전화로 해 줍니다. 복잡한 사건은 방문 상담을 예약하세요.', note: '평일 9시~11시 50분, 13시~17시 50분. 통화료는 거는 사람이 냄', src: 'https://www.klac.or.kr/legalstruct/telephoneConsultation.do', k: '소송 변호사 고소 임대차 이혼 무료 법률' },
    { n: '1372', when: '환불을 거절당했을 때', who: '소비자상담센터', how: '환불, 위약금, 불량품 문제를 상담합니다. 풀리지 않으면 한국소비자원 피해구제로 이어집니다.', note: '평일 9시~18시(12시~13시 쉼). 통화료는 거는 사람이 냄', src: 'https://www.kca.go.kr/odr/pg/ma/cnsutInfo1.do', k: '환불 위약금 헬스장 학원 쇼핑몰 소비자원 반품' },
    { n: '118', when: '해킹을 당했거나 개인정보가 샜을 때', who: '한국인터넷진흥원', how: '해킹, 스팸, 개인정보 침해를 상담합니다.', note: '', src: 'https://www.kisa.or.kr/', k: '유출 스팸 바이러스 랜섬웨어 KISA' },
  ] },
  { id: 'road', name: '길 위에서', items: [
    { n: '1588-2504', star: '고속도로에서 차가 멈췄다면', when: '고속도로에서 차가 멈췄을 때', who: '한국도로공사', how: '가까운 휴게소나 졸음쉼터 같은 안전한 곳까지 무료로 견인해 줍니다. 승용차, 16인 이하 승합차, 1.4톤 이하 화물차가 대상입니다. 그다음 목적지까지는 보험사 견인을 부르세요.', note: '민자고속도로는 조건이 다를 수 있음. 이 번호에 ‘서울 강릉’처럼 출발지와 목적지를 문자로 보내면 교통 상황도 알려 줌', src: 'https://www.korea.kr/multi/visualNewsView.do?newsId=148877988', k: '견인 고장 사고 레커 자동차 휴게소 정체 교통' },
    { n: '1544-0049', when: '뺑소니나 무보험차에 다쳤을 때', who: '자동차손해배상진흥원', how: '가해자에게 보상받을 길이 없으면 정부가 대신 보상하는 제도를 안내합니다. 가해 차를 모르는 낙하물 사고도 됩니다. 연결 뒤 1번을 누르세요.', note: '사고가 난 날부터 3년 안에 신청', src: 'https://www.korea.kr/news/policyNewsView.do?newsId=148931290', k: '교통사고 보상 낙하물 정부보장사업 도난차' },
    { n: '080-357-2500', when: '차에 결함이 있는 것 같을 때', who: '자동차리콜센터', how: '결함 신고를 받습니다. 신고가 리콜 조사의 자료가 됩니다. 수리비 분쟁을 대신 풀어 주는 곳은 아닙니다.', note: '무료 전화', src: 'https://main.kotsa.or.kr/portal/contents.do?menuCode=04030700', k: '리콜 급발진 제조사 자동차 결함' },
  ] },
  { id: 'home', name: '집과 이웃', items: [
    { n: '1661-2642', star: '윗집 발소리 때문에 힘들다면', when: '층간소음으로 이웃과 부딪칠 때', who: '한국환경공단 층간소음 이웃사이센터', how: '전화 상담 뒤 방문 상담과 소음 측정까지 무료로 해 줍니다. 2026년 4월부터 전국의 오피스텔과 다가구주택도 됩니다.', note: '평일 9시~18시(12시~13시 쉼)', src: 'https://www.korea.kr/news/policyNewsView.do?newsId=148961777', k: '발소리 윗집 아파트 빌라 소음 측정' },
    { n: '1533-8119', when: '전세 보증금을 못 받게 됐을 때', who: 'HUG 전세피해 및 예방지원센터', how: '전세사기 피해를 상담하고 임시 거처와 저리 대출 같은 지원을 안내합니다.', note: '평일 9시~18시(12시~13시 쉼)', src: 'https://www.khug.or.kr/jeonse/index.jsp', k: '전세사기 보증금 집주인 깡통전세 월세' },
    { n: '1599-0903', when: '냉장고나 세탁기를 버릴 때', who: 'E-순환거버넌스 폐가전 무상방문수거', how: '집으로 와서 무료로 가져갑니다. 작은 가전은 보통 5개 이상 모아야 신청할 수 있습니다.', note: '수거 요일은 지역마다 다름', src: 'https://www.15990903.or.kr/portal/cnts/selectContents.do?cntnts_id=A1000004', k: '폐가전 에어컨 TV 폐기물 스티커 이사 버리기' },
    { n: '123', when: '정전이 됐거나 끊어진 전선을 봤을 때', who: '한국전력', how: '정전과 고장 신고, 전기요금 문의를 받습니다. 늘어진 전선은 만지지 말고 신고하세요.', note: '휴대전화로 연결되지 않으면 지역번호를 앞에 누르세요', src: 'https://www.kepco.co.kr/', k: '한전 전기 요금 감전 전봇대' },
  ] },
  { id: 'body', name: '몸과 약', items: [
    { n: '119', star: '한밤중에 문 연 병원을 찾는다면', when: '한밤중에 문 연 병원이나 약국을 찾을 때', who: '소방청 119 응급의료상담', how: '구급차를 부르지 않아도 됩니다. 병원과 약국 안내, 응급처치 방법, 질병 상담을 해 줍니다.', note: '24시간', src: 'https://www.korea.kr/news/policyNewsView.do?newsId=148918543', k: '응급실 야간 휴일 아기 열 약국 병원' },
    { n: '1644-6223', when: '약을 먹고 심한 부작용이 생겼을 때', who: '한국의약품안전관리원', how: '부작용 신고를 받고, 진료비와 장애·사망 보상금을 주는 피해구제 신청을 안내합니다.', note: '14-3330으로도 연결', src: 'https://mfds.go.kr/webzine/202412/sub01.html', k: '두드러기 알레르기 약물 보상 의약품' },
    { n: '1399', when: '음식에서 이물질이 나왔을 때', who: '식품안전정보원', how: '부정·불량식품 신고를 받습니다. 신고 내용에 따라 포상금이 나오기도 합니다.', note: '평일 9시~18시. 무료', src: 'https://www.foodsafetykorea.go.kr/portal/complain/complainIntro.do', k: '식중독 유통기한 식당 벌레 불량식품' },
    { n: '1544-9030', when: '담배를 끊고 싶을 때', who: '금연상담전화', how: '전문 상담사가 1년 동안 전화로 금연을 돕습니다. 보건소에 가지 않아도 됩니다.', note: '평일 9시~22시, 주말과 공휴일 9시~18시. 상담 무료', src: 'https://www.gijang.go.kr/index.gijang?menuCd=DOM_000000402005001000', k: '흡연 전자담배 금연' },
    { n: '1422-25', when: '연명의료를 받지 않겠다고 미리 정해 두고 싶을 때', who: '국립연명의료관리기관', how: '사전연명의료의향서를 어디서 쓰는지 알려 줍니다. 19세 이상이면 등록기관에 가서 쓸 수 있습니다.', note: '평일 9시~18시(12시~13시 쉼). 무료', src: 'https://www.lst.go.kr/', k: '존엄사 의향서 부모님 임종 1855-0075' },
  ] },
  { id: 'mind', name: '마음과 중독', items: [
    { n: '109', when: '죽고 싶다는 생각이 들거나, 그런 사람이 곁에 있을 때', who: '자살예방상담전화', how: '죽고 싶은 마음을 언제든 이야기할 수 있습니다. 곁에 있는 사람이 걱정될 때도 거세요. 지금 위험한 상황이면 119나 112로 거세요.', note: '24시간', src: 'https://www.129.go.kr/109', k: '자살 자해 우울 생명 1393 위기' },
    { n: '1577-0199', when: '불안이나 우울로 견디기 어려울 때', who: '정신건강 위기상담전화', how: '정신건강 전문가와 전화로 상담합니다.', note: '24시간', src: 'https://www.mentalhealth.go.kr/portal/main/index.do', k: '우울증 공황 불면 정신과 스트레스' },
    { n: '1336', when: '본인이나 가족이 도박을 멈추지 못할 때', who: '한국도박문제예방치유원', how: '도박하는 본인뿐 아니라 가족도 상담받을 수 있습니다.', note: '매일 9시~22시. 무료', src: 'https://www.kcgp.or.kr/portal/main/contents.do?menuNo=200062', k: '토토 카지노 사이버도박 중독 청소년' },
    { n: '1342', when: '마약류 문제로 도움이 필요할 때', who: '한국마약퇴치운동본부', how: '중독 상담과 치료 병원 안내를 받을 수 있습니다. 처방받은 약을 잘못 쓰는 문제도 물어보세요.', note: '24시간', src: 'https://www.korea.kr/news/policyNewsView.do?newsId=148926179', k: '마약 약물 식욕억제제 수면제 중독' },
    { n: '1388', when: '청소년이나 부모가 고민을 털어놓을 때', who: '청소년상담전화', how: '친구 관계, 학업, 가출, 우울한 마음까지 상담합니다. 전화가 어려우면 1388로 문자를 보내세요.', note: '365일 24시간. 무료. 휴대전화는 지역번호를 앞에 누르고 1388', src: 'https://www.mogef.go.kr/cc/ccy/cc_ccy_f001.do', k: '청소년 가출 왕따 부모 자녀 사춘기' },
  ] },
  { id: 'family', name: '가족', items: [
    { n: '1899-9988', when: '부모님이 치매인가 싶을 때', who: '치매상담콜센터', how: '증상, 돌보는 방법, 받을 수 있는 지원을 상담합니다. 가족의 힘든 마음도 들어 줍니다.', note: '중앙치매센터 표기는 24시간. 7시~22시로 적은 공공 안내도 있어 밤에는 연결되지 않을 수 있음', src: 'https://www.nid.or.kr/', k: '치매 부모 요양 돌봄 기억력 간병' },
    { n: '182', when: '급하지 않은 경찰 민원이나 실종 상담이 있을 때', who: '경찰민원콜센터', how: '아이나 치매 어르신이 방금 사라졌다면 여기 말고 112에 바로 신고하세요. 182는 실종 상담과 급하지 않은 경찰 민원을 받습니다.', note: '통화료는 거는 사람이 냄. 밤과 휴일에는 상담원과 연결되지 않을 수 있음', src: 'https://ecrm.police.go.kr/minwon/main', k: '실종 분실 아이 치매 경찰 민원 유실물' },
    { n: '1308', when: '임신했는데 알리기도 키우기도 어려울 때', who: '위기임산부 상담전화', how: '비밀로 상담하고 출산, 양육, 보호출산 지원을 이어 줍니다.', note: '24시간', src: 'https://www.incheon.go.kr/welfare/WE020523', k: '임신 미혼모 출산 보호출산 위기임신' },
    { n: '1644-6621', when: '양육비를 받지 못할 때', who: '양육비이행관리원', how: '받아 내는 절차를 돕고, 나라가 먼저 주고 나중에 상대에게 받는 양육비 선지급 신청을 안내합니다.', note: '평일 9시~18시', src: 'https://www.childsupport.or.kr/', k: '이혼 한부모 선지급 전남편 전부인' },
    { n: '1366', when: '가정폭력, 스토킹, 불법 촬영 피해를 입었을 때', who: '여성긴급전화', how: '피해 상담과 보호시설 연결을 합니다. 2025년 4월부터 디지털 성범죄 피해 상담도 이 번호로 모였습니다.', note: '24시간', src: 'https://www.korea.kr/news/policyNewsView.do?newsId=148941931', k: '가정폭력 데이트폭력 성폭력 성폭행 성추행 강간 몰카 딥페이크 유포 삭제' },
    { n: '117', when: '아이가 학교폭력을 당했을 때', who: '학교폭력 신고센터', how: '신고와 상담을 함께 받습니다. 전화가 어려우면 #0117로 문자를 보내세요.', note: '', src: 'https://use.go.kr/usgne/pathdata/pathlife/pathlife2/pathlife2_02.jsp', k: '학폭 왕따 따돌림 학생 문자 신고' },
    { n: '1577-1366', when: '한국말이 서툰 가족이 도움이 필요할 때', who: '다누리콜센터', how: '다문화가족과 이주여성을 15개 언어로 상담합니다.', note: '24시간', src: 'https://www.liveinkorea.kr/portal/KOR/main/main.do', k: '다문화 외국인 통역 베트남 중국 이주여성' },
  ] },
  { id: 'work', name: '일과 민원', items: [
    { n: '110', star: '어느 기관에 물을지 모르겠다면', when: '어느 기관에 물어야 할지 모를 때', who: '국민콜 110', how: '정부 민원을 듣고 맞는 기관으로 이어 줍니다. 카카오톡과 문자, 수어로도 상담합니다.', note: '365일 24시간(수어 상담은 평일과 설·추석 9시~18시). 무료', src: 'https://www.110.go.kr/consult/manual.do?from=number', k: '정부 민원 공무원 갑질 수어 정책' },
    { n: '1350', when: '월급이 밀리거나 실업급여가 궁금할 때', who: '고용노동부 고객상담센터', how: '임금체불, 퇴직금, 휴가, 해고, 실업급여를 상담합니다.', note: '평일 9시~18시. 유료', src: 'https://1350.moel.go.kr/home/hp/main/hpmain.do', k: '임금체불 퇴직금 해고 실업급여 알바 노동부 육아휴직' },
    { n: '1522-9000', when: '직장에서 괴롭힘을 당할 때', who: '직장 내 괴롭힘 상담센터', how: '괴롭힘에 해당하는지, 어떻게 대응할지 법률과 심리 상담을 해 줍니다.', note: '연결되지 않으면 고용노동부 1350', src: 'https://www.110.go.kr/data/counselView.do?num=A01_660173', k: '상사 폭언 회사 따돌림 갑질 노무사' },
    { n: '1382', when: '주민등록증의 발급일자가 맞는지, 분실 신고된 것인지 확인할 때', who: '행정안전부 자동응답', how: '주민등록번호와 발급일자를 누르면 등록된 내용과 맞는지 알려 줍니다. 사진이 본인인지는 직접 보고 판단해야 합니다.', note: '', src: 'https://www.mois.go.kr/frt/sub/a06/b06/IDCard_7/screen.do', k: '신분증 위조 미성년자 편의점 술 담배 분실' },
    { n: '1357', when: '가게나 회사를 차리면서 지원금을 찾을 때', who: '중소기업 통합콜센터', how: '중소기업 지원사업을 안내합니다. 소상공인은 소상공인 통합콜센터 1533-0100도 있습니다.', note: '', src: 'https://www.sbiz24.kr/', k: '창업 소상공인 자영업 정책자금 대출 1533-0100' },
  ] },
  { id: 'travel', name: '여행과 날씨', items: [
    { n: '02-3210-0404', tel: '+82232100404', when: '해외에서 사고를 당하거나 여권을 잃어버렸을 때', who: '외교부 영사안전콜센터', how: '해외에서 생긴 사건과 사고를 상담합니다. 통역 서비스와 급할 때 돈을 보내는 신속해외송금 제도도 있습니다.', note: '해외에서는 +82-2-3210-0404. 유료', src: 'https://www.0404.go.kr/', k: '여권 분실 대사관 해외여행 송금 통역 영사콜센터' },
    { n: '+82-44-320-0119', tel: '+82443200119', when: '해외에서 갑자기 아플 때', who: '소방청 재외국민 응급의료상담', how: '한국말로 응급처치 방법과 현지 병원 이용을 물어볼 수 있습니다. 여행객도 됩니다.', note: '24시간. 카카오톡 채널 ‘소방청 응급의료상담서비스’로도 상담', src: 'https://m.korea.kr/multi/visualNewsView.do?newsId=148969668', k: '해외여행 병원 약 119 카톡 의사' },
    { n: '1330', when: '국내 여행 중에 길이나 볼거리를 물을 때', who: '한국관광공사 관광통역안내', how: '관광지와 교통을 한국어를 포함한 8개 언어로 안내하고, 외국인 손님의 통역도 돕습니다.', note: '매일 7시~24시', src: 'https://www.korea.kr/news/policyNewsView.do?newsId=148969016', k: '관광 외국인 친구 통역 영어 일본어 중국어 맛집' },
    { n: '131', when: '인터넷 없이 날씨를 알아야 할 때', who: '기상청 기상콜센터', how: '일기예보와 특보를 전화로 들을 수 있습니다.', note: '365일 24시간. 유료', src: 'https://www.weather.go.kr/kma/citizen/minwon_03.jsp', k: '일기예보 태풍 눈 비 어르신' },
  ] },
];

export const NUMBERS = GROUPS.flatMap((g) => g.items);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ko = (d) => d.replace(/^(\d+)-0?(\d+)-0?(\d+)$/, '$1년 $2월 $3일');
export const telOf = (i) => 'tel:' + (i.tel ?? i.n.replace(/-/g, ''));
const idOf = (i) => 'n' + i.n.replace(/\D/g, '');

const item = (i) => `<li id="${idOf(i)}" data-k="${esc(i.k)}"><h3>${esc(i.when)}</h3>
<a class="tel" href="${telOf(i)}" aria-label="${esc(i.who)} ${esc(i.n)} 전화 걸기">${esc(i.n)}</a>
<p class="who">${esc(i.who)}</p>
<p>${esc(i.how)}</p>
${i.note ? `<p class="m">${esc(i.note)}</p>\n` : ''}<p class="m src"><a href="${esc(i.src)}" rel="noopener">확인한 곳<span class="sr">: ${esc(i.who)} ${esc(i.n)}</span></a></p></li>`;

export function phoneNumbersPage() {
  const url = 'https://suik.me/phone-numbers/';
  const count = NUMBERS.length;
  const title = `알아 두면 쓸모 있는 전화번호 ${count}개 | suik.me`;
  const desc = '고속도로 무료 견인, 층간소음 상담, 폐가전 무료 수거, 밤에 문 연 병원 찾기처럼 잘 알려지지 않은 국내 공공 전화번호를 상황별로 모았습니다. 번호마다 확인한 곳을 적었습니다.';
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', '@id': url, url, name: '알아 두면 쓸모 있는 전화번호', description: desc, inLanguage: 'ko', dateModified: UPDATED, isPartOf: { '@id': 'https://suik.me/#site' },
      mainEntity: { '@type': 'ItemList', numberOfItems: count, itemListElement: NUMBERS.map((i, x) => ({ '@type': 'ListItem', position: x + 1, name: `${i.when}: ${i.who} ${i.n}`, url: `${url}#${idOf(i)}` })) } },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'suik.me', item: 'https://suik.me/' }, { '@type': 'ListItem', position: 2, name: '알아 두면 쓸모 있는 전화번호', item: url }] },
  ] };
  return `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="format-detection" content="telephone=no">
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
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","${GA_ID}",{content_group:"suik_phone"});</script>
<style>${PAGE_CSS}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
[hidden]{display:none!important}
.lead{margin-bottom:22px}
.sos{margin:0 0 26px;color:var(--ink);font-weight:650}
.sos a{padding:12px 2px;color:var(--accent);font-weight:850}
.pick{list-style:none;margin:0 0 34px;padding:0;display:grid;gap:0;border-block:1px solid var(--line)}
.pick li+li{border-top:1px solid var(--line)}
.pick a{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:0 16px;padding:14px 0;text-decoration:none}
.pick b{font-size:22px;letter-spacing:-.02em;font-weight:850;white-space:nowrap}
.pick a:hover b{color:var(--accent)}
.find{margin:0 0 14px;max-width:560px}
.find label{display:block;font-weight:700;margin-bottom:8px}
.find input{width:100%;min-height:54px;padding:12px 16px;font:inherit;font-size:18px;color:var(--ink);background:#16161f;border:1px solid #6d6a7a;border-radius:14px}
.find input::placeholder{color:var(--mute);opacity:1}
.find p{margin:8px 0 0;min-height:1.7em;color:var(--mute);font-size:15px}
.find .none{color:var(--ink)}
.none a{padding:12px 2px;font-weight:850;color:var(--accent)}
.jump{display:flex;flex-wrap:wrap;gap:0 22px;margin:0 0 28px}
.jump a{padding:10px 0;text-underline-offset:4px}
.jump a:hover{color:var(--accent)}
section{scroll-margin-top:12px}
.list{list-style:none;margin:0;padding:0}
.list>li{padding:26px 0;border-top:1px solid var(--line);scroll-margin-top:12px}
.list>li:first-child{border-top:0;padding-top:0}
.list>li:last-child{padding-bottom:0}
.list>li:target h3{color:var(--accent)}
h3{margin:0;font-size:19px;line-height:1.45;font-weight:750;letter-spacing:-.02em}
section a.tel{display:inline-flex;align-items:center;min-height:52px;margin:10px 0 8px;padding:6px 20px;border:1px solid #6d6a7a;border-radius:14px;font-size:24px;line-height:1.2;font-weight:850;letter-spacing:-.01em;text-decoration:none;white-space:nowrap;font-variant-numeric:tabular-nums}
section a.tel:hover{border-color:var(--accent)}
section a.tel:active{transform:scale(.98)}
.list p{margin:0 0 4px}
.list .who{color:var(--ink);font-weight:650}
.list .m{color:var(--mute);font-size:15px}
.src a{display:inline-block;padding:11px 0;color:var(--mute)}
@media(min-width:700px){.pick{grid-template-columns:1fr 1fr;gap:0 40px}.pick li:nth-child(2){border-top:0}}
@media(min-width:900px){section>h2{position:sticky;top:24px;align-self:start}}
@media print{:root{--bg:#fff;--ink:#000;--soft:#222;--mute:#444;--line:#bbb;--accent:#000}.find,.jump,.pick,.src,.top,footer{display:none!important}body{font-size:11pt;line-height:1.45}.list>li{padding:8px 0;break-inside:avoid}section{padding:12px 0}section a.tel{min-height:0;margin:2px 0;padding:0;border:0;font-size:15pt}}
</style>
</head>
<body>
<header class="wrap top"><a href="/">suik.me</a></header>
<main class="wrap">
<h1>알아 두면 쓸모 있는 전화번호</h1>
<p class="lead">있는 줄 몰라서 못 쓰는 공공 전화번호 ${count}개를 상황별로 모았습니다. 휴대전화에서 번호를 누르면 전화 화면이 열립니다.</p>
<p class="sos">지금 위험하다면 범죄는 <a href="tel:112">112</a>, 화재와 응급환자는 <a href="tel:119">119</a>에 먼저 거세요.</p>
<ul class="pick" id="pick">
${NUMBERS.filter((i) => i.star).map((i) => `<li><a href="#${idOf(i)}"><span>${esc(i.star)}</span><b>${esc(i.n)}</b></a></li>`).join('\n')}
</ul>
<div class="find" id="find" hidden>
  <label for="q">어떤 일이 생겼나요?</label>
  <input id="q" type="search" autocomplete="off" placeholder="예: 견인, 환불, 치매" aria-describedby="count">
  <p id="count" role="status"></p>
  <p class="none" id="none" role="status" hidden>맞는 번호가 없습니다. 위험하거나 학대가 의심되면 <a href="tel:112">112</a>, 아프면 <a href="tel:119">119</a>에 거세요. 그 밖에는 더 짧은 낱말로 찾거나 <a href="tel:110">110</a>에 물어보세요.</p>
</div>
<nav class="jump" id="jump" aria-label="상황별로 보기">${GROUPS.map((g) => `<a href="#${g.id}">${esc(g.name)}</a>`).join('')}</nav>

<div id="groups">
${GROUPS.map((g) => `<section id="${g.id}"><h2>${esc(g.name)}</h2><ul class="list">
${g.items.map(item).join('\n')}
</ul></section>`).join('\n\n')}
</div>

<section id="about-numbers"><h2>걸기 전에 알아 둘 것</h2><div>
<p>15, 16, 18로 시작하는 여덟 자리 대표번호는 보통 거는 사람이 통화료를 냅니다. 요금제의 무료 통화에서 빠지는 경우도 있습니다. 080 번호는 받는 쪽이 냅니다.</p>
<p>기관이라며 먼저 걸려 온 전화가 비밀번호, 카드 번호, 인증번호를 요구하면 끊으세요. 확인이 필요하면 여기 적힌 번호로 직접 다시 거세요.</p>
<p>정부는 2026년 5월부터 중앙행정기관 대표번호를 <a href="#n110">110</a>으로 모으고 있습니다. 부처 대표번호가 바뀌었다면 110에 물어보세요. <a href="https://www.korea.kr/briefing/pressReleaseView.do?newsId=156763458" rel="noopener">정부 발표 보기</a></p>
</div></section>

<section id="basis"><h2>번호를 고른 기준</h2><div>
<p>운영 기관이나 정부 누리집에서 번호를 확인한 것만 실었습니다. 운영 시간과 요금은 그곳에 적힌 대로 옮겼고, 찾지 못한 것은 적지 않았습니다. 직접 전화를 걸어 시험하지는 않았습니다.</p>
<p>바뀐 번호를 찾으면 <a href="mailto:suik79@gmail.com">suik79@gmail.com</a>으로 알려 주세요. 다시 확인해서 고칩니다.</p>
<p>마지막 확인일: <time datetime="${UPDATED}">${ko(UPDATED)}</time></p>
</div></section>
</main>
<footer><div class="wrap"><span>© 2026 suik.me</span><a href="/">처음으로</a><a href="/tools/">도구 찾기</a><a href="/about/">소개와 운영 원칙</a><a href="/updates/">업데이트 기록</a><a href="https://nalsem.suik.me/">날셈</a></div></footer>
<script>
(function(){
  // 찾은 말과 누른 번호는 통계로 보내지 않는다 (건강·폭력 상담 번호가 있다)
  var $=function(i){return document.getElementById(i)},q=$('q'),count=$('count');
  var norm=function(s){return s.toLowerCase().normalize('NFC').replace(/[\\s·,.\\-]/g,'')};
  var secs=[].map.call(document.querySelectorAll('#groups section'),function(s){
    var name=s.querySelector('h2').textContent;
    return {el:s,rows:[].map.call(s.querySelectorAll('li'),function(li){
      var t=[].map.call(li.querySelectorAll('h3,.tel,p:not(.src)'),function(e){return e.textContent}).join(' ');
      return {el:li,text:norm(name+' '+t+' '+li.dataset.k)}})};
  });
  function run(){
    var words=q.value.split(/\\s+/).map(norm).filter(Boolean),n=0;
    secs.forEach(function(s){var m=0;s.rows.forEach(function(r){var ok=words.every(function(w){return r.text.indexOf(w)>=0});r.el.hidden=!ok;if(ok)m++});s.el.hidden=!m;n+=m});
    $('jump').hidden=$('pick').hidden=!!words.length;
    count.textContent=words.length&&n?n+'개를 찾았습니다.':'';
    $('none').hidden=!words.length||!!n;
  }
  $('find').hidden=false;
  q.addEventListener('input',run);
  addEventListener('hashchange',function(){if(q.value){q.value='';run();var e=$(location.hash.slice(1));if(e)e.scrollIntoView()}});
  // 찾는 중에 안쪽 링크를 누르면 거르기를 먼저 풀어야 가려진 번호로 갈 수 있다
  document.addEventListener('click',function(e){if(q.value&&e.target.closest('a[href^="#"]')){q.value='';run()}});
  if(q.value)run();
})();
</script>
</body>
</html>
`;
}
