#!/usr/bin/env bash
# .out/<주소>/ 를 Vercel 프로젝트에 프로덕션 배포한다 (macOS 기본 bash 3.2에서도 돈다).
# 인증: VERCEL_TOKEN 이 있으면 쓰고, 없으면 이 기기에 로그인된 Vercel CLI를 쓴다. 팀 scope: suiks-projects
# 주의: 프로젝트를 GitHub에 연결하지 않는다. 연결되면 push마다 저장소 루트가 배포돼 404가 난다(2026-12-05).
set -euo pipefail
cd "$(dirname "$0")/.."
SCOPE=${VERCEL_SCOPE:-suiks-projects}
AUTH=(); [ -n "${VERCEL_TOKEN:-}" ] && AUTH=(--token "$VERCEL_TOKEN")
project() { case "$1" in
  suik.me) echo suik-me ;; gamtori.suik.me) echo suik-gamtori ;; rustshine.suik.me) echo suik-rustshine ;;
  colorstroke.suik.me) echo suik-colorstroke ;; oneline.suik.me) echo suik-oneline ;; gridfit.suik.me) echo suik-gridfit ;; *) return 1 ;; esac; }
hosts=("$@"); [ ${#hosts[@]} -eq 0 ] && hosts=(suik.me gamtori.suik.me rustshine.suik.me colorstroke.suik.me oneline.suik.me gridfit.suik.me)
for host in "${hosts[@]}"; do
  p=$(project "$host") || { echo "모르는 주소: $host"; exit 1; }
  dir=.out/$host
  [ -f "$dir/index.html" ] || { echo "없음: $dir (먼저 node scripts/build.mjs)"; exit 1; }
  echo "== $host → $p"
  (cd "$dir" && npx -y vercel@latest link --yes --project "$p" --scope "$SCOPE" ${AUTH[@]+"${AUTH[@]}"} >/dev/null \
    && npx -y vercel@latest git disconnect --yes --scope "$SCOPE" ${AUTH[@]+"${AUTH[@]}"} >/dev/null 2>&1 || true)
  (cd "$dir" && npx -y vercel@latest deploy --prod --yes --scope "$SCOPE" ${AUTH[@]+"${AUTH[@]}"})
done
node scripts/check-live.mjs "${hosts[@]}"   # 공개 게임 주소의 js·css까지 확인 (실패하면 종료 코드 1)
