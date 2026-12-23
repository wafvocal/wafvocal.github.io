/* Homepage: the toolbar names the section being read, with its place in the page ("04 / 08 Timeline"). */
(() => {
  const crumb = document.getElementById('crumb');
  if (!crumb || document.body.classList.contains('case-page')) return;
  const secs = [...document.querySelectorAll('main section.sec, footer.contact')].filter(s => s.querySelector('.sec-title'));
  const name = s => { const h = s.querySelector('.sec-title').cloneNode(true); h.querySelectorAll('span').forEach(x => x.remove()); return h.textContent.trim(); };
  const N = String(secs.length).padStart(2, '0'), names = secs.map(name);
  let last = -2;
  const set = () => {
    const y = innerHeight * 0.35; let i = -1;
    secs.forEach((s, k) => { if (s.getBoundingClientRect().top <= y) i = k; });
    if (i === last) return; last = i;
    crumb.replaceChildren();
    if (i >= 0) { const b = document.createElement('b'); b.className = 'crumb-n'; b.textContent = `${String(i + 1).padStart(2, '0')} / ${N}`; crumb.append(b, ' ', names[i]); }
    crumb.parentElement.classList.toggle('has', i >= 0);
    crumb.classList.remove('roll'); void crumb.offsetWidth; crumb.classList.add('roll');
  };
  addEventListener('scroll', set, { passive: true }); addEventListener('resize', set); set();
})();

