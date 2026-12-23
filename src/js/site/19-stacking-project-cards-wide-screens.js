/* Stacking project cards (wide screens, motion allowed): each card sinks as the next one covers it. */
(() => {
  const ul = document.querySelector('.projects'); if (!ul) return;
  const mq = matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
  const lis = [...ul.children];
  let raf = 0;
  const upd = () => { raf = 0;
    const vis = lis.filter(li => !li.hidden);
    vis.forEach((li, i) => {
      const card = li.firstElementChild, next = vis[i + 1];
      if (!next) { card.style.setProperty('--sink', 0); return; }
      const a = li.getBoundingClientRect(), b = next.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, 1 - (b.top - a.top) / a.height));
      card.style.setProperty('--sink', p.toFixed(3));
    });
  };
  const on = () => { raf = raf || requestAnimationFrame(upd); };
  const apply = () => {
    const yes = mq.matches; ul.classList.toggle('stack', yes);
    lis.forEach((li, i) => li.style.setProperty('--i', i));
    if (yes) { addEventListener('scroll', on, { passive: true }); upd(); }
    else { removeEventListener('scroll', on); lis.forEach(li => li.firstElementChild.style.removeProperty('--sink')); }
  };
  mq.addEventListener('change', apply); apply();
})();

