/* Cover: the most recent day with commits, from the Build log's data (refreshed nightly). */
(() => {
  const row = document.querySelector('.last-commit'), data = document.getElementById('act-data'); if (!row || !data) return;
  const days = JSON.parse(data.textContent), last = Object.keys(days).sort().pop(); if (!last) return;
  const top = days[last].slice().sort((a, b) => b[1] - a[1])[0];
  const d0 = new Date(last + 'T00:00:00+08:00'), now = new Date();
  const ago = Math.floor((new Date(now.toLocaleDateString('en-CA', { timeZone: 'Asia/Manila' }) + 'T00:00:00+08:00') - d0) / 864e5);
  const when = ago <= 0 ? 'Today' : ago === 1 ? 'Yesterday' : `${ago} days ago`;
  const dd = row.querySelector('dd'); dd.textContent = `${when}, `;
  const a = document.createElement('a'); a.textContent = top[0]; if (top[2]) a.href = top[2]; else a.removeAttribute('href');
  dd.append(top[2] ? a : top[0]); row.hidden = false;
})();

