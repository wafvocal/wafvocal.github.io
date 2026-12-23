/* Figure viewer: an image or chart grows out of its place with a soft spring and the page blurs behind it.
   Inside: wheel or pinch zooms toward the pointer, dragging pans, double-click zooms in or resets, and dragging
   down (when not zoomed) pulls the figure away to close. Closes with Esc, the close button, the backdrop or Back;
   arrow keys step through the page's figures. Two layers: the wrapper takes the zoom and pan, the figure takes
   the open and close motion, so the two never fight. */
(() => {
  const figs = [...document.querySelectorAll('.case-body figure.cfig')]; if (!figs.length) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SPRING = 'cubic-bezier(0.16, 1, 0.3, 1)';
  let view = null, src = null, back = null, cur = 0, wrap = null, z = 1, tx = 0, ty = 0, badgeT = 0;
  const visible = f => [...f.querySelectorAll('.frame > a img, .frame > svg.chart, .frame > a > img')].find(e => e.getBoundingClientRect().width > 0) || f.querySelector('.frame img, .frame svg');
  const clone = node => { const p = node.cloneNode(true); p.classList.add('fv-pic'); p.removeAttribute('loading'); p.setAttribute('draggable', 'false'); if (p.tagName === 'svg') { p.classList.add('tr-in'); p.classList.remove('chart-m'); } return p; };
  const flip = (el, a, b, ms, backwards) => {
    if (still || !el.animate || !a.width || !b.width) return Promise.resolve();
    const k = { transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})` };
    return Promise.race([el.animate(backwards ? [{ transform: 'none' }, k] : [k, { transform: 'none' }], { duration: ms, easing: SPRING, fill: backwards ? 'forwards' : 'none' }).finished.catch(() => {}), new Promise(r => setTimeout(r, ms + 120))]);
  };
  const paint = (smooth) => {
    if (!wrap) return;
    const r = wrap.firstChild.getBoundingClientRect(), w = r.width / (z || 1), h = r.height / (z || 1);
    const mx = Math.max(0, (w * z - w) / 2), my = Math.max(0, (h * z - h) / 2);
    tx = Math.max(-mx, Math.min(mx, tx)); ty = Math.max(-my, Math.min(my, ty));
    wrap.style.transition = smooth && !still ? `transform 320ms ${SPRING}` : 'none';
    wrap.style.transform = `translate(${tx}px, ${ty}px) scale(${z})`;
    view.classList.toggle('zoomed', z > 1.01);
    const bd = view.querySelector('.fv-z'); bd.textContent = `${z.toFixed(1)}×`; bd.classList.add('on'); clearTimeout(badgeT); badgeT = setTimeout(() => bd.classList.remove('on'), 900);
  };
  const zoomAt = (nz, cx, cy, smooth) => {
    nz = Math.max(1, Math.min(4, nz));
    const r = wrap.getBoundingClientRect(), ox = cx - (r.left + r.width / 2), oy = cy - (r.top + r.height / 2);
    tx -= ox * (nz / z - 1); ty -= oy * (nz / z - 1); z = nz; if (z === 1) tx = ty = 0; paint(smooth);
  };
  const reset = () => { z = 1; tx = ty = 0; if (wrap) paint(true); };
  const fill = (f, pic) => {
    const t = f.querySelector('figcaption b')?.textContent || '';
    view.querySelector('.fv-t b').textContent = t; view.querySelector('.fv-t span').textContent = f.querySelector('figcaption span')?.textContent || '';
    view.querySelector('.fv-n').textContent = `${cur + 1} / ${figs.length}`; view.setAttribute('aria-label', t);
    wrap = document.createElement('div'); wrap.className = 'fv-wrap'; wrap.append(pic);
    const stage = view.querySelector('.fv-stage'); stage.querySelector('.fv-wrap')?.remove(); stage.append(wrap);
    z = 1; tx = ty = 0; wrap.style.transform = '';
  };
  const open = f => {
    src = visible(f); if (!src) return;
    back = document.activeElement; cur = figs.indexOf(f);
    view = document.createElement('div'); view.className = 'fv'; view.setAttribute('role', 'dialog'); view.setAttribute('aria-modal', 'true');
    view.innerHTML = `<div class="fv-bar"><p class="fv-t"><b></b><span></span></p><span class="fv-n" aria-hidden="true"></span><span class="fv-keys" aria-hidden="true">Scroll or pinch to zoom · drag down to close · <kbd>←</kbd><kbd>→</kbd> · <kbd>Esc</kbd></span><button type="button" class="iconbtn fv-x" aria-label="Close"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button></div><div class="fv-stage"></div><span class="fv-z" aria-hidden="true">1.0×</span>`;
    document.body.append(view); fill(f, clone(src));
    document.documentElement.style.overflow = 'hidden';
    const pic = wrap.firstChild;
    requestAnimationFrame(() => { view.classList.add('on'); flip(pic, src.getBoundingClientRect(), pic.getBoundingClientRect(), 560); });
    view.querySelector('.fv-x').addEventListener('click', () => history.back());
    view.addEventListener('click', e => { if (moved) return; if (e.target === view || e.target.classList.contains('fv-stage')) history.back(); });
    bind(view.querySelector('.fv-stage'));
    view.querySelector('.fv-x').focus();
    history.pushState({ fv: 1 }, '');
  };
  const step = d => {
    if (!view) return; const i = cur + d; if (i < 0 || i >= figs.length) return;
    const f = figs[i], next = visible(f); if (!next) return;
    f.scrollIntoView({ block: 'center', behavior: 'instant' });
    src = next; cur = i; fill(f, clone(next));
    if (!still) wrap.firstChild.animate([{ opacity: 0, transform: `translateX(${d * 28}px)` }, { opacity: 1, transform: 'none' }], { duration: 300, easing: SPRING });
  };
  const close = async () => {
    if (!view) return; const v = view; view = null;
    const pic = wrap.firstChild; wrap.style.transition = 'none'; wrap.style.transform = ''; v.classList.remove('on', 'zoomed', 'pull'); v.style.removeProperty('--pull');
    await flip(pic, src.getBoundingClientRect(), pic.getBoundingClientRect(), 380, true);
    v.remove(); wrap = null; document.documentElement.style.overflow = ''; back && back.focus && back.focus({ preventScroll: true });
  };
  // Pointer handling: pan when zoomed, pull down to close when not, pinch with two fingers.
  let moved = false;
  const bind = stage => {
    const pts = new Map(); let start = null, pinch = null;
    stage.addEventListener('dragstart', e => e.preventDefault());
    stage.addEventListener('wheel', e => { if (!wrap) return; e.preventDefault(); zoomAt(z * Math.exp(-e.deltaY * 0.0022), e.clientX, e.clientY, false); }, { passive: false });
    stage.addEventListener('dblclick', e => { if (!wrap) return; if (z > 1.01) reset(); else zoomAt(2.5, e.clientX, e.clientY, true); });
    stage.addEventListener('pointerdown', e => {
      if (!wrap || e.target.closest('.fv-bar')) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); stage.setPointerCapture(e.pointerId); moved = false;
      if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), z }; start = null; }
      else start = { x: e.clientX, y: e.clientY, tx, ty };
    });
    stage.addEventListener('pointermove', e => {
      if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinch && pts.size === 2) { const [a, b] = [...pts.values()]; zoomAt(pinch.z * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d, (a.x + b.x) / 2, (a.y + b.y) / 2, false); moved = true; return; }
      if (!start) return;
      const dx = e.clientX - start.x, dy = e.clientY - start.y; if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
      if (z > 1.01) { tx = start.tx + dx; ty = start.ty + dy; paint(false); }
      else if (dy > 0) { const k = Math.min(1, dy / 260); view.classList.add('pull'); view.style.setProperty('--pull', k); wrap.style.transition = 'none'; wrap.style.transform = `translate(${dx * 0.4}px, ${dy}px) scale(${1 - k * 0.12})`; }
    });
    const end = e => {
      if (!pts.has(e.pointerId)) return; pts.delete(e.pointerId); if (pts.size < 2) pinch = null;
      if (!start || pts.size) return;
      const dy = e.clientY - start.y; start = null;
      if (z <= 1.01 && view && view.classList.contains('pull')) {
        if (dy > 120) { history.back(); return; }
        view.classList.remove('pull'); view.style.removeProperty('--pull'); wrap.style.transition = still ? 'none' : `transform 420ms ${SPRING}`; wrap.style.transform = '';
      }
    };
    stage.addEventListener('pointerup', end); stage.addEventListener('pointercancel', end);
  };
  addEventListener('popstate', () => { if (view) close(); });
  addEventListener('keydown', e => {
    if (!view) return;
    if (e.key === 'Escape') { e.preventDefault(); history.back(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    else if (e.key === '+' || e.key === '=') { const r = wrap.getBoundingClientRect(); zoomAt(z * 1.5, r.left + r.width / 2, r.top + r.height / 2, true); }
    else if (e.key === '-') { const r = wrap.getBoundingClientRect(); zoomAt(z / 1.5, r.left + r.width / 2, r.top + r.height / 2, true); }
    else if (e.key === '0') reset();
  });
  figs.forEach(f => {
    const a = f.querySelector('.frame > a'), frame = f.querySelector('.frame');
    if (a) a.addEventListener('click', e => { e.preventDefault(); open(f); });
    else if (frame) { frame.classList.add('fv-zoomable'); frame.tabIndex = 0; frame.setAttribute('role', 'button'); frame.setAttribute('aria-label', 'Open the chart larger');
      frame.addEventListener('click', () => open(f)); frame.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(f); } }); }
  });
})();

