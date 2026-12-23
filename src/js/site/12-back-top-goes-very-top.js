/* Back to top goes to the very top (the sticky header is not a scroll target) */
document.querySelectorAll('a.totop').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  const y0 = scrollY, t0 = performance.now(), D = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 700;
  const root = document.documentElement, prev = root.style.scrollBehavior; root.style.scrollBehavior = 'auto';
  const step = t => { const u = D ? Math.min(1, (t - t0) / D) : 1, e = 1 - Math.pow(1 - u, 3); scrollTo(0, y0 * (1 - e)); if (u < 1) requestAnimationFrame(step); else root.style.scrollBehavior = prev; };
  requestAnimationFrame(step);
  const h = document.querySelector('.home'); if (h) h.focus({ preventScroll: true });
}));

