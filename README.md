# suik.me

suik.me 랜딩 페이지와 게임 서브도메인 사이트. 모두 Vercel(팀 `suiks-projects`)에 정적 파일로 배포한다.

| 주소 | Vercel 프로젝트 | 내용 | 원본 |
|---|---|---|---|
| suik.me | `suik-me` | 모션 그래픽 랜딩 (`landing/`), 아미구루미 도안 계산기 `/amigurumi-calculator/`(시험 `node --test tests/amigurumi/engine.test.mjs`), 앱 개인정보처리방침 `/apps/*/privacy`, `ads.txt`, `app-ads.txt` | 이 저장소 |
| gamtori.suik.me | `suik-gamtori` | 겜토리 소개 + `/play/` | `revenue/boardgame-world` |
| rustshine.suik.me | `suik-rustshine` | Rust & Shine 소개 + `/play/` | `revenue/rust-shine` |
| colorstroke.suik.me | `suik-colorstroke` | Color Stroke 소개 + `/play/` | `revenue/web-game-portals` |
| gridfit.suik.me | `suik-gridfit` | Gridfit 블록 퍼즐 소개 + `/play/` | `revenue/game-templates` (templates/block-puzzle) |
| oneline.suik.me | `suik-oneline` | 한붓그리기 소개 + `/bend-line/`, `/room-run/` | `revenue/puzzle-apps` (TARGET=web) |
| nalsem.suik.me | (GitHub Pages) | 날셈 | `revenue/nalsem` |
| mac.suik.me | `testedonmac` | Tested on Mac 블로그 (2026-12-05 suik.me에서 이전) | `revenue/testedonmac` |

suik.me의 예전 블로그 주소(`/posts/…`, `/contact/` 등, `rss.xml`, 사이트맵)는 `mac.suik.me`의 같은 경로로 301 리디렉트한다 (`scripts/build.mjs`가 만드는 `vercel.json`).
DNS는 Vercel DNS에 있고 `*.suik.me` 와일드카드가 Vercel을 가리키므로, 새 서브도메인은 Vercel 프로젝트에 도메인만 붙이면 열린다.

## 빌드와 배포

게임 저장소들을 이 저장소와 같은 폴더에 클론해 두고(`GAMES_DIR`로 바꿀 수 있다) 각 저장소에서 `npm ci`를 한 번 한다.

```bash
node scripts/build.mjs               # .out/<주소>/ 에 모두 조립 (게임 빌드 포함)
node scripts/build.mjs --no-games    # 소개 페이지·랜딩만 다시 (게임 dist는 그대로 복사)
node scripts/build.mjs suik.me       # 하나만
bash scripts/deploy.sh            # .out 전부 프로덕션 배포 (VERCEL_TOKEN 없으면 로그인된 CLI 사용)
bash scripts/deploy.sh suik.me    # 하나만
node scripts/check-live.mjs       # 공개 게임 주소를 빗금 없이/있이/utm 붙여 열어 js·css까지 확인 (deploy.sh 끝에서도 돈다)
```

- 소개 페이지 문구: `sites/sites.mjs` (게임 설명은 hq `ventures/GAMES.md` 기준), 디자인: `sites/template.mjs`
- 랜딩: `landing/index.html` (틀, 캔버스 애니메이션) + `sites/landing.mjs` (프로젝트 목록·문구). 빌드가 `<!--@…-->` 자리에 목록을 HTML로 미리 그려 넣는다(검색엔진이 JS 없이 읽도록). 틀만 브라우저로 열면 목록이 비어 보인다
- 도구 찾기 `/tools/`: `sites/tools.mjs` (분류·설명·디자인). 날셈에 쪽을 더하면 여기에도 한 줄 넣고 `node scripts/check-tools.mjs`로 빠진 쪽·죽은 링크를 확인한다
- 소개와 운영 원칙 `/about/`: `sites/about.mjs`. 통계·광고 코드, 저장 방식, 계산 기준이 바뀌면 함께 고친다
- 업데이트 기록 `/updates/`: `sites/updates.mjs`. 공개한 변경 가운데 쓰는 사람이 알아볼 것만 근거 커밋과 함께 맨 위에 더하고 `node scripts/check-updates.mjs`로 확인한다
- 게임 규칙·공략 `/how-to-play/`: `sites/howto-gamtori.mjs`. 확률 함수는 `sites/yut-odds.mjs`, 작전 승률은 `node scripts/yut-stats.mjs <boardgame-world 폴더>`로 다시 재고(엔진 커밋이 `yut-stats.json`에 남음), `node --test tests/yut-odds.test.mjs`가 게임 엔진과 대조한다. 글만 고쳤으면 `node scripts/build.mjs --pages-only gamtori.suik.me`로 게임 파일을 건드리지 않고 조립한다
- Gridfit 규칙·공략: `sites/howto-gridfit.mjs`. 수치는 `node scripts/gridfit-stats.mjs <game-templates 폴더> 4000`(약 1분)으로 다시 재고, `node --test tests/gridfit-howto.test.mjs`가 점수·조각 비율을 게임 엔진과 대조한다
- Color Stroke 풀이·공략: `sites/howto-colorstroke.mjs`, 판 읽기와 그리기 `sites/colorstroke-board.mjs`. 게임의 판이나 규칙이 바뀌면 `node scripts/colorstroke-stats.mjs <web-game-portals 폴더>`로 풀이와 수치를 다시 만들고 `node --test tests/colorstroke-howto.test.mjs`로 대조한다
- 한붓그리기 풀이·공략: `sites/howto-oneline.mjs`, 판 읽기와 그리기 `sites/oneline-board.mjs`. 게임의 판이나 규칙이 바뀌면 `node scripts/oneline-stats.mjs <puzzle-apps 폴더> 2000`으로 다시 만들고 `node --test tests/oneline-howto.test.mjs`로 대조한다
- Rust & Shine 공략: `sites/howto-rustshine.mjs`, 업그레이드 값과 추천 순서 `sites/rustshine-plan.mjs`, 대신 플레이하는 봇 `scripts/rustshine-play.mjs`. 게임 규칙이 바뀌면 `node scripts/rustshine-stats.mjs <rust-shine 폴더>`(약 2분)로 다시 재고 `node --test tests/rustshine-howto.test.mjs`로 대조한다
- 겜토리 모험 길 공략 `/adventure/`: `sites/howto-adventure.mjs`, 지도 `sites/adventure-map.mjs`. `/how-to-play/`가 아닌 글 쪽은 `build.mjs`의 `EXTRA`에 넣는다. 게임 규칙이 바뀌면 `node scripts/adventure-stats.mjs <boardgame-world 폴더>`(약 1분)로 다시 재고 `node --test tests/adventure-howto.test.mjs`로 대조한다
- SEO: 빌드가 사이트마다 `robots.txt`·`sitemap.xml`, 구조화 데이터(JSON-LD)를 만들고, 게임 빌드 화면(`/play/` 등)은 `noindex`로 소개 페이지에 검색을 모은다
- 필요한 도구: Node 22, ImageMagick(`convert`)
- `prism/`, `deck-asset-os/`는 예전 GitHub Pages 시절 파일로, 배포에 포함하지 않는다.
- Vercel 프로젝트는 GitHub에 연결하지 않는다. 연결되면 이 저장소에 push할 때마다 루트(index.html 없음)가 배포돼 모든 사이트가 404가 된다. 배포는 항상 `.out/<주소>`에서 한다.
