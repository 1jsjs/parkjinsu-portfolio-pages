#!/bin/zsh
# 새 사이트(펼쳐 내리는 버전)를 작업 폴더에서 이 저장소로 가져온다.
# 쓰는 법: zsh scripts/sync-site.sh ["/작업/폴더/경로"]
set -e
SRC="${1:-/Users/parkjinsu/2026/4th Quarter101112/29 포트폴리오 사이트}"
DST="$(cd "$(dirname "$0")/.." && pwd)"
rsync -a --delete "$SRC/css/" "$DST/css/"
rsync -a --delete "$SRC/js/" "$DST/js/"
# 나선 버전 전용 그림과 원본 캡처(original)는 올리지 않는다.
rsync -a --delete --exclude 'original/' --exclude 'cover/' --exclude 'ico/' --exclude '.DS_Store' "$SRC/img/" "$DST/img/"
mkdir -p "$DST/vendor"
for d in fonts gsap-3.12.5 lenis-1.1.14 matter-0.19.0 three-0.160.0; do
  rsync -a --delete --exclude '.DS_Store' "$SRC/vendor/$d/" "$DST/vendor/$d/"
done
cp "$SRC/index.html" "$SRC/case.html" "$DST/"
echo "가져오기 완료: $SRC -> $DST"
# 이전 이력서 화면(classic)으로 가는 링크를 바닥글에 넣는다. 작업 폴더에는 classic이 없어 여기서만 넣는다.
for f in index.html case.html; do
  sed -i '' 's|<a href="mailto:jinsu.build@gmail.com">EMAIL</a>|<a href="mailto:jinsu.build@gmail.com">EMAIL</a>\
      <a href="classic/resume.html">RESUME</a>|' "$DST/$f"
done
