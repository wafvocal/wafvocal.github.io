/* Chart readout: pointing at a row of a chart dims the other rows and shows that row's full reading. */
(() => {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const tip = document.createElement('div'); tip.className = 'ctip'; tip.setAttribute('aria-hidden', 'true'); document.body.append(tip);
  let row = null;
  const off = () => { if (row) { row.classList.remove('on'); row.ownerSVGElement?.classList.remove('c-focus'); row = null; } tip.classList.remove('on'); };
  document.addEventListener('pointermove', e => {
    const g = e.target.closest?.('svg.chart g.c-row');
    if (!g) { if (row) off(); return; }
    if (g !== row) { off(); row = g; g.classList.add('on'); g.ownerSVGElement.classList.add('c-focus'); tip.textContent = g.dataset.tip; tip.classList.add('on'); }
    const w = tip.offsetWidth;
    tip.style.left = `${Math.min(e.clientX + 14, innerWidth - w - 8)}px`; tip.style.top = `${e.clientY + 18}px`;
  }, { passive: true });
  addEventListener('scroll', off, { passive: true });
})();

