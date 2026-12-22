/* "From the source" blocks. Each block carries its own config in a JSON script tag. */
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pad = n => String(n).padStart(2, '0');
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const once = (node, fn, margin = '0px') => {
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); fn(); } }, { rootMargin: margin, threshold: 0.01 });
    io.observe(node);
  };
  const roll = (node, text) => {
    if (node.textContent === text) return;
    node.textContent = text;
    if (!still) node.animate([{ transform: 'translateY(40%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'cubic-bezier(0.2,0.8,0.2,1)' });
  };
  // Keep the active rail item in view by scrolling the rail only, never the page.
  const keepInRail = (rail, btn) => {
    if (getComputedStyle(rail).overflowX === 'auto' && rail.scrollWidth > rail.clientWidth) {
      const l = btn.offsetLeft - rail.clientWidth / 2 + btn.offsetWidth / 2; rail.scrollTo({ left: l, behavior: still ? 'auto' : 'smooth' }); return;
    }
    const t = btn.offsetTop - rail.offsetTop, b = t + btn.offsetHeight;
    if (t < rail.scrollTop || b > rail.scrollTop + rail.clientHeight) rail.scrollTo({ top: t - rail.clientHeight / 3, behavior: still ? 'auto' : 'smooth' });
  };
  const railItems = (rail, items, onPick) => {
    let last = null; const btns = [];
    items.forEach((it, i) => {
      if (it.group && it.group !== last) { rail.append(el('li', 'grp', it.group)); last = it.group; }
      const li = el('li'), b = el('button', null, `<span>${it.num}</span>${it.t}`);
      b.type = 'button'; b.addEventListener('click', () => onPick(i));
      li.append(b); rail.append(li); btns.push(b);
    });
    return btns;
  };

  /* Shared full screen reader for images */
  let reader = null;
  const openReader = (title, srcs, i, onMove) => {
    if (!reader) {
      reader = el('div', 'reader');
      reader.setAttribute('role', 'dialog'); reader.setAttribute('aria-modal', 'true');
      reader.innerHTML = '<div class="reader-top"><span class="r-t"></span><span class="r-n"></span><button class="iconbtn r-x" type="button" aria-label="Close"><svg viewBox="0 0 16 16"><path d="M3 3l10 10M13 3 3 13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button></div><div class="reader-stage"><img alt=""></div><div class="reader-bot"><button class="iconbtn r-p" type="button" aria-label="Previous"><svg><use href="#left"/></svg></button><button class="iconbtn r-f" type="button" aria-label="Next"><svg><use href="#right"/></svg></button></div>';
      document.body.append(reader);
    }
    let k = i; const prev = document.activeElement;
    const show = () => { const s = srcs[k]; reader.querySelector('img').src = s.src; reader.querySelector('img').alt = s.alt; reader.querySelector('.r-n').textContent = srcs.length > 1 ? `${pad(k + 1)} / ${pad(srcs.length)}` : ''; onMove && onMove(k); };
    const move = d => { k = Math.max(0, Math.min(srcs.length - 1, k + d)); show(); };
    const close = () => { reader.hidden = true; document.removeEventListener('keydown', key); document.body.style.overflow = ''; prev && prev.focus(); };
    const key = e => { if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') move(1); else if (e.key === 'ArrowLeft') move(-1); };
    reader.querySelector('.r-t').textContent = title;
    reader.querySelector('.r-x').onclick = close;
    reader.querySelector('.r-p').onclick = () => move(-1);
    reader.querySelector('.r-f').onclick = () => move(1);
    reader.querySelector('.reader-bot').hidden = srcs.length < 2;
    reader.hidden = false; document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', key); show(); reader.querySelector('.r-x').focus();
  };

  /* ---------- Slides ---------- */
  const initDeck = (root, cfg) => {
    const deck = root.querySelector('.deck'), rail = root.querySelector('.src-ix');
    const ticks = root.querySelector('.ticks'), cap = root.querySelector('.src-cap b'), link = root.querySelector('.src-cap a');
    const now = root.querySelector('.src-count .now');
    const n = cfg.slides.length, src = i => `${cfg.base}s${pad(i + 1)}.jpg`;
    let cur = 0, started = false;
    const cards = cfg.slides.map((s, i) => {
      const f = el('figure', 'card'); const im = el('img');
      im.alt = `Slide ${i + 1}: ${s.t}`; im.decoding = 'async'; im.dataset.src = src(i);
      f.append(im); f.dataset.pos = 'hide'; deck.prepend(f); return f;
    });
    const tickBtns = cfg.slides.map((s, i) => {
      if (i === cfg.backupFrom - 1) ticks.append(el('span', 'gap'));
      const b = el('button', 'src-tick' + (i >= cfg.backupFrom - 1 ? ' bk' : ''));
      b.type = 'button'; b.dataset.t = `${pad(i + 1)} ${s.t}`; b.setAttribute('aria-label', `Slide ${i + 1}: ${s.t}`);
      b.addEventListener('click', () => go(i)); ticks.append(b); return b;
    });
    const railBtns = railItems(rail, cfg.slides.map((s, i) => ({ t: s.t, num: pad(i + 1), group: s.g })), i => go(i));
    const groupOf = i => cfg.groups[cfg.slides[i].g];
    const load = i => { const c = cards[i]; if (!c) return; const im = c.firstChild; if (!im.src) im.src = im.dataset.src; };
    const go = i => {
      started = true;
      const was = cur; cur = Math.max(0, Math.min(n - 1, i));
      // On a long jump only the card that was on top animates; the ones in between switch instantly.
      cards.forEach((c, j) => { const skip = Math.abs(cur - was) > 1 && j !== was && Math.abs(j - cur) > 2; c.style.transition = skip ? 'none' : ''; });
      cards.forEach((c, j) => { const p = j - cur; c.dataset.pos = p < 0 ? 'gone' : p <= 2 ? String(p) : 'hide'; c.setAttribute('aria-hidden', p !== 0); });
      for (let j = cur - 1; j <= cur + 3; j++) load(j);
      tickBtns.forEach((b, j) => b.setAttribute('aria-current', j === cur));
      railBtns.forEach((b, j) => b.setAttribute('aria-current', j === cur));
      keepInRail(rail, railBtns[cur]);
      roll(now, pad(cur + 1));
      cap.textContent = cfg.slides[cur].t;
      const g = groupOf(cur); link.href = g.href; link.textContent = `Read: ${g.label}`;
    };
    root.querySelector('.d-prev').addEventListener('click', () => go(cur - 1));
    root.querySelector('.d-next').addEventListener('click', () => go(cur + 1));
    deck.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { go(cur + 1); e.preventDefault(); } else if (e.key === 'ArrowLeft') { go(cur - 1); e.preventDefault(); } });
    let x0 = null, swiped = false;
    deck.addEventListener('pointerdown', e => { x0 = e.clientX; swiped = false; });
    deck.addEventListener('pointerup', e => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) { swiped = true; go(cur + (dx < 0 ? 1 : -1)); } });
    deck.addEventListener('click', e => { if (e.target.closest('.deck-nav') || swiped) return; openReader(cfg.title, cfg.slides.map((s, i) => ({ src: src(i), alt: `Slide ${i + 1}: ${s.t}` })), cur, k => go(k)); });
    root.querySelector('[data-full]').addEventListener('click', () => openReader(cfg.title, cfg.slides.map((s, i) => ({ src: src(i), alt: `Slide ${i + 1}: ${s.t}` })), cur, k => go(k)));
    const poster = root.querySelector('[data-poster]');
    if (poster && cfg.poster) poster.addEventListener('click', () => openReader(cfg.posterTitle || cfg.title, [{ src: cfg.poster, alt: cfg.posterTitle || cfg.title }], 0));
    root.querySelector('.src-count .of').textContent = pad(n);
    // Deal the top three cards as the block comes near; until then nothing loads.
    once(root, () => { if (!started) go(0); }, '400px');
    cards[0].dataset.pos = '0';
  };

  /* ---------- Display board ---------- */
  const initBoard = (root, cfg) => {
    const map = root.querySelector('.board-map'), loupe = root.querySelector('.loupe');
    const rail = root.querySelector('.src-ix'), h3 = root.querySelector('.board-read h3'), p = root.querySelector('.board-read p');
    const link = root.querySelector('.src-cap a'), now = root.querySelector('.src-count .now');
    let cur = -1;
    const rgs = cfg.regions.map((r, i) => {
      const b = el('button', 'rg'); b.type = 'button';
      Object.assign(b.style, { left: r.x + '%', top: r.y + '%', width: r.w + '%', height: r.h + '%' });
      b.setAttribute('aria-label', r.t); b.addEventListener('click', () => pick(i)); map.append(b); return b;
    });
    const railBtns = railItems(rail, cfg.regions.map((r, i) => ({ t: r.t, num: pad(i + 1), group: r.g })), i => pick(i));
    loupe.style.backgroundImage = `url("${cfg.img}")`;
    const frame = () => {
      if (cur < 0) return; const r = cfg.regions[cur];
      const Lw = loupe.clientWidth, Lh = loupe.clientHeight, W = cfg.w, H = cfg.h;
      const s = Math.min(Lw * 0.92 / (r.w / 100 * W), Lh * 0.92 / (r.h / 100 * H));
      const Iw = W * s, Ih = H * s;
      loupe.style.backgroundSize = `${Iw}px ${Ih}px`;
      loupe.style.backgroundPosition = `${Lw / 2 - (r.x + r.w / 2) / 100 * Iw}px ${Lh / 2 - (r.y + r.h / 2) / 100 * Ih}px`;
    };
    const pick = i => {
      cur = (i + cfg.regions.length) % cfg.regions.length; const r = cfg.regions[cur];
      rgs.forEach((b, j) => b.setAttribute('aria-current', j === cur));
      railBtns.forEach((b, j) => b.setAttribute('aria-current', j === cur));
      keepInRail(rail, railBtns[cur]);
      h3.textContent = r.t; p.textContent = r.text; loupe.setAttribute('aria-label', `${r.t}, enlarged from the board`);
      link.href = r.href; link.textContent = `Read: ${r.label}`; roll(now, pad(cur + 1));
      frame();
    };
    map.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { pick(cur + 1); e.preventDefault(); } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { pick(cur - 1); e.preventDefault(); } });
    addEventListener('resize', frame);
    root.querySelector('.src-count .of').textContent = pad(cfg.regions.length);
    root.querySelector('[data-full]').addEventListener('click', () => openReader(cfg.title, [{ src: cfg.img, alt: cfg.title }], 0));
    pick(0);
    // One scan line runs down the board the first time it is read; each region outline lights as the line passes it.
    if (!still) once(map, () => {
      const scan = map.querySelector('.board-scan'), T = 1100, t0 = performance.now();
      const step = t => {
        const k = Math.min(1, (t - t0) / T), y = k * 100;
        scan.style.opacity = k < 1 ? 1 : 0; scan.style.transform = `translateY(${y / 100 * map.clientHeight}px)`;
        rgs.forEach((b, j) => { const r = cfg.regions[j]; b.style.borderColor = j !== cur && y > r.y && y < r.y + r.h ? 'var(--white)' : ''; });
        if (k < 1) requestAnimationFrame(step); else rgs.forEach(b => (b.style.borderColor = ''));
      };
      requestAnimationFrame(step);
    });
  };

  /* ---------- Report notebook ---------- */
  const initNotebook = (root, cfg) => {
    const frameBox = root.querySelector('.nb-frame'), mini = root.querySelector('.mini'), cv = mini.querySelector('canvas');
    const win = mini.querySelector('.mini-win'), rail = root.querySelector('.src-ix');
    const cap = root.querySelector('.src-cap b'), link = root.querySelector('.src-cap a'), now = root.querySelector('.src-count .now');
    const secs = cfg.sections;
    let doc = null, wnd = null, cells = [], heads = [], docH = 1, cur = -1, drawn = 0;
    const railBtns = railItems(rail, secs.map(s => ({ t: s.t, num: s.n, group: s.g })), i => jump(i));
    root.querySelector('.src-count .of').textContent = pad(secs.length);
    const css = v => getComputedStyle(mini).getPropertyValue(v).trim();
    const jump = i => { if (!wnd) return; const h = doc.getElementById(secs[i].id); if (h) wnd.scrollTo({ top: h.getBoundingClientRect().top + wnd.scrollY - 12, behavior: still ? 'auto' : 'smooth' }); };
    const measure = () => {
      const sy = wnd.scrollY; docH = doc.documentElement.scrollHeight;
      cells = [...doc.querySelectorAll('.jp-Cell')].map(c => {
        const r = c.getBoundingClientRect();
        const figs = [...c.querySelectorAll('.jp-OutputArea-output img, .jp-RenderedImage img')].map(im => { const q = im.getBoundingClientRect(); return [q.top + sy, q.height]; });
        return { y: r.top + sy, h: r.height, code: c.classList.contains('jp-CodeCell'), figs };
      });
      heads = secs.map(s => { const h = doc.getElementById(s.id); return h ? h.getBoundingClientRect().top + sy : 0; });
    };
    const draw = upto => {
      const dpr = devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; const g = cv.getContext('2d'); g.scale(dpr, dpr);
      const k = H / docH, lim = upto * H, cCode = css('--muted'), cText = css('--line-2'), cFig = css('--highlight'), cHead = css('--accent');
      g.clearRect(0, 0, W, H);
      cells.forEach(c => {
        const y = c.y * k, h = Math.max(1, c.h * k - 1); if (y > lim) return;
        g.fillStyle = c.code ? cCode : cText; g.globalAlpha = c.code ? 0.55 : 1;
        if (c.code) g.fillRect(6, y, W - 12, Math.min(h, lim - y));
        else for (let ly = y; ly < Math.min(y + h, lim); ly += 3) g.fillRect(6, ly, (W - 12) * (0.55 + 0.4 * ((ly * 7) % 10) / 10), 1.5);
        g.globalAlpha = 1; g.fillStyle = cFig;
        c.figs.forEach(([fy, fh]) => { const yy = fy * k; if (yy < lim) g.fillRect(10, yy, W - 20, Math.max(2, Math.min(fh * k, lim - yy))); });
      });
      g.fillStyle = cHead; heads.forEach(hy => { const y = hy * k; if (y < lim) g.fillRect(0, y, W, 2); });
    };
    const sync = () => {
      if (!wnd) return; const k = mini.clientHeight / docH;
      win.style.transform = `translateY(${wnd.scrollY * k}px)`; win.style.height = Math.max(8, wnd.innerHeight * k) + 'px';
      let i = 0; heads.forEach((hy, j) => { if (hy <= wnd.scrollY + 60) i = j; });
      if (i !== cur) {
        cur = i; railBtns.forEach((b, j) => b.setAttribute('aria-current', j === cur)); keepInRail(rail, railBtns[cur]);
        cap.textContent = secs[cur].t; link.href = secs[cur].href; link.textContent = `Read: ${secs[cur].label}`; roll(now, pad(cur + 1));
      }
    };
    const toY = e => { const r = mini.getBoundingClientRect(); return (e.clientY - r.top) / r.height * docH - wnd.innerHeight / 2; };
    let dragging = false;
    mini.addEventListener('pointerdown', e => { if (!wnd) return; dragging = true; mini.setPointerCapture(e.pointerId); wnd.scrollTo({ top: toY(e) }); });
    mini.addEventListener('pointermove', e => { if (dragging) wnd.scrollTo({ top: toY(e) }); });
    mini.addEventListener('pointerup', () => { dragging = false; });
    mini.addEventListener('keydown', e => { if (!wnd) return; const d = { ArrowDown: 1, ArrowUp: -1, PageDown: 4, PageUp: -4 }[e.key]; if (d) { wnd.scrollBy({ top: d * wnd.innerHeight * 0.4 }); e.preventDefault(); } });
    const start = () => {
      const f = el('iframe'); f.title = cfg.title; f.src = cfg.src; f.loading = 'lazy';
      f.addEventListener('load', () => {
        doc = f.contentDocument; wnd = f.contentWindow;
        const s = doc.createElement('style'); s.textContent = 'html{scroll-behavior:auto}body{padding:24px 28px!important}';
        doc.head.append(s); frameBox.querySelector('.nb-wait')?.remove();
        const settle = () => { measure(); draw(drawn); sync(); };
        // Figures settle after their images decode; measure again then.
        [...doc.images].forEach(im => im.complete || im.addEventListener('load', settle, { once: true }));
        measure(); sync();
        if (still) { drawn = 1; draw(1); }
        else { const t0 = performance.now(); const run = t => { drawn = Math.min(1, (t - t0) / 900); draw(drawn); if (drawn < 1) requestAnimationFrame(run); }; requestAnimationFrame(run); }
        wnd.addEventListener('scroll', sync, { passive: true });
        addEventListener('resize', settle);
      });
      frameBox.append(f);
    };
    once(root, start, '300px');
  };

  document.querySelectorAll('.src[data-kind]').forEach(root => {
    const cfg = JSON.parse(root.querySelector('script[type="application/json"]').textContent);
    ({ slides: initDeck, board: initBoard, notebook: initNotebook })[root.dataset.kind](root, cfg);
  });
})();
