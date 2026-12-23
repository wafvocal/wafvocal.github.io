/* Local time in Manila beside "Based in", with a dot that is filled during the day and hollow at night. */
(() => {
  const els = document.querySelectorAll('time.mnl'); if (!els.length) return;
  const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Manila', hour: 'numeric', minute: '2-digit' });
  const hr = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Manila', hour: 'numeric', hourCycle: 'h23' });
  const tick = () => {
    const d = new Date(), t = fmt.format(d).replace(' AM', ' am').replace(' PM', ' pm'), h = +hr.format(d);
    els.forEach(e => { e.hidden = false; e.dateTime = d.toISOString(); e.textContent = t; e.title = "Local time in Manila"; e.classList.toggle('night', h < 6 || h >= 18); });
  };
  tick(); setInterval(tick, 20000);
})();

