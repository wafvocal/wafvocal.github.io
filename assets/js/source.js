/* "Original materials" blocks. Each block carries its own config in a JSON script tag. */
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
    // Position inside the list's scroll area, measured on screen (offsetTop depends on which ancestor is positioned).
    const t = btn.getBoundingClientRect().top - rail.getBoundingClientRect().top + rail.scrollTop, b = t + btn.offsetHeight;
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

  /* Zoom control shared by every block: steps through levels and reports the current one */
  const zoomCtl = (root, levels, start, apply) => {
    const box = root.querySelector('.zoom'); if (!box) return null;
    const out = box.querySelector('output'), minus = box.querySelector('[data-z="-1"]'), plus = box.querySelector('[data-z="1"]');
    let k = levels.indexOf(start);
    const set = (nk, quiet) => {
      k = Math.max(0, Math.min(levels.length - 1, nk));
      out.textContent = Math.round(levels[k] * 100) + '%';
      minus.disabled = k === 0; plus.disabled = k === levels.length - 1;
      if (!quiet) apply(levels[k]);
    };
    minus.addEventListener('click', () => set(k - 1)); plus.addEventListener('click', () => set(k + 1));
    set(k, true);
    return { reset: () => set(levels.indexOf(start), true), get: () => levels[k], step: d => set(k + d) };
  };

  /* Shared full screen reader: fits the image to the screen, tall images fit to width and scroll; zoom with the buttons or + and - */
  let reader = null;
  const openReader = (title, srcs, i, onMove) => {
    if (!reader) {
      reader = el('div', 'reader');
      reader.setAttribute('role', 'dialog'); reader.setAttribute('aria-modal', 'true');
      reader.innerHTML = '<div class="reader-top"><span class="r-t"></span><div class="reader-tools"><div class="zoom r-zoom" role="group" aria-label="Zoom"><button type="button" data-rz="-1" aria-label="Zoom out"><svg viewBox="0 0 16 16"><path d="M3 8h10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button><output>100%</output><button type="button" data-rz="1" aria-label="Zoom in"><svg viewBox="0 0 16 16"><path d="M3 8h10M8 3v10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button></div><span class="r-n"></span><button class="iconbtn r-x" type="button" aria-label="Close"><svg viewBox="0 0 16 16"><path d="M3 3l10 10M13 3 3 13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button></div></div><div class="reader-stage" tabindex="-1"><img alt=""></div><div class="reader-bot"><button class="iconbtn r-p" type="button" aria-label="Previous"><svg><use href="#left"/></svg></button><button class="iconbtn r-f" type="button" aria-label="Next"><svg><use href="#right"/></svg></button></div>';
      document.body.append(reader);
    }
    const stage = reader.querySelector('.reader-stage'), img = reader.querySelector('img'), out = reader.querySelector('.r-zoom output');
    const LV = [1, 1.5, 2, 3]; let k = i, z = 0; const prev = document.activeElement;
    const layout = () => {
      if (!img.naturalWidth) return;
      const sw = stage.clientWidth, sh = stage.clientHeight, r = img.naturalHeight / img.naturalWidth;
      const tall = r > 1.2;                                   // posters: fit to width (capped) and scroll
      const fitW = tall ? Math.min(sw, 900) : Math.min(sw, sh / r);
      img.style.width = (fitW * LV[z]).toFixed(0) + 'px';
      stage.classList.toggle('scrolls', tall || z > 0);
      out.textContent = Math.round(LV[z] * 100) + '%';
      reader.querySelector('[data-rz="-1"]').disabled = z === 0; reader.querySelector('[data-rz="1"]').disabled = z === LV.length - 1;
    };
    const zoom = d => {
      const cx = (stage.scrollLeft + stage.clientWidth / 2) / stage.scrollWidth, cy = (stage.scrollTop + stage.clientHeight / 2) / stage.scrollHeight;
      z = Math.max(0, Math.min(LV.length - 1, z + d)); layout();
      stage.scrollLeft = cx * stage.scrollWidth - stage.clientWidth / 2; stage.scrollTop = cy * stage.scrollHeight - stage.clientHeight / 2;
    };
    const show = () => {
      const s = srcs[k]; z = 0; stage.scrollTo(0, 0);
      // Hide the old page until the new one has loaded, then fade it in, so a page never flashes at the wrong size.
      img.style.opacity = '0';
      img.onload = () => { layout(); img.style.transition = still ? '' : 'opacity 140ms ease-out'; img.style.opacity = '1'; };
      img.src = s.src; img.alt = s.alt; if (img.complete && img.naturalWidth) img.onload();
      [k + 1, k + 2].forEach(j => { if (srcs[j]) new Image().src = srcs[j].src; });
      reader.querySelector('.r-n').textContent = srcs.length > 1 ? `${pad(k + 1)} / ${pad(srcs.length)}` : ''; layout(); onMove && onMove(k);
    };
    const move = d => { k = Math.max(0, Math.min(srcs.length - 1, k + d)); show(); };
    // The picture grows out of the slide or board it was opened from, and shrinks back into it on close.
    const origin = (prev && prev.closest && prev.closest('.fsrc')) ? (prev.closest('.fsrc').querySelector('.deck img, .board img, .src-poster img') || prev) : prev;
    // Opening and closing: a short fade with a slight scale. The picture no longer grows out of its small button.
    const fly = back => {
      const im = reader.querySelector('.reader-stage img');
      if (still || !im || !im.animate) return Promise.resolve();
      const o = { duration: back ? 160 : 220, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'both', direction: back ? 'reverse' : 'normal' };
      reader.animate([{ opacity: 0 }, { opacity: 1 }], o);
      return Promise.race([im.animate([{ transform: 'scale(0.97)' }, { transform: 'none' }], o).finished.catch(() => {}), new Promise(r => setTimeout(r, o.duration + 80))]);
    };
    let closing = false;
    const close = () => { if (closing) return; closing = true; fly(true).then(() => { reader.getAnimations({ subtree: true }).forEach(a => a.cancel()); closing = false; shut(); }); };
    const shut = () => { reader.hidden = true; document.removeEventListener('keydown', key); removeEventListener('resize', layout); document.documentElement.style.overflow = ''; document.body.style.overflow = ''; prev && prev.focus(); };
    const key = e => {
      if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight' && !stage.classList.contains('scrolls')) move(1); else if (e.key === 'ArrowLeft' && !stage.classList.contains('scrolls')) move(-1);
      else if (e.key === '+' || e.key === '=') zoom(1); else if (e.key === '-') zoom(-1);
    };
    reader.querySelector('.r-t').textContent = title;
    reader.querySelector('.r-x').onclick = close;
    reader.querySelector('.r-p').onclick = () => move(-1);
    reader.querySelector('.r-f').onclick = () => move(1);
    reader.querySelector('[data-rz="-1"]').onclick = () => zoom(-1);
    reader.querySelector('[data-rz="1"]').onclick = () => zoom(1);
    reader.querySelector('.reader-bot').hidden = srcs.length < 2;
    reader.hidden = false; document.documentElement.style.overflow = 'hidden'; document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', key); addEventListener('resize', layout); show(); reader.querySelector('.r-x').focus();
    const im0 = reader.querySelector('.reader-stage img');
    (im0 && im0.decode ? im0.decode().catch(() => {}) : Promise.resolve()).then(() => requestAnimationFrame(() => fly(false)));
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
      if (typeof unzoom === 'function' && cur !== i) unzoom();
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
    // Zoom: the top slide scales in place; while zoomed, dragging pans it instead of changing slides.
    let zs = 1, tx = 0, ty = 0;
    const top = () => cards[cur].firstChild;
    const clamp = () => { const w = deck.clientWidth, h = deck.clientHeight, mx = (zs - 1) * w / 2, my = (zs - 1) * h / 2; tx = Math.max(-mx, Math.min(mx, tx)); ty = Math.max(-my, Math.min(my, ty)); };
    const paint = () => { clamp(); const im = top(); im.style.transform = zs > 1 ? `translate(${tx}px, ${ty}px) scale(${zs})` : ''; deck.classList.toggle('zoomed', zs > 1); };
    const zc = zoomCtl(root, [1, 1.5, 2, 3], 1, v => { zs = v; paint(); });
    const unzoom = () => { cards.forEach(c => { const im = c.firstChild; im.style.transition = 'none'; im.style.transform = ''; void im.offsetWidth; im.style.transition = ''; }); zs = 1; tx = ty = 0; deck.classList.remove('zoomed'); zc && zc.reset(); };
    let x0 = null, y0 = null, swiped = false, px = 0, py = 0;
    deck.addEventListener('pointerdown', e => { if (e.target.closest('.deck-nav')) return; x0 = e.clientX; y0 = e.clientY; px = tx; py = ty; swiped = false; if (zs > 1) deck.setPointerCapture(e.pointerId); });
    deck.addEventListener('pointermove', e => { if (x0 == null || zs === 1) return; tx = px + e.clientX - x0; ty = py + e.clientY - y0; if (Math.abs(e.clientX - x0) + Math.abs(e.clientY - y0) > 4) swiped = true; paint(); });
    deck.addEventListener('pointerup', e => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; if (zs === 1 && Math.abs(dx) > 40) { swiped = true; go(cur + (dx < 0 ? 1 : -1)); } });
    deck.addEventListener('keydown', e => { if (e.key === '+' || e.key === '=') zc && zc.step(1); else if (e.key === '-') zc && zc.step(-1); });
    deck.addEventListener('click', e => { if (e.target.closest('.deck-nav') || swiped || zs > 1) return; openReader(cfg.title, cfg.slides.map((s, i) => ({ src: src(i), alt: `Slide ${i + 1}: ${s.t}` })), cur, k => go(k)); });
    root.querySelector('[data-full]').addEventListener('click', () => openReader(cfg.title, cfg.slides.map((s, i) => ({ src: src(i), alt: `Slide ${i + 1}: ${s.t}` })), cur, k => go(k)));
    const poster = root.querySelector('[data-poster]');
    if (poster && cfg.poster) poster.addEventListener('click', () => openReader(cfg.posterTitle || cfg.title, [{ src: cfg.poster, alt: cfg.posterTitle || cfg.title }], 0));
    root.querySelectorAll('[data-paper]').forEach(b => { const pp = (cfg.papers || [])[+b.dataset.paper]; if (pp) b.addEventListener('click', () => openReader(pp.title, pp.pages.map((src, i) => ({ src, alt: `${pp.title}, page ${i + 1}` })), 0)); });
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
    cap.textContent = secs[0].t; link.href = secs[0].href; link.textContent = `Read: ${secs[0].label}`;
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
    const tip = root.querySelector('.mini-tip');
    // Hovering the map names what is under the pointer: the section, and whether it is text, code or a figure.
    const what = y => {
      const c = cells.find(c => y >= c.y && y <= c.y + c.h); let i = 0; heads.forEach((hy, j) => { if (hy <= y) i = j; });
      const kind = !c ? '' : c.figs.some(([fy, fh]) => y >= fy && y <= fy + fh) ? 'Figure' : c.code ? 'Code' : 'Text';
      return `${secs[i].n === 'Ab' || secs[i].n === 'Su' || secs[i].n === 'Rf' ? '' : secs[i].n + ' '}${secs[i].t}${kind ? ': ' + kind : ''}`;
    };
    mini.addEventListener('pointermove', e => {
      if (!wnd) return; const r = mini.getBoundingClientRect(), y = (e.clientY - r.top) / r.height * docH;
      tip.textContent = what(y); tip.style.transform = `translateY(${e.clientY - r.top}px)`; tip.classList.add('on');
    });
    mini.addEventListener('pointerleave', () => tip.classList.remove('on'));
    zoomCtl(root, [0.8, 0.9, 1, 1.15, 1.3, 1.5], 1, v => {
      if (!wnd) return; const f = wnd.scrollY / Math.max(1, docH);
      doc.documentElement.style.zoom = v; measure(); wnd.scrollTo({ top: f * docH }); draw(1); sync();
    });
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
        const s = doc.createElement('style'); s.textContent = 'html{scroll-behavior:auto}body{padding:24px 28px!important}@media (max-width:480px){body{padding:14px 12px!important}h1{font-size:24px!important;line-height:1.2!important}h2{font-size:20px!important}h3{font-size:17px!important}h1,h2,h3{overflow-wrap:anywhere}img,pre,table{max-width:100%!important}pre{white-space:pre-wrap!important}.jp-OutputArea-output{overflow-x:auto}}';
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

  document.querySelectorAll('.fsrc[data-kind]').forEach(root => {
    const cfg = JSON.parse(root.querySelector('script[type="application/json"]').textContent);
    ({ slides: initDeck, board: initBoard, notebook: initNotebook })[root.dataset.kind](root, cfg);
  });
})();

/* Phones and tablets: the section rail scrolls sideways, so a previous and next button beside it step through the
   slides or notebook sections in order; they follow whichever item is current. */
(() => {
  document.querySelectorAll('.src-ix').forEach(rail => {
    const bar = document.createElement('div'); bar.className = 'ix-step';
    bar.innerHTML = '<button class="iconbtn" type="button" data-d="-1" aria-label="Previous section"><svg aria-hidden="true"><use href="#left"/></svg></button>'
      + '<button class="iconbtn" type="button" data-d="1" aria-label="Next section"><svg aria-hidden="true"><use href="#right"/></svg></button>';
    rail.before(bar); bar.prepend(rail);
    const btns = () => [...rail.querySelectorAll('button')];
    const sync = () => { const b = btns(), i = b.findIndex(x => x.getAttribute('aria-current') === 'true');
      bar.querySelector('[data-d="-1"]').disabled = i <= 0; bar.querySelector('[data-d="1"]').disabled = i >= b.length - 1;
      const c = b[i]; if (c && rail.scrollWidth > rail.clientWidth) { const li = c.closest('li') || c; rail.scrollTo({ left: rail.scrollLeft + li.getBoundingClientRect().left - rail.getBoundingClientRect().left - 8, behavior: 'smooth' }); } };
    bar.addEventListener('click', e => { const d = e.target.closest('[data-d]'); if (!d) return;
      const b = btns(), i = Math.max(0, b.findIndex(x => x.getAttribute('aria-current') === 'true'));
      const t = b[Math.min(b.length - 1, Math.max(0, i + +d.dataset.d))]; if (t) t.click(); });
    new MutationObserver(sync).observe(rail, { subtree: true, attributes: true, attributeFilter: ['aria-current'] }); sync();
  });
})();
