// suik.me/sajang/ 소상공인 사장님 가이드 (2026-12-27 대표 지시). build.mjs 가 정적 HTML로 만든다.
// 사실은 법령·정부 안내·판결 보도에서 확인한 것만 적고 문단 옆에 확인한 곳을 단다. 사례는 지어내지 않는다.
// 세율·기한·지원율은 해마다 바뀐다. 고치면 UPDATED도 바꾼다. 2027년 12월에 전체를 다시 확인한다.
import { GA_ID } from './sites.mjs';
import { PAGE_CSS } from './about.mjs';

export const UPDATED = '2026-12-27';
const BASE = 'https://suik.me/sajang/';
const N = 'https://nalsem.suik.me';
const law = (name) => 'https://www.law.go.kr/' + encodeURI('법령/' + name);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ko = (d) => d.replace(/^(\d+)-0?(\d+)-0?(\d+)$/, '$1년 $2월 $3일');
/** 확인한 곳 */
const src = (...l) => `<p class="src">확인한 곳: ${l.map(([t, u]) => `<a href="${esc(u)}" rel="noopener">${esc(t)}</a>`).join(', ')}</p>`;
const ul = (...l) => `<ul>${l.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const ol = (...l) => `<ol>${l.map((i) => `<li>${i}</li>`).join('')}</ol>`;
const sec = (id, h, body) => `<section id="${id}"><h2>${h}</h2><div>\n${body}\n</div></section>`;
const table = (cap, head, rows) => `<div class="tb" tabindex="0" role="region" aria-label="${esc(cap)}"><table><caption class="sr">${esc(cap)}</caption><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(([a, ...r]) => `<tr><th scope="row">${a}</th>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const PAYROLL = 'https://suikster0.gumroad.com/l/payroll-leave-2027';

const LSA = ['근로기준법', law('근로기준법')];
const NTS_BOOK = ['국세청 기장의무 판단', 'https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?mi=2230&cntntsId=7669'];
const NTS_VAT = ['국세청 부가가치세 신고납부기한', 'https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?mi=2273&cntntsId=7694'];
const NTS_PAY = ['국세청 간이지급명세서', 'https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?mi=40678&cntntsId=239032'];

/** 업종 묶음별 복식부기 기준 (직전 연도 매출, 만 원) */
export const BOOK = [
  { id: 'ga', name: '도매·소매, 온라인 판매', limit: 30000 },
  { id: 'na', name: '음식점·카페, 숙박, 제조, 건설, 운수', limit: 15000 },
  { id: 'da', name: '미용실·수리, 학원, 운동시설, 임대, 디자인 같은 서비스', limit: 7500 },
];
const won = (m) => (m >= 10000 ? `${Math.floor(m / 10000)}억${m % 10000 ? ' ' + (m % 10000).toLocaleString('ko-KR') + '만' : ''}` : m.toLocaleString('ko-KR') + '만') + ' 원';

/** 마케팅 업체에 보낼 글. 화면의 기본 글과 스크립트가 같은 틀을 쓴다 */
export const REQUEST = `안녕하세요. {place}에서 {biz}을(를) 운영합니다.
{goal}이(가) 목표이고, 한 달에 쓸 수 있는 돈은 광고비와 부가세까지 모두 더해 {won}만 원입니다.
아래 여덟 가지를 글로 답해 주시면 비교해 보고 연락드리겠습니다.

1. 매달 해 주시는 일과 횟수 (글 몇 개, 사진 몇 장, 광고 운영 여부)
2. 대행 수수료와 광고비를 나눈 금액, 부가세를 더한 총액
3. 계약 기간과 결제 방식 (저는 한 달 단위 결제를 원합니다)
4. 중간에 그만둘 때 돌려받는 금액의 계산식
5. 성과를 재는 숫자와 매달 보고해 주시는 날짜
6. 만든 글과 사진을 계약이 끝난 뒤에도 제가 쓸 수 있는지
7. 실제로 맡는 분의 이름과 다른 업체에 다시 맡기는지 여부
8. 비슷한 업종에서 하신 일 한 건과 그때의 숫자

네이버, 구글, 인스타그램 계정은 제 명의로 두고 관리 권한만 드리겠습니다. 비밀번호는 드리지 않습니다.
가짜 후기나 방문자 수 부풀리기는 하지 말아 주세요.`;
const REQ_DEFAULT = { place: '○○동', biz: '카페', goal: '새 손님 방문 늘리기', won: '50' };
/** 예산 칸 읽기. 빈칸이면 기본값, 못 읽으면 ''. 화면 스크립트에도 그대로 넣는다 */
export function budget(raw, blank) {
  const t = String(raw).replace(/[\s,]/g, '');
  if (!t) return blank;
  const m = t.match(/^([1-9][0-9]{0,5})(만|만원)?$/);
  return m ? Number(m[1]).toLocaleString('ko-KR') : '';
}
const josa = (w, a, b) => { const c = w.charCodeAt(w.length - 1); return w + (c >= 0xac00 && c <= 0xd7a3 ? ((c - 0xac00) % 28 ? a : b) : `${a}(${b})`); };
export const fillRequest = (v) => REQUEST.replace('{biz}을(를)', josa(v.biz, '을', '를')).replace('{goal}이(가)', josa(v.goal, '이', '가')).replace(/\{(\w+)\}/g, (_, k) => v[k]);

const ABSENT = `○○님, 오늘 ○시 근무인데 출근하지 않아 연락드립니다.
사정이 있으면 오늘 ○시까지 알려 주세요.
계속 일할 생각이 있는지, 그만둘 생각이라면 언제까지로 할지도 답해 주세요.
지금까지 일한 임금은 정해진 날짜에 드리겠습니다.`;
const copyBox = (id, label, text, rows) => `<div class="copy"><label for="${id}">${label}</label>
<textarea id="${id}" readonly rows="${rows}">${esc(text)}</textarea>
<button type="button" class="btn" data-copy="${id}" hidden>글 복사하기</button><span class="ok" role="status"></span></div>`;

const COPY_JS = `document.querySelectorAll('[data-copy]').forEach(function(b){b.hidden=false;var ok=b.nextElementSibling;b.addEventListener('click',function(){
  var t=document.getElementById(b.dataset.copy),done=function(){ok.textContent='복사했습니다.'},hand=function(){t.focus();t.select();ok.textContent='글을 골라 두었습니다. 복사를 눌러 주세요.'};
  if(navigator.clipboard)navigator.clipboard.writeText(t.value).then(done,hand);else hand()})});`;

export const PAGES = [
  {
    slug: 'marketing', name: '마케팅 업체에게 이렇게 요청하세요', group: '손님 모으기',
    title: '마케팅 업체에게 이렇게 요청하세요: 보낼 글과 계약 전 확인',
    desc: '마케팅 업체에 그대로 보낼 수 있는 요청 글을 만들어 복사하세요. 견적을 비교하는 법, 계약서에서 볼 네 줄, 정부 지원사업을 내세운 광고 전화를 거르는 법까지 정리했습니다.',
    card: '그대로 보낼 요청 글을 만들고, 계약서에서 볼 네 줄을 확인합니다.',
    lead: '“홍보 좀 해 주세요”라고 하면 업체마다 다른 것을 팔아서 비교할 수 없습니다. 모든 업체에 같은 글을 보내고, 답도 글로 받으세요.',
    body: () => [
      sec('request', '보낼 글 만들기', `<form class="f" id="rf" hidden>
<label>가게가 있는 곳<input name="place" autocomplete="off" maxlength="30" placeholder="예: 망원동"></label>
<label>하는 일<input name="biz" autocomplete="off" maxlength="30" placeholder="예: 카페"></label>
<label>가장 바라는 것<select name="goal"><option>새 손님 방문 늘리기</option><option>전화와 예약 늘리기</option><option>배달 주문 늘리기</option><option>온라인 판매 늘리기</option><option>단골 재방문 늘리기</option></select></label>
<label>한 달 총예산(만 원)<input name="won" inputmode="numeric" autocomplete="off" maxlength="12" placeholder="예: 50" aria-describedby="wm"></label>
<p class="out" id="wm" role="status"></p>
</form>
${copyBox('req', '업체에 보낼 글', fillRequest(REQ_DEFAULT), 22)}
<p>최소 세 곳에 같은 글을 보내세요. 여덟 가지에 글로 답하지 않고 전화 통화만 하려는 곳은 빼도 됩니다. 넣은 내용은 이 화면에만 있고 저장하거나 보내지 않습니다.</p>`),
      sec('compare', '답을 받으면 이렇게 비교하세요', `${table('마케팅 업체 답 비교 기준', ['항목', '괜찮은 답', '다시 물어볼 답'], [
        ['하는 일', '블로그 글 월 4개, 사진 20장', '“토털 관리”, “최적화 작업”'],
        ['금액', '수수료 30만, 광고비 20만, 부가세 별도 3만', '“하루 몇천 원”만 말하고 총액이 없음'],
        ['성과', '전화, 길찾기, 예약 수를 매달 보고', '“상위 노출 보장”, “매출 보장”'],
        ['해지', '쓴 기간만 빼고 돌려준다는 계산식', '“위약금은 없다”고 말로만 함'],
        ['계정', '사장님 명의, 업체는 관리 권한만', '업체 명의로 새로 만들어 준다고 함'],
      ])}
<p class="m">표의 금액과 횟수는 답의 모양을 보여 주려고 넣은 예시입니다. 시세가 아닙니다.</p>
<p>검색 순위는 네이버나 구글이 정합니다. 업체가 보장할 수 있는 것은 순위가 아니라 자기가 하는 일의 양입니다.</p>`),
      sec('contract', '서명하기 전에 볼 네 줄', `${ol(
        '<b>총액과 결제 횟수.</b> 월 납부로 들었는데 전체 기간이 한 번에 결제되는 피해가 있습니다. 카드 번호를 부르기 전에 결제할 총액을 글로 받으세요.',
        '<b>계약 기간.</b> 처음이면 한 달에서 세 달로 시작하세요. 1년 계약을 권하면 석 달 뒤 연장하는 조건을 넣자고 하세요.',
        '<b>해지할 때 돌려받는 금액.</b> “위약금 없음”이라고 들었다면 그 말을 계약서에 적어 달라고 하세요.',
        '<b>자동 연장.</b> 언제까지 말해야 연장되지 않는지 날짜로 적으세요.',
      )}
<p>잔여 이용료 전액에 가까운 위약금 조항을 무효로 본 판결이 있습니다. 모든 계약이 그렇게 된다는 뜻은 아니니, 이미 청구를 받았다면 아래 상담 창구에 계약서를 보여 주세요.</p>
${src(['한국일보, 공정위 수사 의뢰 보도(2025-04-16)', 'https://www.hankookilbo.com/news/article/A2025041610150003496'], ['로톡뉴스, 서울남부지법 2018나64908 판결 소개', 'https://lawtalknews.co.kr/article/HS4VCAITT1S6'])}`),
      sec('scam', '이런 전화는 끊으세요', `${ul(
        '“정부 지원사업에 선정되셨습니다”로 시작한다.',
        '네이버나 공공기관 담당자라고 하는데 회사 이름을 물으면 흐린다.',
        '오늘까지만 된다며 카드 번호나 인증번호부터 묻는다.',
        '효과가 없으면 전액 돌려준다고 말하지만 계약서에는 없다.',
      )}
<p>끊은 다음 그 기관의 대표번호를 직접 찾아 걸어 보세요. 정부가 신고가 몰린 광고대행업체를 수사 의뢰한 곳은 2026년 11월 발표까지 모두 55곳입니다.</p>
${src(['정책브리핑, 광고대행 사기 주의(2026-11-16)', 'https://www.korea.kr/multi/mediaNewsView.do?newsId=148975707'])}`),
      sec('trouble', '이미 결제했다면', `${ol(
        '계약서, 결제 문자, 통화 녹음, 대화 화면을 먼저 저장합니다.',
        '해지하겠다는 뜻을 문자나 이메일처럼 날짜가 남는 방법으로 보냅니다.',
        '카드로 냈다면 카드사에 바로 알리고 이의를 제기합니다.',
        '계약 다툼은 국번 없이 <a href="tel:118">118</a>(온라인광고분쟁조정위원회)에 상담합니다. 사기가 의심되면 한국인터넷광고재단 신고센터와 경찰에도 알립니다.',
      )}
<p>사업자끼리의 계약은 소비자 보호 제도의 도움을 받기 어려운 경우가 있습니다. “일단 결제하고 취소하면 된다”고 생각하지 마세요.</p>
${src(['온라인광고분쟁조정위원회', 'https://www.ecmc.or.kr/'], ['정책브리핑 상담 창구 안내', 'https://www.korea.kr/multi/mediaNewsView.do?newsId=148975707'])}`),
    ],
    js: `(function(){var T=${JSON.stringify(REQUEST)},D=${JSON.stringify(REQ_DEFAULT)},f=document.getElementById('rf'),o=document.getElementById('req'),wm=document.getElementById('wm'),budget=${budget.toString()};
var jo=function(s,a,b){var c=s.charCodeAt(s.length-1);if(c>=0xAC00&&c<=0xD7A3)return (c-0xAC00)%28?a:b;return a+'('+b+')'};
function run(){var v={};Object.keys(D).forEach(function(k){v[k]=(f.elements[k].value||'').trim()||D[k]});v.won=budget(f.elements.won.value,D.won);wm.textContent=v.won?'':'예산은 만 원 단위 숫자로 넣어 주세요. 50만 원이면 50입니다.';v.won=v.won||'○○';
o.value=T.replace('{biz}을(를)',function(){return v.biz+jo(v.biz,'을','를')}).replace('{goal}이(가)',function(){return v.goal+jo(v.goal,'이','가')}).replace(/\\{(\\w+)\\}/g,function(_,k){return v[k]})}
f.hidden=false;f.addEventListener('input',run);f.addEventListener('submit',function(e){e.preventDefault()});run()})();`,
  },
  {
    slug: 'tax-accountant', name: '세무 기장, 맡길까 직접 할까', group: '세금',
    title: '세무 기장 선택법: 직접 할지 맡길지, 세무사에게 물을 것',
    desc: '업종과 2025년 매출을 넣으면 2027년 5월 신고 때 간편장부인지 복식부기인지 보여 줍니다. 월 기장료에 조정료를 더한 1년 비용 계산, 세무사에게 물을 여덟 가지, 세무사를 바꾸는 순서를 담았습니다.',
    card: '업종과 매출로 장부 종류를 확인하고 1년 비용을 계산합니다.',
    lead: '먼저 내가 써야 하는 장부의 종류를 확인하세요. 간편장부라면 직접 해 볼 수 있고, 복식부기라면 맡기는 쪽을 먼저 알아보는 편이 낫습니다.',
    body: () => [
      sec('duty', '내 장부는 어느 쪽인가', `<form class="f" id="bf" hidden>
<label>하는 일<select name="kind">${BOOK.map((b) => `<option value="${b.limit}">${esc(b.name)}</option>`).join('')}</select></label>
<label>2025년 매출(만 원)<input name="sales" inputmode="numeric" autocomplete="off" maxlength="9" placeholder="예: 12000"></label>
<p class="m">2027년 5월에 신고할 때의 기준입니다.</p>
<p class="out" id="bo" role="status"></p>
</form>
${table('업종별 복식부기 기준', ['업종', '간편장부', '복식부기'], BOOK.map((b) => [esc(b.name), `${won(b.limit)} 미만`, `${won(b.limit)} 이상`]))}
<p>기준은 바로 앞 해의 매출입니다. 2026년에 번 돈을 2027년 5월에 신고할 때는 2025년 매출로 따집니다. 올해 문을 연 가게는 간편장부 대상입니다. 의사, 약사, 변호사, 세무사 같은 전문직은 매출과 상관없이 복식부기입니다.</p>
<p>가게가 둘 이상이거나 업종이 섞여 있으면 계산이 달라집니다. 국세상담센터 <a href="tel:126">126</a>이나 세무사에게 확인하세요.</p>
${src(NTS_BOOK)}`),
      sec('choose', '직접 할 때와 맡길 때', `${table('직접 하기와 맡기기 비교', ['상황', '권하는 쪽', '이유'], [
        ['간편장부, 직원 없음, 거래가 적음', '직접', '날짜, 거래 내용, 받은 돈, 쓴 돈을 적는 장부로 신고할 수 있습니다.'],
        ['간편장부, 직원 있음', '신고만 맡기거나 월 기장', '월급을 줄 때마다 원천세와 명세서 일이 생깁니다.'],
        ['복식부기', '월 기장', '장부 없이 신고하면 신고를 안 한 것으로 보고 가산세를 매깁니다.'],
        ['적자가 났거나 큰 시설비를 씀', '맡기기', '장부가 있어야 적자를 인정받을 수 있습니다.'],
      ])}
<p class="m">권하는 쪽은 법이 아니라 저희 판단입니다.</p>
<p>간편장부 대상자가 장부 없이 신고하면 산출세액의 20%가 가산세로 붙습니다. 그해 새로 문을 열었거나 바로 앞 해 매출이 4,800만 원에 못 미치면 붙지 않습니다. 반대로 간편장부 대상자가 복식부기로 신고하면 산출세액의 20%를 100만 원까지 깎아 줍니다. 기장료와 이 공제액을 견주어 보세요.</p>
${src(NTS_BOOK)}`),
      sec('cost', '월 기장료 말고 1년 총액으로 비교', `<form class="f" id="cf" hidden>
<label>월 기장료(원)<input name="m" inputmode="numeric" autocomplete="off" maxlength="9" placeholder="예: 88000"></label>
<label>1년에 한 번 내는 조정료(원)<input name="y" inputmode="numeric" autocomplete="off" maxlength="9" placeholder="예: 400000"></label>
<label>따로 받는 다른 돈, 1년치(원)<input name="e" inputmode="numeric" autocomplete="off" maxlength="9" placeholder="급여 신고 추가금 등"></label>
<p class="out" id="co" role="status"></p>
</form>
<p>한 세무사 비교 사이트에 전국 세무사 1,324명이 올린 개인사업자 월 기장료는 8만 8천 원이 가운데 값이었습니다. 시작 가격이라 매출, 거래 수, 직원 수에 따라 오릅니다. 종합소득세 신고 때 내는 조정료는 따로 받는 곳이 많습니다.</p>
${src(['찾아줘세무사 기장료 시세(2026-12-27 확인)', 'https://www.findsemusa.com/hub/fee/bookkeeping'])}`),
      sec('ask', '세무사에게 물을 여덟 가지', ol(
        '월 기장료에 부가세 신고가 들어 있나요?',
        '조정료는 얼마이고, 매출이 늘면 어떻게 오르나요?',
        '직원과 알바 급여 신고는 몇 명까지 들어 있나요?',
        '우리 업종 거래처가 있나요?',
        '질문하면 누가, 며칠 안에 답하나요?',
        '신고 전에 낼 세금을 언제 알려 주나요? 적어도 일주일 전인지 물어보세요.',
        '신고를 빠뜨려 가산세가 나오면 누가 내나요?',
        '그만둘 때 장부와 신고 자료를 어떤 파일로 주나요?',
      ) + '<p>다섯째와 여섯째 질문을 가볍게 넘기지 마세요. 세금을 줄일 수 있는 일은 대개 신고 전에 끝납니다.</p>'),
      sec('switch', '세무사를 바꾸는 순서', `${ol(
        '새 세무사를 먼저 정합니다. 부가세 신고 달(1월, 7월)과 5월은 피하면 좋습니다.',
        '지금 세무사에게 장부, 신고서, 급여 자료를 받습니다. 최근 5년 치를 달라고 하세요.',
        '홈택스 ‘세무대리·납세관리’에서 지금 세무대리인을 해임합니다.',
        '새 세무사가 보낸 수임 요청에 동의합니다.',
      )}
<p>더 맡기지 않을 거라면 해임됐는지 화면에서 확인하세요. 메뉴 이름은 홈택스 개편 때 바뀔 수 있습니다.</p>
${src(['홈택스 수임 동의와 해임 안내', 'https://guide.taxmedicenter.com/hometax-agent-consent/'])}`),
      sec('habit', '맡겨도 사장님이 할 일', ul(
        '사업용 통장과 카드를 따로 쓰고, 카드는 홈택스에 사업용으로 등록합니다.',
        '현금으로 산 재료는 현금영수증을 사업자 지출증빙으로 받습니다.',
        '경조사비, 월세 이체처럼 카드에 안 잡히는 지출은 그날 사진으로 남깁니다.',
        '부가세로 낼 돈은 매출이 들어올 때마다 다른 통장에 떼어 둡니다.',
      ) + `<p>간이과세자라면 <a href="${N}/simple-vat/">간이과세자 부가세 계산기</a>로 낼 세금이 있는지 먼저 볼 수 있습니다.</p>`),
    ],
    js: `(function(){var n=function(e){return Number((e.value||'').replace(/[,\\s]/g,''))},w=function(x){return x.toLocaleString('ko-KR')},man=function(x){var e=Math.floor(x/10000),r=x%10000;return (e?w(e)+'억':'')+(r||!e?(e?' ':'')+w(r)+'만':'')+' 원'};
var b=document.getElementById('bf'),bo=document.getElementById('bo'),c=document.getElementById('cf'),co=document.getElementById('co');
function book(){var raw=b.elements.sales.value.trim(),s=n(b.elements.sales),l=Number(b.elements.kind.value);
if(!raw){bo.textContent='';return}if(!isFinite(s)||s<0||s>=1000000){bo.textContent='매출은 만 원 단위 숫자로 넣어 주세요. 1억 2천만 원이면 12000입니다.';return}
bo.textContent=(s>=l?'복식부기 대상입니다.':'간편장부 대상입니다.')+' 이 업종의 기준은 '+man(l)+'이고, 넣은 매출은 '+man(s)+'입니다.'+(s<4800?' 바로 앞 해 매출이 4,800만 원에 못 미치면 장부가 없어도 가산세는 붙지 않습니다.':'')}
function cost(){var m=n(c.elements.m),y=n(c.elements.y),e=n(c.elements.e);if(!c.elements.m.value.trim()){co.textContent='';return}
if(![m,y,e].every(function(x){return isFinite(x)&&x>=0})){co.textContent='금액은 숫자로 넣어 주세요.';return}
var t=m*12+y+e;co.textContent='1년에 '+w(t)+'원, 한 달에 '+w(Math.round(t/12))+'원꼴입니다.'}
[b,c].forEach(function(f){f.hidden=false;f.addEventListener('submit',function(e){e.preventDefault()})});b.addEventListener('input',book);c.addEventListener('input',cost);book();cost()})();`,
  },
  {
    slug: 'problem-staff', name: '빌런 직원 사례와 대응법', group: '직원',
    title: '빌런 직원 사례 6가지와 무단결근·횡령·해고 대응법',
    desc: '3일 일한 직원을 서면 없이 해고했다가 약 5천만 원, 조리 매뉴얼을 들고 사라진 직원은 벌금 500만 원. 실제 판결과 보도로 보는 직원 문제와 무단결근, 횡령, 해고 때 할 일을 정리했습니다.',
    card: '실제 판결과 보도 6건, 그리고 무단결근·횡령·해고 때 할 일.',
    lead: '직원이 잘못했어도 사장님이 순서를 틀리면 돈을 물어 줍니다. 판결과 보도로 확인한 여섯 건을 먼저 보고, 상황별로 할 일을 확인하세요.',
    body: () => [
      sec('cases', '실제로 있었던 여섯 건', `<ol class="cases">
<li><h3>그릇 일곱 개를 깬 직원, 서면 없이 해고했다가 약 5천만 원</h3><p>식당 직원이 연달아 지각하고 이틀 동안 그릇과 컵 일곱 개를 깼습니다. 사장은 3일 치 임금을 보내며 해고를 알렸습니다. 법원은 근무 태도를 따지기 전에 서면으로 알리지 않은 해고라서 무효로 봤고, 1년 넘게 이어진 소송 기간의 임금까지 물게 했습니다. 최저임금보다 적게 준 돈도 따로 물었습니다.</p><p class="do"><b>배울 점</b> 직원이 다섯 명 이상이면 해고 이유와 날짜를 종이에 적어 건네야 합니다.</p>${src(['로톡뉴스 기사(법무법인 마중 게재, 2026-03-25)', 'https://majunglaw.kr/board/press/wp-occupational-injury-press-7279-occupational-injury'])}</li>
<li><h3>조리 매뉴얼만 받고 사라진 직원, 벌금 500만 원</h3><p>면접을 마친 직원에게 미리 익히라고 조리 매뉴얼을 줬는데, 첫날부터 나오지 않고 돌려주지도 않았습니다. 의정부지법은 횡령죄로 벌금 500만 원을 선고했습니다.</p><p class="do"><b>배울 점</b> 매뉴얼은 첫 출근 뒤에 주고, 받았다는 확인과 돌려줄 날짜를 글로 남기세요. 이 사장님은 돌려 달라고 계속 요구했습니다.</p>${src(['경기일보(2026-11-09)', 'https://www.kyeonggi.com/article/20261109580160'])}</li>
<li><h3>“현금으로 하면 깎아 드려요”, 7년 동안 3억 2,700만 원</h3><p>주류매장 직원이 손님에게 할인해 준다며 자기 계좌로 돈을 받았습니다. 모두 752번이었습니다. 판매 대금과 재고를 함께 맡고 있어서 영수증을 꾸미고 재고 조사를 피할 수 있었습니다. 울산지법은 징역 3년을 선고했습니다.</p><p class="do"><b>배울 점</b> 돈을 받는 사람과 재고를 세는 사람을 나누세요. 혼자 일하는 가게라면 한 달에 한 번은 사장님이 직접 세세요.</p>${src(['데일리안(2026-01-28)', 'https://www.dailian.co.kr/news/view/1603433/'])}</li>
<li><h3>음료 두 캔, 벌금 10만 원의 선고유예</h3><p>노래연습장 직원이 2천 원짜리 음료 두 개를 꺼내 마셨습니다. 사장은 근무 태도 문제로 다투다가 CCTV에서 이 장면을 찾아 고소했습니다. 법원은 업무상횡령을 인정하면서도 금액이 작고 뒤늦게나마 갚은 점을 들어 벌금 10만 원의 선고를 미뤘습니다. 고소한 뒤 1심 선고까지 아홉 달이 넘게 걸렸습니다.</p><p class="do"><b>배울 점</b> 이겨도 남는 것이 적습니다. 먹어도 되는 것과 안 되는 것을 첫날 글로 알려 주는 편이 쌉니다.</p>${src(['한국경제(2026-05-31)', 'https://www.hankyung.com/article/202605257432i'])}</li>
<li><h3>음료 세 잔을 고소했다가 사장이 형사입건</h3><p>카페 직원이 1만 2,800원어치 음료를 가져갔다며 고소당했지만, 경찰은 보완수사 끝에 혐의가 없다고 봤습니다. 그사이 노동부가 점검을 나와 직원 49명에게 덜 준 임금 약 300만 원과 근로계약서의 손해배상 조항을 찾아냈고, 점주를 입건했습니다.</p><p class="do"><b>배울 점</b> 직원을 고소하기 전에 우리 가게의 계약서, 수당, 휴게시간부터 맞는지 보세요.</p>${src(['머니투데이(2026-06-08)', 'https://www.mt.co.kr/economy/2026/06/08/2026060810151570555'], ['서울경제', 'https://m.sedaily.com/article/20107943'])}</li>
<li><h3>말로 해고하고 열흘 뒤에 서류를 줬더니 부당해고</h3><p>회사가 말로 해고하고 해고예고수당까지 줬습니다. 열흘이 지나 날짜를 거슬러 적은 서면을 보냈지만, 중앙노동위원회는 잘못이 고쳐지지 않는다고 판단했습니다.</p><p class="do"><b>배울 점</b> 서면은 해고하기 전에 주는 것입니다. 돈을 줬다고 절차가 채워지지 않습니다.</p>${src(['중앙노동위원회 2022부해928 판정 요지', 'https://casenote.kr/%EC%A4%91%EC%95%99%EB%85%B8%EB%8F%99%EC%9C%84%EC%9B%90%ED%9A%8C/2022%EB%B6%80%ED%95%B4928-5b0403'])}</li>
</ol>
<p class="m">1심 판결은 뒤에 바뀔 수 있습니다. 보도에 나온 범위만 적었고, 가게와 사람 이름은 뺐습니다.</p>`),
      sec('five', '직원이 다섯 명인지부터 세세요', `${table('직원 수에 따라 달라지는 것', ['항목', '4명 이하', '5명 이상'], [
        ['근로계약서, 임금명세서', '해야 함', '해야 함'],
        ['주휴일, 휴게시간', '해야 함', '해야 함'],
        ['해고 30일 전 예고', '해야 함', '해야 함'],
        ['해고의 정당한 이유', '의무 아님', '있어야 함'],
        ['산재로 쉬는 기간, 출산휴가 기간과 각각 끝난 뒤 30일', '해고 금지', '해고 금지'],
        ['해고 이유와 날짜를 서면으로', '의무 아님, 그래도 권함', '꼭 해야 효력이 있음'],
        ['노동위원회 부당해고 구제신청', '대상 아님', '대상'],
        ['연장·야간·휴일 가산수당', '의무 아님', '해야 함'],
        ['연차휴가', '의무 아님', '해야 함'],
      ])}
<p>사장님은 빼고 알바는 넣습니다. 최근 한 달 동안 날마다 일한 사람 수를 모두 더해 문을 연 날수로 나눕니다. 사업자등록을 둘로 나눠도 실제로 한 가게처럼 운영하면 합쳐서 셀 수 있습니다. 날마다 인원이 달라 5명 안팎이라면 평균만으로 정하지 말고 <a href="tel:1350">1350</a>에 확인하세요.</p>
<p>주휴일은 1주에 15시간 이상 일하기로 한 직원에게 적용됩니다. 4명 이하라도 계약서에 연차나 가산수당을 주기로 적었다면 지켜야 합니다. 정부는 4명 이하 가게로 적용을 넓히는 방안을 논의하고 있습니다. 2026년 12월 8일 시행된 현재 시행령은 위 표와 같습니다.</p>
${src(LSA, ['근로기준법 시행령 별표 1', law('근로기준법시행령')])}`),
      sec('absent', '말없이 안 나올 때', `${copyBox('abs', '그날 보낼 문자', ABSENT, 6)}
${ol(
        '전화와 문자를 모두 남깁니다. 하루 연락이 없다고 바로 그만둔 것으로 처리하지 마세요.',
        '이틀, 사흘째에도 같은 글을 보내고, 답이 없으면 주소로 내용증명을 보냅니다.',
        '일한 날의 임금은 퇴직한 날부터 14일 안에 모두 줍니다.',
        '가게가 실제로 손해를 봤다면 임금에서 빼지 말고 따로 청구합니다.',
      )}
<p>“말없이 그만두면 월급에서 50만 원을 뺀다”처럼 미리 금액을 정한 약속은 근로기준법이 금지합니다. 그런 계약을 맺은 사장님이 500만 원 이하 벌금을 받을 수 있습니다.</p>
${src(['근로기준법 제20조·제36조·제43조·제114조', law('근로기준법')], ['고용노동부 상담 답변', 'https://www.moel.go.kr/minwon/fastcounsel/fastcounselView.do?inetDcssMngId=202405280408399120027'])}`),
      sec('money', '돈이나 물건이 빌 때', `${ol(
        '포스기 취소 내역, 계좌, 재고, CCTV를 날짜별로 저장합니다. CCTV는 덮어쓰기 전에 옮겨 두세요.',
        '다른 직원 앞에서 추궁하지 말고, 따로 불러 설명을 듣고 적습니다.',
        '갚기로 하면 금액, 날짜, 방법을 본인이 직접 적고 서명하게 합니다. 억지로 쓰게 하면 안 됩니다.',
        '금액이 크거나 부인하면 자료를 들고 경찰이나 변호사와 상의합니다.',
      )}
<p>훔치거나 빼돌린 것이 확인되면 30일 예고 없이 내보낼 수 있는 사유가 됩니다. 의심만으로는 안 됩니다. 5명 이상이면 이때도 서면으로 알려야 합니다.</p>
${src(['근로기준법 시행규칙 별표 1', law('근로기준법시행규칙')])}`),
      sec('fire', '내보내기로 했다면', `${ol(
        '<b>기록을 모읍니다.</b> 지각한 날짜, 주의를 준 날짜, 직원의 답을 적어 둡니다.',
        '<b>고칠 기회를 글로 줍니다.</b> 무엇을 언제까지 고쳐야 하는지 적어서 건넵니다.',
        '<b>그만두는 쪽으로 합의할 수 있는지 먼저 묻습니다.</b> 합의하면 날짜와 조건을 적고 둘 다 서명합니다.',
        '<b>해고한다면 30일 전에 알립니다.</b> 이유와 날짜를 적은 종이를 건네고 받았다는 서명을 받습니다. 30일 전에 못 알리면 30일 치 이상의 통상임금을 줍니다.',
        '<b>14일 안에 정산합니다.</b> 밀린 임금, 주휴수당, 1년 이상 일했다면 퇴직금까지 확인합니다.',
      )}
<p><b>직원 수와 상관없이 해고할 수 없는 때가 있습니다.</b> 일하다 다치거나 병들어 쉬는 기간과 그 뒤 30일, 출산휴가 기간과 그 뒤 30일입니다. 육아휴직 중인 직원도 해고하기 전에 반드시 상담하세요.</p>
<p>일한 지 3개월이 안 된 직원은 30일 예고를 하지 않아도 됩니다. 그래도 5명 이상이면 정당한 이유와 서면은 필요합니다. 수습이라고 마음대로 해고할 수 있는 것은 아닙니다.</p>
<p>해고 전에 고용노동부 상담전화 <a href="tel:1350">1350</a>에 우리 가게 상황을 설명하고 확인하세요. 이미 구제신청이나 진정이 들어왔다면 공인노무사와 상의하는 것이 안전합니다.</p>
${src(['근로기준법 제23조·제26조·제27조·제36조', law('근로기준법')])}`),
      sec('prevent', '뽑는 날 해 두면 싸움이 줍니다', `${ul(
        '근로계약서를 일 시작 전에 쓰고 한 부를 줍니다. 근무시간, 임금, 쉬는 날을 꼭 적습니다.',
        '지각, 결근 때 연락하는 법과 먹어도 되는 것을 한 장에 적어 줍니다.',
        '임금명세서를 다달이 줍니다. 문자나 이메일로 보내도 됩니다.',
        '손님 돈은 가게 계좌와 가게 단말기로만 받는다고 안내문을 붙입니다.',
      )}
<p>계약서는 <a href="${N}/work-contract/">알바 근로계약서 만들기</a>에서 무료로 만들 수 있고, 주휴수당은 <a href="${N}/juhyu-pay/">주휴수당 계산기</a>로 확인할 수 있습니다. 직원별 근무 기록과 급여, 연차를 한 파일로 관리하려면 저희가 파는 <a href="${PAYROLL}" data-sell="payroll">2027 급여대장·연차관리대장 엑셀</a>(13,900원)도 있습니다.</p>`),
    ],
    js: '',
  },
  {
    slug: '2027', name: '2027년 사장님이 챙길 것', group: '날짜와 지원',
    title: '2027년 사장님이 챙길 것: 세금 날짜, 의무 교육, 받을 혜택',
    desc: '해마다 받는 음식점 위생교육부터 2027년 부가세·종합소득세 날짜, 노란우산 소득공제, 두루누리, 상가 관리비 내역 요청까지 작은 가게가 놓치기 쉬운 것을 모았습니다.',
    card: '해마다 12월까지 끝낼 일, 달마다 오는 세금 날짜, 받을 수 있는 혜택.',
    lead: '세금 신고와 교육 날짜, 신청해야 받는 혜택을 모았습니다. 개인사업자를 기준으로 적었습니다.',
    body: () => [
      sec('now', '해마다 12월까지', `<h3>음식점과 카페는 위생교육</h3>
<p>일반음식점, 휴게음식점, 제과점 사장님은 해마다 12월 31일까지 식품위생교육을 받아야 합니다. 이미 영업 중이면 3시간입니다. 안 받으면 과태료가 처음 20만 원, 두 번째 40만 원, 세 번째부터 60만 원입니다. 온라인으로 듣는 곳이 있으니 업종에 맞는 교육기관에서 올해 받았는지부터 확인하세요.</p>
<p>일반음식점은 <a href="https://www.ifoodedu.or.kr/" rel="noopener">한국외식업중앙회 교육</a>, 휴게음식점은 <a href="https://kcraedu.or.kr/user/main" rel="noopener">한국휴게음식업중앙회 교육</a>, 제과점은 <a href="https://bakery.or.kr/certRegister" rel="noopener">대한제과협회 교육</a>입니다. 카카오톡이나 네이버 같은 앱의 국민비서에서 위생교육 알림을 신청하면 2027년부터 해마다 다섯 번 알려 줍니다.</p>
${src(['금천구 위생교육 안내', 'https://www.geumcheon.go.kr/health/contents.do?key=4820'], ['동대문구 교육시간 안내', 'https://www.ddm.go.kr/health/contents.do?key=2239'], ['YTN, 식약처 설명(2026-11-26)', 'https://www.ytn.co.kr/_ln/0103_202611261257127080'])}
<h3>직원이 있으면 원천세 반기납부 신청</h3>
<p>월급에서 뗀 세금을 다달이 내지 않고 여섯 달에 한 번 내는 제도입니다. 신청은 6월과 12월에 받습니다. 직원 수 조건이 있으니 대상이 되는지는 홈택스나 <a href="tel:126">126</a>에서 확인하세요.</p>
${src(['국세청 세무일정', 'https://www.nts.go.kr/nts/ad/taxSchdul/selectList.do?mi=135747'])}`),
      sec('dates', '2027년 세금 날짜', `${table('2027년 개인사업자 세금 날짜', ['날짜', '할 일', '누가'], [
        ['1월 11일(월)', '원천세 신고와 납부', '직원이나 프리랜서에게 돈을 준 곳. 다달이 내는 곳은 매달 10일'],
        ['매달 말일', '전달에 준 프리랜서 외주비 간이지급명세서, 일용직 지급명세서 제출', '외주나 일용직에게 돈을 준 곳. 안 내면 가산세 0.25%'],
        ['1월 25일(월)', '부가세 신고와 납부', '일반과세자는 2026년 7~12월분, 간이과세자는 2026년 한 해분'],
        ['2월 1일(월)', '간이지급명세서(근로소득) 제출', '2026년 하반기에 월급을 준 곳'],
        ['2월 10일(수)', '사업장 현황신고', '학원, 병원처럼 부가세를 안 내는 면세사업자'],
        ['3월 10일(수)', '근로소득 지급명세서 제출', '직원이 있는 곳'],
        ['4월, 10월', '부가세 예정고지 납부', '고지서를 받은 일반과세자'],
        ['5월 31일(월)', '종합소득세 신고와 납부', '개인사업자 모두. 성실신고 대상은 6월 30일'],
        ['7월 12일(월)', '원천세 상반기분', '반기납부 승인을 받은 곳'],
        ['7월 26일(월)', '부가세 신고와 납부', '일반과세자, 1~6월에 세금계산서를 발급한 간이과세자. 1~6월분'],
        ['11월 30일(화)', '종합소득세 중간예납', '고지서를 받은 사장님'],
      ])}
<p>기한이 주말이면 다음 평일로 옮겨 적었습니다. 2026년 12월 27일에 규정을 보고 계산한 날짜이니, 신고 전에 <a href="https://www.nts.go.kr/nts/ad/taxSchdul/selectList.do?mi=135747" rel="noopener">국세청 세무일정</a>에서 한 번 더 확인하세요.</p>
<p><b>프리랜서에게 떼는 세금이 줄어듭니다.</b> 2027년 1월 1일 이후에 주는 돈부터 대부분 3.3%가 아니라 2.2%를 뗍니다. 12월에 일했어도 1월에 주면 2.2%입니다. 의료보건 용역처럼 3.3%로 남는 일도 있으니 <a href="${N}/freelancer-tax/">프리랜서 원천징수 계산기</a>에서 확인하세요.</p>
<p><b>월급 명세서를 다달이 냅니다.</b> 직원 월급의 간이지급명세서를 1월 지급분부터 다달이 냅니다. 1월분은 2월 말까지입니다. 2027년에 준 월급은 예전처럼 반기 기한에 맞춰 내도 안 낸 가산세를 물리지 않지만, 처음부터 다달이 내는 습관을 들이는 편이 낫습니다.</p>
${src(NTS_VAT, ['소득세법 제129조', law('소득세법')], ['국세청 종합소득세 신고납부기한', 'https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?mi=2225&cntntsId=7665'], ['국세청 사업장현황신고', 'https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=7699&mi=2283'], ['국세청 근로소득 지급명세서', 'https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?mi=6583&cntntsId=7802'], ['국세청 일용근로소득 지급명세서', 'https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?mi=40348&cntntsId=238924'], ['국세청 실시간 소득파악', 'https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?mi=40347&cntntsId=238923'], ['국세청 중간예납', 'https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?mi=2237&cntntsId=7674'], NTS_PAY)}`),
      sec('yearly', '해마다 되풀이되는 일', `${ul(
        '<b>건강진단.</b> 음식을 다루는 사장님과 직원은 1년마다 받습니다. 유효기간이 끝나는 날 앞뒤 30일 안에 받으면 됩니다. 달력에 직원별로 적어 두세요.',
        '<b>성희롱 예방교육.</b> 직원이 있으면 해마다 합니다. 직원이 10명 미만이면 교육 자료를 붙이거나 나눠 주는 방법으로 할 수 있습니다. 우리 가게에서 누구에게 알리고 어떻게 처리하는지도 자료에 적으세요.',
        '<b>최저임금.</b> 2027년은 시간당 10,700원입니다. 1월 근무분부터 계약서와 급여를 고치세요. <a href="' + N + '/alba-pay/">알바 인건비 계산기</a>에서 주휴수당까지 더한 한 달 비용을 볼 수 있습니다.',
      )}
${src(['식품위생 분야 종사자의 건강진단 규칙', law('식품위생분야종사자의건강진단규칙')], ['고용노동부 성희롱 예방교육 자료', 'https://www.moel.go.kr/policy/policydata/view.do?bbs_seq=20260301034'], ['정책브리핑 2027년 최저임금', 'https://www.korea.kr/news/policyNewsView.do?newsId=148969730'])}`),
      sec('money', '알면 돈이 되는 것', `<dl>
<div><dt>카드로 받은 매출, 부가세에서 1.3% 빼기</dt><dd>연 매출 10억 원 이하 개인사업자는 카드와 현금영수증 매출의 1.3%를 한 해 1,000만 원까지 부가세에서 뺍니다. 2026년에 끝날 예정이던 우대가 2027년 말까지 늘었습니다. 신고서에서 빠지지 않았는지 보세요.</dd></div>
<div><dt>노란우산, 낸 돈만큼 소득공제</dt><dd>한도는 사업소득 4천만 원 이하 600만 원, 6천만 원 이하 500만 원, 1억 원 이하 400만 원, 1억 원 초과 200만 원입니다. 매출이 아니라 비용을 뺀 소득으로 따집니다. 중간에 깨면 공제받은 돈에 세금이 붙으니 오래 낼 수 있는 금액으로 시작하세요. 지역에 따라 가입 장려금을 주는 곳도 있습니다.</dd></div>
<div><dt>두루누리, 직원 연금보험료 지원</dt><dd>직원이 10명 미만인 곳에서 소득과 재산 요건에 맞고 최근 1년 동안 사업장 가입 이력이 없는 직원을 뽑으면, 신청해서 연금보험료를 지원받습니다. 2027년 1월부터 지원율이 80%에서 60%로 내려갑니다. 대상 직원이 있는데 아직 신청하지 않았다면 미루지 마세요.</dd></div>
<div><dt>음식점 재료비의 의제매입세액공제</dt><dd>일반과세자만 받습니다. 면세로 산 농수산물 값의 일부를 부가세에서 뺍니다. 연 과세표준 4억 원 이하 음식점의 우대율 109분의 9가 2028년 말까지 늘었습니다. 계산서나 카드 전표가 있어야 하니 시장에서 살 때도 챙기세요.</dd></div>
<div><dt>2027년 새 지원</dt><dd>국가건강검진을 받은 소상공인에게 10만 원 안에서 건강돌봄비를 주는 사업과, 창업 5년 미만 청년 소상공인의 휴·폐업 비용을 보장하는 사업이 예산에 들어갔습니다. 신청 방법은 공고가 나와야 알 수 있습니다. <a href="https://www.sbiz24.kr/" rel="noopener">소상공인24</a>를 한 달에 한 번 확인하세요.</dd></div>
</dl>
${src(['헤럴드경제, 카드매출 공제 연장(2026-12-02)', 'https://www.heraldk.com/article/2026120221160414467'], ['조세특례제한법 제86조의3', law('조세특례제한법')], ['국민연금 온에어, 2027년 두루누리', 'https://www.npsonair.kr/advantages/4056'], ['국세상담센터, 간이과세자 의제매입 배제', 'https://call.nts.go.kr/call/qna/selectQnaInfo.do?mi=1329&ctgId=CTG11937'], ['안택스, 국회 통과 세제 정리', 'https://ahntax.kr/archive/news/2'], ['정책브리핑 2027년 소상공인 지원', 'https://www.korea.kr/multi/visualNewsView.do?newsId=148977435'])}`),
      sec('shop', '가게 계약에서 챙길 것', `${ul(
        '<b>계약 갱신은 끝나기 6개월 전부터 1개월 전 사이에 요구합니다.</b> 처음 계약부터 합쳐 10년까지 요구할 수 있습니다. 문자나 내용증명으로 날짜를 남기세요.',
        '<b>월세를 석 달 치만큼 밀리지 마세요.</b> 한 번이라도 밀린 금액이 석 달 치에 이르면 갱신을 거절당할 수 있고, 권리금 보호도 못 받을 수 있습니다.',
        '<b>관리비 내역을 달라고 할 수 있습니다.</b> 2026년 5월 12일 이후 새로 맺거나 갱신한 계약이면 건물주가 내역을 줘야 합니다.',
        '<b>권리금은 계약이 끝나기 6개월 전부터 준비합니다.</b> 그때부터 끝나는 날까지 건물주는 새 임차인에게 권리금을 받는 일을 방해하면 안 됩니다.',
      )}
<p>보증금과 월세가 지역별 기준보다 크면 일부 규정이 적용되지 않습니다. 다툼이 생기면 대한법률구조공단 <a href="tel:132">132</a>에 상담하세요.</p>
${src(['상가건물 임대차보호법', law('상가건물임대차보호법')], ['법무부 관리비 내역 공개', 'https://www.moj.go.kr/bbs/moj/182/606471/artclView.do'])}`),
      sec('client', '외상 거래가 있다면', `<p>거래처가 문을 닫은 뒤에 알면 받을 돈을 놓치기 쉽습니다. 거래하기 전에 홈택스에서 사업자등록 상태를 조회하세요. 거래처가 여럿이면 저희가 만든 <a href="https://bizcheck.suik.me/" data-sell="bizcheck">거래처 지킴이</a>가 휴·폐업과 고용 급감을 이메일로 알려 줍니다. 저희 유료 서비스이고 무료 체험이 있습니다. 요금은 월 2만 9천 원부터로 예정돼 있습니다.</p>`),
    ],
    js: '',
  },
];

const CSS = `
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
[hidden]{display:none!important}
section>div{min-width:0}
section{scroll-margin-top:12px}
h1.a{font-size:clamp(33px,5.4vw,60px);line-height:1.14;letter-spacing:-.045em;max-width:15em;text-wrap:balance}
h3{margin:26px 0 8px;font-size:19px;line-height:1.45;font-weight:750;letter-spacing:-.02em}
section>div>h3:first-child{margin-top:0}
section ul,section ol{margin:0 0 16px;padding-left:1.35em;color:var(--soft);max-width:40em}
section li{padding:5px 0}
section li::marker{color:var(--mute);font-variant-numeric:tabular-nums}
section b{color:var(--ink);font-weight:750}
section .m,.src{color:var(--mute);font-size:15px}
section p.src{margin-top:6px;color:var(--mute);line-height:1.9}
.src a{color:var(--mute);padding:6px 0}
.jump{display:flex;flex-wrap:wrap;gap:0 22px;margin:0 0 28px}
.jump a{padding:10px 0;text-underline-offset:4px}
.jump a:hover{color:var(--accent)}
.tb{overflow-x:auto;margin:0 0 16px;max-width:46em}
table{border-collapse:collapse;width:100%;font-size:16px;line-height:1.55}
th,td{text-align:left;vertical-align:top;padding:12px 14px 12px 0;border-top:1px solid var(--line);color:var(--soft)}
thead th{border-top:0;color:var(--mute);font-size:14px;font-weight:650}
tbody th{color:var(--ink);font-weight:700;min-width:7em}
td{min-width:7.5em}
.f{display:grid;gap:14px;margin:0 0 20px;max-width:40em}
.f label,.copy label{display:block;font-weight:700}
.f input,.f select{display:block;width:100%;min-width:0;min-height:52px;margin-top:6px;padding:10px 14px;font:inherit;color:var(--ink);background:#16161f;border:1px solid #6d6a7a;border-radius:12px}
.f select{appearance:none;-webkit-appearance:none;padding-right:44px;background-image:linear-gradient(45deg,transparent 50%,#cfcdd6 50%),linear-gradient(135deg,#cfcdd6 50%,transparent 50%);background-position:calc(100% - 23px) 50%,calc(100% - 17px) 50%;background-size:6px 6px;background-repeat:no-repeat}
.f input::placeholder{color:var(--mute);opacity:1}

.f .out{margin:0;color:var(--ink);font-weight:700;min-height:1.7em}
.f #wm{min-height:0}
.copy{margin:0 0 18px;max-width:40em}
.copy textarea{display:block;width:100%;margin:6px 0 12px;padding:16px;font:inherit;font-size:16px;line-height:1.65;color:var(--ink);background:#16161f;border:1px solid var(--line);border-radius:12px;resize:vertical;field-sizing:content}
.btn{min-height:50px;padding:10px 22px;font:inherit;font-weight:800;color:#0b0b10;background:var(--accent);border:0;border-radius:12px;cursor:pointer}
.btn:active{transform:scale(.98)}
.ok{margin-left:14px;color:var(--soft)}
section ol.cases{list-style:none;padding:0}
.cases>li{padding:24px 0;border-top:1px solid var(--line)}
.cases>li:first-child{border-top:0;padding-top:0}
.cases h3{margin-top:0}
.cases .do{color:var(--ink)}
.cases .do b{color:var(--accent);margin-right:6px}
.guides{list-style:none;margin:0;padding:0}
.guides li{border-top:1px solid var(--line)}
.guides a{display:grid;gap:4px;padding:24px 0;text-decoration:none}
.guides small{color:var(--mute);font-size:15px}
.guides b{font-size:clamp(23px,3vw,34px);line-height:1.25;letter-spacing:-.035em;font-weight:850}
.guides span{color:var(--soft)}
.guides a:hover b{color:var(--accent)}
.next{list-style:none;padding:0!important}
.next a{display:inline-block;padding:10px 0}
footer a{padding:14px 0}
@media(max-width:400px){table{font-size:14.5px}th,td{padding-right:9px}tbody th{min-width:4.6em}td{min-width:0}}
@media(min-width:620px){.f{grid-template-columns:1fr 1fr}.f .out{grid-column:1/-1}}
@media(min-width:900px){section>h2{position:sticky;top:24px;align-self:start}.guides a{grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:4px 40px}.guides small{grid-row:1/3;padding-top:9px}}
@media print{:root{--bg:#fff;--ink:#000;--soft:#222;--mute:#444;--line:#bbb;--accent:#000}.jump,.top,footer,.f,.btn{display:none!important}body{font-size:11pt}section{padding:12px 0}.copy textarea{background:#fff}}`;

function shell({ url, title, desc, name, body, js = '', crumbs, type }) {
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': type, '@id': url, url, [type === 'Article' ? 'headline' : 'name']: name, description: desc, inLanguage: 'ko', datePublished: '2026-12-27', dateModified: UPDATED, isPartOf: { '@id': 'https://suik.me/#site' },
      ...(type === 'Article' ? { author: { '@type': 'Organization', name: 'suik.me', url: 'https://suik.me/about/' }, image: 'https://suik.me/og.jpg' } : { mainEntity: { '@type': 'ItemList', itemListElement: PAGES.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: `${BASE}${p.slug}/` })) } }) },
    { '@type': 'BreadcrumbList', itemListElement: crumbs.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: u })) },
  ] };
  return `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="format-detection" content="telephone=no">
<title>${esc(title)} | suik.me</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="${type === 'Article' ? 'article' : 'website'}">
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
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","${GA_ID}",{content_group:"suik_sajang"});</script>
<style>${PAGE_CSS}${CSS}</style>
</head>
<body>
<header class="wrap top"><a href="/">suik.me</a></header>
<main class="wrap">
${body}
</main>
<footer><div class="wrap"><span>© 2026 suik.me</span><a href="/">처음으로</a><a href="/sajang/">사장님 가이드</a><a href="/tools/">도구 찾기</a><a href="/phone-numbers/">쓸모 있는 전화번호</a><a href="/about/">소개와 운영 원칙</a><a href="/updates/">업데이트 기록</a></div></footer>
<script>
// 넣은 값은 통계로 보내지 않는다. 우리 제품 링크를 누른 횟수만 센다
document.addEventListener('click',function(e){var a=e.target.closest('a[data-sell]');if(a)gtag('event','sajang_product',{product:a.dataset.sell})});
${js}
</script>
</body>
</html>
`;
}

const basis = `<section id="basis"><h2>읽기 전에</h2><div>
<p>법령, 국세청과 정부 안내, 판결 보도에서 확인한 내용을 풀어 썼습니다. 가게마다 사정이 달라서 세무·법률 상담을 대신하지는 못합니다. 큰돈이 걸린 결정은 세무사나 노무사, 변호사에게 확인하세요.</p>
<p>틀린 곳을 찾으면 <a href="mailto:suik79@gmail.com">suik79@gmail.com</a>으로 알려 주세요. 마지막 확인일: <time datetime="${UPDATED}">${ko(UPDATED)}</time></p>
</div></section>`;

export function sajangPage(p) {
  const url = `${BASE}${p.slug}/`;
  const parts = p.body();
  const jump = parts.map((s) => s.match(/^<section id="([^"]+)"><h2>(.*?)<\/h2>/)).map(([, i, h]) => `<a href="#${i}">${h}</a>`).join('');
  return shell({ url, title: p.title, desc: p.desc, name: p.name, type: 'Article', crumbs: [['suik.me', 'https://suik.me/'], ['사장님 가이드', BASE], [p.name, url]],
    js: (parts.some((s) => s.includes('data-copy')) ? COPY_JS + '\n' : '') + p.js,
    body: `<h1 class="a">${esc(p.name)}</h1>
<p class="lead">${esc(p.lead)}</p>
<nav class="jump" aria-label="이 글의 차례">${jump}</nav>

${parts.join('\n\n')}

${sec('more', '이어서 볼 글', `<ul class="next">${PAGES.filter((q) => q !== p).map((q) => `<li><a href="/sajang/${q.slug}/">${esc(q.name)}</a></li>`).join('')}</ul>`)}

${basis}` });
}

export function sajangHub() {
  return shell({ url: BASE, title: '사장님 가이드: 마케팅, 세무, 직원, 2027년 챙길 것', name: '사장님 가이드', type: 'CollectionPage',
    desc: '작은 가게 사장님이 챙겨야 할 일을 모았습니다. 마케팅 업체에 보낼 요청 글, 세무 기장 선택법, 직원 문제 사례와 대응, 2027년 세금 날짜와 받을 혜택.',
    crumbs: [['suik.me', 'https://suik.me/'], ['사장님 가이드', BASE]],
    body: `<h1>사장님 가이드</h1>
<p class="lead">광고 맡기기, 세금, 직원, 가게 계약까지 작은 가게에서 자주 부딪히는 일을 모았습니다. 업체에 그대로 보낼 글과 비용 계산도 있습니다.</p>
<ul class="guides">
${PAGES.map((p) => `<li><a href="/sajang/${p.slug}/"><small>${esc(p.group)}</small><b>${esc(p.name)}</b><span>${esc(p.card)}</span></a></li>`).join('\n')}
</ul>

<section id="today"><h2>잊기 쉬운 날짜</h2><div>
<p>음식점과 카페 사장님은 해마다 <b>12월 31일</b>까지 식품위생교육을 받아야 합니다. 안 받으면 처음에도 과태료 20만 원입니다. <a href="/sajang/2027/#now">교육기관과 그 밖에 12월에 할 일</a></p>
</div></section>

<section id="tools"><h2>바로 쓰는 계산기</h2><div>
<dl>
${[
    ['/alba-pay/', '알바 인건비', '시급과 근무시간을 넣으면 주휴수당과 보험료를 더한 한 달 비용이 나옵니다.'],
    ['/work-contract/', '알바 근로계약서', '법정 기준을 점검한 계약서를 PDF로 만듭니다.'],
    ['/juhyu-pay/', '주휴수당', '한 주와 한 달 주휴수당을 계산합니다.'],
    ['/severance/', '퇴직금', '입사일과 퇴사일, 월급으로 예상 금액을 봅니다.'],
    ['/simple-vat/', '간이과세자 부가세', '낼 세금이 있는지, 있으면 얼마인지 봅니다.'],
    ['/freelancer-tax/', '외주비 원천징수', '프리랜서에게 줄 돈에서 떼는 세금을 계산합니다.'],
  ].map(([u, a, b]) => `<div><dt><a href="${N}${u}">${a}</a></dt><dd>${b}</dd></div>`).join('\n')}
</dl>
</div></section>

<section id="ours"><h2>저희가 파는 것</h2><div>
<dl>
<div><dt><a href="${PAYROLL}" data-sell="payroll">2027 급여대장·연차관리대장 엑셀</a></dt><dd>근무 기록을 넣으면 주휴수당, 4대보험, 남은 연차를 직원별로 계산합니다. 두 파일 묶음 13,900원이고 결제는 판매 화면에서 합니다.</dd></div>
<div><dt><a href="https://bizcheck.suik.me/" data-sell="bizcheck">거래처 지킴이</a></dt><dd>거래처의 휴·폐업과 고용 급감을 이메일로 알려 줍니다. 월 2만 9천 원부터로 예정된 유료 서비스이고 무료 체험이 있습니다.</dd></div>
</dl>
</div></section>

${basis}` });
}
