/* Contact: a small stats row from activity.json, which the nightly Build log job writes: contributions, active
   days, repositories and the last commit, the same numbers as the Build log. Hidden if the file can't be read. */
(() => {
  const box = document.querySelector('.ct-stats'); if (!box) return;
  const base = document.body.dataset.slug ? '../' : '';
  fetch(base + 'activity.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : Promise.reject()).then(a => {
    const d0 = new Date(a.last_commit + 'T00:00:00+08:00');
    const ago = Math.floor((new Date(new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Manila' }) + 'T00:00:00+08:00') - d0) / 864e5);
    const v = { n: a.contributions.toLocaleString('en-US'), d: a.active_days.toLocaleString('en-US'), r: a.repositories, l: ago <= 0 ? 'Today' : ago === 1 ? 'Yesterday' : `${ago} days ago` };
    box.querySelectorAll('dd').forEach(dd => { dd.textContent = v[dd.dataset.k]; });
    box.hidden = false;
  }).catch(() => {});
})();

