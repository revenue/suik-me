// suik.me 본문 페이지(소개·안내 글·정책). scripts/build.mjs 가 .out/suik.me/<path>/index.html 로 만든다.
// 2026-12-20: AdSense "가치가 별로 없는 콘텐츠" 반려 대응 + SEO·GEO(생성형 검색) 보강으로 추가.
// /about, /contact, /privacy 는 예전 블로그 주소라 mac.suik.me 로 301 되므로 /info/ 아래에 둔다.

export const SITE = 'https://suik.me';
export const UPDATED = '2026-12-20';
export const AUTHOR = { name: 'suik', url: `${SITE}/info/about/` };
export const EMAIL = 'suik79@gmail.com'; // 앱 개인정보처리방침에 이미 공개된 문의 주소

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** 안내 글. body는 HTML, faq는 [질문, 답] (FAQPage 구조화 데이터와 본문 FAQ 둘 다에 쓰인다) */
export const GUIDES = [
  {
    slug: 'yutnori-rules',
    title: '윷놀이 규칙 총정리: 도개걸윷모, 말판, 지름길, 업기와 잡기',
    short: '윷놀이 규칙 총정리',
    description: '윷놀이를 처음 하거나 오랜만에 하는 사람을 위한 규칙 정리. 도·개·걸·윷·모 읽는 법, 29칸 말판과 지름길, 업기·잡기·한 번 더, 집마다 다른 빽도·낙 규칙까지.',
    related: ['gamtori.suik.me'],
    body: `
<p>윷놀이는 윷가락 네 개를 던져 나온 결과만큼 말을 움직여, 자기 말 네 개를 먼저 모두 말판 밖으로 내보내는 편이 이기는 놀이입니다. 규칙은 단순하지만 지름길과 잡기 덕분에 마지막 한 번까지 승부가 뒤집힙니다. 명절에 오랜만에 윷을 잡았을 때 헷갈리기 쉬운 부분을 순서대로 정리했습니다.</p>

<h2>1. 윷 결과 읽는 법</h2>
<p>윷가락은 한쪽이 둥글고 한쪽이 평평합니다. 던진 뒤 <b>평평한 면이 위로 온 가락의 수</b>로 결과를 읽습니다.</p>
<table>
<thead><tr><th>결과</th><th>평평한 면</th><th>이동</th><th>비고</th></tr></thead>
<tbody>
<tr><td>도</td><td>1개</td><td>1칸</td><td>돼지</td></tr>
<tr><td>개</td><td>2개</td><td>2칸</td><td>개</td></tr>
<tr><td>걸</td><td>3개</td><td>3칸</td><td>양</td></tr>
<tr><td>윷</td><td>4개</td><td>4칸</td><td>소, 한 번 더 던짐</td></tr>
<tr><td>모</td><td>0개 (모두 둥근 면)</td><td>5칸</td><td>말, 한 번 더 던짐</td></tr>
</tbody>
</table>
<p>윷이나 모가 나오면 한 번 더 던지고, 나온 결과를 모두 모아 두었다가 원하는 순서와 말에 나누어 씁니다. 예를 들어 모, 윷, 개가 나왔다면 한 말에 9칸을 몰아 쓸 수도 있고, 세 말에 5·4·2칸씩 나눌 수도 있습니다.</p>

<h2>2. 말판과 지름길</h2>
<p>말판은 바깥 네모 둘레 20칸과 가운데를 가로지르는 두 대각선 위 9칸, 모두 29칸(밭)으로 이루어져 있습니다. 말은 출발점에서 시계 반대 방향으로 둘레를 돕니다.</p>
<ul>
<li><b>모서리에 정확히 멈추면</b> 다음 차례에 대각선 지름길로 꺾어 들어갈 수 있습니다. 지나치기만 하면 꺾을 수 없습니다.</li>
<li><b>한가운데(방)에 멈추면</b> 출발점 쪽으로 곧장 내려가는 가장 짧은 길을 탈 수 있습니다.</li>
<li>출발점을 지나쳐 나가야 말 하나가 들어온 것(났다)으로 칩니다. 출발점에 딱 멈추는 것은 아직 들어오지 않은 것으로 보는 규칙이 많습니다.</li>
</ul>

<h2>3. 업기와 잡기</h2>
<ul>
<li><b>업기</b>: 내 말이 내 다른 말이 있는 칸에 멈추면 둘을 겹쳐 함께 움직입니다. 한 번에 여러 말을 옮길 수 있지만, 잡히면 업힌 말이 모두 출발점으로 돌아갑니다.</li>
<li><b>잡기</b>: 상대 말이 있는 칸에 정확히 멈추면 그 말(업힌 말 전부)을 출발점으로 돌려보내고, 한 번 더 던집니다.</li>
</ul>

<h2>4. 집마다 다른 규칙</h2>
<p>윷놀이는 지역과 집안마다 덧붙이는 규칙이 다릅니다. 시작하기 전에 어떤 규칙으로 할지 정해 두면 다툼이 줄어듭니다.</p>
<ul>
<li><b>빽도</b>: 윷가락 하나에 표시를 해 두고, 그 가락만 평평한 면이 나온 도를 빽도라 해서 한 칸 뒤로 갑니다.</li>
<li><b>낙</b>: 윷가락이 정해진 자리(멍석이나 담요) 밖으로 떨어지면 그 던지기는 무효로 합니다.</li>
<li><b>윷·모 뒤의 낙</b>: 한 번 더 던져 낙이 나와도, 앞서 나온 윷·모는 그대로 쓰는 경우가 많습니다.</li>
</ul>

<h2>5. 이기는 요령</h2>
<ul>
<li>결과가 여러 개 모였다면 <b>모서리나 방에 정확히 멈추는 조합</b>부터 찾으세요. 지름길 하나가 대여섯 칸을 아껴 줍니다.</li>
<li>상대 말 바로 뒤 1~3칸은 다음 차례에 잡히기 쉬운 자리입니다. 업어서 한꺼번에 움직일 때는 특히 조심합니다.</li>
<li>앞서 있을 때는 말을 업어 빨리 내보내고, 뒤처졌을 때는 말을 흩어 두어 잡을 기회를 늘립니다.</li>
</ul>

<h2>온라인으로 해 보기</h2>
<p>윷과 말판이 없어도 <a href="https://gamtori.suik.me/">겜토리</a>에서 전통 규칙 윷놀이를 바로 할 수 있습니다. 혼자서는 AI와, 둘이서는 한 기기를 번갈아 쓰며 겨룹니다. 가입이나 설치는 필요 없습니다.</p>
`,
    faq: [
      ['윷과 모 중 어느 쪽이 더 많이 가나요?', '모가 5칸으로 가장 많이 갑니다. 윷은 4칸입니다. 둘 다 나오면 한 번 더 던집니다.'],
      ['모서리를 지나치기만 해도 지름길로 갈 수 있나요?', '아닙니다. 모서리나 가운데 칸에 정확히 멈췄을 때만 다음 차례에 지름길로 꺾을 수 있습니다.'],
      ['상대 말을 잡으면 어떻게 되나요?', '잡힌 말은 업힌 말까지 모두 출발점으로 돌아가고, 잡은 쪽은 한 번 더 던집니다.'],
      ['빽도는 공식 규칙인가요?', '전통적으로 널리 쓰이지만 모든 지역의 공통 규칙은 아닙니다. 시작 전에 쓸지 말지 정하는 것이 좋습니다.'],
    ],
  },
  {
    slug: 'one-stroke-puzzle',
    title: '한붓그리기 퍼즐 푸는 법: 홀수점 규칙과 칸 퍼즐 공략',
    short: '한붓그리기 퍼즐 푸는 법',
    description: '선 그림 한붓그리기가 가능한지 판별하는 홀수점 규칙과, 모든 칸을 한 번씩 지나는 칸형 한붓그리기 퍼즐을 막힘없이 푸는 요령을 예시와 함께 정리했습니다.',
    related: ['colorstroke.suik.me', 'oneline.suik.me'],
    body: `
<p>한붓그리기는 펜을 떼지 않고, 같은 길을 두 번 지나지 않고 그림을 완성하는 놀이입니다. 크게 두 종류가 있습니다. 하나는 <b>선 그림의 모든 선</b>을 한 번씩 지나는 고전적인 한붓그리기, 다른 하나는 격자 위 <b>모든 칸</b>을 한 번씩 지나는 칸형 퍼즐입니다. 둘은 비슷해 보여도 푸는 법이 다릅니다.</p>

<h2>1. 선 그림: 홀수점 개수만 세면 된다</h2>
<p>선들이 만나는 점마다 그 점에 붙은 선의 개수를 셉니다. 개수가 홀수인 점을 <b>홀수점</b>이라 합니다. 선이 모두 이어져 있을 때 다음이 성립합니다.</p>
<ul>
<li>홀수점이 <b>0개</b>면 한붓그리기가 가능하고, 어느 점에서 시작해도 시작점으로 돌아와 끝납니다.</li>
<li>홀수점이 <b>2개</b>면 가능하지만, 반드시 한 홀수점에서 시작해 다른 홀수점에서 끝나야 합니다.</li>
<li>홀수점이 <b>4개 이상</b>이면 어떻게 해도 한 번에 그릴 수 없습니다.</li>
</ul>
<p>이 규칙은 18세기 수학자 오일러가 쾨니히스베르크의 일곱 다리 문제를 풀며 밝혔습니다. 그 다리 지도는 홀수점이 4개라 한 번에 건널 수 없었습니다. 봉투 모양(집 모양) 그림은 홀수점이 아래 두 꼭짓점 2개뿐이라, 아래 꼭짓점 하나에서 시작하면 그릴 수 있습니다.</p>

<h2>2. 칸 퍼즐: 막다른 칸부터 본다</h2>
<p>모든 칸을 한 번씩 지나는 칸형 퍼즐은 간단한 판별 공식이 없어서, 강제로 정해지는 부분부터 채워 나가는 것이 요령입니다.</p>
<ul>
<li><b>이웃이 하나뿐인 칸</b>은 반드시 선의 시작이나 끝입니다. 그런 칸이 시작 칸 말고 또 있으면 그곳이 끝점입니다.</li>
<li><b>이웃이 둘뿐인 칸</b>(모서리, 좁은 통로)은 들어오는 길과 나가는 길이 정해져 있습니다. 이런 칸의 선을 먼저 그어 두면 나머지가 쉽게 풀립니다.</li>
<li><b>판을 둘로 가르는 수</b>는 피하세요. 지금 선이 판을 두 덩어리로 나누면 한쪽을 지나는 순간 다른 쪽으로 돌아올 수 없습니다.</li>
<li><b>체스판 색칠</b>: 칸을 체스판처럼 두 색으로 칠하면 선은 매번 색을 바꿔 가며 지납니다. 두 색의 칸 수가 하나 차이 나면 시작과 끝 모두 많은 쪽 색이어야 하고, 두 개 이상 차이 나면 풀 수 없는 판입니다.</li>
</ul>

<h2>3. 색과 문이 있는 변형</h2>
<p><a href="https://colorstroke.suik.me/">Color Stroke</a>처럼 물감 칸을 밟으면 선 색이 바뀌고 같은 색일 때만 문을 지나는 퍼즐에서는, 문 앞에서부터 <b>거꾸로</b> 생각하는 것이 빠릅니다. "이 문을 지나려면 직전에 어느 물감을 밟아야 하는가"를 먼저 정하고, 그 물감까지 가는 길을 찾습니다.</p>
<p><a href="https://oneline.suik.me/">한붓그리기</a>의 Bend Line은 꺾임 표시에서 반드시 꺾고 막대 표시에서는 곧게 가야 하고, Room Run은 방에 들어가면 그 방을 다 채워야 나올 수 있습니다. 두 퍼즐 모두 표시가 있는 칸이 이웃 둘뿐인 칸처럼 길을 정해 주므로, 표시 칸 주변부터 선을 확정해 나가면 됩니다.</p>

<h2>4. 막혔을 때</h2>
<ul>
<li>마지막으로 확실했던 지점까지 되돌아가 다른 방향을 시도합니다. 처음부터 다시 그리는 것보다 빠릅니다.</li>
<li>끝점이 어디일지 먼저 정해 두고, 끝점 쪽에서 거꾸로 몇 칸을 이어 보면 답이 보일 때가 많습니다.</li>
</ul>
`,
    faq: [
      ['어떤 그림이 한붓그리기가 되는지 바로 아는 방법이 있나요?', '선이 모두 이어져 있다면, 선이 홀수 개 모이는 점(홀수점)이 0개나 2개일 때만 가능합니다. 2개면 그중 한 점에서 시작해야 합니다.'],
      ['칸을 모두 지나는 퍼즐에도 같은 규칙이 통하나요?', '아닙니다. 칸형 퍼즐은 간단한 판별 공식이 없어 막다른 칸과 통로 칸처럼 길이 강제되는 곳부터 채워 나가는 방식으로 풉니다.'],
      ['체스판 색칠은 어떻게 쓰나요?', '칸을 두 색으로 번갈아 칠하고 각 색의 칸 수를 셉니다. 하나 차이면 시작과 끝 모두 많은 색 칸이어야 하고, 둘 이상 차이면 풀 수 없습니다.'],
    ],
  },
  {
    slug: 'korean-age',
    title: '만 나이 계산법: 생일 전후 계산, 연 나이와의 차이, 예외',
    short: '만 나이 계산법',
    description: '2023년 6월 28일부터 법적 나이 기준이 된 만 나이를 계산하는 방법. 생일 전후 계산 공식과 예시, 연 나이·세는 나이와의 차이, 연 나이를 쓰는 예외, 2월 29일생까지.',
    related: ['nalsem.suik.me'],
    body: `
<p>2023년 6월 28일부터 개정된 민법과 행정기본법이 시행되면서, 법령·계약·공문서에서 나이는 특별한 규정이 없는 한 <b>만 나이</b>로 셉니다. 만 나이는 태어난 날을 0살로 두고 생일이 지날 때마다 한 살씩 더하는 방식입니다.</p>

<h2>1. 계산 공식</h2>
<ol>
<li>올해 연도에서 태어난 연도를 뺍니다.</li>
<li>올해 생일이 이미 지났거나 오늘이 생일이면 그 값이 만 나이입니다.</li>
<li>올해 생일이 아직 오지 않았다면 1을 뺍니다.</li>
</ol>
<p><b>예시</b>: 2000년 8월 15일생의 나이를 2026년 12월 20일 기준으로 계산하면 2026 − 2000 = 26이고, 생일(8월 15일)이 지났으므로 만 26세입니다. 같은 사람이 2026년 3월 1일에는 생일 전이므로 만 25세입니다.</p>

<h2>2. 세 가지 나이 비교</h2>
<table>
<thead><tr><th>나이</th><th>계산</th><th>2000년 8월 15일생, 2026년 3월 1일 기준</th></tr></thead>
<tbody>
<tr><td>만 나이</td><td>연도 차이, 생일 전이면 −1</td><td>25세</td></tr>
<tr><td>연 나이</td><td>올해 연도 − 출생 연도</td><td>26세</td></tr>
<tr><td>세는 나이</td><td>연 나이 + 1 (태어나자마자 1살)</td><td>27세</td></tr>
</tbody>
</table>

<h2>3. 아직 연 나이를 쓰는 경우</h2>
<p>만 나이 통일 뒤에도 일부 법은 따로 정한 기준을 그대로 씁니다. 대표적으로 청소년보호법의 술·담배 구매 제한과 병역법의 병역 의무 기준은 생일이 아니라 <b>연도</b>를 기준으로 합니다. 그래서 같은 해에 태어난 사람은 생일과 관계없이 같은 해 1월 1일부터 같은 기준을 적용받습니다. 학교 입학 연령처럼 다른 법에 따로 정해진 기준도 있으니, 중요한 판단은 해당 법령이나 기관 안내를 확인하세요.</p>

<h2>4. 2월 29일생은 언제 나이를 먹나요</h2>
<p>윤년이 아닌 해에는 2월 29일이 없으므로, 2월 28일이 끝나는 때(3월 1일 0시)에 한 살을 더한 것으로 봅니다.</p>

<h2>5. 바로 계산하기</h2>
<p><a href="https://nalsem.suik.me/">날셈</a>에서 생년월일로 만 나이를 바로 계산할 수 있습니다. D-day와 음력 변환 같은 날짜 계산도 함께 있고, 입력한 값은 브라우저 밖으로 나가지 않습니다.</p>
`,
    faq: [
      ['만 나이는 언제부터 공식 기준인가요?', '2023년 6월 28일 개정 민법·행정기본법 시행부터입니다. 법령·계약·공문서의 나이는 다른 규정이 없으면 만 나이로 봅니다.'],
      ['만 나이를 가장 쉽게 계산하는 방법은?', '올해 연도에서 출생 연도를 빼고, 올해 생일이 아직 안 지났으면 1을 더 뺍니다.'],
      ['술·담배는 만 나이 기준인가요?', '아닙니다. 청소년보호법은 연도 기준(연 나이)을 써서, 19세가 되는 해의 1월 1일부터 구매할 수 있습니다.'],
      ['2월 29일생은 평년에 언제 한 살을 더하나요?', '2월 28일이 끝나는 때, 즉 3월 1일 0시에 한 살을 더한 것으로 봅니다.'],
    ],
  },
  {
    slug: 'business-status-check',
    title: '거래처 휴업·폐업 확인 방법: 국세청 사업자 상태조회와 미수금 관리',
    short: '거래처 휴·폐업 확인 방법',
    description: '사업자등록번호로 거래처가 계속사업자인지 휴업·폐업했는지 확인하는 방법. 홈택스 조회, 공공데이터 상태조회 API, 국민연금 가입자 추이로 이상 신호를 먼저 보는 법.',
    related: ['bizcheck.suik.me'],
    body: `
<p>외상 거래가 있는 거래처가 조용히 휴업하거나 폐업하면, 알아챘을 때는 이미 미수금을 받기 어려운 경우가 많습니다. 거래처 상태는 사업자등록번호만 있으면 누구나 무료로 확인할 수 있습니다. 확인하는 방법과, 폐업 전에 나타나는 신호를 보는 방법을 정리했습니다.</p>

<h2>1. 홈택스에서 한 곳씩 조회</h2>
<p>국세청 홈택스의 사업자등록 상태조회 메뉴에 사업자등록번호 10자리를 넣으면, 로그인 없이 그 사업자의 현재 상태를 볼 수 있습니다. 결과는 보통 다음 셋 중 하나입니다.</p>
<ul>
<li><b>계속사업자</b>: 정상적으로 사업 중입니다. 과세유형(일반·간이·면세)도 함께 나옵니다.</li>
<li><b>휴업자</b>: 휴업 신고를 한 상태입니다. 거래 재개 시점과 미수금 일정을 바로 확인하세요.</li>
<li><b>폐업자</b>: 폐업일이 함께 표시됩니다. 남은 채권이 있다면 지체 없이 회수 절차를 검토해야 합니다.</li>
</ul>

<h2>2. 거래처가 많다면 공공데이터 API</h2>
<p>공공데이터포털에는 국세청의 사업자등록정보 진위확인 및 상태조회 서비스가 공개되어 있습니다. 활용 신청을 하면 인증키를 받아 한 번에 여러 사업자번호의 상태를 조회할 수 있어, 거래처 목록 전체를 정기적으로 점검하는 데 씁니다.</p>

<h2>3. 폐업 전에 보이는 신호: 고용 급감</h2>
<p>휴·폐업 신고는 이미 일이 벌어진 뒤의 기록입니다. 그보다 먼저 볼 수 있는 신호가 직원 수 변화입니다. 국민연금공단이 공개하는 가입 사업장 데이터에는 사업장별 국민연금 가입자 수와 매달 새로 가입하거나 빠진 인원이 나옵니다. 몇 달 사이 가입자가 크게 줄었다면 거래 조건이나 결제 기한을 다시 살펴볼 만한 신호입니다. 다만 업종 특성이나 계절에 따른 변동일 수도 있으니 한 번의 변화만으로 판단하지는 마세요.</p>

<h2>4. 점검 주기와 기록</h2>
<ul>
<li>외상 잔액이 큰 거래처는 적어도 매주, 전체 목록은 매달 한 번 점검합니다.</li>
<li>조회한 날짜와 결과를 남겨 두면 나중에 채권 회수나 세무 처리에서 근거가 됩니다.</li>
<li>폐업한 거래처에 세금계산서를 발행하지 않도록 발행 전에 상태를 한 번 더 확인합니다.</li>
</ul>

<h2>자동으로 점검하기</h2>
<p><a href="https://bizcheck.suik.me/">거래처 지킴이</a>는 거래처 사업자번호 목록을 받아 매일 아침 국세청 상태조회로 휴·폐업을, 매월 국민연금 가입자 추이로 고용 급감을 점검하고 달라진 곳만 이메일로 알려 줍니다.</p>
`,
    faq: [
      ['거래처 휴·폐업 여부는 누구나 조회할 수 있나요?', '네. 사업자등록번호만 있으면 국세청 홈택스의 사업자등록 상태조회에서 로그인 없이 확인할 수 있습니다.'],
      ['조회 결과에는 무엇이 나오나요?', '계속사업자, 휴업자, 폐업자 중 하나와 과세유형이 나오고, 폐업자라면 폐업일도 함께 나옵니다.'],
      ['거래처가 많으면 어떻게 한꺼번에 확인하나요?', '공공데이터포털의 국세청 사업자등록정보 상태조회 API를 쓰면 여러 사업자번호를 한 번에 조회할 수 있습니다.'],
      ['폐업 전에 알 수 있는 방법이 있나요?', '국민연금 가입 사업장 데이터의 가입자 수 추이를 보면 직원이 크게 줄어드는 신호를 미리 볼 수 있습니다.'],
    ],
  },
];

/** 사이트 정보 페이지 */
export const INFO = [
  {
    slug: 'about',
    title: 'suik.me 소개',
    description: 'suik.me는 혼자 만드는 웹 게임과 생활 도구 모음입니다. 무엇을 왜 만드는지, 어떤 원칙으로 만드는지 소개합니다.',
    body: `
<p>suik.me는 개인 개발자 suik이 만드는 웹 게임과 생활 도구를 모아 둔 곳입니다. 서브도메인마다 하나씩, 주소만 열면 가입이나 설치 없이 바로 쓰고 플레이할 수 있게 만듭니다.</p>

<h2>무엇을 만드나요</h2>
<ul>
<li><b>함께 하는 미니 게임</b>: 가족과 친구가 한 기기로 둘러앉아 할 수 있는 <a href="https://gamtori.suik.me/">윷놀이·주사위 보드게임</a>, 혼자 천천히 푸는 <a href="https://colorstroke.suik.me/">색 한붓그리기</a>·<a href="https://oneline.suik.me/">한붓 논리 퍼즐</a>·<a href="https://gridfit.suik.me/">블록 퍼즐</a>, 손맛으로 즐기는 <a href="https://rustshine.suik.me/">녹 벗기기 게임</a>.</li>
<li><b>생활 도구</b>: 만 나이·D-day·음력 변환·연말정산을 계산하는 <a href="https://nalsem.suik.me/">날셈</a>.</li>
<li><b>작은 사업자를 위한 도구</b>: 거래처 휴·폐업과 고용 급감을 알려 주는 <a href="https://bizcheck.suik.me/">거래처 지킴이</a>.</li>
<li><b>글</b>: Mac과 터미널 사용법을 정리한 <a href="https://mac.suik.me/">Tested on Mac</a>, 그리고 이 사이트의 <a href="/guide/">안내 글</a>.</li>
</ul>

<h2>만드는 원칙</h2>
<ul>
<li><b>바로 열린다</b>: 회원가입, 앱 설치, 긴 로딩 없이 링크 하나로 시작합니다.</li>
<li><b>내 기기에 남는다</b>: 게임 진행 상황과 계산기 입력값은 브라우저에만 저장하고 서버로 보내지 않습니다.</li>
<li><b>작고 단단하게</b>: 기능을 늘리기보다 한 가지를 끝까지 다듬습니다.</li>
<li><b>무료로</b>: 모든 게임과 도구는 무료입니다. 운영비는 광고로 충당합니다.</li>
</ul>

<h2>연락하기</h2>
<p>버그 제보, 제안, 협업 문의는 <a href="/info/contact/">문의 페이지</a>를 참고하세요.</p>
`,
  },
  {
    slug: 'contact',
    title: '문의',
    description: 'suik.me 게임과 도구에 대한 버그 제보, 기능 제안, 협업 문의 방법.',
    body: `
<p>suik.me의 게임이나 도구를 쓰다가 문제가 생겼거나 제안이 있다면 이메일로 알려 주세요.</p>
<p class="mail"><a href="mailto:${EMAIL}">${EMAIL}</a></p>

<h2>버그를 알려 주실 때</h2>
<ul>
<li>어느 게임이나 도구인지 (주소)</li>
<li>쓰고 있는 기기와 브라우저 (예: iPhone Safari, Windows Chrome)</li>
<li>무엇을 했을 때 어떤 일이 일어났는지, 가능하면 화면 캡처</li>
</ul>

<h2>개인정보 관련 문의</h2>
<p>개인정보 처리에 관한 문의나 요청도 같은 주소로 보내 주세요. 자세한 내용은 <a href="/info/privacy/">개인정보처리방침</a>에 있습니다.</p>
`,
  },
  {
    slug: 'privacy',
    title: '개인정보처리방침',
    description: 'suik.me와 그 서브도메인 웹사이트가 어떤 정보를 처리하는지, 광고와 방문 분석 쿠키, 이용자의 선택권을 안내합니다.',
    body: `
<p>이 방침은 suik.me와 그 서브도메인(nalsem, gamtori, rustshine, colorstroke, oneline, gridfit 등) 웹사이트에 적용됩니다. 모바일 앱은 앱마다 개인정보처리방침을 따로 둡니다 (예: <a href="/apps/gamtori/privacy/">겜토리 앱</a>).</p>
<p><small>시행일: 2026년 12월 20일</small></p>

<h2>1. 회원가입 없음</h2>
<p>suik.me의 게임과 계산기는 회원가입이나 로그인이 없으며, 이름·연락처 같은 정보를 받지 않습니다.</p>

<h2>2. 브라우저에 저장하는 정보</h2>
<p>게임 진행 상황, 설정, 계산기 입력값은 이용자의 브라우저 저장소(localStorage)에만 저장되고 서버로 보내지 않습니다. 브라우저의 사이트 데이터를 지우면 함께 삭제됩니다.</p>

<h2>3. 방문 분석 (Google Analytics)</h2>
<p>어떤 페이지가 얼마나 쓰이는지 파악하기 위해 Google Analytics를 사용합니다. Google Analytics는 쿠키를 이용해 방문 페이지, 대략적인 지역, 기기와 브라우저 종류 같은 정보를 수집하며, 이용자를 직접 식별하는 정보는 받지 않습니다. <a href="https://tools.google.com/dlpage/gaoptout">Google Analytics 차단 부가 기능</a>으로 수집을 거부할 수 있습니다.</p>

<h2>4. 광고 (Google AdSense)</h2>
<p>사이트 운영비를 위해 Google AdSense 광고를 게재합니다.</p>
<ul>
<li>Google을 포함한 제3자 광고 사업자는 쿠키를 사용해 이용자가 이 사이트나 다른 사이트를 이전에 방문한 기록을 바탕으로 광고를 게재합니다.</li>
<li>Google은 광고 쿠키를 사용해 이용자의 이 사이트 및 다른 사이트 방문 기록에 따라 맞춤 광고를 게재할 수 있습니다.</li>
<li>이용자는 <a href="https://adssettings.google.com/">Google 광고 설정</a>에서 맞춤 광고를 끌 수 있고, <a href="https://www.aboutads.info/choices/">www.aboutads.info</a>에서 제3자 광고 사업자의 맞춤 광고 쿠키를 거부할 수 있습니다.</li>
<li>Google이 정보를 사용하는 방식은 <a href="https://policies.google.com/technologies/partner-sites">Google 파트너 사이트 정보 사용 안내</a>에서 볼 수 있습니다.</li>
</ul>

<h2>5. 거래처 지킴이</h2>
<p><a href="https://bizcheck.suik.me/">거래처 지킴이</a>는 무료 체험을 신청할 때 이메일과 거래처 사업자번호를 받습니다. 이 정보는 서비스 제공과 점검 결과 알림에 쓰입니다.</p>

<h2>6. 아동</h2>
<p>이 사이트는 만 14세 미만 아동의 개인정보를 의도적으로 수집하지 않습니다.</p>

<h2>7. 문의와 변경</h2>
<p>개인정보 관련 문의는 <a href="mailto:${EMAIL}">${EMAIL}</a>로 보내 주세요. 방침이 바뀌면 이 페이지에 시행일과 함께 게시합니다.</p>
`,
  },
];

const CSS = `:root{--bg:#0b0b10;--ink:#f3f1ec;--mute:#8d8b97;--line:#24232c;--card:#121219;--accent:#ff4d7d;
font-family:Pretendard,"Pretendard Variable",-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",system-ui,sans-serif}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);-webkit-font-smoothing:antialiased;word-break:keep-all;overflow-wrap:anywhere;line-height:1.75;font-size:17px}
a{color:inherit}main a,footer a{text-decoration:underline;text-decoration-color:rgba(255,255,255,.3);text-underline-offset:3px}main a:hover{text-decoration-color:var(--accent)}
header.top{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:18px clamp(18px,4vw,48px);border-bottom:1px solid var(--line);font-size:14px}
header.top .brand{font-weight:800;font-size:18px;letter-spacing:-.02em;text-decoration:none}header.top nav{display:flex;gap:18px;flex-wrap:wrap}header.top nav a{text-decoration:none;opacity:.75}header.top nav a:hover{opacity:1}
main{max-width:760px;margin:0 auto;padding:48px clamp(20px,5vw,32px) 40px}
.crumb{font-size:13px;color:var(--mute)}.crumb a{color:var(--mute)}
h1{font-size:clamp(28px,4.4vw,40px);line-height:1.25;letter-spacing:-.03em;margin:10px 0 8px;font-weight:850}
.meta{color:var(--mute);font-size:14px;margin-bottom:28px}
h2{font-size:22px;letter-spacing:-.02em;margin:40px 0 10px;line-height:1.35}
p,li{color:#d9d6cf}ul,ol{padding-left:1.3em}li{margin:6px 0}b{color:var(--ink)}small{color:var(--mute)}
table{width:100%;border-collapse:collapse;margin:16px 0;font-size:15px}th,td{border:1px solid var(--line);padding:9px 10px;text-align:left}th{background:var(--card)}
.faq{margin-top:48px;border-top:1px solid var(--line);padding-top:8px}.faq details{border-bottom:1px solid var(--line);padding:12px 0}.faq summary{cursor:pointer;font-weight:700}.faq p{margin:8px 0 0}
.cards{display:grid;gap:14px;margin:24px 0}.cards a{display:block;padding:18px 20px;border:1px solid var(--line);border-radius:14px;background:var(--card);text-decoration:none}.cards a:hover{border-color:#3a3946}.cards b{display:block;font-size:18px;margin-bottom:4px}.cards span{color:var(--mute);font-size:15px}
.mail{font-size:20px;font-weight:700}
footer{max-width:760px;margin:0 auto;padding:28px clamp(20px,5vw,32px) 56px;border-top:1px solid var(--line);color:var(--mute);font-size:14px;display:flex;flex-wrap:wrap;gap:8px 18px}footer a{color:var(--mute)}`;

/** 헤더 스크립트(AdSense·GA)는 랜딩과 같게 */
const HEAD_SCRIPTS = `<meta name="google-adsense-account" content="ca-pub-2298882938781262">
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2298882938781262" crossorigin="anonymous"></script>
<script async src="https://www.googletagmanager.com/gtag/js?id=G-7V7PNG5749"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","G-7V7PNG5749",{content_group:"suik_root"});</script>`;

export const FOOTER_LINKS = [
  ['/guide/', '안내 글'],
  ['/info/about/', '소개'],
  ['/info/contact/', '문의'],
  ['/info/privacy/', '개인정보처리방침'],
];

function shell({ path, title, description, ld, crumbs, body, type = 'website' }) {
  const url = SITE + path;
  return `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} | suik.me</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="${type}">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:locale" content="ko_KR">
<meta property="og:site_name" content="suik.me">
<meta property="og:image" content="${SITE}/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0b0b10">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
${HEAD_SCRIPTS}
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>${CSS}</style>
</head>
<body>
<header class="top"><a class="brand" href="/">suik.me</a><nav><a href="/#work">게임·도구</a><a href="/guide/">안내 글</a><a href="/info/about/">소개</a></nav></header>
<main>
<div class="crumb">${crumbs.map(([h, t]) => h ? `<a href="${h}">${esc(t)}</a>` : esc(t)).join(' › ')}</div>
${body}
</main>
<footer><span>© 2026 suik.me</span>${FOOTER_LINKS.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</footer>
</body>
</html>
`;
}

const crumbLd = (items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([h, t], i) => ({ '@type': 'ListItem', position: i + 1, name: t, item: SITE + h })) });
const person = { '@type': 'Person', '@id': `${SITE}/#author`, name: AUTHOR.name, url: AUTHOR.url };

/** [{ path, html }] — build.mjs 가 파일로 쓴다 */
export function renderPages() {
  const out = [];
  for (const g of GUIDES) {
    const path = `/guide/${g.slug}/`;
    const faqHtml = g.faq?.length ? `<section class="faq"><h2>자주 묻는 질문</h2>${g.faq.map(([q, a]) => `<details open><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>` : '';
    const ld = { '@context': 'https://schema.org', '@graph': [
      { '@type': 'Article', headline: g.title, description: g.description, inLanguage: 'ko', datePublished: UPDATED, dateModified: UPDATED, author: person, publisher: { '@id': `${SITE}/#site` }, mainEntityOfPage: SITE + path, image: `${SITE}/og.jpg` },
      ...(g.faq?.length ? [{ '@type': 'FAQPage', mainEntity: g.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] : []),
      crumbLd([['/', 'suik.me'], ['/guide/', '안내 글'], [path, g.short]]),
    ] };
    out.push({ path, html: shell({ path, title: g.title, description: g.description, ld, type: 'article',
      crumbs: [['/', 'suik.me'], ['/guide/', '안내 글'], [null, g.short]],
      body: `<h1>${esc(g.title)}</h1><div class="meta">글 suik · 업데이트 ${UPDATED}</div>${g.body}${faqHtml}` }) });
  }
  // 안내 글 목록
  {
    const path = '/guide/';
    const ld = { '@context': 'https://schema.org', '@graph': [
      { '@type': 'CollectionPage', name: '안내 글', url: SITE + path, inLanguage: 'ko', hasPart: GUIDES.map((g) => ({ '@type': 'Article', headline: g.title, url: `${SITE}/guide/${g.slug}/` })) },
      crumbLd([['/', 'suik.me'], [path, '안내 글']]),
    ] };
    out.push({ path, html: shell({ path, title: '안내 글: 놀이 규칙과 생활 정보', description: '윷놀이 규칙, 한붓그리기 퍼즐 푸는 법, 만 나이 계산법, 거래처 휴·폐업 확인 방법까지. suik.me의 게임과 도구를 더 잘 쓰기 위한 안내 글 모음.', ld,
      crumbs: [['/', 'suik.me'], [null, '안내 글']],
      body: `<h1>안내 글</h1><p>게임 규칙과 생활 정보를 정리한 글입니다. 글마다 관련된 게임이나 도구로 바로 이어집니다.</p><div class="cards">${GUIDES.map((g) => `<a href="/guide/${g.slug}/"><b>${esc(g.short)}</b><span>${esc(g.description)}</span></a>`).join('')}</div>` }) });
  }
  for (const p of INFO) {
    const path = `/info/${p.slug}/`;
    const type = p.slug === 'about' ? 'AboutPage' : p.slug === 'contact' ? 'ContactPage' : 'WebPage';
    const ld = { '@context': 'https://schema.org', '@graph': [
      { '@type': type, name: p.title, url: SITE + path, inLanguage: 'ko', description: p.description, ...(p.slug === 'about' ? { mainEntity: person } : {}) },
      crumbLd([['/', 'suik.me'], [path, p.title]]),
    ] };
    out.push({ path, html: shell({ path, title: p.title, description: p.description, ld,
      crumbs: [['/', 'suik.me'], [null, p.title]],
      body: `<h1>${esc(p.title)}</h1>${p.body}` }) });
  }
  return out;
}
