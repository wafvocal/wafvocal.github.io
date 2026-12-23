/* Courses and projects point at each other. A course's project link filters the list to the projects made in it;
   a project's tag jumps back to its courses in the degree map. The pairs come from data-for on each course. */
(() => {
  const tiles = [...document.querySelectorAll('.dm-y li[data-for]')]; if (!tiles.length) return;
  const card = slug => document.querySelector(`#work li[data-g] a[href="work/${slug}.html"]`)?.closest('li');
  const name = t => t.querySelector('.dm-c')?.textContent.trim() || '';
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const go = (el, then) => { el.scrollIntoView({ behavior: still ? 'instant' : 'smooth', block: 'center' }); setTimeout(then, 450); };
  const flash = ts => { const dm = ts[0].closest('.dm'); dm.classList.add('x-dim'); ts.forEach(t => t.classList.add('x-lit'));
    setTimeout(() => { dm.classList.remove('x-dim'); ts.forEach(t => t.classList.remove('x-lit')); }, 2400); };
  const bySlug = {};
  tiles.forEach(t => {
    const mine = t.dataset.for.split(' ').map(card).filter(Boolean); if (!mine.length) return;
    t.dataset.for.split(' ').forEach(sl => (bySlug[sl] = bySlug[sl] || []).push(t));
    t.querySelector('.tie')?.addEventListener('click', e => { e.preventDefault(); window.pfCourse?.(name(t), mine); go(document.querySelector('.pf-bar') || mine[0], () => {}); });
  });
  Object.entries(bySlug).forEach(([sl, ts]) => {
    const tag = card(sl)?.querySelector('.proj-tag'); if (!tag) return;
    tag.dataset.course = ''; tag.setAttribute('role', 'link'); tag.tabIndex = 0;
    tag.title = ts.length > 1 ? `See its ${ts.length} courses` : 'See the course';
    const jump = e => { e.preventDefault(); e.stopPropagation(); const d = document.getElementById('courses'); if (d) d.open = true; go(ts[0], () => flash(ts)); };
    tag.addEventListener('click', jump); tag.addEventListener('keydown', e => { if (e.key === 'Enter') jump(e); });
  });
})();

