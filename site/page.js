// 고르기, 시험지, 글자 검사기, 받기
const $id = (id) => document.getElementById(id);
const KB = window.OROT_KB || {};

// ── 고르기 ──
const FACES = {
  Serif: ['명조'],
  Slab: ['슬래브'],
  Song: ['송명'],
  Sans: ['고딕'],
  Direct: ['직결'],
};
const pick = { sets: 3, face: 'Serif', bold: false, italic: false };
const isDirect = () => pick.face === 'Direct';
const SETS = { 3: 'Sebeol', 4: 'Nebeol' };
const familyOf = (face, sets) => (face === 'Direct' ? 'Orot Direct' : `Orot ${SETS[sets]} ${face}`);
const nameOf = (face, sets) => (face === 'Direct' ? '오롯 직결' : `${sets === 3 ? '오롯세벌' : '오롯네벌'} ${FACES[face][0]}`);
const fileOf = () => isDirect() ? 'OrotDirect'
  : `Orot${SETS[pick.sets]}-${pick.face}${pick.bold || pick.italic ? '-' : ''}${pick.bold ? 'Bold' : ''}${pick.italic ? 'Italic' : ''}`;
const pathOf = () => (isDirect() ? 'site/' : 'web/') + fileOf() + '.woff2';
const styleName = () => pick.bold && pick.italic ? '볼드 기울임' : pick.bold ? '볼드' : pick.italic ? '기울임' : '기본';
const cssText = () => `@font-face {
  font-family: "${familyOf(pick.face, pick.sets)}";
  src: url("./${fileOf()}.woff2") format("woff2");
  font-weight: ${pick.bold && !isDirect() ? 700 : 400};
  font-style: ${pick.italic && !isDirect() ? 'italic' : 'normal'};
  font-display: swap;
}`;

let lastLab = 'Serif';
const area = $id('tester-area'), stage = $id('tester-stage');
// 오롯은 글자가 작게 앉아, 안내 글자로 쓸 때는 한글만 키운 이름을 따로 둔다
const uiOf = (face, sets) => `${familyOf(face, sets)} UI`;
{
  const rule = (name, file, size, w, s) => `@font-face { font-family: "${name}"; font-weight: ${w}; font-style: ${s}; src: url("${file}.woff2") format("woff2"); size-adjust: ${size}%; unicode-range: U+1100-11FF, U+3130-318F, U+AC00-D7A3; font-display: swap; }`;
  const el = document.createElement('style');
  el.textContent = rule(uiOf('Direct'), 'site/OrotDirect', 125, '400 700', 'normal') + Object.keys(FACES).filter((f) => f !== 'Direct').flatMap((f) => [3, 4].flatMap((n) =>
    [['', 400, 'normal'], ['-Bold', 700, 'normal'], ['-Italic', 400, 'italic'], ['-BoldItalic', 700, 'italic']].map(([x, w, s]) => rule(uiOf(f, n), `web/Orot${SETS[n]}-${f}${x}`, 150, w, s)))).join('');
  document.head.append(el);
}

function render() {
  const direct = isDirect(), main = document.documentElement.style, family = familyOf(pick.face, pick.sets);
  document.documentElement.dataset.sets = pick.sets;
  main.setProperty('--direct', `"${family}", var(--font)`);
  for (const n of [3, 4]) main.setProperty(`--font-${n}`, `"${uiOf(pick.face, n)}", "${familyOf(pick.face, n)}", sans-serif`);
  main.setProperty('--fw', pick.bold && !direct ? 700 : 400);
  main.setProperty('--fs', pick.italic && !direct ? 'italic' : 'normal');
  for (const b of $id('pk-sets').children) { b.setAttribute('aria-pressed', +b.dataset.v === pick.sets); b.disabled = direct; }
  for (const b of $id('pk-face').children) b.setAttribute('aria-pressed', b.dataset.v === pick.face);
  for (const b of $id('pk-style').children) { b.setAttribute('aria-pressed', pick[b.dataset.v]); b.disabled = direct; }
  $id('pick-name').textContent = direct ? `${nameOf('Direct')} · 19 KB` : `${nameOf(pick.face, pick.sets)} ${styleName()} · ${KB[fileOf() + '.woff2']} KB`;

  $id('face-grid').replaceChildren(...Object.entries(FACES).map(([k, [name]]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'face-card'; b.dataset.v = k;
    b.setAttribute('aria-pressed', k === pick.face);
    const s = document.createElement('span'), n = document.createElement('b');
    s.className = 'face-sample'; s.textContent = '종이 위에 남은 값'; s.style.fontFamily = `"${familyOf(k, pick.sets)}"`;
    if (k === 'Direct') s.style.cssText += 'font-weight:400;font-style:normal';
    n.textContent = name;
    b.append(s, n);
    return b;
  }));

  const w = $id('dl-woff');
  w.href = pathOf();
  w.textContent = `${nameOf(pick.face, pick.sets)}${direct ? '' : ' ' + styleName()} WOFF2 (${direct ? 19 : KB[fileOf() + '.woff2']} KB)`;
  $id('css-snippet').textContent = cssText();
  if (!direct) lastLab = pick.face;        // 직결은 활자 데이터가 없어 체험은 마지막 서체로 남는다
  const now = { sets: pick.sets, name: lastLab, bold: pick.bold, italic: pick.italic };
  FontLab.set(now); Hero.set(now).catch((e) => console.error(e));
}
$id('pk-sets').addEventListener('click', (e) => { if (e.target.dataset.v) { pick.sets = +e.target.dataset.v; render(); } });
$id('pk-face').addEventListener('click', (e) => { if (e.target.dataset.v) { pick.face = e.target.dataset.v; render(); } });
$id('pk-style').addEventListener('click', (e) => { const k = e.target.dataset.v; if (k) { pick[k] = !pick[k]; render(); } });
$id('face-grid').addEventListener('click', (e) => {
  const b = e.target.closest('.face-card');
  if (!b) return;
  pick.face = b.dataset.v; render();
  $id('face-grid').querySelector(`[data-v="${pick.face}"]`).focus({ preventScroll: true });
});

function copyCss() {
  const btn = $id('copy-css-btn');
  navigator.clipboard?.writeText(cssText()).then(() => {
    btn.textContent = '복사됨';
    setTimeout(() => { btn.textContent = '복사'; }, 1400);
  });
}

// ── 시험지 ──
// 시험지와 글자 보기의 서체. 사이트 전체 서체(pick)와 따로 고른다
const typed = { sets: 3, face: 'Serif', bold: false, italic: false, ink: false };
function renderTester() {
  const direct = typed.face === 'Direct', ink = typed.ink && !direct, family = familyOf(typed.face, typed.sets), root = document.documentElement.style;
  root.setProperty('--t-face', `"${family}", sans-serif`);
  root.setProperty('--t-fw', typed.bold && !direct ? 700 : 400);
  root.setProperty('--t-fs', typed.italic && !direct ? 'italic' : 'normal');
  area.style.fontFamily = ink ? `"${family} Ink", "${family}"` : '';
  area.style.fontWeight = area.style.fontStyle = ink ? 'normal' : '';      // 사이트에는 잉크 기본 스타일만 있다
  for (const b of $id('ts-sets').children) { b.setAttribute('aria-pressed', +b.dataset.v === typed.sets); b.disabled = direct; }
  for (const b of $id('ts-face').children) b.setAttribute('aria-pressed', b.dataset.v === typed.face);
  for (const b of $id('ts-style').children) { b.setAttribute('aria-pressed', typed[b.dataset.v] && !ink); b.disabled = direct || ink; }
  $id('ts-ink').setAttribute('aria-pressed', ink); $id('ts-ink').classList.toggle('active', ink); $id('ts-ink').disabled = direct;
}
$id('ts-sets').addEventListener('click', (e) => { if (e.target.dataset.v) { typed.sets = +e.target.dataset.v; renderTester(); } });
$id('ts-face').addEventListener('click', (e) => { if (e.target.dataset.v) { typed.face = e.target.dataset.v; renderTester(); } });
$id('ts-style').addEventListener('click', (e) => { const k = e.target.dataset.v; if (k) { typed[k] = !typed[k]; renderTester(); } });
$id('ts-ink').onclick = () => { typed.ink = !typed.ink; renderTester(); };
renderTester();
for (const [id, prop, show] of [['size', 'fontSize', (v) => v + 'px'], ['lh', 'lineHeight', (v) => (v / 100).toFixed(2)], ['ls', 'letterSpacing', (v) => (v / 100).toFixed(2) + 'em']]) {
  $id(id + '-range').addEventListener('input', (e) => { area.style[prop] = $id(id + '-val').textContent = show(e.target.value); });
}
function setSwatch(mode) {
  stage.classList.remove('theme-carbon', 'theme-red');
  if (mode !== 'paper') stage.classList.add('theme-' + mode);
  document.querySelectorAll('.swatch').forEach((s) => s.classList.toggle('active', s.dataset.sw === mode));
}
const SAMPLES = [
  ['겹받침', '읽 앉 않 삶 밟 없 닳 뚫 값 깎 있\n쌍자음과 겹받침도 두 번 쳐서 만든다.'],
  ['긴 글', '동해물과 백두산이 마르고 닳도록\n작은 일도 무시하지 않고 최선을 다해야 한다.'],
  ['한영', 'GitHub에 PR을 올리고 Slack으로 공유했습니다.\nNotion에서 정리한 문서를 PDF로 내보냈어요.'],
];
function drawSamples() {
  $id('samples').replaceChildren(...SAMPLES.map(([name, text]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'keycap'; b.style.fontFamily = 'var(--font)'; b.textContent = name;
    b.onclick = () => { area.value = text; };
    return b;
  }));
}
function syncSound() {
  const on = window.OrotTypewriter ? OrotTypewriter.isEnabled() : false;
  $id('sound-btn').classList.toggle('on', on);
  $id('sound-btn').setAttribute('aria-pressed', on);
  $id('sound-label').textContent = on ? '소리 켬' : '소리 끔';
}
function toggleSound() { window.OrotTypewriter?.toggle(); syncSound(); }
for (const el of [area, $id('ink-text')]) el.addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey || !(e.key.length === 1 || ['Enter', 'Backspace', 'Process'].includes(e.key))) return;
  window.OrotTypewriter?.playKey({ Enter: 'enter', ' ': 'space', Backspace: 'backspace' }[e.key] || 'char');
});

// ── 글자 검사기 ──
const GLYPHS = {
  jamo: [...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ가나다라마바사아자차카타파하고노도로구누두루과귀왜웨의'],
  double: [...'깎쌍짱값닭삶밟없읊앉않닳뚫맑읽넓짧싫많끊몫넋얹훑핥괜했됐있었'],
  latin: [...'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'],
  punct: [...'`「」『』·–—…~()[]{}.,;:!?\'"-/→%@#&+='],
};
let toast;
function inspectGlyph(ch) {
  $id('loupe-char').textContent = ch;
  $id('loupe-code').textContent = 'U+' + ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0');
}
function showGlyphs(key) {
  document.querySelectorAll('[data-gset]').forEach((b) => b.classList.toggle('active', b.dataset.gset === key));
  inspectGlyph(GLYPHS[key][0]);
  $id('glyph-grid').replaceChildren(...GLYPHS[key].map((ch) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'glyph-cell'; b.textContent = ch;
    b.onmouseenter = b.onfocus = () => inspectGlyph(ch);
    b.onclick = () => {
      inspectGlyph(ch); area.value += ch;
      area.scrollTop = area.scrollHeight;
      $id('tester-stage').animate([{ boxShadow: 'inset 0 0 0 7px var(--ribbon)' }, { boxShadow: 'inset 0 0 0 0 var(--ribbon)' }], { duration: 650, easing: 'ease-out' });
      $id('glyph-toast').textContent = `시험지에 ${ch} 추가`;
      clearTimeout(toast); toast = setTimeout(() => { $id('glyph-toast').textContent = ''; }, 1400);
    };
    return b;
  }));
}

// ── 받기 ──
document.querySelectorAll('[data-zip]').forEach((a) => {
  const n = a.dataset.zip, mb = (KB[n + '.zip'] / 1024).toFixed(1);
  a.href = `https://github.com/CREE1116/orot-fonts/releases/latest/download/${n}.zip`;
  a.textContent = (n === 'Orot-web' ? '웹용 WOFF2 전체' : n.endsWith('-Ink') ? '잉크 서체 받기' : '서체 받기') + ` (${mb} MB)`;
});
showGlyphs('jamo'); drawSamples(); syncSound(); render();

// 고르기 줄은 내려 읽을 때 접히고 올리면 다시 나온다
{
  const bar = document.querySelector('.picker');
  let at = scrollY;
  addEventListener('scroll', () => {
    if (Math.abs(scrollY - at) < 6) return;
    bar.classList.toggle('away', scrollY > at && bar.getBoundingClientRect().top <= 0); at = scrollY;
  }, { passive: true });
}

// 밝기 버튼: 누르면 고른 쪽을 기억한다
{
  const root = document.documentElement, b = $id('theme-btn');
  const show = () => b.setAttribute('aria-pressed', root.dataset.theme === 'dark');
  b.onclick = () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('orot-theme', root.dataset.theme); } catch {} };
  new MutationObserver(show).observe(root, { attributeFilter: ['data-theme'] });
  show();
}
