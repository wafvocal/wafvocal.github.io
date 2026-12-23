/* Copy the email address on case pages (the homepage has its own handler with a toast). The label confirms. */
(() => {
  if (document.getElementById('viewer')) return;
  const addr = 'vocalwelchallyn@gmail.com';
  const btns = [document.getElementById('copy-chip'), document.getElementById('copy-email')].filter(Boolean); if (!btns.length) return;
  const say = (b, t) => { const l = b.querySelector('#copy-label'); const was = b.getAttribute('aria-label') || ''; if (l) l.textContent = t; b.setAttribute('aria-label', t); b.classList.add('copied'); setTimeout(() => { if (l) l.textContent = 'Copy'; b.setAttribute('aria-label', was); b.classList.remove('copied'); }, 1600); };
  btns.forEach(b => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(addr); say(b, 'Copied'); }
    catch { const r = document.createRange(), a = b.parentElement.querySelector('a[href^="mailto:"]'); if (a) { r.selectNodeContents(a); const s = getSelection(); s.removeAllRanges(); s.addRange(r); } say(b, 'Select and copy'); }
  }));
})();

