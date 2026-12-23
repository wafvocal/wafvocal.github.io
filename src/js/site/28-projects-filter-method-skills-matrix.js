/* Projects: filter by method (from the skills matrix); a project can match several. Visible cards renumber so the
   stacking layout keeps its even offsets; cards that return fade in. */
(() => {
  const bar = document.querySelector('.pf-bar'), ul = document.querySelector('.projects'); if (!bar || !ul) return;
  const chips = [...bar.querySelectorAll('.pf-chip')], lis = [...ul.children];
  let extra = null;
  const apply = (g, keep) => {
    if (extra && !keep) { extra.remove(); extra = null; }
    chips.forEach(c => c.setAttribute('aria-pressed', String(!keep && c.dataset.g === g)));
    let k = 0;
    lis.forEach(li => {
      const on = keep ? keep.includes(li) : !g || li.dataset.g.split(' ').includes(g);
      if (on && li.hidden) { li.classList.remove('pf-in'); void li.offsetWidth; li.classList.add('pf-in'); }
      li.hidden = !on; if (on) li.style.setProperty('--i', k++);
    });
    dispatchEvent(new Event('scroll'));
  };
  chips.forEach(c => c.addEventListener('click', () => apply(c.dataset.g)));
  /* A course link filters the projects to those made in that course, shown as a chip that clears the filter. */
  window.pfCourse = (name, keep) => {
    apply('', keep);
    extra = document.createElement('button'); extra.type = 'button'; extra.className = 'pf-chip pf-course'; extra.setAttribute('aria-pressed', 'true');
    extra.innerHTML = '<span></span><small></small><b aria-hidden="true">×</b>'; extra.querySelector('span').textContent = name; extra.querySelector('small').textContent = keep.length;
    extra.setAttribute('aria-label', `${name}, ${keep.length} projects. Show all`);
    extra.addEventListener('click', () => apply('')); bar.append(extra);
  };
})();

