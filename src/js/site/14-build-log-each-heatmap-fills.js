/* Build log: each heatmap fills in week by week, once, as it comes into view */
(() => {
  const rows = document.querySelectorAll('.act-row');
  if (!rows.length || !('IntersectionObserver' in window)) { rows.forEach(r => r.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.15 });
  rows.forEach(r => io.observe(r));
  // On narrow screens the maps scroll sideways; start them at the latest weeks.
  document.querySelectorAll('.act-map').forEach(m => { m.scrollLeft = m.scrollWidth; });
})();

