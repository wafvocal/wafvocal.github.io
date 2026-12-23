/* Toolbar: a sliding indicator under the current tab, the current section rolling in beside the name,
   reading progress along the bar, and the platform's shortcut on the search key */
(() => {
  const links = document.getElementById('nav-links'), crumb = document.getElementById('crumb');
  const kbd = document.getElementById('kbd');
  if (kbd && /Mac|iPhone|iPad/.test(navigator.platform)) kbd.textContent = '⌘K';
  if (!links) return;
  const ind = document.createElement('span');
  ind.className = 'nav-ind'; ind.setAttribute('aria-hidden', 'true');
  links.appendChild(ind);
  let last = '';
  const move = () => {
    const a = links.querySelector('a[aria-current]');
    if (!a || getComputedStyle(links).flexDirection === 'column') { ind.style.opacity = '0'; } else {
      const r = a.getBoundingClientRect(), p = links.getBoundingClientRect();
      ind.style.opacity = '1';
      ind.style.transform = `translateX(${r.left - p.left}px) scaleX(${r.width / 100})`;
    }
    const name = a && document.body.classList.contains('case-page') ? (document.body.dataset.short || 'Case study') : a ? a.textContent : '';
    if (crumb && name !== last && document.body.classList.contains('case-page')) {
      last = name; crumb.textContent = name;
      crumb.parentElement.classList.toggle('has', !!name);
      crumb.classList.remove('roll'); void crumb.offsetWidth; crumb.classList.add('roll');
    }
  };
  new MutationObserver(move).observe(links, { subtree: true, attributes: true, attributeFilter: ['aria-current'] });
  addEventListener('resize', move); move();
  if (document.fonts) document.fonts.ready.then(move);
  // Reading progress: a 2px line pinned to the top edge of the window, outside the toolbar, so it stays in view
  // while the toolbar hides on the way down. Pages and case studies both have it.
  const bar = document.getElementById('progress');
  if (bar) {
    const track = bar.parentElement; track.classList.add('progress-pin'); document.body.append(track);
    let q = 0;
    const P = () => { q = 0; const h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? Math.min(1, scrollY / h) : 0})`; };
    addEventListener('scroll', () => { q = q || requestAnimationFrame(P); }, { passive: true }); addEventListener('resize', P); P();
  }
})();

