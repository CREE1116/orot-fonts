# 오롯세벌 · 오롯네벌

타자기의 규칙으로 만든 한글 서체입니다. 활자 하나는 언제나 같은 자리에 찍히고, 움직이는 것은 종이뿐입니다. [English](README.en.md)

![오롯세벌과 오롯네벌 견본](docs/specimen.png)

|  | 오롯세벌 | 오롯네벌 |
|---|---|---|
| 방식 | 세벌식: 초성·중성·종성 한 벌씩 | 네벌식: 중성이 받침 있을 때와 없을 때 두 벌 |
| 활자 수 | 57개 | 71개 |
| 인상 | 받침 없는 글자가 짧고 리듬이 큼 | 글자 키가 더 고름 |

둘은 버전이 아니라 방식이 다른 서체입니다. 마음에 드는 쪽을 쓰면 됩니다.

## 구성

- 서체 네 가지: **명조** `Serif`, **슬래브** `Slab`, **송명** `Song`, **고딕** `Sans`
- 서체마다 기본, 볼드, 기울임, 볼드 기울임
- 현대 한글 11,172자와 로마자, 숫자, 문장부호
- **볼드**는 같은 활자를 조금 비켜 두 번 친 것이고, **기울임**은 타자기 헤드가 기운 채로 찍힌 것입니다. 획을 따로 굵게 하거나 비스듬히 밀지 않았습니다.
- **명조 잉크** `Serif Ink`는 잉크가 묻은 모양을 스타일 세트로 켭니다: `ss01` 번짐, `ss02` 덜 찍힘, `ss03` 고르지 않게

## 설치

`fonts/OrotSebeol` 또는 `fonts/OrotNebeol`의 TTF를 설치하면 글꼴 목록에 `오롯세벌 명조`, `오롯네벌 고딕`처럼 나타납니다. 프로그램에 따라 `Orot Sebeol Serif` 같은 영문 이름으로 보일 수 있습니다. Word처럼 이미 켜져 있던 프로그램은 껐다 켜야 새 글꼴을 읽습니다.

웹에서는 `web/` 폴더를 올리고 씁니다.

```html
<link rel="stylesheet" href="web/orot.css">
<style>body { font-family: "Orot Sebeol Serif", serif; }</style>
```

## 직접 빌드하기

Python 3, curl, HarfBuzz(`hb-shape`)가 필요합니다. 원본 서체는 스크립트가 Google Fonts에서 받습니다.

```sh
./build.sh
```

## 라이선스

[SIL Open Font License 1.1](OFL.txt). 개인·상업 용도 모두 무료이고 고쳐서 나눌 수 있습니다. 폰트 파일만 따로 팔 수는 없습니다.

Noto Serif KR(명조), Hahmlet(슬래브), Song Myung(송명), IBM의 OFL 고딕(고딕)에서 활자를 가져와 다시 만들었습니다. 원저작자가 이 서체를 보증하거나 추천하는 것은 아닙니다.

한글 입력기 [오롯](https://github.com/CREE1116/orot)에서 시작했습니다. [써 보기](https://cree1116.github.io/orot/font.html)
