/* Visited projects: a case page remembers itself in this browser only; the homepage marks those cards "Viewed". */
(() => {
  const KEY = 'visited-projects'; let seen = [];
  try { seen = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch {}
  const slug = (location.pathname.match(/work\/([\w-]+)\.html$/) || [])[1];
  if (slug && document.body.classList.contains('case-page')) {
    if (!seen.includes(slug)) { seen.push(slug); try { localStorage.setItem(KEY, JSON.stringify(seen)); } catch {} }
    return;
  }
  document.querySelectorAll('a.proj[href^="work/"]').forEach(a => {
    const s = (a.getAttribute('href').match(/work\/([\w-]+)\.html/) || [])[1];
    if (!seen.includes(s)) return;
    a.classList.add('seen');
    const t = document.createElement('span'); t.className = 'seen-tag'; t.textContent = 'Viewed';
    (a.querySelector('.proj-chips') || a.querySelector('.proj-name')).append(t);
  });
})();

