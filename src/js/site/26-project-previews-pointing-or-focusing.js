/* Project previews: pointing at (or focusing) a link to a case study shows its headline, date and key results. */
(() => {
  const F = window.SITE_FIGS; if (!F || !matchMedia('(hover: hover)').matches) return;
  const by = Object.fromEntries(F.map(p => [p.slug, p]));
  const card = document.createElement('div'); card.className = 'lp'; card.setAttribute('role', 'tooltip'); card.hidden = true; document.body.append(card);
  let timer = 0, cur = null;
  const fill = p => {
    card.replaceChildren();
    const k = document.createElement('p'); k.className = 'lp-k'; k.textContent = `${p.name} · ${p.date}`;
    const t = document.createElement('p'); t.className = 'lp-t'; t.textContent = p.title;
    const ul = document.createElement('ul'); ul.className = 'lp-f';
    p.figs.forEach(([v, l]) => { const li = document.createElement('li'), b = document.createElement('b'), s = document.createElement('span'); b.textContent = v; s.textContent = l; li.append(b, s); ul.append(li); });
    card.append(k, t, ul);
  };
  const place = a => {
    const r = a.getBoundingClientRect(), w = card.offsetWidth, h = card.offsetHeight;
    let x = Math.min(Math.max(12, r.left), innerWidth - w - 12), y = r.bottom + 10;
    if (y + h > innerHeight - 12) y = Math.max(12, r.top - h - 10);
    card.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
  };
  const show = a => { const slug = (a.getAttribute('href').match(/work\/([\w-]+)\.html/) || [])[1] || (a.getAttribute('href').match(/^([\w-]+)\.html/) || [])[1]; const p = by[slug]; if (!p || p.slug === document.body.dataset.slug) return;
    clearTimeout(timer); timer = setTimeout(() => { cur = a; fill(p); card.hidden = false; place(a); card.classList.add('on'); }, 220); };
  const hide = () => { clearTimeout(timer); cur = null; card.classList.remove('on'); card.hidden = true; };
  document.querySelectorAll('a[href*=".html"]').forEach(a => {
    // Not in the cover: the chart viewer and the data strip already show each project's numbers there.
    if (a.closest('.proj, .next, .next-top, .pal, nav.wrap, .lp, .cover')) return;
    a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(a); });
    a.addEventListener('pointerleave', hide); a.addEventListener('focus', () => show(a)); a.addEventListener('blur', hide);
  });
  addEventListener('scroll', () => cur && hide(), { passive: true });
})();

