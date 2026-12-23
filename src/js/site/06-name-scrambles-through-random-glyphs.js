/* The name scrambles through random glyphs and locks onto each letter, once per visit
   (uberdesigner text-scramble: 0.6 s per letter, 0.04 s stagger, 0.1 s delay, from 35% opacity) */
(() => {
  const h = document.querySelector('.cover.intro .wordmark');
  if (!h || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const txt = h.textContent, G = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  h.setAttribute('aria-label', txt);
  h.innerHTML = [...txt].map(ch => ch === ' ' ? ' ' : `<span class="sc on" aria-hidden="true" data-g="${ch}">${ch}</span>`).join('');
  const cells = [...h.querySelectorAll('.sc')], t0 = performance.now() + 100, DUR = 600, ST = 40;
  const tick = now => {
    let busy = false;
    cells.forEach((el, i) => {
      const u = (now - t0 - i * ST) / DUR;
      if (u >= 1) { if (el.classList.contains('on')) el.classList.remove('on'); return; }
      busy = true;
      if (u < 0) return;
      el.dataset.g = G[Math.floor(Math.random() * G.length)];
      el.style.setProperty('--o', (0.35 + 0.65 * u).toFixed(2));
    });
    if (busy) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();

