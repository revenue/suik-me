// 서브도메인별 소개 페이지 내용. scripts/build.mjs 가 읽어 .out/<host>/ 를 만든다.
// 게임 설명은 hq 저장소 ventures/GAMES.md (2026-12-05) 기준. 게임 코드에서 확인한 값만 적는다.

export const GA_ID = 'G-7V7PNG5749';

/** 랜딩·소개 페이지 하단에서 서로 잇는 목록 */
export const ALL = [
  { name: '날셈', host: 'nalsem.suik.me', color: '#3d8bff', kind: '생활계산기' },
  { name: '겜토리', host: 'gamtori.suik.me', color: '#ff9f2e', kind: '보드게임' },
  { name: 'Rust & Shine', host: 'rustshine.suik.me', color: '#e0612b', kind: '녹 벗기기 방치형' },
  { name: 'Color Stroke', host: 'colorstroke.suik.me', color: '#ff4d7d', kind: '색 한붓그리기 퍼즐' },
  { name: '한붓그리기', host: 'oneline.suik.me', color: '#2fc48d', kind: 'Bend Line · Room Run' },
];

export const SITES = [
  {
    host: 'gamtori.suik.me',
    project: 'suik-gamtori',
    repo: 'boardgame-world',
    build: { cmd: 'npm run build', dist: 'dist' },
    media: { cover: 'marketing/out/cover-landscape-1920x1080.png', video: 'marketing/out/preview-landscape-1920x1080.mp4', square: 'marketing/out/cover-square-800x800.png' },
    title: '겜토리',
    en: 'Gamtori',
    accent: '#ff9f2e', bg: '#1d1020', bg2: '#2c1626',
    tagline: '윷놀이 · 등불 레이스 · 모험 길',
    lead: '전통 규칙 윷놀이, 주사위 두 개로 겨루는 등불 레이스, AI와 붙는 30단계 모험 길을 한곳에 담은 보드게임입니다. 혼자서도, 한 기기로 둘이서도 할 수 있어요.',
    description: '겜토리: 윷놀이, 등불 레이스, AI 대전 모험 길이 있는 무료 웹 보드게임. 설치 없이 브라우저에서 바로 플레이.',
    stats: [['3', '게임 모드'], ['30', '모험 단계'], ['10', '지원 언어']],
    sections: [
      { h: '윷놀이 (전통 규칙)', items: [
        '던지기 버튼을 길게 눌렀다 놓거나, 쟁반을 위로 튕겨 윷을 던집니다.',
        '말 4개를 먼저 모두 들여보내면 이깁니다.',
        '윷·모가 나오거나 상대 말을 잡으면 한 번 더. 모서리에 멈추면 지름길, 같은 칸의 말은 업기.',
      ] },
      { h: '등불 레이스 (2인 주사위 경주)', items: [
        '주사위 2개를 하나씩 따로 써서 등불 3개를 36칸 나선 길 끝 등불탑에 먼저 넣으면 승리.',
        '혼자 있는 상대 말에 정확히 멈추면 출발점으로 돌려보냅니다. 내 말 둘이 같은 칸이면 잡히지 않아요.',
        '특수 칸: 바람(3칸 더), 안개(안전), 사당(불씨 카드), 다리(6칸 점프).',
      ] },
      { h: '모험 길 (AI 대전)', items: [
        '6지역 × 5단계 = 30단계. 방해 요소 9종과 아이템 8종이 하나씩 소개됩니다.',
        '별 3개: 이기기, 상대 등불을 절반 이하로 막기, 내 등불이 1개까지만 잡히기.',
      ] },
    ],
    controls: ['던진 뒤 빛나는 말이나 칸을 누릅니다.', '키보드: Tab으로 이동, Enter·Space로 선택.', 'AI(쉬움·보통·어려움), 한 기기에서 둘이서, 오늘의 도전.'],
    tips: ['등불 레이스에서는 위험한 말을 다른 말과 같은 칸에 묶어 지킵니다.', '윷놀이에서는 지름길 칸에 정확히 멈추도록 결과를 쓰는 순서를 고르세요.'],
    elsewhere: [['GamePix', 'https://www.gamepix.com/play/gamtori']],
  },
  {
    host: 'rustshine.suik.me',
    project: 'suik-rustshine',
    repo: 'rust-shine',
    build: { cmd: 'npm run build', dist: 'dist' },
    media: { cover: 'marketing/out/cover-landscape-1920x1080.png', video: 'marketing/out/preview-landscape-1920x1080.mp4', square: 'marketing/out/cover-square-800x800.png' },
    title: 'Rust & Shine',
    en: 'Rust & Shine',
    accent: '#ff7a3d', bg: '#160f0b', bg2: '#2a1a10',
    tagline: '문지르고, 벗기고, 반짝이게',
    lead: '녹슨 물건을 문질러 벗기고, 번 돈으로 도구를 사서 더 큰 물건을 복원하는 손맛 중심 방치형 게임입니다. 시골 차고의 트럭부터 우주 격납고까지.',
    description: 'Rust & Shine: 녹슨 물건을 문질러 복원하는 무료 웹 방치형 게임. 설치 없이 브라우저에서 바로 플레이.',
    stats: [['30', '복원할 물건'], ['6', '장소'], ['2h', '오프라인 수익']],
    sections: [
      { h: '한 판 흐름', items: [
        '누른 채 물건을 문지르면 녹이 벗겨지며 돈이 쌓입니다. 쉬지 않고 문지르면 콤보(최대 ×1.5).',
        '다 닦으면 보너스를 받고, 물건이 팔린 뒤 다음 물건이 나옵니다.',
        '패드 크기·힘·값, 자동 연마기, 완성 보너스를 업그레이드합니다.',
      ] },
      { h: '더 깊이', items: [
        '시골 차고, 난파선, 온실, 시계탑, 오페라하우스, 우주 격납고. 장소 6곳에 물건 30개.',
        '방해 요소 8종, 아이템 7종, 3성 평가, 의뢰, 진열장 보너스.',
        '오늘의 골동품(값 3배), 주간 레이스, 희귀 황금품. 자리를 비워도 최대 2시간까지 법니다.',
      ] },
    ],
    controls: ['누른 채 문지르기 (마우스·터치).', '키보드: 1~5 업그레이드, Q~U 아이템, C 진열장, M 소리, V 차분 모드.'],
    tips: ['처음엔 패드 크기와 힘을 올리고, 그다음 자동 연마기를 사세요.', '끊지 않고 문질러 콤보를 유지합니다.'],
    elsewhere: [['GamePix', 'https://www.gamepix.com/play/rust-shine']],
  },
  {
    host: 'colorstroke.suik.me',
    project: 'suik-colorstroke',
    repo: 'web-game-portals',
    build: { cmd: 'npm run build', dist: 'dist' },
    media: { cover: 'marketing/out/cover-landscape-1920x1080.png', video: 'marketing/out/preview-landscape-1920x1080.mp4', square: 'marketing/out/cover-square-800x800.png' },
    title: 'Color Stroke',
    en: 'Color Stroke',
    accent: '#ff4d7d', bg: '#0e1622', bg2: '#132538',
    tagline: '선 하나로 모든 칸을, 색을 바꿔 가며',
    lead: '선이 지나가는 물감에 따라 선 색이 바뀌고, 같은 색만 통과하는 문을 열며 모든 칸을 한 번에 긋는 색 한붓그리기 퍼즐입니다. 실패도 시간 제한도 없어요.',
    description: 'Color Stroke: 물감을 밟으면 선 색이 바뀌는 색 한붓그리기 퍼즐. 무료 웹 게임, 설치 없이 바로 플레이.',
    stats: [['183', '클래식 레벨'], ['6×16', '새 월드'], ['매일', '오늘의 퍼즐']],
    sections: [
      { h: '규칙', items: [
        '시작 칸에서 선을 그어 모든 칸을 한 번씩 지나면 클리어.',
        '물감 칸을 지나면 선의 색이 바뀝니다.',
        '색 문 칸은 선이 같은 색일 때만 들어갈 수 있어요.',
        '선을 되짚어 끌면 그만큼 지워집니다. 실패 상태는 없어요.',
      ] },
      { h: '새 월드', items: [
        '정원, 협곡, 빙하, 항구, 별, 카니발. 월드 6개 × 16판.',
        '열쇠·자물쇠, 마침 깃발, 바람, 얼음, 다리, 물때, 순간이동, 물감통 같은 새 칸이 하나씩 소개됩니다.',
        '도구 6종은 무료. 3번 막히면 힌트, 6번 막히면 건너뛰기가 열립니다.',
      ] },
    ],
    controls: ['마우스·터치: 시작 칸에서 드래그. 되짚어 끌면 지워지고, 선 위 칸을 누르면 거기까지 잘립니다.', '키보드: 방향키·WASD 그리기, Z·Backspace 되돌리기, R 다시 시작, H 힌트, M 소리, L 레벨 목록, Space·Enter 다음 레벨.'],
    tips: ['문 앞에서는 어느 물감을 먼저 밟을지 거꾸로 계산해 보세요.', '막히면 되짚어 지우고 다른 순서로 다시 합니다.'],
    elsewhere: [['GamePix', 'https://www.gamepix.com/play/color-stroke'], ['Y8', 'https://y8.com/games/color_stroke']],
  },
  {
    host: 'oneline.suik.me',
    project: 'suik-oneline',
    repo: 'puzzle-apps',
    title: '한붓그리기',
    en: 'One Line',
    accent: '#2fc48d', bg: '#0d1714', bg2: '#12241f',
    tagline: 'Bend Line · Room Run',
    lead: '모든 칸을 선 하나로 한 번씩 지나는 한붓 퍼즐 두 편. 규칙은 하나씩, 끝까지 논리로 풀립니다. 진행은 이 기기에만 저장되고 계정은 필요 없어요.',
    description: '한붓그리기 퍼즐 Bend Line과 Room Run을 브라우저에서 무료로. 꺾임·직진 단서와 방 채우기 규칙의 한붓 논리 퍼즐.',
    stats: [['2', '퍼즐'], ['280+', '수록 판'], ['무료', '힌트·되돌리기']],
    games: [
      {
        slug: 'bend-line', name: 'Bend Line', sub: 'One Line Logic', color: '#2fa36b', light: '#efe9df',
        build: { cmd: 'APP=bend-line TARGET=web npx vite build', dist: 'apps/bend-line/dist-web' },
        media: { feature: 'store/bend-line/out/feature-graphic-1024x500.png', icon: 'store/bend-line/out/icon-512-play.png',
          shots: ['store/bend-line/out/android-1-rule.png', 'store/bend-line/out/android-2-marks.png', 'store/bend-line/out/android-3-hard.png'] },
        rules: ['초록 점에서 시작해 열린 칸을 모두 한 번씩 지납니다.', '코너 표시 칸에서는 반드시 꺾고, 막대 표시 칸에서는 반드시 직진합니다.', '148판(4×4~8×8)에 월드 6개 × 16판. 바람·다리·얼음·등불 번호순·돌문 같은 칸이 나와요.'],
        tip: '단서 칸의 꺾임과 직진부터 확정하고, 막히면 Check로 어디까지 맞는지 확인하세요.',
      },
      {
        slug: 'room-run', name: 'Room Run', sub: 'One Line Rooms', color: '#3a5bd9', light: '#e9edf7',
        build: { cmd: 'APP=room-run TARGET=web npx vite build', dist: 'apps/room-run/dist-web' },
        media: { feature: 'store/room-run/out/feature-graphic-1024x500.png', icon: 'store/room-run/out/icon-512-play.png',
          shots: ['store/room-run/out/android-1-rule.png', 'store/room-run/out/android-2-rooms.png', 'store/room-run/out/android-3-hard.png'] },
        rules: ['색이 다른 방들로 나뉜 판에서 S부터 E까지 모든 칸을 한 번씩 지납니다.', '방에 들어가면 다 채워야 나갈 수 있고, 한 번 나온 방에는 다시 못 들어갑니다.', '138판에 월드 6개 × 16판. 한쪽 문, 열쇠와 자물쇠, 복도, 승강기, 경비가 나와요.'],
        tip: '방마다 들어올 곳과 나갈 곳을 먼저 정하세요. E 칸은 반드시 마지막입니다.',
      },
    ],
    controls: ['드래그로 선을 긋습니다. 되돌리기·재시작·힌트는 무료.', '2번 막히면 맞은 곳까지 보여 주고, 6번 막히면 건너뛰기가 열립니다.', '오늘의 퍼즐과 연속 기록이 있고, 진행은 계정 없이 저장됩니다.'],
  },
];
