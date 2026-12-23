/* Cover: the dictionary entry cycles through the greeting, its English sense and its Spanish origin, the same
   three as the README header. A short crossfade every few seconds; still for reduced motion or a hidden tab. */
(() => {
  const box = document.querySelector('.hello.dict'); if (!box || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const w = box.querySelector('.dict-w'), d = box.querySelector('.dict-d'); if (!w || !d) return;
  const G = [
    ['kumusta', '/ku-MUS-ta/', 'Tagalog, from Spanish ¿cómo está?', 'hello; how are you'],
    ['hello', '/heh-LOH/', 'English', 'the same greeting'],
    ['¿cómo está?', '/KO-mo es-TA/', 'Spanish', 'where kumusta comes from'],
  ];
  let i = 0;
  const set = ([word, say, lang, sense]) => {
    w.firstChild.nodeValue = word; w.querySelector('.dict-p').textContent = say;
    d.querySelector('i').textContent = lang; d.lastChild.nodeValue = sense;
  };
  setInterval(() => {
    if (document.hidden) return;
    i = (i + 1) % G.length;
    const a = [w, d].map(el => el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: 'ease-in', fill: 'forwards' }));
    a[0].finished.then(() => { set(G[i]); [w, d].forEach(el => el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: 'ease-out', fill: 'forwards' })); }).catch(() => {});
  }, 3600);
})();
