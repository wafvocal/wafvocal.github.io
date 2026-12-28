/* "Try it" blocks on case pages: one control on the project's real outputs. Config comes from a JSON script tag. */
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const el = (n, a = {}) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const pct = v => (Math.round(v * 10) / 10).toFixed(1) + '%';
  const fmt = n => Math.round(n).toLocaleString('en-US');

  /* Pokélytics: average team speed against win rate; select a speed range by dragging or with two sliders. */
  const scatter = (root, cfg) => {
    const svg = root.querySelector('.try-svg'), a = root.querySelector('.try-a'), b = root.querySelector('.try-b'), out = root.querySelector('.try-out');
    const X0 = 35, X1 = 120, L = 44, R = 12, T = 12, B = 34;
    const all = cfg.pts.filter(p => p[1] >= cfg.cut).length / cfg.pts.length * 100;
    let W = 720, H = 300, x, y, inv, band, dots = [];
    // Drawn at the plot's real width, so labels keep their size on a phone and the plot keeps its height.
    const draw = () => {
      W = Math.max(300, Math.round(svg.parentElement.clientWidth)); H = W < 560 ? 280 : 300;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('width', W); svg.setAttribute('height', H); svg.replaceChildren();
      x = v => L + (v - X0) / (X1 - X0) * (W - L - R); y = v => T + (1 - v) * (H - T - B); inv = px => X0 + (px - L) / (W - L - R) * (X1 - X0);
      const step = W < 560 ? 20 : 10;
      for (let v = 40; v <= 120; v += step) { svg.append(el('line', { class: 'try-grid', x1: x(v), x2: x(v), y1: T, y2: H - B })); const t = el('text', { class: 'try-tick', x: x(v), y: H - B + 18, 'text-anchor': 'middle' }); t.textContent = v; svg.append(t); }
      [0, 0.25, 0.5, 0.75, 1].forEach(v => { const t = el('text', { class: 'try-tick', x: L - 8, y: y(v) + 4, 'text-anchor': 'end' }); t.textContent = Math.round(v * 100) + '%'; svg.append(t); });
      const xl = el('text', { class: 'try-axis', x: W - R, y: H - 2, 'text-anchor': 'end' }); xl.textContent = 'Average base speed of the team →'; svg.append(xl);
      svg.append(el('line', { class: 'try-cut', x1: L, x2: W - R, y1: y(cfg.cut), y2: y(cfg.cut) }));
      const cl = el('text', { class: 'try-axis', x: L + 6, y: y(cfg.cut) - 6 }); cl.textContent = '57% win rate'; svg.append(cl);
      band = el('rect', { class: 'try-band', y: T, height: H - T - B }); svg.append(band);
      // Small vertical jitter: win rates take only a few dozen values, so identical teams would stack on one point.
      const g = el('g'); svg.append(g);
      dots = cfg.pts.map(([s, w], i) => { const j = (((i * 2654435761) >>> 0) % 1000) / 1000 - 0.5; const c = el('circle', { cx: x(s).toFixed(1), cy: (y(w) + j * 7).toFixed(1), r: W < 560 ? 2.2 : 2.6, class: w >= cfg.cut ? 'win' : 'lose' }); g.append(c); return [c, s, w]; });
      set();
    };
    function set() {
      let lo = +a.value, hi = +b.value; if (lo > hi) [lo, hi] = [hi, lo];
      band.setAttribute('x', x(lo)); band.setAttribute('width', Math.max(1, x(hi) - x(lo)));
      let n = 0, k = 0;
      dots.forEach(([c, s, w]) => { const on = s >= lo && s <= hi; c.classList.toggle('off', !on); if (on) { n++; if (w >= cfg.cut) k++; } });
      out.innerHTML = '';
      const strong = document.createElement('b'); strong.textContent = n ? pct(k / n * 100) : '–';
      out.append(strong, n ? ` of the ${fmt(n)} teams averaging speed ${lo} to ${hi} reached a 57% win rate. All teams: ${pct(all)}.` : ` No team averages speed ${lo} to ${hi}.`);
    }
    [a, b].forEach(r => r.addEventListener('input', set));
    let start = null;
    const at = e => { const r = svg.getBoundingClientRect(); return Math.round(Math.max(X0, Math.min(X1, inv((e.clientX - r.left) / r.width * W)))); };
    svg.addEventListener('pointerdown', e => { start = at(e); svg.setPointerCapture(e.pointerId); a.value = b.value = start; set(); });
    svg.addEventListener('pointermove', e => { if (start == null) return; const v = at(e); a.value = Math.min(start, v); b.value = Math.max(start, v); set(); });
    svg.addEventListener('pointerup', () => { start = null; if (+a.value === +b.value) { a.value = Math.max(X0, +a.value - 5); b.value = Math.min(X1, +b.value + 5); set(); } });
    let lastW = 0; new ResizeObserver(() => { const w = svg.parentElement.clientWidth; if (Math.abs(w - lastW) > 2) { lastW = w; requestAnimationFrame(draw); } }).observe(svg.parentElement);  // redraw next frame, so resizing never loops
  };

  /* Largest-remainder split of 100 squares, so the counts always add up to 100. */
  const split = (shares, n) => {
    const raw = shares.map(s => s / shares.reduce((p, q) => p + q, 0) * n), fl = raw.map(Math.floor);
    raw.map((r, i) => [r - fl[i], i]).sort((p, q) => q[0] - p[0]).slice(0, n - fl.reduce((p, q) => p + q, 0)).forEach(([, i]) => fl[i]++);
    return fl;
  };
  const seg = (root, go) => {
    const bs = [...root.querySelectorAll('.try-seg button')];
    bs.forEach(b => b.addEventListener('click', () => { bs.forEach(x => x.setAttribute('aria-pressed', String(x === b))); go(+b.dataset.i); }));
  };

  /* Wikipedia: 100 squares of arrivals, 2018 against 2025. */
  const waffle = (root, cfg) => {
    const box = root.querySelector('.try-waffle'), key = root.querySelector('.try-key');
    const cells = Array.from({ length: 100 }, (_, i) => { const c = document.createElement('i'); c.style.setProperty('--d', `${(i % 10) * 12 + Math.floor(i / 10) * 6}ms`); box.append(c); return c; });
    const show = s => {
      const n = split(cfg.rows.map(r => r[1][s]), 100); let k = 0;
      n.forEach((m, r) => { for (let j = 0; j < m; j++) cells[k++].dataset.r = r; });
      key.replaceChildren(...cfg.rows.map(([name, sh, per], r) => {
        const li = document.createElement('li'); li.dataset.r = r; if (r === cfg.hi) li.className = 'hi';
        const sw = document.createElement('i'), nm = document.createElement('span'), v = document.createElement('b'), d = document.createElement('small');
        nm.textContent = name; v.textContent = pct(sh[s]);
        d.textContent = `${(per[s] / 1e6).toFixed(1)}M requests a day` + (s ? `, ${sh[1] - sh[0] >= 0 ? '+' : '−'}${Math.abs(sh[1] - sh[0]).toFixed(1)} points since 2018` : '');
        li.append(sw, nm, v, d); return li;
      }));
    };
    seg(root, show); show(0);
  };

  /* Coursera: 200 dots, each half a percent of the test learners. */
  const dots = (root, cfg) => {
    const box = root.querySelector('.try-dots'), out = root.querySelector('.try-out');
    const ds = Array.from({ length: cfg.n }, (_, i) => { const c = document.createElement('i'); c.style.setProperty('--d', `${i * 3}ms`); box.append(c); return c; });
    const total = +cfg.total.replace(/,/g, '');
    const show = s => {
      const [name, p] = cfg.states[s], k = Math.round(p / 100 * cfg.n);
      ds.forEach((c, i) => c.classList.toggle('on', i < k));
      out.innerHTML = ''; const b = document.createElement('b'); b.textContent = pct(p);
      out.append(`${name}: `, b, ` of learners, about ${fmt(Math.round(p / 100 * total / 100) * 100)} of ${cfg.total}.`);
      if (s) out.append(` A list of popular courses reaches ${pct(cfg.states[0][1])}.`);
    };
    seg(root, show); show(0);
  };

  document.querySelectorAll('.try:not(.live-embed)').forEach(root => {
    const cfg = JSON.parse(root.querySelector('script[type="application/json"]').textContent);
    ({ scatter, waffle, dots })[cfg.kind](root, cfg);
  });
})();
