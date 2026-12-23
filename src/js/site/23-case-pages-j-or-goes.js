/* Case pages: J or → goes to the next project, K or ← to the previous one (not while typing or inside a control). */
(() => {
  if (!document.body.classList.contains('case-page')) return;
  const next = document.querySelector('.next-main'), prev = document.querySelector('.next-side a');
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
    const t = e.target; if (t && t.closest && t.closest('input, textarea, select, button, [contenteditable], [role="scrollbar"], .deck, .board-map, .try, dialog[open]')) return;
    const k = e.key.toLowerCase();
    if (k === 'j' && next) location.href = next.href; else if (k === 'k' && prev) location.href = prev.href;
  });
  // Name the shortcut where people look for help: the search palette's footer.
  const c = document.getElementById('pal-count');
  if (c) { const h = document.createElement('p'); h.className = 'pal-keys'; h.innerHTML = '<kbd>J</kbd> next project <kbd>K</kbd> previous'; c.after(h); }
})();

