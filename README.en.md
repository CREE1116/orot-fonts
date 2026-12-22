# Orot Sebeol · Orot Nebeol

Hangul typefaces built by the rules of a typewriter: every slug always strikes the same spot, and only the paper moves. [한국어](README.md)

![Specimen](docs/specimen.png)

- **Orot Sebeol** (3-set, 57 slugs): one set each of initials, vowels and finals. Strong rhythm.
- **Orot Nebeol** (4-set, 71 slugs): a second set of vowels for syllables without a final. More even height.

These are two methods, not two versions. Each comes in Serif, Slab, Song and Sans, with Regular, Bold, Italic and Bold Italic, covering all 11,172 modern Hangul syllables plus Latin, digits and punctuation.

**Bold** is the same slug struck twice, slightly offset. **Italic** is the typebar head striking while tilted. **Serif Ink** adds ink effects as stylistic sets: `ss01` bleed, `ss02` faint, `ss03` uneven.

Install the TTFs in `fonts/` (restart apps such as Word that were already open), or serve `web/` and link `web/orot.css`. To rebuild, run `./build.sh` (needs Python 3, curl and HarfBuzz).

Licensed under the [SIL Open Font License 1.1](OFL.txt). Derived from Noto Serif KR, Hahmlet, Song Myung and an OFL sans by IBM; their authors do not endorse these fonts.
