/* Project ruler under a fixed glossy lens, adapted from uberdesigner's free lens-ruler (fisheye spacing, inertia,
   tap to pick, keys). Six projects instead of 24 pages; the viewer's counter rolls like a mechanical drum. */
(() => {
  const ruler = document.getElementById('ruler');
  if (!ruler) return;
  const N = +ruler.dataset.count;
  const nums = [...ruler.querySelectorAll('.r-n')];
  const lens = ruler.querySelector('.r-lens');
  const cv = ruler.querySelector('canvas');
  const tk = cv.getContext('2d');
  const drum = document.getElementById('v-drum');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, u) => a + (b - a) * u;
  const mapX = d => Math.sign(d) * (54 * Math.abs(d) + 34 * (1 - Math.exp(-Math.abs(d) * 1.25)));
  const mapS = d => 1 + 0.45 * Math.exp((-d * d) / 0.42);
  const DRAG = 72, TAP_TAU = 0.13, THROW_TAU = 0.3;
  let W = 0, c = 1, v = 0, glide = null, drag = null, samples = [], raf = 0, shown = 1;
  const css = () => getComputedStyle(document.documentElement);
  let ink = css().getPropertyValue('--ink').trim();

  const band = raw => raw < 1 ? 1 - (0.6 * (1 - raw)) / (1 + (1 - raw)) : raw > N ? N + (0.6 * (raw - N)) / (1 + (raw - N)) : raw;
  const unband = x => { if (x < 1) { const y = (1 - x) / 0.6; return 1 - y / (1 - y); } if (x > N) { const y = (x - N) / 0.6; return N + y / (1 - y); } return x; };
  const glideTo = (ts, c0, v0, target, tau = TAP_TAU) => { const A = c0 - target; return { ts, target, A, B: v0 + A / tau, tau }; };
  const glideAt = (g, t) => { const u = Math.max(0, t - g.ts), e = Math.exp(-u / g.tau), off = (g.A + g.B * u) * e, vv = (g.B - (g.A + g.B * u) / g.tau) * e; const done = Math.abs(off) < 1e-4 && Math.abs(vv) < 1e-3; return done ? { c: g.target, v: 0, done } : { c: g.target + off, v: vv, done }; };
  const now = () => performance.now() / 1000;

  const size = () => { W = ruler.clientWidth; const dpr = Math.min(2, devicePixelRatio || 1); cv.width = W * dpr; cv.height = 40 * dpr; cv.style.width = W + 'px'; tk.setTransform(dpr, 0, 0, dpr, 0, 0); };

  const draw = () => {
    const sp = Math.abs(v), CX = W / 2;
    nums.forEach((el, i) => {
      const d = i + 1 - c, s = mapS(d), w = Math.exp((-d * d) / 0.3);
      el.style.opacity = String(lerp(lerp(0.9, 0.3, clamp(Math.abs(d) / 3)), 1, w));
      el.style.color = w > 0.5 ? 'rgb(255,255,255)' : '';
      el.style.transform = `translate(${CX + mapX(d) - 24}px,0) scale(${s * (1 + Math.min(sp, 14) * 0.02)},${s})`;
      el.style.filter = sp > 1.5 && !reduce ? `blur(${Math.min(4, sp * 0.2) * (1 - w * 0.5)}px)` : 'none';
    });
    const lw = 56 + Math.min(sp, 14) * 4, hop = Math.pow(Math.abs(Math.cos(Math.PI * c)), 8) * (sp > 0.3 ? 1 : 0);
    lens.style.width = lw + 'px';
    lens.style.transform = `translate(${CX - lw / 2 - clamp(v, -14, 14)}px,${hop * -1.5}px)`;
    tk.clearRect(0, 0, W, 40);
    for (let k = 5; k <= N * 5; k++) {
      const n = k / 5, d = n - c, x = CX + mapX(d), maj = k % 5 === 0, w = Math.exp((-d * d) / 1.4);
      const h = (maj ? 10 : 5) + 12 * w, a = (maj ? 0.7 : 0.3) * lerp(1, 0.35, clamp(Math.abs(d) / 4));
      tk.globalAlpha = a; tk.fillStyle = ink;
      tk.fillRect(x - 0.75 - Math.min(sp, 14) * 0.15, 4, 1.5 + Math.min(sp, 14) * 0.3, h);
    }
    tk.globalAlpha = 1;
    if (drum) { const u = c - 1; drum.style.transform = `translateY(${-u * 100 / N}%)`; }
    const r = clamp(Math.round(c), 1, N);
    if (r !== shown) { shown = r; ruler.setAttribute('aria-valuenow', r); ruler.setAttribute('aria-valuetext', nums[r - 1].dataset.name); }
  };

  const frame = () => {
    const t = now();
    if (glide) { const g = glideAt(glide, t); c = g.c; v = g.v; if (g.done) glide = null; }
    else if (drag) { samples = samples.filter(s => s.t >= t - 0.1); const s0 = samples[0]; v = s0 && t - s0.t > 0.008 ? (c - s0.c) / (t - s0.t) : 0; }
    else v = 0;
    draw();
    raf = glide || drag ? requestAnimationFrame(frame) : 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

  // Move to a project; tell the viewer which one is coming so the dots start flying at once
  const goTo = (n, tau) => {
    const target = clamp(n, 1, N);
    if (window.__viewerShow) window.__viewerShow(target - 1, true);
    if (reduce) { c = target; v = 0; draw(); return; }
    glide = glideTo(now(), c, v, target, tau); kick();
  };
  window.__lensTo = i => goTo(i + 1);

  ruler.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    if (glide) { const g = glideAt(glide, now()); c = g.c; v = g.v; glide = null; }
    drag = { id: e.pointerId, x0: e.clientX, raw0: unband(c), moved: 0, at: now() };
    samples = [{ t: now(), c }];
    ruler.setPointerCapture(e.pointerId); ruler.classList.add('held'); kick();
  });
  ruler.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x0; drag.moved = Math.max(drag.moved, Math.abs(dx));
    c = band(drag.raw0 - dx / DRAG); samples.push({ t: now(), c }); if (reduce) draw();
  });
  const up = e => {
    if (!drag || e.pointerId !== drag.id) return;
    const tap = e.type === 'pointerup' && drag.moved < 6 && now() - drag.at < 0.5;
    drag = null; ruler.classList.remove('held');
    if (tap) {
      const x = e.clientX - ruler.getBoundingClientRect().left; let best = Math.round(c), bd = Infinity;
      for (let n = 1; n <= N; n++) { const dd = Math.abs(W / 2 + mapX(n - c) - x); if (dd < bd) { bd = dd; best = n; } }
      return goTo(bd <= 44 ? best : Math.round(c));
    }
    const t = now(); samples = samples.filter(s => s.t >= t - 0.1); const s0 = samples[0];
    let vv = s0 && t - s0.t > 0.008 ? (c - s0.c) / (t - s0.t) : 0; vv = clamp(vv, -40, 40);
    const tau = TAP_TAU + (THROW_TAU - TAP_TAU) * clamp(Math.abs(vv) / 6);
    goTo(Math.round(clamp(c + vv * tau, 1, N)), tau);
  };
  ruler.addEventListener('pointerup', up); ruler.addEventListener('pointercancel', up);
  ruler.addEventListener('keydown', e => {
    const at = glide ? glide.target : Math.round(c);
    const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 };
    let n = null;
    if (e.key in step) n = at + step[e.key]; else if (e.key === 'Home') n = 1; else if (e.key === 'End') n = N;
    if (n === null) return;
    e.preventDefault(); e.stopPropagation(); goTo(n);
  });
  new MutationObserver(() => { ink = css().getPropertyValue('--ink').trim(); draw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  new ResizeObserver(() => { size(); draw(); }).observe(ruler);
  size(); draw();
})();
