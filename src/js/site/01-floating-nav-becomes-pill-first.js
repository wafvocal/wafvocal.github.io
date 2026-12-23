/* Floating nav: becomes a pill after the first screen and stays in view */
(() => {
  const top = document.getElementById('top');
  if (!top) return;
  let last = scrollY, ticking = false;
  const menuOpen = () => document.getElementById('nav-links')?.classList.contains('open');
  const update = () => {
    const y = scrollY, d = y - last;
    const threshold = document.body.classList.contains('case-page') ? 120 : innerHeight * 0.6;
    top.classList.toggle('pill', y > threshold);
    top.classList.remove('hide');  // the toolbar stays in view; it only changes into the floating pill
    last = y; ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  top.addEventListener('focusin', () => top.classList.remove('hide'));
  update();
})();

