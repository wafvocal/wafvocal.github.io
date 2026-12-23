/* Build log: select a day to list the public repositories worked on that day; the rest is counted as private work. */
(() => {
  const data = document.getElementById('act-data'), panel = document.getElementById('act-day');
  if (!data || !panel) return;
  const days = JSON.parse(data.textContent);
  const fmt = new Intl.DateTimeFormat('en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  let sel = null;
  const show = r => {
    if (sel) sel.classList.remove('sel'); sel = r; r.classList.add('sel');
    const d = r.dataset.d, n = +r.dataset.n, list = (days[d] || []).slice().sort((a, b) => b[1] - a[1]);
    const pub = list.reduce((s, x) => s + x[1], 0), rest = n - pub;
    panel.replaceChildren();
    const h = document.createElement('p'); h.className = 'act-day-h';
    const b = document.createElement('b'); b.textContent = fmt.format(new Date(d + 'T00:00:00Z'));
    const c = document.createElement('span'); c.textContent = `${n} contribution${n === 1 ? '' : 's'}`;
    h.append(b, c); panel.append(h);
    const ul = document.createElement('ul'); ul.className = 'act-day-l';
    list.forEach(([name, k, url]) => {
      const li = document.createElement('li'), nm = document.createElement(url ? 'a' : 'span');
      nm.textContent = name; if (url) nm.href = url;
      const bar = document.createElement('i'); bar.style.setProperty('--f', (k / n).toFixed(3));
      const ct = document.createElement('span'); ct.className = 'act-day-n'; ct.textContent = `${k} commit${k === 1 ? '' : 's'}`;
      li.append(nm, bar, ct); ul.append(li);
    });
    if (rest > 0) {
      const li = document.createElement('li'); li.className = 'act-day-p';
      const nm = document.createElement('span'); nm.textContent = 'Private repositories';
      const bar = document.createElement('i'); bar.style.setProperty('--f', (rest / n).toFixed(3));
      const ct = document.createElement('span'); ct.className = 'act-day-n'; ct.textContent = `${rest} contribution${rest === 1 ? '' : 's'}`;
      li.append(nm, bar, ct); ul.append(li);
    }
    panel.append(ul);
  };
  document.querySelectorAll('.act-svg rect[data-d]').forEach(r => {
    r.addEventListener('click', () => show(r));
    r.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(r); } });
  });
  // Start on the most recent active day.
  const all = document.querySelectorAll('.act-svg rect[data-d]'); if (all.length) show(all[all.length - 1]);
})();

