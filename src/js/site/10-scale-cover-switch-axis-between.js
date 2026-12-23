/* Scale (in the cover): switch the axis between log and linear; bars and dots slide to their new lengths */
(() => {
  const box = document.querySelector('.mini-scale');
  if (!box) return;
  const btns = [...box.querySelectorAll('.seg button')];
  btns.forEach(b => b.addEventListener('click', () => {
    box.dataset.mode = b.dataset.mode;
    btns.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
  }));
})();

