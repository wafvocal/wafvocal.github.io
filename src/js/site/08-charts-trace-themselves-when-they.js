/* Charts trace themselves in when they first appear: bars grow, lines and arcs draw, points pop, labels follow */
(() => {
  const svgs = document.querySelectorAll('svg.chart');
  if (!svgs.length || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  svgs.forEach(svg => {
    let i = 0;
    svg.querySelectorAll('rect, line, path, circle').forEach(el => {
      const c = el.getAttribute('class') || '';
      if (/c-grid|c-zone|c-track|c-axisline|c-target/.test(c)) return;
      el.style.setProperty('--i', i++);
      if (el.tagName === 'rect') el.classList.add(c.includes('c-col') ? 'tr-col' : +el.getAttribute('width') <= 14 ? 'tr-cell' : 'tr-bar');
      else if (el.tagName === 'circle' && /c-ring/.test(c)) { el.classList.add('tr-ring'); el.style.setProperty('--len', (el.getAttribute('stroke-dasharray') || '0').split(' ')[0]); }
      else if (el.tagName === 'circle') el.classList.add('tr-dot');
      else { el.setAttribute('pathLength', '1'); el.classList.add('tr-line'); }
    });
    svg.style.setProperty('--n', i);
    svg.style.setProperty('--step', Math.min(50, 400 / Math.max(1, i)) + 'ms');
    const r = svg.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) return;
    svg.classList.add('tr');
  });
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('tr-in'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.15 });
  svgs.forEach(s => { if (s.classList.contains('tr')) io.observe(s); });
})();

