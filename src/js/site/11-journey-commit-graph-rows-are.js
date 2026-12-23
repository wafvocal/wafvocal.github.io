/* Journey as a commit graph: rows are HTML; this draws the lanes behind them as one SVG, measured from the rows,
   and redraws when the layout changes. Hovering or focusing a row lights its segment; the chips light one kind. */
(() => {
  const root = document.querySelector('.cg'); if (!root) return;
  const body = root.querySelector('.cg-body'), svg = root.querySelector('.cg-svg'), rows = [...root.querySelectorAll('.cg-row')];
  const NS = 'http://www.w3.org/2000/svg';
  const el = (n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const draw = () => {
    svg.replaceChildren();
    const bb = body.getBoundingClientRect(), g0 = rows[0].querySelector('.cg-g').getBoundingClientRect();
    const W = parseFloat(getComputedStyle(root).getPropertyValue('--lane')) || 16;
    svg.setAttribute('width', bb.width); svg.setAttribute('height', bb.height); svg.setAttribute('viewBox', `0 0 ${bb.width} ${bb.height}`);
    const X = l => g0.left - bb.left + W / 2 + l * W;
    const Y = r => r.querySelector('.cg-t').getBoundingClientRect().top - bb.top + 11;
    const R = rows.map(r => ({ lane: +r.dataset.lane, kind: r.dataset.kind, from: r.dataset.from != null ? +r.dataset.from : null, g: r.dataset.g, seg: r.dataset.seg, y: Y(r) }));
    const nowY = R.find(o => o.kind === 'now').y, endY = R.find(o => o.kind === 'future').y;
    const lines = el('g', {}), dots = el('g', {});
    const path = (d, o, extra = '') => lines.append(el('path', { d, class: `cg-p cg-${o.g}${extra}`, 'data-g': o.g, 'data-seg': o.seg }));
    const C = 24; // height of a branch or merge curve
    const curve = (xa, xb, y) => `C${xa},${y - C / 2} ${xb},${y - C / 2} ${xb},${y}`;
    const open = {};
    R.forEach(o => {
      if (o.kind === 'root') open[o.lane] = o;
      if (o.kind === 'start') { open[o.lane] = o; path(`M${X(o.from)},${o.y - C} ${curve(X(o.from), X(o.lane), o.y)}`, o); }
      if (o.kind === 'end') { path(`M${X(o.lane)},${open[o.lane].y} V${o.y - C} ${curve(X(o.lane), X(o.from), o.y)}`, o); delete open[o.lane]; }
    });
    for (const l in open) {
      const o = open[l], lane = +l;
      path(`M${X(lane)},${o.y} V${nowY}`, o);
      if (lane === 0) path(`M${X(0)},${nowY} V${endY}`, o, ' cg-plan');
      if (lane === 1) path(`M${X(1)},${nowY} V${endY - C} ${curve(X(1), X(0), endY)}`, o, ' cg-plan');
    }
    R.forEach(o => {
      const a = { 'data-g': o.g, 'data-seg': o.seg };
      if (o.kind === 'now') {
        dots.append(el('rect', { x: X(0) - 7, y: o.y - 7, width: 14, height: 14, rx: 3, class: 'cg-now' }));
        for (const l in open) if (+l) dots.append(el('circle', { cx: X(+l), cy: o.y, r: 3.5, class: `cg-tip cg-${open[l].g}` }));
      } else if (o.kind === 'future') dots.append(el('circle', { cx: X(0), cy: o.y, r: 6.5, class: 'cg-open' }));
      else if (o.kind === 'end') dots.append(el('circle', { cx: X(o.from), cy: o.y, r: 4, class: `cg-merge cg-${o.g}`, ...a }));
      else dots.append(el('circle', { cx: X(o.lane), cy: o.y, r: 5.5, class: `cg-dot cg-${o.g}`, ...a }));
    });
    svg.append(lines, dots);
    light(cur.seg, cur.g);
  };
  const cur = { seg: null, g: null };
  function light(seg, g) {
    cur.seg = seg; cur.g = g;
    const on = e => seg ? e.dataset.seg === seg : g ? e.dataset.g === g : false;
    root.classList.toggle('cg-focus', !!(seg || g));
    svg.querySelectorAll('[data-g]').forEach(e => e.classList.toggle('lit', on(e)));
    rows.forEach(r => r.classList.toggle('lit', r.dataset.seg !== '' && on(r)));
  }
  let q = 0; const later = () => { cancelAnimationFrame(q); q = requestAnimationFrame(draw); };
  new ResizeObserver(later).observe(body);
  if (document.fonts) document.fonts.ready.then(later);
  draw();
  let chip = null;
  rows.forEach(r => {
    if (!r.dataset.seg) return;
    const on = () => light(r.dataset.seg, null), off = () => light(null, chip);
    r.addEventListener('mouseenter', on); r.addEventListener('mouseleave', off);
    r.addEventListener('focusin', on); r.addEventListener('focusout', off);
  });
  root.querySelectorAll('.cg-chip').forEach(b => b.addEventListener('click', () => {
    chip = chip === b.dataset.g ? null : b.dataset.g;
    root.querySelectorAll('.cg-chip').forEach(c => c.setAttribute('aria-pressed', String(c.dataset.g === chip)));
    light(null, chip);
  }));
})();

