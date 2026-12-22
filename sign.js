/* Dot-matrix sign-off in the contact band (the site's dot style, after xiaoyanghu's closing thank-you):
   when the band comes into view, scattered dots fly in to spell the line; the pointer pushes them aside. */
(() => {
  const cv = document.querySelector('.dots-sign');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const G = 5, SQ = 3;
  let W = 0, H = 0, D = 1, pts = [], t0 = 0, raf = 0, px = -999, py = -999, shown = false;
  const color = () => getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
  const dim = () => getComputedStyle(document.documentElement).getPropertyValue('--line').trim();
  let col = color(), grid = dim();
  // On wide screens the sign runs from under the Contact heading to the bottom of the contact list.
  const list = document.querySelector('.contact-list'), wide = matchMedia('(min-width: 861px)');
  const fit = () => { if (!list) return; cv.style.height = wide.matches ? Math.max(150, Math.round(list.getBoundingClientRect().bottom - cv.getBoundingClientRect().top)) + 'px' : ''; };
  const build = () => {
    fit();
    const r = cv.getBoundingClientRect(), dpr = Math.min(3, devicePixelRatio || 1); D = dpr;
    W = Math.round(r.width); H = Math.round(r.height);
    if (!W || !H) { pts = []; return; }  // hidden (print, or a collapsed layout): nothing to draw
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = document.createElement('canvas'); off.width = W; off.height = H;
    const o = off.getContext('2d'), fam = getComputedStyle(document.documentElement).getPropertyValue('--font-display');
    // A "|" in data-text breaks the sign into lines; each line gets an equal band of the height.
    const lines = cv.dataset.text.split('|'), n = lines.length;
    let size = H * 0.9 / n; o.font = `800 ${size}px ${fam}`;
    const w = Math.max(...lines.map(t => o.measureText(t).width));
    if (w > W * 0.98) { size *= (W * 0.98) / w; o.font = `800 ${size}px ${fam}`; }
    o.fillStyle = '#f00'; o.textBaseline = 'middle'; lines.forEach((t, i) => o.fillText(t, 0, H * (i + 0.5) / n));
    // In the space the words leave, an arrow points across to the contact details.
    const tw = Math.max(...lines.map(t => o.measureText(t).width)), gap = size * 0.35, x1 = tw + gap, x2 = W - G * 2;
    if (x2 - x1 > size * 0.9) {
      const th = Math.max(G * 2, Math.round(size * 0.14)), y = H / 2, head = Math.min(size * 0.55, (x2 - x1) * 0.45);
      o.fillRect(x1, y - th / 2, x2 - x1 - head * 0.6, th);
      o.beginPath(); o.moveTo(x2, y); o.lineTo(x2 - head, y - head * 0.8); o.lineTo(x2 - head, y + head * 0.8); o.closePath(); o.fill();
    }
    const d = o.getImageData(0, 0, W, H).data;
    pts = [];
    for (let y = G / 2; y < H; y += G) for (let x = G / 2; x < W; x += G) if (d[(Math.floor(y) * W + Math.floor(x)) * 4 + 3] > 120)
      pts.push({ tx: x, ty: y, sx: Math.random() * W, sy: Math.random() * H, d: Math.random() * 500 });
  };
  const ease = t => 1 - Math.pow(1 - t, 3);
  const draw = now => {
    // Dots snap to whole device pixels so they keep their shape at any browser zoom
    const sq = Math.max(2, Math.round(SQ * D)), hf = Math.floor(sq / 2), gd = Math.max(1, Math.round(1.2 * D)), gh = Math.floor(gd / 2);
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.fillStyle = grid;
    for (let y = G / 2; y < H; y += G) for (let x = G / 2; x < W; x += G) ctx.fillRect(Math.round(x * D) - gh, Math.round(y * D) - gh, gd, gd);
    ctx.fillStyle = col;
    let moving = false;
    for (const p of pts) {
      const u = reduce ? 1 : Math.min(1, Math.max(0, (now - t0 - p.d) / 1100));
      if (u < 1) moving = true;
      const e = shown ? ease(u) : 0;
      let x = p.sx + (p.tx - p.sx) * e, y = p.sy + (p.ty - p.sy) * e;
      const dx = x - px, dy = y - py, dd = dx * dx + dy * dy;
      if (dd < 1600) { const m = Math.sqrt(dd) || 1, f = (1 - m / 40) * 12; x += dx / m * f; y += dy / m * f; }
      ctx.globalAlpha = shown ? 0.25 + 0.75 * e : 0.15;
      ctx.fillRect(Math.round(x * D) - hf, Math.round(y * D) - hf, sq, sq);
    }
    ctx.globalAlpha = 1;
    raf = (moving || px > -999) ? requestAnimationFrame(draw) : 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
  const start = () => { build(); t0 = performance.now(); kick(); };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
    build(); kick();
    new IntersectionObserver((es, io) => es.forEach(x => { if (x.isIntersecting) { shown = true; t0 = performance.now(); kick(); io.disconnect(); } }), { threshold: 0.6 }).observe(cv);
  });
  cv.addEventListener('pointermove', e => { if (reduce) return; const r = cv.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; kick(); });
  cv.addEventListener('pointerleave', () => { px = py = -999; kick(); });
  new MutationObserver(() => { col = color(); grid = dim(); kick(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  let rt = 0; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { build(); kick(); }, 150); });
})();
