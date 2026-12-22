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
$P tools/check_family.py build
ls build/*.ttf | xargs -P 6 -n 6 $P tools/check_rules.py
$P tools/add_ink_features.py build/*.ttf build/ink
ls build/*.ttf | xargs -P 6 -I{} $P tools/check_ink.py {} build/ink
for n in Sebeol Nebeol; do
  mkdir -p fonts/Orot$n
  cp build/Orot$n-*.ttf fonts/Orot$n/
  zip -q -j -X dist/Orot$n.zip build/Orot$n-*.ttf OFL.txt README.md
  zip -q -j -X dist/Orot$n-Ink.zip build/ink/Orot$n-*.ttf OFL.txt README.md     # 커서 저장소에는 넣지 않고 배포본으로만 낸다
done
mkdir -p web
cp build/*.woff2 build/ink/*Ink.woff2 web/    # 잉크는 사이트가 쓰는 기본 스타일만 저장소에 둔다
zip -q -j -X dist/Orot-web.zip build/*.woff2 build/ink/*.woff2 web/orot.css OFL.txt
$P tools/site_data.py
ls -l dist
