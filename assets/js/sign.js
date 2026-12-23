/* Dot-matrix sign-off in the contact band (the site's dot style, after xiaoyanghu's closing thank-you):
   when the band comes into view, scattered dots fly in to spell the line, centered in the band; the pointer pushes them aside. */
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
    // In the space the words leave, a speech bubble with three dots: an open conversation.
    const tw = Math.max(...lines.map(t => o.measureText(t).width)), gap = size * 0.45, x1 = tw + gap, x2 = W - G * 2;
    if (x2 - x1 > size * 1.2) {
      const bw = Math.min(x2 - x1, size * 2.6), bh = Math.min(H * 0.62, bw * 0.62), bx = x1, by = (H - bh) / 2 - bh * 0.08;
      const th = Math.max(G * 2, Math.round(size * 0.12)), r = Math.min(bh * 0.32, size * 0.5);
      o.lineWidth = th; o.strokeStyle = '#f00'; o.lineJoin = 'round';
      o.beginPath();
      o.moveTo(bx + r, by); o.lineTo(bx + bw - r, by); o.quadraticCurveTo(bx + bw, by, bx + bw, by + r);
      o.lineTo(bx + bw, by + bh - r); o.quadraticCurveTo(bx + bw, by + bh, bx + bw - r, by + bh);
      o.lineTo(bx + bw * 0.34, by + bh); o.lineTo(bx + bw * 0.16, by + bh + bh * 0.32); o.lineTo(bx + bw * 0.2, by + bh);
      o.lineTo(bx + r, by + bh); o.quadraticCurveTo(bx, by + bh, bx, by + bh - r); o.lineTo(bx, by + r); o.quadraticCurveTo(bx, by, bx + r, by);
      o.closePath(); o.stroke();
      const dr = Math.max(G * 1.6, bh * 0.09);
      [0.3, 0.5, 0.7].forEach(f => { o.beginPath(); o.arc(bx + bw * f, by + bh / 2, dr, 0, 7); o.fill(); });
    }
    const d = o.getImageData(0, 0, W, H).data;
    pts = [];
    for (let y = G / 2; y < H; y += G) for (let x = G / 2; x < W; x += G) if (d[(Math.floor(y) * W + Math.floor(x)) * 4 + 3] > 120)
      pts.push({ tx: x, ty: y, sx: Math.random() * W, sy: Math.random() * H, d: Math.random() * 500 });
    // Center the drawn sign across the band (snapped to the dot grid), now that it spans the full width.
    if (pts.length) { const minX = Math.min(...pts.map(p => p.tx)), maxX = Math.max(...pts.map(p => p.tx)), off = Math.floor((W - (maxX - minX)) / 2 / G) * G - (minX - G / 2); if (off > 0) pts.forEach(p => { p.tx += off; }); }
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
