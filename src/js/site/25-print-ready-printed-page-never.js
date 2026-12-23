/* Print-ready: a printed page is never scrolled, so nothing that waits for scrolling may stay empty.
   - After the page loads, images marked to load on scroll are fetched in the background.
   - Just before printing, everything that appears on scroll is switched to its finished state.
   - Save as PDF opens the print dialog as soon as images are in, and never waits more than 0.8 seconds.
   Case-page figures load with the page (not on scroll), so they are normally in place within a second. */
(() => {
  const eager = () => document.querySelectorAll('img[loading="lazy"]').forEach(im => { im.loading = 'eager'; });
  const finish = () => {
    eager();
    document.querySelectorAll('.reveal').forEach(e => e.classList.add('in'));
    document.querySelectorAll('svg.tr').forEach(e => e.classList.add('tr-in'));
    document.querySelectorAll('.act-row, .cg-row').forEach(e => e.classList.add('in'));
    document.querySelectorAll('details.dt').forEach(d => { d.open = true; });  // print each chart's numbers
  };
  const loaded = () => Promise.all([...document.images].map(im => im.complete && im.naturalWidth ? null
    : new Promise(r => { im.addEventListener('load', r, { once: true }); im.addEventListener('error', r, { once: true }); setTimeout(r, 8000); })));
  addEventListener('load', () => (window.requestIdleCallback || setTimeout)(eager, { timeout: 2500 }));
  addEventListener('beforeprint', finish);
  document.querySelectorAll('[data-print]').forEach(b => b.addEventListener('click', async () => {
    const label = b.querySelector('span'), was = label && label.textContent;
    b.disabled = true; if (label) label.textContent = 'Preparing…';
    finish(); await Promise.race([loaded(), new Promise(r => setTimeout(r, 800))]);  // never more than 0.8 s
    b.disabled = false; if (label) label.textContent = was;
    print();
  }));
})();


