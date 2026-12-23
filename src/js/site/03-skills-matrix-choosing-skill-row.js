/* Skills matrix: choosing a skill (its row name, or any of its marks) shows its evidence under the matrix and lights
   its row; hovering a column lights that piece of work. Arrow keys move between skills. */
(() => {
  const m = document.querySelector('.sk-m'); if (!m) return;
  const rows = [...m.querySelectorAll('tbody tr')], btns = rows.map(r => r.querySelector('.sk-name')), panels = [...document.querySelectorAll('.sk-p')];
  const pick = i => {
    rows.forEach((r, k) => r.classList.toggle('sel', k === i));
    btns.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    panels.forEach((p, k) => { p.hidden = k !== i; if (k === i) { p.classList.remove('in'); void p.offsetWidth; p.classList.add('in'); } });
  };
  btns.forEach((b, i) => {
    b.addEventListener('click', () => pick(i));
    b.addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const j = (i + d + btns.length) % btns.length; btns[j].focus(); pick(j); });
  });
  rows.forEach((r, i) => r.querySelectorAll('td.on').forEach(td => td.addEventListener('click', () => pick(i))));
  // With a mouse, pointing at a row is enough to show its work.
  if (matchMedia('(hover: hover)').matches) rows.forEach((r, i) => r.addEventListener('mouseenter', () => pick(i)));
  const cols = col => m.querySelectorAll(`[data-col="${col}"]`);
  m.querySelectorAll('td[data-col]').forEach(td => {
    td.addEventListener('mouseenter', () => cols(td.dataset.col).forEach(c => c.classList.add('col')));
    td.addEventListener('mouseleave', () => cols(td.dataset.col).forEach(c => c.classList.remove('col')));
  });
  // Pointing at an evidence card lights its mark in the matrix row above.
  document.querySelectorAll('.sk-p li[data-col]').forEach(li => {
    const on = v => { const r = rows.find(r => r.classList.contains('sel')); const td = r && r.querySelector(`td[data-col="${li.dataset.col}"]`); if (td) td.classList.toggle('ping', v); };
    li.addEventListener('mouseenter', () => on(true)); li.addEventListener('mouseleave', () => on(false));
    li.addEventListener('focusin', () => on(true)); li.addEventListener('focusout', () => on(false));
  });
  pick(0);
})();

