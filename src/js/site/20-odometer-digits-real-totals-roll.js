/* Odometer: digits of real totals roll into place once, the first time they come into view. */
(() => {
  const els = document.querySelectorAll('.act-tot b, .ms-v');
  if (!els.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  els.forEach(el => {
    const txt = el.textContent; el.setAttribute('aria-label', txt); el.classList.add('odo');
    el.replaceChildren(...[...txt].map((ch, i) => {
      const s = document.createElement('span'); s.setAttribute('aria-hidden', 'true');
      if (!/\d/.test(ch)) { s.textContent = ch; return s; }
      s.className = 'odo-c'; const col = document.createElement('span'); col.className = 'odo-s';
      col.textContent = '0123456789'.split('').join('\n'); col.dataset.d = ch; col.style.transitionDelay = `${i * 60}ms`;
      s.append(col); return s;
    }));
  });
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    e.target.querySelectorAll('.odo-s').forEach(c => c.style.transform = `translateY(${-c.dataset.d * 1.15}em)`);
  }), { threshold: 0.6 });
  els.forEach(el => io.observe(el));
})();

