/* On this page: pointing at an entry previews its section, the first figure if it has one, else its opening lines. */
(() => {
  const toc = document.querySelector('.toc'); if (!toc || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const tip = document.createElement('div'); tip.className = 'tocp'; tip.setAttribute('aria-hidden', 'true'); document.body.append(tip);
  let timer = 0;
  const show = a => {
    const sec = document.querySelector(a.getAttribute('href')); if (!sec) return;
    const fig = sec.querySelector('figure.cfig'); tip.innerHTML = '';
    if (fig) {
      const pic = [...fig.querySelectorAll('.frame img, .frame svg.chart')].find(e => e.getBoundingClientRect().width > 0) || fig.querySelector('.frame img, .frame svg');
      if (pic) { const c = pic.cloneNode(true); c.removeAttribute('loading'); c.classList.add('tr-in'); c.removeAttribute('id'); tip.append(c); }
      const b = document.createElement('b'); b.textContent = fig.querySelector('figcaption b')?.textContent || ''; tip.append(b);
      const n = sec.querySelectorAll('figure.cfig').length;
      if (n > 1) { const s = document.createElement('small'); s.textContent = `+${n - 1} more figure${n > 2 ? 's' : ''}`; tip.append(s); }
    } else {
      const p = [...sec.querySelectorAll('p, li, dd')].find(e => !e.closest('nav, figure, .tocp') && e.textContent.trim().length > 40);
      if (!p) { tip.classList.remove('on'); return; }
      const t = p.textContent.trim().replace(/\s+/g, ' ');
      const q = document.createElement('p'); q.textContent = t.length > 160 ? t.slice(0, 157).replace(/\s\S*$/, '') + '…' : t; tip.append(q);
    }
    const r = a.getBoundingClientRect();
    tip.style.left = `${toc.getBoundingClientRect().right + 12}px`; tip.style.top = `${Math.max(12, Math.min(r.top - 20, innerHeight - 260))}px`;
    tip.classList.add('on');
  };
  toc.addEventListener('pointerover', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; clearTimeout(timer); timer = setTimeout(() => show(a), 180); });
  toc.addEventListener('pointerleave', () => { clearTimeout(timer); tip.classList.remove('on'); });
  addEventListener('scroll', () => tip.classList.remove('on'), { passive: true });
})();

