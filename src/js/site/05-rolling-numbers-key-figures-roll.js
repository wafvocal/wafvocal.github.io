/* Rolling numbers: key figures roll into place like an odometer the first time they appear */
(() => {
  const els = document.querySelectorAll('.tldr b, .figs b');
  if (!els.length || !('IntersectionObserver' in window)) return;
  els.forEach(b => {
    const txt = b.textContent;
    if (!/\d/.test(txt)) return;
    let k = 0;
    const parts = [...txt].map(ch => /\d/.test(ch)
      ? `<span class="od-d"><span class="od-s" data-d="${+ch + 10}" style="transition-delay:${(k++) * 90}ms">${'01234567890123456789'.split('').map(n => `<span>${n}</span>`).join('')}</span></span>`
      : `<span>${ch === ' ' ? '&nbsp;' : ch.replace(/[<>&]/g, '')}</span>`).join('');
    b.innerHTML = `<span class="vh">${txt.replace(/[<>&]/g, '')}</span><span class="od" aria-hidden="true">${parts}</span>`;
  });
  const roll = b => b.querySelectorAll('.od-s').forEach(s => { s.style.transform = `translateY(-${s.dataset.d}em)`; });
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { roll(x.target); io.unobserve(x.target); } }), { rootMargin: '0px 0px -10% 0px' });
  els.forEach(b => io.observe(b));
})();

