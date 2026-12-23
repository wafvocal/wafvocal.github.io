/* Case pages: the "On this page" list shows how far each section has been read; finished sections get a check. */
(() => {
  const links = [...document.querySelectorAll('.toc a[href^="#"]')]; if (!links.length) return;
  const items = links.map(a => [a, document.getElementById(a.hash.slice(1))]).filter(([, s]) => s);
  let q = 0;
  const upd = () => { q = 0;
    const line = innerHeight * 0.6;
    items.forEach(([a, s]) => {
      const r = s.getBoundingClientRect(), p = Math.max(0, Math.min(1, (line - r.top) / Math.max(1, r.height)));
      a.style.setProperty('--read', p.toFixed(3)); a.classList.toggle('read', p >= 0.999);
    });
  };
  addEventListener('scroll', () => { q = q || requestAnimationFrame(upd); }, { passive: true }); addEventListener('resize', upd); upd();
})();

