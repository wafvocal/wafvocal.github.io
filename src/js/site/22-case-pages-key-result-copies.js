/* Case pages: a key result copies itself with its source, so it can be quoted with credit. */
(() => {
  const lis = document.querySelectorAll('.case-page .tldr li'); if (!lis.length || !navigator.clipboard) return;
  const title = (document.querySelector('.case-head h1 .vh') || document.querySelector('h1')).textContent.trim();
  lis.forEach(li => {
    const b = li.querySelector('b');
    const val = (b.querySelector('.vh') || b).textContent.trim(), what = li.lastElementChild.textContent.trim();
    li.tabIndex = 0; li.setAttribute('role', 'button'); li.setAttribute('aria-label', `Copy ${val}, ${what}`);
    const tag = document.createElement('em'); tag.className = 'cp-tag'; tag.setAttribute('aria-hidden', 'true'); tag.textContent = 'Copy'; li.append(tag);
    const go = async () => {
      const text = `${val}: ${what}. Welch Allyn Vocal, "${title}", ${location.origin}${location.pathname}`;
      try { await navigator.clipboard.writeText(text); tag.textContent = 'Copied with source'; li.classList.add('cp-done'); setTimeout(() => { tag.textContent = 'Copy'; li.classList.remove('cp-done'); }, 1800); } catch { tag.textContent = 'Copy failed'; }
    };
    li.addEventListener('click', go);
    li.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });
})();

