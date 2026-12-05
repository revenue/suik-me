#!/usr/bin/env bash
# .out/<주소>/ 를 Vercel 프로젝트에 프로덕션 배포하고 도메인을 붙인다. 필요: VERCEL_TOKEN (팀 suiks-projects)
set -euo pipefail
cd "$(dirname "$0")/.."
SCOPE=${VERCEL_SCOPE:-suiks-projects}
declare -A PROJECT=( [suik.me]=suik-me [gamtori.suik.me]=suik-gamtori [rustshine.suik.me]=suik-rustshine [colorstroke.suik.me]=suik-colorstroke [oneline.suik.me]=suik-oneline )
hosts=("$@"); [ ${#hosts[@]} -eq 0 ] && hosts=("${!PROJECT[@]}")
for host in "${hosts[@]}"; do
  p=${PROJECT[$host]}; dir=.out/$host
  [ -f "$dir/index.html" ] || { echo "없음: $dir (먼저 node scripts/build.mjs)"; exit 1; }
  echo "== $host → $p"
  (cd "$dir" && npx -y vercel@latest link --yes --project "$p" --scope "$SCOPE" --token "$VERCEL_TOKEN" >/dev/null \
    && npx -y vercel@latest deploy --prod --yes --scope "$SCOPE" --token "$VERCEL_TOKEN")
  (cd "$dir" && npx -y vercel@latest domains add "$host" "$p" --scope "$SCOPE" --token "$VERCEL_TOKEN" 2>&1 | tail -2) || true
done
