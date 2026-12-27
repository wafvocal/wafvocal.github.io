/* Dot-matrix chart viewer on the cover: square dots fly between seven shapes, each drawn from one project's real numbers.
   Shapes are rasterized offscreen (red = highlight, green = context, blue = dim) and sampled on a fixed grid. */
(() => {
  const stage = document.getElementById('v-stage');
  if (!stage) return;
  const cv = document.createElement('canvas');
  cv.setAttribute('aria-hidden', 'true');
  stage.prepend(cv);
  stage.classList.add('live');
  const ctx = cv.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const G = 5, SQ = 3;
  let W = 0, H = 0, dpr = 1, shapes = [], parts = [], cur = 0, t0 = 0, raf = 0, px = -999, py = -999;
  const css = () => { const s = getComputedStyle(document.documentElement); return { hi: s.getPropertyValue('--accent').trim(), ctx: s.getPropertyValue('--ink-2').trim(), dim: s.getPropertyValue('--line-2').trim(), grid: s.getPropertyValue('--line').trim() }; };
  let col = css();
  const disp = () => getComputedStyle(document.documentElement).getPropertyValue('--font-display').trim();

  // Each shape draws into an offscreen 2D context of size w x h. R = highlight, G = context, B = dim.
  const HI = '#ff0000', CX = '#00ff00', DM = '#0000ff';
  const big = (o, txt, x, y, size, color, align = 'left') => { o.fillStyle = color; o.textAlign = align; o.textBaseline = 'alphabetic'; o.font = `800 ${size}px ${disp()}`; o.fillText(txt, x, y); };
  const DRAW = [
    // Ranked match: number line, arcs from the hero average to +3.4 and -2.6
    (o, w, h) => {
      const y = h * 0.8, X = v => w * 0.08 + (v + 4) / 8 * w * 0.84;
      o.fillStyle = DM; o.fillRect(X(-4), y - 2, X(4) - X(-4), 4);
      for (let v = -4; v <= 4; v++) o.fillRect(X(v) - 2, y - (v ? 8 : 16), 4, v ? 16 : 32);
      const arc = (v, c) => { o.strokeStyle = c; o.lineWidth = 11; o.beginPath(); o.moveTo(X(0), y); o.quadraticCurveTo((X(0) + X(v)) / 2, y - h * 0.08 * Math.abs(v), X(v), y); o.stroke(); o.fillStyle = c; o.beginPath(); o.arc(X(v), y, 13, 0, 7); o.fill(); };
      arc(-2.6, CX); arc(3.4, HI);
      big(o, '+3.4', X(3.4), h * 0.3, h * 0.27, HI, 'right'); big(o, '−2.6', X(-2.6), h * 0.46, h * 0.2, CX, 'left');
    },
    // Wikipedia: slope from 2018 to 2025, article links highlighted
    (o, w, h) => {
      const x1 = w * 0.24, x2 = w * 0.58, Y = v => h * 0.88 - (v - 20) / 30 * h * 0.72;
      o.fillStyle = DM; o.fillRect(x1 - 2, h * 0.1, 4, h * 0.8); o.fillRect(x2 - 2, h * 0.1, 4, h * 0.8);
      const line = (a, b, c) => { o.strokeStyle = c; o.lineWidth = 11; o.beginPath(); o.moveTo(x1, Y(a)); o.lineTo(x2, Y(b)); o.stroke(); o.fillStyle = c; for (const [x, v] of [[x1, a], [x2, b]]) { o.beginPath(); o.arc(x, Y(v), 12, 0, 7); o.fill(); } };
      line(46.8, 44.5, CX); line(24.0, 35.9, HI);
      big(o, '35.9%', x2 + w * 0.04, Y(35.9) + h * 0.09, h * 0.22, HI); big(o, '24.0%', x1 - 18, Y(24) + h * 0.05, h * 0.13, HI, 'right');
    },
    // Coursera: two 10 x 10 unit grids, each square 1% of test learners
    (o, w, h) => {
      const c = 4 * G, s = 3 * G - 1;
      const grid = (gx, n, on) => { for (let i = 0; i < 100; i++) { const r = Math.floor(i / 10), k = i % 10; o.fillStyle = i < n ? on : DM; o.fillRect(gx + k * c, h * 0.06 + r * c, s, s); } };
      grid(w * 0.06, 36, HI); grid(w * 0.06 + 11 * c, 16, CX);
      big(o, '36.4%', w * 0.95, h * 0.97, h * 0.24, HI, 'right');
    },
    // Address: wrong towns per 1,000 filled, exact matching against R1, with the 20 per 1,000 target shaded
    (o, w, h) => {
      const x0 = w * 0.08, X = v => x0 + v / 200 * w * 0.84, rows = [[189, CX], [46, CX], [0.7, HI]];
      o.fillStyle = DM; o.fillRect(x0, h * 0.1, X(20) - x0, h * 0.72);
      rows.forEach(([v, c], i) => { const y = h * (0.2 + i * 0.24); o.fillStyle = c; o.fillRect(x0, y - 3, Math.max(6, X(v) - x0), 6); o.beginPath(); o.arc(X(v), y, 14, 0, 7); o.fill(); });
      o.fillStyle = DM; o.fillRect(x0, h * 0.86, w * 0.84, 4);
      big(o, '0.7', w * 0.95, h * 0.78, h * 0.3, HI, 'right');
    },
    // Pokémon: recall as a ring; F1, accuracy and precision as labeled bars on one 0 to 100% track, so they read
    // as scores to compare, not as groups
    (o, w, h) => {
      const ring = (cx, cy, r, th, v, c) => { o.lineWidth = th; o.strokeStyle = DM; o.beginPath(); o.arc(cx, cy, r, 0, 7); o.stroke(); o.strokeStyle = c; o.beginPath(); o.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * v / 100); o.stroke(); };
      const R = h * 0.34; ring(w * 0.25, h * 0.5, R, 18, 66, HI);
      big(o, '66%', w * 0.25, h * 0.5 + R * 0.28, R * 0.8, HI, 'center');
      const x0 = w * 0.56, len = w * 0.4;
      [['F1', 63], ['ACC', 62], ['PREC', 60]].forEach(([k, v], i) => {
        const y = h * (0.3 + i * 0.25);
        big(o, `${k} ${v}`, x0, y - h * 0.035, h * 0.11, CX);
        o.fillStyle = DM; o.fillRect(x0, y, len, 8); o.fillStyle = CX; o.fillRect(x0, y, len * v / 100, 8);
      });
    },
    // Reddit: four groups as circles with area proportional to share, bridge users highlighted
    (o, w, h) => {
      const sh = [[37.5, CX], [34.9, CX], [15.1, CX], [12.3, HI]], k = sh.reduce((a, [v]) => a + Math.sqrt(v / 37.5), 0), rmax = Math.min(h * 0.34, (w * 0.82) / (2 * k));
      let x = w * 0.06; const base = h * 0.94;
      sh.forEach(([v, c]) => { const r = rmax * Math.sqrt(v / 37.5); o.fillStyle = c; o.beginPath(); o.arc(x + r, base - r, r, 0, 7); o.fill(); x += 2 * r + w * 0.03; });
      big(o, '12.3%', w * 0.95, h * 0.3, h * 0.22, HI, 'right');
    },
    // Location intelligence: five needs across; the proposed platform first, then the five tools by how many needs they meet
    (o, w, h) => {
      const rows = [5, 2, 1, 1, 0, 0], c = Math.min(w * 0.11, h * 0.15), x0 = w * 0.05, y0 = h * 0.05;
      rows.forEach((n, i) => { for (let k = 0; k < 5; k++) { const on = k < n; o.fillStyle = i === 0 ? HI : on ? CX : DM; o.beginPath(); o.arc(x0 + c * (k + 0.5), y0 + c * (i + 0.5), c * (on ? 0.36 : 0.16), 0, 7); o.fill(); } });
      big(o, '5/5', w * 0.95, h * 0.62, h * 0.32, HI, 'right');
    },
    // Global terrorism: deaths per year, 2000 to 2020, the 2014 peak highlighted
    (o, w, h) => {
      const v = [4394, 7729, 4797, 3317, 5716, 6343, 9316, 12825, 9244, 9277, 7829, 8246, 15498, 22279, 44648, 38993, 35239, 26897, 23291, 20412, 22847];
      const x0 = w * 0.05, bw = w * 0.9 / v.length, base = h * 0.94, Y = n => n / 44648 * h * 0.62;
      o.fillStyle = DM; o.fillRect(x0, base, w * 0.9, 4);
      v.forEach((n, i) => { o.fillStyle = i === 14 ? HI : CX; o.fillRect(x0 + i * bw + 2, base - Y(n), bw - 6, Y(n)); });
      big(o, '44,648', w * 0.08, h * 0.26, h * 0.22, HI, 'left');
    },
  ];

  const sample = fn => {
    const off = document.createElement('canvas'); off.width = W; off.height = H;
    const o = off.getContext('2d');
    const bw = Math.min(W, H * 1.6), bh = bw / 1.6;
    o.translate(Math.round((W - bw) / 2), Math.round((H - bh) / 2)); fn(o, bw, bh); o.setTransform(1, 0, 0, 1, 0, 0);
    const d = o.getImageData(0, 0, W, H).data, pts = [];
    for (let y = G / 2; y < H; y += G) for (let x = G / 2; x < W; x += G) {
      const i = (Math.floor(y) * W + Math.floor(x)) * 4;
      if (d[i + 3] > 120) pts.push({ x, y, c: d[i] > 128 ? 'hi' : d[i + 1] > 128 ? 'ctx' : 'dim' });
    }
    return pts.sort((a, b) => a.x - b.x || a.y - b.y);
  };

  const size = () => {
    const r = stage.getBoundingClientRect();
    W = Math.max(200, Math.round(r.width)); H = Math.max(120, Math.round(r.height)); dpr = Math.min(3, devicePixelRatio || 1);
    cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px';
    ctx.setTransform(1, 0, 0, 1, 0, 0);   // draw in device pixels so every dot lands on whole pixels at any zoom
    shapes = DRAW.map(sample);
    const n = Math.max(...shapes.map(s => s.length));
    parts = Array.from({ length: n }, (_, i) => { const p = shapes[cur][i % shapes[cur].length]; return { x: p.x, y: p.y, sx: p.x, sy: p.y, tx: p.x, ty: p.y, c: p.c, pc: p.c, c2: p.c, a: i < shapes[cur].length ? 1 : 0, pa: 1, ta: 1, d: 0, bend: 0 }; });
    parts.forEach(p => { p.ta = p.pa = p.a = 1; });
  };

  const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const DUR = 950, SPREAD = 420;
  const go = i => {
    const tgt = shapes[i];
    const order = parts.map((p, k) => k).sort((a, b) => parts[a].x - parts[b].x || parts[a].y - parts[b].y);
    order.forEach((k, j) => {
      const p = parts[k], q = tgt[Math.floor(j * tgt.length / parts.length)];
      p.sx = p.x; p.sy = p.y; p.pc = p.c; p.pa = p.a;
      p.tx = q.x; p.ty = q.y; p.c2 = q.c; p.ta = 1;
      p.d = Math.random() * SPREAD; p.bend = (Math.random() - 0.5) * 80;
    });
    cur = i; t0 = performance.now();
    if (reduce) { parts.forEach(p => { p.x = p.tx; p.y = p.ty; p.c = p.c2; p.a = p.ta; }); draw(); return; }
    loop();
  };

  // Dots snap to whole device pixels: same size and spacing at every browser zoom level.
  const draw = () => {
    const D = dpr, sq = Math.max(2, Math.round(SQ * D)), gd = Math.max(1, Math.round(1.5 * D)), half = Math.floor(sq / 2), gh = Math.floor(gd / 2);
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = col.grid;
    for (let y = G / 2; y < H; y += G) for (let x = G / 2; x < W; x += G) ctx.fillRect(Math.round(x * D) - gh, Math.round(y * D) - gh, gd, gd);
    for (const p of parts) {
      if (p.a < 0.02) continue;
      let x = p.x, y = p.y;
      const dx = x - px, dy = y - py, dd = dx * dx + dy * dy;
      if (dd < 2500) { const f = (1 - Math.sqrt(dd) / 50) * 14; const m = Math.sqrt(dd) || 1; x += dx / m * f; y += dy / m * f; }
      ctx.globalAlpha = p.a;
      ctx.fillStyle = col[p.c] || col.ctx;
      ctx.fillRect(Math.round(x * D) - half, Math.round(y * D) - half, sq, sq);
    }
    ctx.globalAlpha = 1;
  };

  const loop = () => {
    cancelAnimationFrame(raf);
    const step = now => {
      let moving = false;
      for (const p of parts) {
        const t = Math.min(1, Math.max(0, (now - t0 - p.d) / DUR));
        if (t < 1) moving = true;
        const e = ease(t), s = Math.sin(Math.PI * e);
        p.x = p.sx + (p.tx - p.sx) * e + s * p.bend * 0.5;
        p.y = p.sy + (p.ty - p.sy) * e - s * Math.abs(p.bend) * 0.4;
        p.a = p.pa + (p.ta - p.pa) * e;
        p.c = e < 0.5 ? p.pc : p.c2;
      }
      draw();
      if (moving || px > -999) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };

  stage.addEventListener('pointermove', e => { if (reduce) return; const r = cv.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; loop(); });
  stage.addEventListener('pointerleave', () => { px = py = -999; loop(); });
  new MutationObserver(() => { col = css(); draw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  let rt = 0; const redo = () => { clearTimeout(rt); rt = setTimeout(() => { size(); draw(); }, 120); };
  new ResizeObserver(redo).observe(stage);
  // Browser zoom changes the device pixel ratio without always resizing the stage; watch for that too.
  const watchDpr = () => { const mq = matchMedia(`(resolution: ${devicePixelRatio}dppx)`); mq.addEventListener('change', () => { redo(); watchDpr(); }, { once: true }); };
  watchDpr();

  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { size(); draw(); });
  window.__morphTo = i => { if (shapes.length) go(i); };
})();
