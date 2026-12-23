/* Greeting and name share one line on desktop. The greeting is a dictionary entry whose top and bottom
   sit on the name's cap line and baseline; together they fill the row, with the name capped at 17vh. */
(() => {
  const row = document.querySelector('.name-row');
  if (!row) return;
  const h1 = row.querySelector('.wordmark'), hi = row.querySelector('.hello');
  const capOf = () => {
    const cs = getComputedStyle(h1), c = document.createElement('canvas').getContext('2d');
    const st = parseFloat(cs.fontStretch) || 100;
    const kw = st <= 56 ? 'ultra-condensed' : st <= 68 ? 'extra-condensed' : st <= 81 ? 'condensed' : st <= 93 ? 'semi-condensed' : 'normal';
    c.font = `${cs.fontStyle} ${cs.fontWeight} ${kw} ${cs.fontSize} ${cs.fontFamily}`;
    const m = c.measureText('WELCH'), size = parseFloat(cs.fontSize), lh = parseFloat(cs.lineHeight) || size;
    const cap = m.actualBoundingBoxAscent, asc = m.fontBoundingBoxAscent, desc = m.fontBoundingBoxDescent;
    return { cap, pad: (lh - (asc + desc)) / 2 + (asc - cap) };
  };
  const fit = () => {
    if (innerWidth <= 860) { h1.style.fontSize = ''; row.style.removeProperty('--cap'); row.style.removeProperty('--pad'); return; }
    const avail = row.clientWidth, gap = parseFloat(getComputedStyle(row).columnGap) || 16;
    h1.style.fontSize = '100px';
    let m = capOf(); row.style.setProperty('--cap', m.cap + 'px');
    const nw = h1.scrollWidth, gw = hi.scrollWidth;          // both scale with the name size
    let ns = (avail - gap) / ((nw + gw) / 100);
    ns = Math.min(ns, innerHeight * 0.17);
    h1.style.fontSize = ns.toFixed(1) + 'px';
    m = capOf();
    row.style.setProperty('--cap', m.cap.toFixed(1) + 'px');
    row.style.setProperty('--pad', m.pad.toFixed(1) + 'px');
    // Short caps leave too little room for the definition at a readable size: keep the headword and "this is" only.
    hi.classList.toggle('dict-compact', m.cap < 76);
  };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(fit);
  addEventListener('resize', fit); fit();
})();

