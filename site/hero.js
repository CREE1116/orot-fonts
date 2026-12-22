// 첫 화면: 활자가 하나씩 제자리에 찍히고 종이가 밀린다. 윤곽, 자리, 종이가 밀리는 폭은 폰트를 만든 활자 데이터 그대로다.
(function () {
  const cv = document.getElementById('hero'), c = cv.getContext('2d');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LINES = [['타자기', ''], ['생각', 'b'], ['글', 'i'], ['마음', 'b'], ['밤', 'i'], ['하루', 'bi']];   // 앞말, 오롯의 스타일
  const PITCH = 1.24, WIDE = 3.72, GRID = 0.125, LEAN = 6 * Math.PI / 180, OFFSET = 0.018;      // 길이는 글자 크기(1em) 단위
  const SETS = { 3: 'Sebeol', 4: 'Nebeol' };
  let W = 0, H = 0, S = 0, dpr = 1, left = 0, base = 0, spot = 0;
  let lab = null, family = '', look = {}, marks = [], queue = [], ends = [], row = 0, turn = 0, job = 0;
  let x = 0, y = 0, tx = 0, ty = 0, wet = 0.3, next = 0, last = 0, done = false, seen = true;

  function size() {
    const w = cv.clientWidth, h = cv.clientHeight;
    if (!w || !h) return;
    dpr = Math.min(devicePixelRatio || 1, 2); W = w; H = h;
    cv.width = W * dpr; cv.height = H * dpr;
    left = Math.max(W * 0.04, 18, (W - 1320) / 2 + W * 0.04);
    S = Math.min((W - left * 2) / WIDE, H / 1.72); spot = W * 0.5 - 0.42 * S;   // 찍히는 글자가 화면 한가운데 온다
    base = H - 0.6 * S;                                                    // 치는 줄의 바탕선
    for (const m of marks) m.img = null;
  }

  // 한 줄을 타격으로 푼다. 볼드는 같은 활자를 두 번, 기울임은 헤드가 기운 채로 친다
  function plan(word, style, n) {
    let pen = 0;
    const hits = [];
    const type = (text, b, i) => {
      const r = FontLab.compose(lab, text);
      for (const h of r.hits) for (const dx of b ? [-OFFSET / 2, OFFSET / 2] : [0]) hits.push({ id: h.id, x: pen + h.at / 1000 + dx, row: n, lean: i ? LEAN : 0 });
      pen += r.width / 1000;
    };
    const mark = (ch) => { c.font = `1000px "${family}"`; hits.push({ ch, x: pen, row: n, lean: 0 }); pen += c.measureText(ch).width / 1000; };
    const { bold, italic } = look;
    type(word, bold, italic); mark(','); pen += 0.255;
    type('오롯', style.includes('b') !== bold, style.includes('i') !== italic);   // 이미 볼드면 거꾸로 덜어 내 도드라지게
    type('이', bold, italic); mark('.');
    ends[n] = pen;
    return hits;
  }

  // 찍힌 자국 한 장: 번짐이나 마름, 리본 올이 칠 때마다 다르다
  function stain(m) {
    const k = S * dpr / 1000, o = document.createElement('canvas'), g = o.getContext('2d');
    o.width = Math.ceil(1250 * k); o.height = Math.ceil(1300 * k);
    const v = m.wet;
    g.translate(250 * k, 950 * k); g.scale(k, -k);
    g.fillStyle = g.strokeStyle = '#201e1b'; g.lineJoin = 'round';
    if (m.ch) { g.scale(1, -1); g.font = `1000px "${family}"`; g.fillText(m.ch, 0, 0); }
    else {
      const [d, path] = lab.slugs[m.id], p = new Path2D(path), up = lab.upper.includes(m.id);
      if (m.lean) {
        const [bx, by] = lab.body;
        if (up) g.translate(lab.head * Math.sin(m.lean), lab.head * (Math.cos(m.lean) - 1));
        g.translate(bx, by); g.rotate(-m.lean); g.translate(-bx, -by);
      }
      const w = Math.max(0, d + (v > 0 ? v * 7 : v * 4)) * 2;
      if (v > 0.25) { g.globalAlpha = 0.06 * v; g.lineWidth = w + 22 * v; g.stroke(p); g.globalAlpha = 1; }
      g.fill(p);
      if (w) { g.lineWidth = w; g.stroke(p); }
    }
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'destination-out';
    const dry = v < 0 ? -v : 0.03, unit = Math.max(0.6, 2.6 * k);
    for (let i = 0; i < 350 + dry * 5200; i++) {
      g.globalAlpha = 0.2 + Math.random() * (0.2 + dry * 0.6);
      const r = unit * (0.5 + Math.random() * (1 + dry * 2.2));
      g.fillRect(Math.random() * o.width, Math.random() * o.height, r * 1.8, r);
    }
    return o;
  }

  function strike(h) {
    wet = Math.max(-0.85, Math.min(0.9, wet + (Math.random() - 0.5) * 0.7));
    marks.push({ ...h, wet, dx: (Math.random() - 0.5) * 0.014, dy: (Math.random() - 0.5) * 0.02 });
  }

  function start(fresh) {
    if (fresh) { marks = []; row = 0; y = 0; x = -1.2; } else { row++; }
    done = false; ty = row * PITCH; tx = 0;
    const [word, style] = LINES[turn % LINES.length];
    queue = plan(word, style, row);
    marks = marks.filter((m) => m.row > row - 3);
    next = performance.now() + (fresh ? 350 : 620);
    if (calm) { queue.splice(0).forEach(strike); finish(); x = tx; y = ty; draw(); }
  }
  function finish() { done = true; tx = (spot - left) / S; next = performance.now() + 2100; }   // 다 치면 줄머리를 왼쪽에 맞춘다

  function draw() {
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
    // 찍는 자리는 화면에 고정이고, 모눈이 인쇄된 종이가 글자와 함께 밀린다
    const ox = spot - x * S, oy = base - y * S, step = GRID * S;
    c.fillStyle = '#fbf8ef'; c.fillRect(0, 0, W, H);
    for (const bold of [false, true]) {
      c.beginPath();
      for (let n = Math.ceil(-ox / step); ox + n * step < W; n++) if ((n % 8 === 0) === bold) { c.moveTo(ox + n * step, 0); c.lineTo(ox + n * step, H); }
      for (let n = Math.ceil(-oy / step); oy + n * step < H; n++) if ((n % 8 === 0) === bold) { c.moveTo(0, oy + n * step); c.lineTo(W, oy + n * step); }
      c.strokeStyle = bold ? 'rgba(74, 112, 122, 0.42)' : 'rgba(74, 112, 122, 0.17)'; c.lineWidth = bold ? 1.4 : 1; c.stroke();
    }
    for (const m of marks) {
      m.img ??= stain(m);
      c.drawImage(m.img, ox + (m.x + m.dx - 0.25) * S, oy + (m.row * PITCH + m.dy - 0.95) * S, m.img.width / dpr, m.img.height / dpr);
    }
  }

  function tick(now) {
    requestAnimationFrame(tick);
    if (!seen || !lab || calm) return;
    const dt = Math.min(50, now - last); last = now;
    if (now >= next) {
      if (queue.length) { strike(queue.shift()); next = now + 150; }
      else if (!done) finish();
      else { turn++; start(false); }
    }
    if (queue.length) tx = queue[0].x;                                      // 치자마자 다음 활자 자리로 종이를 흘려 보낸다
    const slow = done ? 260 : 75, k = 1 - Math.exp(-dt / slow);
    x += (tx - x) * k; y += (ty - y) * (1 - Math.exp(-dt / 110));
    draw();
  }

  window.Hero = {
    async set({ sets, name, bold, italic }) {
      const id = ++job, fam = `Orot ${SETS[sets]} ${name}`;
      const [got] = await Promise.all([FontLab.load(sets, name), document.fonts.load(`100px "${fam}"`, ',.')]);
      if (id !== job) return;
      lab = got; family = fam; look = { bold, italic };
      size(); start(true);
    },
  };
  new ResizeObserver(() => { size(); if (lab) draw(); }).observe(cv);
  new IntersectionObserver((l) => { seen = l[0].isIntersecting; }).observe(cv);
  requestAnimationFrame(tick);
})();
