/* Floating résumé button: hidden while the cover's own résumé link or the Contact list is on screen. */
(() => {
  const fab = document.querySelector('.cv-fab'); if (!fab) return;
  const cover = document.querySelector('.cover'), contact = document.getElementById('contact');
  const seen = new Map();
  const io = new IntersectionObserver(es => {
    es.forEach(e => seen.set(e.target, e.isIntersecting));
    fab.hidden = [...seen.values()].some(Boolean);
  }, { threshold: 0.05 });
  [cover, contact].forEach(t => t && (seen.set(t, true), io.observe(t)));
})();


