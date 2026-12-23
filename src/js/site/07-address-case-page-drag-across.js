/* Address case page: drag across the three test suites, switch the metric; values are the README's hold-out figures */
(() => {
  const box = document.getElementById('scrub');
  if (!box) return;
  const D = JSON.parse(box.dataset.series);
  const suites = D.suites, metrics = D.metrics;
  const svg = box.querySelector('svg'), read = box.querySelector('.scrub-read b'), sub = box.querySelector('.scrub-read span');
  const btns = [...box.querySelectorAll('.scrub-metrics button')];
  const narrow = box.clientWidth < 520;
  const W = narrow ? 360 : 640, H = narrow ? 240 : 260, L = narrow ? 34 : 60, R = narrow ? 34 : 40, T = 24, B = 44;
  const X = i => L + i * (W - L - R) / (suites.length - 1);
  let m = 0, pos = 0, hand = 0;
  const ns = 'http://www.w3.org/2000/svg', el = (n, a) => { const e = document.createElementNS(ns, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const scale = mt => { const vals = mt.values.flatMap(v => [v.v, v.lo ?? v.v, v.hi ?? v.v]).concat(mt.target ?? []); let lo = Math.min(...vals), hi = Math.max(...vals); const pad = (hi - lo) * 0.25 || 2; lo = Math.max(0, lo - pad); hi = Math.min(100, hi + pad); return v => T + (H - T - B) * (1 - (v - lo) / (hi - lo)); };
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.append(el('line', { class: 'sc-axis', x1: L, x2: W - R, y1: H - B, y2: H - B }));
  const target = el('line', { class: 'sc-target', x1: L, x2: W - R }), targetL = el('text', { class: 'sc-target-l', x: W - R, 'text-anchor': 'end' });
  const line = el('path', { class: 'sc-line' }), guide = el('line', { class: 'sc-guide' });
  svg.append(target, targetL, line, guide);
  const ints = suites.map(() => svg.appendChild(el('line', { class: 'sc-int' })));
  const dots = suites.map(() => svg.appendChild(el('circle', { class: 'sc-dot', r: 6 })));
  suites.forEach((s, i) => { const t = el('text', { class: 'sc-lab', x: X(i), y: H - 16, 'text-anchor': 'middle' }); t.textContent = s; svg.append(t); });
  const handle = svg.appendChild(el('circle', { class: 'sc-hand', r: 9 }));
  const tag = svg.appendChild(el('g', { class: 'sc-tag' }));
  const tagBg = tag.appendChild(el('rect', { rx: 8, height: 50 }));
  const tagV = tag.appendChild(el('text', { class: 'sc-tag-v', x: 12, y: 24 }));
  const tagS = tag.appendChild(el('text', { class: 'sc-tag-s', x: 12, y: 41 }));
  let Y = scale(metrics[0]);
  const render = () => {
    const mt = metrics[m]; Y = scale(mt);
    line.setAttribute('d', mt.values.map((v, i) => `${i ? 'L' : 'M'}${X(i)} ${Y(v.v).toFixed(1)}`).join(''));
    mt.values.forEach((v, i) => { dots[i].setAttribute('cx', X(i)); dots[i].setAttribute('cy', Y(v.v)); ints[i].setAttribute('x1', X(i)); ints[i].setAttribute('x2', X(i)); ints[i].setAttribute('y1', Y(v.lo ?? v.v)); ints[i].setAttribute('y2', Y(v.hi ?? v.v)); });
    const hasT = mt.target != null; target.style.display = targetL.style.display = hasT ? '' : 'none';
    if (hasT) { target.setAttribute('y1', Y(mt.target)); target.setAttribute('y2', Y(mt.target)); targetL.setAttribute('y', Y(mt.target) - 6); targetL.textContent = `${mt.target}% target`; }
    place();
  };
  const place = () => {
    const mt = metrics[m], i = Math.round(hand), v = mt.values[i];
    const x = L + hand * (W - L - R) / (suites.length - 1), i0 = Math.floor(hand), i1 = Math.min(suites.length - 1, i0 + 1), f = hand - i0;
    const y = Y(mt.values[i0].v) + (Y(mt.values[i1].v) - Y(mt.values[i0].v)) * f;
    handle.setAttribute('cx', x); handle.setAttribute('cy', y);
    guide.setAttribute('x1', x); guide.setAttribute('x2', x); guide.setAttribute('y1', T); guide.setAttribute('y2', H - B);
    read.textContent = `${v.v.toFixed(1)}%`;
    tagV.textContent = `${v.v.toFixed(1)}%`;
    tagS.textContent = v.lo != null ? `${suites[i]}, 95% interval ${v.lo.toFixed(1)} to ${v.hi.toFixed(1)}` : suites[i];
    const tw = Math.max(tagV.getComputedTextLength(), tagS.getComputedTextLength()) + 24;
    tagBg.setAttribute('width', tw);
    const tx = x + 16 + tw > W - 4 ? x - 16 - tw : x + 16, ty = Math.min(H - B - 54, Math.max(4, y - 60));
    tag.setAttribute('transform', `translate(${tx.toFixed(1)},${ty.toFixed(1)})`);
    sub.textContent = `${mt.name}, ${suites[i]} suite` + (v.lo != null ? `, 95% interval ${v.lo.toFixed(1)} to ${v.hi.toFixed(1)}` : '');
    svg.setAttribute('aria-valuenow', i + 1); svg.setAttribute('aria-valuetext', `${suites[i]}: ${mt.name} ${v.v}%`);
  };
  const toHand = e => { const r = svg.getBoundingClientRect(); const x = (e.clientX - r.left) * W / r.width; return Math.min(suites.length - 1, Math.max(0, (x - L) / ((W - L - R) / (suites.length - 1)))); };
  let dragging = false, raf = 0;
  const settle = () => { cancelAnimationFrame(raf); const to = Math.round(hand); const step = () => { hand += (to - hand) * 0.25; if (Math.abs(to - hand) < 0.01) hand = to; place(); if (hand !== to) raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); };
  svg.addEventListener('pointerdown', e => { dragging = true; svg.setPointerCapture(e.pointerId); cancelAnimationFrame(raf); hand = toHand(e); place(); });
  svg.addEventListener('pointermove', e => { if (dragging) { hand = toHand(e); place(); } });
  svg.addEventListener('pointerup', () => { dragging = false; settle(); });
  svg.addEventListener('keydown', e => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!k) return; e.preventDefault(); hand = Math.min(suites.length - 1, Math.max(0, Math.round(hand) + k)); place(); });
  btns.forEach((b, i) => b.addEventListener('click', () => { m = i; btns.forEach((x, k) => x.setAttribute('aria-pressed', String(k === i))); render(); }));
  render();
})();


