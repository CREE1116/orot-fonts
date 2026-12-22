#!/bin/sh
# 원본 받기 -> 빌드 -> 검사 -> 배포 묶음(dist/). 필요한 것: Python 3, curl, HarfBuzz(hb-shape)
set -eu
cd "$(dirname "$0")"
[ -d .venv ] || python3 -m venv .venv
.venv/bin/pip install -q -r requirements.txt
P=.venv/bin/python
sh tools/fetch_sources.sh
names=$(for f in Serif Slab Song Sans; do for s in "" -Bold -Italic -BoldItalic; do echo "$f$s"; done; done)
rm -rf build dist; mkdir -p build/ink dist
$P tools/build_family.py build $names
rm -f build/*.json                       # 웹 체험용 데이터라 배포에는 필요 없다
$P tools/check_family.py build
ls build/*.ttf | xargs -P 6 -n 6 $P tools/check_rules.py
for n in Sebeol Nebeol; do
  $P tools/add_ink_features.py build/Orot$n-Serif.ttf build/ink
  $P tools/check_ink.py build/Orot$n-Serif.ttf build/ink/Orot$n-SerifInk.ttf
  mkdir -p fonts/Orot$n web
  cp build/Orot$n-*.ttf build/ink/Orot$n-SerifInk.ttf fonts/Orot$n/
  cp build/Orot$n-*.woff2 build/ink/Orot$n-SerifInk.woff2 web/
  zip -q -j -X dist/Orot$n.zip fonts/Orot$n/*.ttf OFL.txt README.md
done
zip -q -j -X dist/Orot-web.zip web/* OFL.txt
ls -l dist
