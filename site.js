/* Shared by the homepage and the case pages: theme switch and the search palette. */
document.documentElement.classList.add("js");
(() => {
  const root = document.documentElement;
  const inCase = location.pathname.includes('/work/');
  const home = inCase ? '../' : '';
  const sec = id => (inCase ? '../#' : '#') + id;

  // Theme: icon button. The choice is kept in storage and, where storage is blocked, carried on links between pages.
  const tb = document.getElementById('theme');
  const save = t => { try { localStorage.setItem('theme', t); } catch (e) {} try { sessionStorage.setItem('theme', t); } catch (e) {} };
  let chosen = false;
  try { chosen = !!(localStorage.getItem('theme') || sessionStorage.getItem('theme')); } catch (e) {}
  if (new URLSearchParams(location.search).get('theme')) { chosen = true; save(root.dataset.theme); }
  const label = () => { if (tb) tb.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'); };
  label();
  if (tb) tb.addEventListener('click', () => {
    root.classList.add('theming');
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    chosen = true; save(root.dataset.theme); label();
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('theming')));
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || !chosen) return;
    const u = new URL(a.getAttribute('href'), location.href);
    if (u.origin !== location.origin || u.pathname === location.pathname) return;
    u.searchParams.set('theme', root.dataset.theme);
    a.href = u.href;
  }, true);

  // Courses list opens when linked to directly
  const openCourses = () => { const d = document.getElementById('courses'); if (d && location.hash === '#courses') d.open = true; };
  openCourses(); addEventListener('hashchange', openCourses);

  // Search palette
  const pal = document.getElementById('palette');
  if (!pal) return;
  const CMD = [
    ['Section', 'Projects', sec('work'), 'case studies'],
    ['Section', 'Experience', sec('experience'), 'internships converge novo nordisk work'],
    ['Section', 'Education', sec('education'), 'aim university of houston courses curriculum business administration mis'],
    ['Section', 'Skills', sec('skills'), 'skills capabilities'],
    ['Section', 'Contact', sec('contact'), 'email linkedin'],
    ['Project', 'Ranked match playstyles and win prediction', home + 'work/deadlock-playstyles.html', 'big data cloud computing spark aws emr k-means hdbscan xgboost logistic regression deadlock clustering'],
    ['Project', 'Wikipedia traffic routes', home + 'work/wikipedia-routes.html', 'big data cloud computing spark sql clickstream decomposition parquet'],
    ['Project', 'Coursera next-course recommender', home + 'work/coursera-recommender.html', 'big data cloud computing association rules fp-growth prefixspan als collaborative filtering recommender bootstrap'],
    ['Project', 'Competitive team performance prediction', home + 'work/pokemon-team-performance.html', 'pokemon machine learning gradient boosting gbm classification scraping'],
    ['Project', 'Reddit network and bridge users', home + 'work/reddit-bridges.html', 'polars k-means louvain network analysis collaborative filtering pushshift'],
    ['Project', 'Philippine address intelligence', home + 'work/ph-address-intelligence.html', 'psgc python matching benchmark wilson intervals open source converge'],
    ['Experience', 'Converge ICT Solutions', sec('j1'), 'pyspark data quality salesforce crm migration testing'],
    ['Experience', 'Novo Nordisk', sec('j2'), 'microsoft power bi dax power query excel fuzzy matching dashboard reconciliation content migration'],
    ['Tool', 'Microsoft Power BI', sec('j2'), 'microsoft power bi dax power query dashboard business intelligence novo nordisk'],
    ['Tool', 'Microsoft Excel', sec('j2'), 'microsoft excel spreadsheet lookups fuzzy matching reconciliation novo nordisk'],
    ['Tool', 'Python and PySpark', sec('skills'), 'python pyspark spark pandas converge data engineering'],
    ['Tool', 'AWS EMR and S3', home + 'work/deadlock-playstyles.html', 'amazon web services aws emr s3 cloud cluster spark'],
    ['Tool', 'Spark SQL and Parquet', home + 'work/wikipedia-routes.html', 'spark sql parquet big data clickstream'],
    ['Tool', 'Salesforce CRM', sec('j1'), 'salesforce crm migration converge address'],
    ['Tool', 'Polars', home + 'work/reddit-bridges.html', 'polars zstandard parquet reddit'],
    ['Tool', 'XGBoost and logistic regression', home + 'work/deadlock-playstyles.html', 'xgboost logistic regression classification auc machine learning'],
    ['Tool', 'pytest and GitHub Actions', home + 'work/ph-address-intelligence.html', 'pytest testing github actions ci regression tests'],
    ['Link', 'GitHub', 'https://github.com/wafvocal', 'code repositories'],
    ['Link', 'LinkedIn', 'https://www.linkedin.com/in/wvocal', 'profile'],
    ['Action', 'Email Welch', 'mailto:vocalwelchallyn@gmail.com', 'contact mail'],
    ['Action', 'Switch light or dark mode', 'theme', 'theme dark light'],
  ];
  const COURSES = [["First Year Writing I and II", "Year 1"], ["Finite Math with Applications", "Year 1"], ["Calculus", "Year 1"], ["Business Statistics", "Year 1"], ["General Introduction to Programming", "Year 1"], ["Business Computer Applications", "Year 1"], ["Business Principles", "Year 1"], ["Principles of Microeconomics", "Year 1"], ["Principles of Financial Accounting", "Year 1"], ["University Physics I: Classical Mechanics", "Year 1"], ["University Physics II: Thermodynamics, Electromagnetism and Optics", "Year 1"], ["Data Structures and Algorithms", "Year 2"], ["Machine Learning I", "Year 2"], ["Data Wrangling", "Year 2"], ["Data Visualization and Storytelling", "Year 2"], ["Principles of Macroeconomics", "Year 2"], ["Principles of Managerial Accounting", "Year 2"], ["Connecting Bauer to Business", "Year 2"], ["Introduction to Organizational Behavior and Management", "Year 2"], ["Global Environment of Business", "Year 2"], ["The United States to 1877", "Year 2"], ["World Cultures Through Literature and the Arts", "Year 2"], ["Art History II", "Year 2"], ["Big Data and Cloud Computing", "Year 3"], ["Machine Learning II", "Year 3"], ["Systems Analysis and Design", "Year 3"], ["Elements of Marketing Administration", "Year 3"], ["Professional Selling", "Year 3"], ["Machine Learning III", "Year 3"], ["ML Ops and Deployment", "Year 3"], ["Information Systems Development Tools", "Year 3"], ["Pitching and Scientific Writing", "Year 3"], ["Business Law and Ethics", "Year 3"], ["The United States Since 1877", "Year 3, summer at UH"], ["US Government", "Year 3, summer at UH"], ["US and Texas Constitution and Politics", "Year 3, summer at UH"], ["Supply Chain Management Fundamentals", "Year 4"], ["Transaction Processing Systems I", "Year 4"], ["Business Applications of Database Management I", "Year 4"], ["Principles of Financial Management", "Year 4"], ["Information Technology Project Management", "Year 4"], ["Administration of Computer-Based MIS", "Year 4"], ["Two advanced MIS electives", "Year 4"]];
  COURSES.forEach(([n, y]) => CMD.push(['Course', n, sec('courses'), y.toLowerCase() + ' course class subject']));
  const q = document.getElementById('pal-q'), list = document.getElementById('pal-list'), cnt = document.getElementById('pal-count');
  let hits = [], sel = 0;
  const draw = () => {
    const t = q.value.trim().toLowerCase();
    hits = CMD.filter(c => { const hay = (c[1] + ' ' + c[3] + ' ' + c[0]).toLowerCase(); return !t || t.split(/\s+/).every(w => hay.includes(w)); });
    sel = Math.min(sel, Math.max(0, hits.length - 1));
    list.innerHTML = hits.length
      ? hits.map((c, i) => `<li role="option" id="pal-${i}" aria-selected="${i === sel}" data-i="${i}"><span class="pal-k">${c[0]}</span><span class="pal-n">${c[1]}${c[0] === 'Course' ? `<small>${c[3].split(' course')[0].replace(/^y/, 'Y')}</small>` : ''}</span></li>`).join('')
      : '<li class="pal-empty">No match. Try “spark”, “recommender” or a course name.</li>';
    q.setAttribute('aria-activedescendant', hits.length ? 'pal-' + sel : '');
    cnt.textContent = hits.length + (hits.length === 1 ? ' result' : ' results');
  };
  const go = c => { pal.close(); if (c[2] === 'theme') tb && tb.click(); else location.href = c[2]; };
  const open = () => { q.value = ''; sel = 0; draw(); pal.showModal(); q.focus(); };
  const sb = document.getElementById('search-btn');
  if (sb) sb.addEventListener('click', open);
  addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.open ? pal.close() : open(); } });
  q.addEventListener('input', () => { sel = 0; draw(); });
  q.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(sel + 1, hits.length - 1); draw(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(sel - 1, 0); draw(); }
    else if (e.key === 'Enter' && hits[sel]) { e.preventDefault(); go(hits[sel]); }
  });
  list.addEventListener('click', e => { const li = e.target.closest('[data-i]'); if (li) go(hits[+li.dataset.i]); });
  pal.addEventListener('click', e => { if (e.target === pal) pal.close(); });
})();

/* Floating nav: becomes a pill after the first screen, hides while scrolling down, returns on scroll up */
(() => {
  const top = document.getElementById('top');
  if (!top) return;
  let last = scrollY, ticking = false;
  const menuOpen = () => document.getElementById('nav-links')?.classList.contains('open');
  const update = () => {
    const y = scrollY, d = y - last;
    const threshold = document.body.classList.contains('case-page') ? 120 : innerHeight * 0.6;
    top.classList.toggle('pill', y > threshold);
    if (y < threshold || d < -6 || menuOpen() || top.contains(document.activeElement)) top.classList.remove('hide');
    else if (d > 6) top.classList.add('hide');
    last = y; ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  top.addEventListener('focusin', () => top.classList.remove('hide'));
  update();
})();

/* Sections fade up once as they enter */
(() => {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -10% 0px' });
  els.forEach(e => io.observe(e));
})();

/* Skills: each skill gets its own stretch of scroll; when the middle of the screen reaches a new skill,
   the panel fades out, swaps and its work rises in one row at a time */
(() => {
  const list = document.querySelector('.skill-list'), panel = document.getElementById('skill-panel');
  if (!list || !panel) return;
  const skills = [...list.querySelectorAll('.skill')];
  let cur = -1, tm = 0;
  const fill = i => {
    const s = skills[i];
    panel.innerHTML = `<p class="sp-step"><span>${String(i + 1).padStart(2, '0')}</span> of ${String(skills.length).padStart(2, '0')}</p><h3>${s.querySelector('.skill-n').textContent}</h3><p class="skill-c">${s.querySelector('.skill-c').textContent}</p>`;
    const ev = s.querySelector('.skill-ev').cloneNode(true);
    [...ev.children].forEach((li, k) => li.style.setProperty('--k', k));
    panel.appendChild(ev);
    requestAnimationFrame(() => panel.classList.remove('out'));
  };
  const set = i => {
    if (i === cur) return;
    const first = cur < 0;
    cur = i;
    skills.forEach((s, k) => s.classList.toggle('on', k === i));
    clearTimeout(tm);
    if (first) return fill(i);
    panel.classList.add('out');
    tm = setTimeout(() => fill(i), 220);
  };
  set(0);
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) set(skills.indexOf(x.target)); }), { rootMargin: '-50% 0px -50% 0px' });
  skills.forEach((s, k) => { io.observe(s); s.addEventListener('click', () => set(k)); });
})();

/* Method pipeline: a lit cable fills down the steps as the reader moves through them */
(() => {
  const ol = document.querySelector('#method .steps');
  if (!ol) return;
  ol.classList.add('cable');
  const items = [...ol.children];
  const tick = () => {
    const r = ol.getBoundingClientRect(), line = innerHeight * 0.6;
    const f = Math.min(1, Math.max(0, (line - r.top) / r.height));
    ol.style.setProperty('--fill', f.toFixed(3));
    items.forEach(li => { const b = li.getBoundingClientRect(); li.classList.toggle('lit', b.top + b.height / 2 < line); });
  };
  let q = false;
  addEventListener('scroll', () => { if (!q) { q = true; requestAnimationFrame(() => { tick(); q = false; }); } }, { passive: true });
  tick();
})();

/* Rolling numbers: key figures roll into place like an odometer the first time they appear */
(() => {
  const els = document.querySelectorAll('.tldr b, .figs b');
  if (!els.length || !('IntersectionObserver' in window)) return;
  els.forEach(b => {
    const txt = b.textContent;
    if (!/\d/.test(txt)) return;
    let k = 0;
    const parts = [...txt].map(ch => /\d/.test(ch)
      ? `<span class="od-d"><span class="od-s" data-d="${+ch + 10}" style="transition-delay:${(k++) * 90}ms">${'01234567890123456789'.split('').map(n => `<span>${n}</span>`).join('')}</span></span>`
      : `<span>${ch === ' ' ? '&nbsp;' : ch.replace(/[<>&]/g, '')}</span>`).join('');
    b.innerHTML = `<span class="vh">${txt.replace(/[<>&]/g, '')}</span><span class="od" aria-hidden="true">${parts}</span>`;
  });
  const roll = b => b.querySelectorAll('.od-s').forEach(s => { s.style.transform = `translateY(-${s.dataset.d}em)`; });
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { roll(x.target); io.unobserve(x.target); } }), { rootMargin: '0px 0px -10% 0px' });
  els.forEach(b => io.observe(b));
})();

/* The name scrambles through random glyphs and locks onto each letter, once per visit
   (uberdesigner text-scramble: 0.6 s per letter, 0.04 s stagger, 0.1 s delay, from 35% opacity) */
(() => {
  const h = document.querySelector('.cover.intro .wordmark');
  if (!h || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const txt = h.textContent, G = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  h.setAttribute('aria-label', txt);
  h.innerHTML = [...txt].map(ch => ch === ' ' ? ' ' : `<span class="sc on" aria-hidden="true" data-g="${ch}">${ch}</span>`).join('');
  const cells = [...h.querySelectorAll('.sc')], t0 = performance.now() + 100, DUR = 600, ST = 40;
  const tick = now => {
    let busy = false;
    cells.forEach((el, i) => {
      const u = (now - t0 - i * ST) / DUR;
      if (u >= 1) { if (el.classList.contains('on')) el.classList.remove('on'); return; }
      busy = true;
      if (u < 0) return;
      el.dataset.g = G[Math.floor(Math.random() * G.length)];
      el.style.setProperty('--o', (0.35 + 0.65 * u).toFixed(2));
    });
    if (busy) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();

/* Address case page: drag across the three test suites, switch the metric; values are the README's hold-out figures */
(() => {
  const box = document.getElementById('scrub');
  if (!box) return;
  const D = JSON.parse(box.dataset.series);
  const suites = D.suites, metrics = D.metrics;
  const svg = box.querySelector('svg'), read = box.querySelector('.scrub-read b'), sub = box.querySelector('.scrub-read span');
  const btns = [...box.querySelectorAll('.scrub-metrics button')];
  const narrow = box.clientWidth < 520;
  const W = narrow ? 360 : 640, H = narrow ? 240 : 260, L = narrow ? 34 : 60, R = narrow ? 34 : 40, T = 24, B = 44;
  const X = i => L + i * (W - L - R) / (suites.length - 1);
  let m = 0, pos = 0, hand = 0;
  const ns = 'http://www.w3.org/2000/svg', el = (n, a) => { const e = document.createElementNS(ns, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const scale = mt => { const vals = mt.values.flatMap(v => [v.v, v.lo ?? v.v, v.hi ?? v.v]).concat(mt.target ?? []); let lo = Math.min(...vals), hi = Math.max(...vals); const pad = (hi - lo) * 0.25 || 2; lo = Math.max(0, lo - pad); hi = Math.min(100, hi + pad); return v => T + (H - T - B) * (1 - (v - lo) / (hi - lo)); };
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.append(el('line', { class: 'sc-axis', x1: L, x2: W - R, y1: H - B, y2: H - B }));
  const target = el('line', { class: 'sc-target', x1: L, x2: W - R }), targetL = el('text', { class: 'sc-target-l', x: W - R, 'text-anchor': 'end' });
  const line = el('path', { class: 'sc-line' }), guide = el('line', { class: 'sc-guide' });
  svg.append(target, targetL, line, guide);
  const ints = suites.map(() => svg.appendChild(el('line', { class: 'sc-int' })));
  const dots = suites.map(() => svg.appendChild(el('circle', { class: 'sc-dot', r: 6 })));
  suites.forEach((s, i) => { const t = el('text', { class: 'sc-lab', x: X(i), y: H - 16, 'text-anchor': 'middle' }); t.textContent = s; svg.append(t); });
  const handle = svg.appendChild(el('circle', { class: 'sc-hand', r: 9 }));
  const tag = svg.appendChild(el('g', { class: 'sc-tag' }));
  const tagBg = tag.appendChild(el('rect', { rx: 8, height: 50 }));
  const tagV = tag.appendChild(el('text', { class: 'sc-tag-v', x: 12, y: 24 }));
  const tagS = tag.appendChild(el('text', { class: 'sc-tag-s', x: 12, y: 41 }));
  let Y = scale(metrics[0]);
  const render = () => {
    const mt = metrics[m]; Y = scale(mt);
    line.setAttribute('d', mt.values.map((v, i) => `${i ? 'L' : 'M'}${X(i)} ${Y(v.v).toFixed(1)}`).join(''));
    mt.values.forEach((v, i) => { dots[i].setAttribute('cx', X(i)); dots[i].setAttribute('cy', Y(v.v)); ints[i].setAttribute('x1', X(i)); ints[i].setAttribute('x2', X(i)); ints[i].setAttribute('y1', Y(v.lo ?? v.v)); ints[i].setAttribute('y2', Y(v.hi ?? v.v)); });
    const hasT = mt.target != null; target.style.display = targetL.style.display = hasT ? '' : 'none';
    if (hasT) { target.setAttribute('y1', Y(mt.target)); target.setAttribute('y2', Y(mt.target)); targetL.setAttribute('y', Y(mt.target) - 6); targetL.textContent = `${mt.target}% target`; }
    place();
  };
  const place = () => {
    const mt = metrics[m], i = Math.round(hand), v = mt.values[i];
    const x = L + hand * (W - L - R) / (suites.length - 1), i0 = Math.floor(hand), i1 = Math.min(suites.length - 1, i0 + 1), f = hand - i0;
    const y = Y(mt.values[i0].v) + (Y(mt.values[i1].v) - Y(mt.values[i0].v)) * f;
    handle.setAttribute('cx', x); handle.setAttribute('cy', y);
    guide.setAttribute('x1', x); guide.setAttribute('x2', x); guide.setAttribute('y1', T); guide.setAttribute('y2', H - B);
    read.textContent = `${v.v.toFixed(1)}%`;
    tagV.textContent = `${v.v.toFixed(1)}%`;
    tagS.textContent = v.lo != null ? `${suites[i]}, 95% interval ${v.lo.toFixed(1)} to ${v.hi.toFixed(1)}` : suites[i];
    const tw = Math.max(tagV.getComputedTextLength(), tagS.getComputedTextLength()) + 24;
    tagBg.setAttribute('width', tw);
    const tx = x + 16 + tw > W - 4 ? x - 16 - tw : x + 16, ty = Math.min(H - B - 54, Math.max(4, y - 60));
    tag.setAttribute('transform', `translate(${tx.toFixed(1)},${ty.toFixed(1)})`);
    sub.textContent = `${mt.name}, ${suites[i]} suite` + (v.lo != null ? `, 95% interval ${v.lo.toFixed(1)} to ${v.hi.toFixed(1)}` : '');
    svg.setAttribute('aria-valuenow', i + 1); svg.setAttribute('aria-valuetext', `${suites[i]}: ${mt.name} ${v.v}%`);
  };
  const toHand = e => { const r = svg.getBoundingClientRect(); const x = (e.clientX - r.left) * W / r.width; return Math.min(suites.length - 1, Math.max(0, (x - L) / ((W - L - R) / (suites.length - 1)))); };
  let dragging = false, raf = 0;
  const settle = () => { cancelAnimationFrame(raf); const to = Math.round(hand); const step = () => { hand += (to - hand) * 0.25; if (Math.abs(to - hand) < 0.01) hand = to; place(); if (hand !== to) raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); };
  svg.addEventListener('pointerdown', e => { dragging = true; svg.setPointerCapture(e.pointerId); cancelAnimationFrame(raf); hand = toHand(e); place(); });
  svg.addEventListener('pointermove', e => { if (dragging) { hand = toHand(e); place(); } });
  svg.addEventListener('pointerup', () => { dragging = false; settle(); });
  svg.addEventListener('keydown', e => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!k) return; e.preventDefault(); hand = Math.min(suites.length - 1, Math.max(0, Math.round(hand) + k)); place(); });
  btns.forEach((b, i) => b.addEventListener('click', () => { m = i; btns.forEach((x, k) => x.setAttribute('aria-pressed', String(k === i))); render(); }));
  render();
})();


/* Charts trace themselves in when they first appear: bars grow, lines and arcs draw, points pop, labels follow */
(() => {
  const svgs = document.querySelectorAll('svg.chart');
  if (!svgs.length || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  svgs.forEach(svg => {
    let i = 0;
    svg.querySelectorAll('rect, line, path, circle').forEach(el => {
      const c = el.getAttribute('class') || '';
      if (/c-grid|c-zone|c-track|c-axisline|c-target/.test(c)) return;
      el.style.setProperty('--i', i++);
      if (el.tagName === 'rect') el.classList.add(c.includes('c-col') ? 'tr-col' : +el.getAttribute('width') <= 14 ? 'tr-cell' : 'tr-bar');
      else if (el.tagName === 'circle' && /c-ring/.test(c)) { el.classList.add('tr-ring'); el.style.setProperty('--len', (el.getAttribute('stroke-dasharray') || '0').split(' ')[0]); }
      else if (el.tagName === 'circle') el.classList.add('tr-dot');
      else { el.setAttribute('pathLength', '1'); el.classList.add('tr-line'); }
    });
    svg.style.setProperty('--n', i);
    svg.style.setProperty('--step', Math.min(50, 400 / Math.max(1, i)) + 'ms');
    const r = svg.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) return;
    svg.classList.add('tr');
  });
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('tr-in'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.15 });
  svgs.forEach(s => { if (s.classList.contains('tr')) io.observe(s); });
})();

/* Toolbar: a sliding indicator under the current tab, the current section rolling in beside the name,
   reading progress along the bar, and the platform's shortcut on the search key */
(() => {
  const links = document.getElementById('nav-links'), crumb = document.getElementById('crumb');
  const kbd = document.getElementById('kbd');
  if (kbd && /Mac|iPhone|iPad/.test(navigator.platform)) kbd.textContent = '⌘K';
  if (!links) return;
  const ind = document.createElement('span');
  ind.className = 'nav-ind'; ind.setAttribute('aria-hidden', 'true');
  links.appendChild(ind);
  let last = '';
  const move = () => {
    const a = links.querySelector('a[aria-current]');
    if (!a || getComputedStyle(links).flexDirection === 'column') { ind.style.opacity = '0'; } else {
      const r = a.getBoundingClientRect(), p = links.getBoundingClientRect();
      ind.style.opacity = '1';
      ind.style.transform = `translateX(${r.left - p.left}px) scaleX(${r.width / 100})`;
    }
    const name = a && document.body.classList.contains('case-page') ? 'Case study' : a ? a.textContent : '';
    if (crumb && name !== last) {
      last = name; crumb.textContent = name;
      crumb.parentElement.classList.toggle('has', !!name);
      crumb.classList.remove('roll'); void crumb.offsetWidth; crumb.classList.add('roll');
    }
  };
  new MutationObserver(move).observe(links, { subtree: true, attributes: true, attributeFilter: ['aria-current'] });
  addEventListener('resize', move); move();
  if (document.fonts) document.fonts.ready.then(move);
  const bar = document.getElementById('progress');
  if (bar && !document.body.classList.contains('case-page')) {
    const P = () => { const h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? Math.min(1, scrollY / h) : 0})`; };
    addEventListener('scroll', P, { passive: true }); P();
  }
})();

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

/* Journey timeline: the track scrolls sideways (drag, swipe, wheel with shift, slider, arrows). A playhead at the
   track's center reads out the milestone under it. The first time it comes into view it plays once from May 2024 to now. */
(() => {
  const plate = document.querySelector('.tl-plate'); if (!plate) return;
  const track = plate.querySelector('.tl-track'), range = plate.querySelector('.tl-range'), when = plate.querySelector('.tl-when');
  const read = document.getElementById('tl-read'), evs = [...plate.querySelectorAll('.tl-ev')];
  const P = +plate.dataset.p, PAD = +plate.dataset.pad, NOW = +plate.dataset.now, END = +plate.dataset.end;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const label = v => { const t = Math.floor(v) + 4, y = 2024 + Math.floor(t / 12); return `${MON[t % 12]} ${y}`; };
  const inner = () => track.querySelector('.tl-inner');
  // The inner box has half a track of padding on each side, so month v sits under the playhead at this scrollLeft.
  const toLeft = v => PAD + v * P;
  const atHead = () => (track.scrollLeft - PAD) / P;
  let cur = null, playing = false;
  const say = el => {
    if (el === cur) return; cur = el;
    evs.forEach(e => e.classList.toggle('on', e === el));
    if (!el) return;
    read.innerHTML = ''; const b = document.createElement('b'); b.textContent = el.dataset.t + '. '; read.append(b, el.dataset.d);
  };
  const pick = v => {
    let best = null, bd = 1e9;
    evs.forEach(e => { const a = +e.dataset.a, b = +e.dataset.b; const d = v < a ? a - v : v > b ? v - b : 0; const w = b - a; if (d < bd - 1e-6 || (d === bd && w < (best ? best.dataset.b - best.dataset.a : 1e9))) { bd = d; best = e; } });
    return bd <= 1.2 ? best : null;
  };
  // Bar labels slide along their bar so a bar that starts off-screen stays named.
  const bars = evs.map(e => ({ r: e.querySelector('rect'), t: e.querySelector('.tl-lab') })).filter(o => o.r && o.t);
  bars.forEach(o => { o.x1 = +o.r.getAttribute('x') + 2; o.x2 = +o.r.getAttribute('x') + +o.r.getAttribute('width'); o.w = o.t.getComputedTextLength(); });
  const slide = () => { const left = track.scrollLeft - track.clientWidth / 2 + 10; bars.forEach(o => o.t.setAttribute('x', Math.max(o.x1, Math.min(left, o.x2 - o.w - 4)).toFixed(1))); };
  const sync = () => {
    slide();
    const v = Math.max(0, Math.min(END, atHead()));
    range.value = v.toFixed(2); when.textContent = label(v);
    plate.classList.toggle('past-now', v > NOW + 0.3);
    const e = pick(v); if (e) say(e);
  };
  track.addEventListener('scroll', sync, { passive: true });
  const goTo = (v, smooth = true) => track.scrollTo({ left: toLeft(v), behavior: smooth && !still ? 'smooth' : 'auto' });
  range.addEventListener('input', () => { stop(); goTo(+range.value, false); });
  // Milestones in time order: starts of bars and points.
  const marks = [...new Set(evs.map(e => +e.dataset.a))].sort((a, b) => a - b);
  const step = d => { stop(); const v = atHead(); const t = d > 0 ? marks.find(x => x > v + 0.05) : [...marks].reverse().find(x => x < v - 0.05); if (t != null) goTo(t); };
  plate.querySelector('.tl-prev').addEventListener('click', () => step(-1));
  plate.querySelector('.tl-next').addEventListener('click', () => step(1));
  track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { step(1); e.preventDefault(); } else if (e.key === 'ArrowLeft') { step(-1); e.preventDefault(); } });
  evs.forEach(el => { el.setAttribute('tabindex', '-1'); el.addEventListener('click', () => { stop(); goTo(+el.dataset.a); }); el.addEventListener('mouseenter', () => say(el)); });
  // Drag to pan with a mouse; touch uses native scrolling.
  let x0 = null, s0 = 0;
  track.addEventListener('pointerdown', e => { stop(); if (e.pointerType !== 'mouse') return; x0 = e.clientX; s0 = track.scrollLeft; track.classList.add('drag'); });
  addEventListener('pointermove', e => { if (x0 == null) return; track.scrollLeft = s0 - (e.clientX - x0); });
  addEventListener('pointerup', () => { x0 = null; track.classList.remove('drag'); });
  track.addEventListener('wheel', () => stop(), { passive: true });
  // One play-through from the start of the journey to now; any input stops it.
  let raf = 0;
  function stop() { if (playing) { cancelAnimationFrame(raf); playing = false; } }
  const play = () => {
    if (still) { goTo(NOW, false); return; }
    playing = true; const t0 = performance.now(), D = 2600;
    const tick = t => { if (!playing) return; const u = Math.min(1, (t - t0) / D), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      track.scrollLeft = toLeft(NOW * e); if (u < 1) raf = requestAnimationFrame(tick); else playing = false; };
    raf = requestAnimationFrame(tick);
  };
  goTo(0, false); sync();
  const io = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { io.disconnect(); play(); } }, { threshold: 0.4 });
  io.observe(plate);
})();

/* Back to top goes to the very top (the sticky header is not a scroll target) */
document.querySelectorAll('a.totop').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  const y0 = scrollY, t0 = performance.now(), D = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 700;
  const root = document.documentElement, prev = root.style.scrollBehavior; root.style.scrollBehavior = 'auto';
  const step = t => { const u = D ? Math.min(1, (t - t0) / D) : 1, e = 1 - Math.pow(1 - u, 3); scrollTo(0, y0 * (1 - e)); if (u < 1) requestAnimationFrame(step); else root.style.scrollBehavior = prev; };
  requestAnimationFrame(step);
  const h = document.querySelector('.home'); if (h) h.focus({ preventScroll: true });
}));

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

/* Build log: each heatmap fills in week by week, once, as it comes into view */
(() => {
  const rows = document.querySelectorAll('.act-row');
  if (!rows.length || !('IntersectionObserver' in window)) { rows.forEach(r => r.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.15 });
  rows.forEach(r => io.observe(r));
  // On narrow screens the maps scroll sideways; start them at the latest weeks.
  document.querySelectorAll('.act-map').forEach(m => { m.scrollLeft = m.scrollWidth; });
})();
