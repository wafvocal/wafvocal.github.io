/* Method pipeline: a lit cable fills down the steps as the reader moves through them */
(() => {
  const ol = document.querySelector('#method .steps');
  if (!ol) return;
  ol.classList.add('cable');
  const items = [...ol.children];
  const tick = () => {
    const r = ol.getBoundingClientRect(), line = innerHeight * 0.6;
    const f = Math.min(1, Math.max(0, (line - r.top) / r.height));
    ol.style.setProperty('--fill', f.toFixed(3));
    items.forEach(li => { const b = li.getBoundingClientRect(); li.classList.toggle('lit', b.top + b.height / 2 < line); });
  };
  let q = false;
  addEventListener('scroll', () => { if (!q) { q = true; requestAnimationFrame(() => { tick(); q = false; }); } }, { passive: true });
  tick();
})();

