#!/bin/sh
# 원본 서체 네 개를 Google Fonts에서 받아 검증한다(약 30 MB). 커밋을 고정해 늘 같은 파일을 받는다.
set -eu
cd "$(dirname "$0")"; mkdir -p sources
get() {
  mkdir -p "$(dirname "sources/$2")"
  [ -f "sources/$2" ] || curl -fsSL -o "sources/$2" "https://raw.githubusercontent.com/google/fonts/ba5b6e57f9ba58c967fbe54dafb5eaa12fcc77c9/ofl/$1"
  echo "$3  sources/$2" | shasum -a 256 -c -
}
get "notoserifkr/NotoSerifKR%5Bwght%5D.ttf" NotoSerifKR_VF.ttf 11f8d5de6f1b79195efba3828aaa2ec95c1178f5ae976fb23c8d53250a9938f3
get "hahmlet/Hahmlet%5Bwght%5D.ttf" hahmlet/Hahmlet_VF.ttf 892bffe530255770a7435226154a02f519055ff6bedf64254f37f21d15a59279
get "songmyung/SongMyung-Regular.ttf" songmyung/SongMyung-Regular.ttf 7f90ab20250911560212cc5819c7b205f9c6644bb96b65095d89fcae096bbf58
get "ibmplexsanskr/IBMPlexSansKR-Light.ttf" ibmplexsanskr/IBMPlexSansKR-Light.ttf a44ebb467261e0bb02f5d5ce375ca5d675a70f8047fd8d4e8dc56add4be50c7b
