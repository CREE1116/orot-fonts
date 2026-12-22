# Orot Sebeol · Orot Nebeol

The Hangul typewriter, brought whole to the computer: every slug always strikes the same spot, and only the paper moves. [한국어](README.md)

![Specimen](docs/specimen.png)

- **Orot Sebeol** (3-set, 57 slugs): one set each of initials, vowels and finals. Strong rhythm.
- **Orot Nebeol** (4-set, 71 slugs): a second set of vowels for syllables without a final. More even height.

These are two methods, not two versions. Each comes in Serif, Slab, Song and Sans, with Regular, Bold, Italic and Bold Italic, covering all 11,172 modern Hangul syllables plus Latin, digits and punctuation.

**Bold** is the same slug struck twice, slightly offset. **Italic** is the typebar head striking while tilted.

## Ink fonts

Ink pools, then runs dry. The **Ink** fonts move the ink density between nine levels with every strike, so repeated letters never look identical. They work with no settings, in every face and style; `ss01` (bleed) or `ss02` (light strike) fixes one look, and `ss04` (loose typebars) makes each slug land slightly off, on top of any of them. If Word shows clean letters, the document is in Compatibility Mode; convert it to the current format. The density depends on the preceding letters, so the same text always looks the same. Download them separately: `OrotSebeol-Ink.zip`, `OrotNebeol-Ink.zip`.

![Ink fonts](docs/ink.png)


Install the TTFs from the [latest release](https://github.com/CREE1116/orot-fonts/releases/latest) (restart apps such as Word that were already open), or serve the contents of `Orot-web.zip` and link `web/orot.css`. To rebuild, run `./build.sh` (needs Python 3, curl and HarfBuzz).

Licensed under the [SIL Open Font License 1.1](OFL.txt). Derived from Noto Serif KR, Hahmlet, Song Myung and an OFL sans by IBM; their authors do not endorse these fonts.
