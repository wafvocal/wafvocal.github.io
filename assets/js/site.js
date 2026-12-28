/* Shared by the homepage and the case pages: theme switch and the search palette. */
document.documentElement.classList.add("js");
(() => {
  const root = document.documentElement;
  const inCase = location.pathname.includes('/work/');
  const home = inCase ? '../' : '';
  const sec = id => (inCase ? '../#' : '#') + id;

  // Theme: icon button. The choice is kept in storage, never in the address.
  const tb = document.getElementById('theme');
  const save = t => { try { localStorage.setItem('theme', t); } catch (e) {} try { sessionStorage.setItem('theme', t); } catch (e) {} };
  let chosen = false;
  try { chosen = !!(localStorage.getItem('theme') || sessionStorage.getItem('theme')); } catch (e) {}
  // An old link may still carry ?theme=: keep the choice in storage and take it out of the address bar.
  if (new URLSearchParams(location.search).get('theme')) {
    chosen = true; save(root.dataset.theme);
    try { const u = new URL(location.href); u.searchParams.delete('theme'); history.replaceState(history.state, '', u.pathname + u.search + u.hash); } catch (e) {}
  }
  const label = () => { if (tb) tb.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'); };
  label();
  if (tb) tb.addEventListener('click', () => {
    root.classList.add('theming');
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    chosen = true; save(root.dataset.theme); label();
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('theming')));
  });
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
    ['Project', 'How readers arrive at English Wikipedia, 2017 to 2026', home + 'work/wikipedia-routes.html', 'griliches regev shift-share cohorts long tail big data cloud computing spark sql clickstream decomposition parquet'],
    ['Project', 'Coursera next-course recommender', home + 'work/coursera-recommender.html', 'rp3beta item knn ease markov clustered tests holm equivalence time split big data cloud computing association rules fp-growth prefixspan als collaborative filtering recommender bootstrap'],
    ['Project', 'Global terrorism dashboard, 2000 to 2020', home + 'work/terrorism-dashboard.html', 'tableau dashboard data visualization global terrorism database gtd pandas notebook tableau public start'],
    ['Project', 'Predicting winning Pokémon VGC teams', home + 'work/pokemon-team-performance.html', 'pokemon vgc machine learning linear svm xgboost gradient boosting classification scraping cross-validation'],
    ['Project', 'Reddit co-membership network', home + 'work/reddit-bridges.html', 'polars igraph leiden bicm backbone network analysis lightgbm shap ease rp3beta recommender gateway subreddits'],
    ['Project', 'Business location intelligence for MSMEs', home + 'work/location-intelligence.html', 'marketing introduction to marketing university of houston market research competitor brand assessment positioning 4ps pitch location intelligence gis msme barangay business intelligence'],
    ['Project', 'Philippine address intelligence', home + 'work/ph-address-intelligence.html', 'psgc python matching benchmark wilson intervals open source converge r1 resolver gold set addresses barangay'],
    ['Experience', 'Converge ICT Solutions', sec('j1'), 'pyspark data quality salesforce crm migration testing'],
    ['Experience', 'Novo Nordisk', sec('j2'), 'microsoft power bi dax power query excel fuzzy matching dashboard reconciliation content migration'],
    ['Section', 'Leadership and volunteering', sec('leadership'), 'leadership volunteering roles organizations'],
    ['Section', 'Timeline', sec('timeline'), 'journey history dates education internships'],
    ['Section', 'Build log', sec('activity'), 'github contributions commits activity heatmap'],
    ['Leadership', 'AIM Visionary, Associate Editor', sec('l1'), 'copyediting editorial workflow publication writing'],
    ['Leadership', 'AIM Photography Club, Spiels and Content Committee Head', sec('l2'), 'content structure rewindbsdsba website team lead'],
    ['Volunteering', 'YMCA Makati NSTP 2, Student Volunteer', sec('volunteering'), 'nstp debate module instructional writing career camp'],
    ['Skill', 'Technical, process and editorial writing', sec('skills'), 'writing report documentation copyediting process instructional scientific technical'],
    ['File', 'Résumé (PDF)', home + 'resume.pdf', 'resume cv pdf download'],
    ['Tool', 'Tableau', home + 'work/terrorism-dashboard.html', 'tableau public dashboard data visualization workbook'],
    ['Tool', 'Microsoft Power BI', sec('j2'), 'microsoft power bi dax power query dashboard business intelligence novo nordisk'],
    ['Tool', 'Microsoft Excel', sec('j2'), 'microsoft excel spreadsheet lookups fuzzy matching reconciliation novo nordisk'],
    ['Tool', 'Python and PySpark', sec('skills'), 'python pyspark spark pandas converge data engineering'],
    ['Tool', 'AWS EMR and S3', home + 'work/deadlock-playstyles.html', 'amazon web services aws emr s3 cloud cluster spark'],
    ['Tool', 'Spark SQL and Parquet', home + 'work/wikipedia-routes.html', 'spark sql parquet big data clickstream'],
    ['Tool', 'Salesforce CRM', sec('j1'), 'salesforce crm migration converge address'],
    ['Tool', 'Polars', home + 'work/reddit-bridges.html', 'polars parquet reddit'],
    ['Tool', 'XGBoost and logistic regression', home + 'work/deadlock-playstyles.html', 'xgboost logistic regression classification auc machine learning'],
    ['Tool', 'pytest and GitHub Actions', home + 'work/ph-address-intelligence.html', 'pytest testing github actions ci regression tests'],
    ['Link', 'GitHub', 'https://github.com/wafvocal', 'code repositories'],
    ['Link', 'LinkedIn', 'https://www.linkedin.com/in/wvocal', 'profile'],
    ['Action', 'Email Welch', 'mailto:vocalwelchallyn@gmail.com', 'contact mail'],
    ['Action', 'Switch light or dark mode', 'theme', 'theme dark light'],
  ];
  const COURSES = [["Business Computer Applications", "Year 1"], ["Business Principles", "Year 1"], ["Calculus", "Year 1"], ["Finite Math with Applications", "Year 1"], ["General Introduction to Programming", "Year 1"], ["First Year Writing I", "Year 1"], ["United States Since 1877", "Year 1"], ["Business Statistics", "Year 1"], ["Principles of Financial Accounting", "Year 1"], ["Principles of Microeconomics", "Year 1"], ["Movement Competency Training (MCT)", "Year 1"], ["University Physics I", "Year 1"], ["Data Structures & Algorithms", "Year 1"], ["Fitness Training", "Year 1"], ["First Year Writing II", "Year 2"], ["United States to 1877", "Year 2"], ["Principles of Macroeconomics", "Year 2"], ["Principles of Managerial Accounting", "Year 2"], ["World Cultures Thru Literature and Arts", "Year 2"], ["Physical Activities Towards Health and Fitness 3", "Year 2"], ["National Service Training Program 1", "Year 2"], ["US Government: Congress, President and Courts", "Year 2"], ["University Physics II", "Year 2"], ["Data Visualization & Storytelling", "Year 2"], ["Data Mining and Wrangling", "Year 2"], ["Machine Learning I", "Year 2"], ["Physical Activities Towards Health and Fitness 4", "Year 2"], ["National Service Training Program 2", "Year 2"], ["Rizal's Life and Works", "Year 2"], ["Introduction to Marketing", "Year 2"], ["Introduction to Organizational Behavior and Management", "Year 2"], ["Art History (15th Century to Present)", "Year 3"], ["Big Data & Cloud Computing", "Year 3"], ["Global Environment of Business", "Year 3"], ["Machine Learning II", "Year 3"], ["Professional Selling", "Year 3"], ["Machine Learning III", "Year 3"], ["Pitching and Scientific Writing", "Year 3"], ["Information Systems Development Tools", "Year 3"], ["Business Law and Ethics", "Year 3"], ["Data Science Work Immersion 1", "Year 3"], ["Data Science Work Immersion 2", "Year 3"], ["ML Ops and Deployment", "Year 3"], ["Systems Analysis and Design", "Year 3"], ["Elements of Marketing Administration", "Year 3"], ["US and Texas Constitution and Politics", "Year 3"], ["Supply Chain Management Fundamentals", "Year 4"], ["Transaction Processing Systems I", "Year 4"], ["Business Applications of Database Management I", "Year 4"], ["Principles of Financial Management", "Year 4"], ["Information Technology Project Management", "Year 4"], ["Administration of Computer-Based MIS", "Year 4"], ["Two advanced MIS electives", "Year 4"]];
  COURSES.forEach(([n, y]) => CMD.push(['Course', n, sec('courses'), y.toLowerCase() + ' course class subject']));
  // Every key result on the case pages is searchable by its number or its words ("36.4", "hit rate", "AUC").
  (window.SITE_FIGS || []).forEach(p => p.figs.forEach(([v, l]) => CMD.push(['Figure', `${v} · ${l}`, home + 'work/' + p.slug + '.html', `${p.short} ${p.name} ${v} result number figure`])));
  const q = document.getElementById('pal-q'), list = document.getElementById('pal-list'), cnt = document.getElementById('pal-count');
  let hits = [], sel = 0;
  const draw = () => {
    const t = q.value.trim().toLowerCase();
    hits = CMD.filter(c => { const hay = (c[1] + ' ' + c[3] + ' ' + c[0]).toLowerCase(); return !t ? c[0] !== 'Figure' : t.split(/\s+/).every(w => hay.includes(w)); });
    sel = Math.min(sel, Math.max(0, hits.length - 1));
    list.innerHTML = hits.length
      ? hits.map((c, i) => `<li role="option" id="pal-${i}" aria-selected="${i === sel}" data-i="${i}"><span class="pal-k">${c[0]}</span><span class="pal-n">${c[1]}${c[0] === 'Course' ? `<small>${c[3].split(' course')[0].replace(/^y/, 'Y')}</small>` : ''}</span></li>`).join('')
      : '<li class="pal-empty">No match. Try “spark”, “hit rate”, “36.4” or a course name.</li>';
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

/* Floating nav: becomes a pill after the first screen and stays in view */
(() => {
  const top = document.getElementById('top');
  if (!top) return;
  let last = scrollY, ticking = false;
  const menuOpen = () => document.getElementById('nav-links')?.classList.contains('open');
  const update = () => {
    const y = scrollY, d = y - last;
    const threshold = document.body.classList.contains('case-page') ? 120 : innerHeight * 0.6;
    top.classList.toggle('pill', y > threshold);
    top.classList.remove('hide');  // the toolbar stays in view; it only changes into the floating pill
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

/* Skills matrix: choosing a skill (its row name, or any of its marks) shows its evidence under the matrix and lights
   its row; hovering a column lights that piece of work. Arrow keys move between skills. */
(() => {
  const m = document.querySelector('.sk-m'); if (!m) return;
  const rows = [...m.querySelectorAll('tbody tr')], btns = rows.map(r => r.querySelector('.sk-name')), panels = [...document.querySelectorAll('.sk-p')];
  const pick = i => {
    rows.forEach((r, k) => r.classList.toggle('sel', k === i));
    btns.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
    panels.forEach((p, k) => { p.hidden = k !== i; if (k === i) { p.classList.remove('in'); void p.offsetWidth; p.classList.add('in'); } });
  };
  btns.forEach((b, i) => {
    b.addEventListener('click', () => pick(i));
    b.addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const j = (i + d + btns.length) % btns.length; btns[j].focus(); pick(j); });
  });
  rows.forEach((r, i) => r.querySelectorAll('td.on').forEach(td => td.addEventListener('click', () => pick(i))));
  // With a mouse, pointing at a row is enough to show its work.
  if (matchMedia('(hover: hover)').matches) rows.forEach((r, i) => r.addEventListener('mouseenter', () => pick(i)));
  const cols = col => m.querySelectorAll(`[data-col="${col}"]`);
  m.querySelectorAll('td[data-col]').forEach(td => {
    td.addEventListener('mouseenter', () => cols(td.dataset.col).forEach(c => c.classList.add('col')));
    td.addEventListener('mouseleave', () => cols(td.dataset.col).forEach(c => c.classList.remove('col')));
  });
  // Pointing at an evidence card lights its mark in the matrix row above.
  document.querySelectorAll('.sk-p li[data-col]').forEach(li => {
    const on = v => { const r = rows.find(r => r.classList.contains('sel')); const td = r && r.querySelector(`td[data-col="${li.dataset.col}"]`); if (td) td.classList.toggle('ping', v); };
    li.addEventListener('mouseenter', () => on(true)); li.addEventListener('mouseleave', () => on(false));
    li.addEventListener('focusin', () => on(true)); li.addEventListener('focusout', () => on(false));
  });
  pick(0);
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

/* Address case page: drag across the three test suites, switch the metric; values are the release hold-out figures */
(() => {
  const box = document.getElementById('scrub');
  if (!box) return;
  const D = JSON.parse(box.dataset.series);
  const f = x => x.toFixed(x < 1 ? 2 : 1);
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
    const x = L + hand * (W - L - R) / (suites.length - 1), i0 = Math.floor(hand), i1 = Math.min(suites.length - 1, i0 + 1), fr = hand - i0;
    const y = Y(mt.values[i0].v) + (Y(mt.values[i1].v) - Y(mt.values[i0].v)) * fr;
    handle.setAttribute('cx', x); handle.setAttribute('cy', y);
    guide.setAttribute('x1', x); guide.setAttribute('x2', x); guide.setAttribute('y1', T); guide.setAttribute('y2', H - B);
    read.textContent = `${f(v.v)}%`;
    tagV.textContent = `${f(v.v)}%`;
    tagS.textContent = v.lo != null ? `${suites[i]}, 95% interval ${f(v.lo)} to ${f(v.hi)}` : suites[i];
    const tw = Math.max(tagV.getComputedTextLength(), tagS.getComputedTextLength()) + 24;
    tagBg.setAttribute('width', tw);
    const tx = x + 16 + tw > W - 4 ? x - 16 - tw : x + 16, ty = Math.min(H - B - 54, Math.max(4, y - 60));
    tag.setAttribute('transform', `translate(${tx.toFixed(1)},${ty.toFixed(1)})`);
    sub.textContent = `${mt.name}, ${suites[i]} suite` + (v.lo != null ? `, 95% interval ${f(v.lo)} to ${f(v.hi)}` : '');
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
    const name = a && document.body.classList.contains('case-page') ? (document.body.dataset.short || 'Case study') : a ? a.textContent : '';
    if (crumb && name !== last && document.body.classList.contains('case-page')) {
      last = name; crumb.textContent = name;
      crumb.parentElement.classList.toggle('has', !!name);
      crumb.classList.remove('roll'); void crumb.offsetWidth; crumb.classList.add('roll');
    }
  };
  new MutationObserver(move).observe(links, { subtree: true, attributes: true, attributeFilter: ['aria-current'] });
  addEventListener('resize', move); move();
  if (document.fonts) document.fonts.ready.then(move);
  // Reading progress: a 2px line pinned to the top edge of the window, outside the toolbar, so it stays in view
  // while the toolbar hides on the way down. Pages and case studies both have it.
  const bar = document.getElementById('progress');
  if (bar) {
    const track = bar.parentElement; track.classList.add('progress-pin'); document.body.append(track);
    let q = 0;
    const P = () => { q = 0; const h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? Math.min(1, scrollY / h) : 0})`; };
    addEventListener('scroll', () => { q = q || requestAnimationFrame(P); }, { passive: true }); addEventListener('resize', P); P();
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

/* Journey as a commit graph: rows are HTML; this draws the lanes behind them as one SVG, measured from the rows,
   and redraws when the layout changes. Hovering or focusing a row lights its segment; the chips light one kind. */
(() => {
  const root = document.querySelector('.cg'); if (!root) return;
  const body = root.querySelector('.cg-body'), svg = root.querySelector('.cg-svg'), rows = [...root.querySelectorAll('.cg-row')];
  const NS = 'http://www.w3.org/2000/svg';
  const el = (n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const draw = () => {
    svg.replaceChildren();
    const bb = body.getBoundingClientRect(), g0 = rows[0].querySelector('.cg-g').getBoundingClientRect();
    const W = parseFloat(getComputedStyle(root).getPropertyValue('--lane')) || 16;
    svg.setAttribute('width', bb.width); svg.setAttribute('height', bb.height); svg.setAttribute('viewBox', `0 0 ${bb.width} ${bb.height}`);
    const X = l => g0.left - bb.left + W / 2 + l * W;
    const Y = r => r.querySelector('.cg-t').getBoundingClientRect().top - bb.top + 11;
    const R = rows.map(r => ({ lane: +r.dataset.lane, kind: r.dataset.kind, from: r.dataset.from != null ? +r.dataset.from : null, g: r.dataset.g, seg: r.dataset.seg, y: Y(r) }));
    const nowY = R.find(o => o.kind === 'now').y, endY = R.find(o => o.kind === 'future').y;
    const lines = el('g', {}), dots = el('g', {});
    const path = (d, o, extra = '') => lines.append(el('path', { d, class: `cg-p cg-${o.g}${extra}`, 'data-g': o.g, 'data-seg': o.seg }));
    const C = 24; // height of a branch or merge curve
    const curve = (xa, xb, y) => `C${xa},${y - C / 2} ${xb},${y - C / 2} ${xb},${y}`;
    const open = {};
    R.forEach(o => {
      if (o.kind === 'root') open[o.lane] = o;
      if (o.kind === 'start') { open[o.lane] = o; path(`M${X(o.from)},${o.y - C} ${curve(X(o.from), X(o.lane), o.y)}`, o); }
      if (o.kind === 'end') { path(`M${X(o.lane)},${open[o.lane].y} V${o.y - C} ${curve(X(o.lane), X(o.from), o.y)}`, o); delete open[o.lane]; }
    });
    for (const l in open) {
      const o = open[l], lane = +l;
      path(`M${X(lane)},${o.y} V${nowY}`, o);
      if (lane === 0) path(`M${X(0)},${nowY} V${endY}`, o, ' cg-plan');
      if (lane === 1) path(`M${X(1)},${nowY} V${endY - C} ${curve(X(1), X(0), endY)}`, o, ' cg-plan');
    }
    R.forEach(o => {
      const a = { 'data-g': o.g, 'data-seg': o.seg };
      if (o.kind === 'now') {
        dots.append(el('rect', { x: X(0) - 7, y: o.y - 7, width: 14, height: 14, rx: 3, class: 'cg-now' }));
        for (const l in open) if (+l) dots.append(el('circle', { cx: X(+l), cy: o.y, r: 3.5, class: `cg-tip cg-${open[l].g}` }));
      } else if (o.kind === 'future') dots.append(el('circle', { cx: X(0), cy: o.y, r: 6.5, class: 'cg-open' }));
      else if (o.kind === 'end') dots.append(el('circle', { cx: X(o.from), cy: o.y, r: 4, class: `cg-merge cg-${o.g}`, ...a }));
      else dots.append(el('circle', { cx: X(o.lane), cy: o.y, r: 5.5, class: `cg-dot cg-${o.g}`, ...a }));
    });
    svg.append(lines, dots);
    light(cur.seg, cur.g);
  };
  const cur = { seg: null, g: null };
  function light(seg, g) {
    cur.seg = seg; cur.g = g;
    const on = e => seg ? e.dataset.seg === seg : g ? e.dataset.g === g : false;
    root.classList.toggle('cg-focus', !!(seg || g));
    svg.querySelectorAll('[data-g]').forEach(e => e.classList.toggle('lit', on(e)));
    rows.forEach(r => r.classList.toggle('lit', r.dataset.seg !== '' && on(r)));
  }
  let q = 0; const later = () => { cancelAnimationFrame(q); q = requestAnimationFrame(draw); };
  new ResizeObserver(later).observe(body);
  if (document.fonts) document.fonts.ready.then(later);
  draw();
  let chip = null;
  rows.forEach(r => {
    if (!r.dataset.seg) return;
    const on = () => light(r.dataset.seg, null), off = () => light(null, chip);
    r.addEventListener('mouseenter', on); r.addEventListener('mouseleave', off);
    r.addEventListener('focusin', on); r.addEventListener('focusout', off);
  });
  root.querySelectorAll('.cg-chip').forEach(b => b.addEventListener('click', () => {
    chip = chip === b.dataset.g ? null : b.dataset.g;
    root.querySelectorAll('.cg-chip').forEach(c => c.setAttribute('aria-pressed', String(c.dataset.g === chip)));
    light(null, chip);
  }));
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
  const toEnd = () => document.querySelectorAll('.act-map').forEach(m => { m.scrollLeft = m.scrollWidth; });
  toEnd(); addEventListener('load', toEnd, { once: true });
})();

/* Floating résumé button: hidden while the cover's own résumé link or the Contact list is on screen. */
(() => {
  const fab = document.querySelector('.cv-fab'); if (!fab) return;
  const cover = document.querySelector('.cover'), contact = document.getElementById('contact');
  const seen = new Map();
  const io = new IntersectionObserver(es => {
    es.forEach(e => seen.set(e.target, e.isIntersecting));
    fab.hidden = [...seen.values()].some(Boolean);
  }, { threshold: 0.05 });
  [cover, contact].forEach(t => t && (seen.set(t, true), io.observe(t)));
})();


/* Homepage: the toolbar names the section being read, with its place in the page ("04 / 08 Timeline"). */
(() => {
  const crumb = document.getElementById('crumb');
  if (!crumb || document.body.classList.contains('case-page')) return;
  const secs = [...document.querySelectorAll('main section.sec, footer.contact')].filter(s => s.querySelector('.sec-title'));
  const name = s => { const h = s.querySelector('.sec-title').cloneNode(true); h.querySelectorAll('span').forEach(x => x.remove()); return h.textContent.trim(); };
  const N = String(secs.length).padStart(2, '0'), names = secs.map(name);
  let last = -2;
  const set = () => {
    const y = innerHeight * 0.35; let i = -1;
    secs.forEach((s, k) => { if (s.getBoundingClientRect().top <= y) i = k; });
    if (i === last) return; last = i;
    crumb.replaceChildren();
    if (i >= 0) { const b = document.createElement('b'); b.className = 'crumb-n'; b.textContent = `${String(i + 1).padStart(2, '0')} / ${N}`; crumb.append(b, ' ', names[i]); }
    crumb.parentElement.classList.toggle('has', i >= 0);
    crumb.classList.remove('roll'); void crumb.offsetWidth; crumb.classList.add('roll');
  };
  addEventListener('scroll', set, { passive: true }); addEventListener('resize', set); set();
})();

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

/* Build log: select a day to list the public repositories worked on that day; the rest is counted as private work. */
(() => {
  const data = document.getElementById('act-data'), panel = document.getElementById('act-day');
  if (!data || !panel) return;
  const days = JSON.parse(data.textContent);
  const fmt = new Intl.DateTimeFormat('en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  let sel = null;
  const show = r => {
    if (sel) sel.classList.remove('sel'); sel = r; r.classList.add('sel');
    const d = r.dataset.d, n = +r.dataset.n, list = (days[d] || []).slice().sort((a, b) => b[1] - a[1]);
    const pub = list.reduce((s, x) => s + x[1], 0), rest = n - pub;
    panel.replaceChildren();
    const h = document.createElement('p'); h.className = 'act-day-h';
    const b = document.createElement('b'); b.textContent = fmt.format(new Date(d + 'T00:00:00Z'));
    const c = document.createElement('span'); c.textContent = `${n} contribution${n === 1 ? '' : 's'}`;
    h.append(b, c); panel.append(h);
    const ul = document.createElement('ul'); ul.className = 'act-day-l';
    list.forEach(([name, k, url]) => {
      const li = document.createElement('li'), nm = document.createElement(url ? 'a' : 'span');
      nm.textContent = name; if (url) nm.href = url;
      const bar = document.createElement('i'); bar.style.setProperty('--f', (k / n).toFixed(3));
      const ct = document.createElement('span'); ct.className = 'act-day-n'; ct.textContent = `${k} commit${k === 1 ? '' : 's'}`;
      li.append(nm, bar, ct); ul.append(li);
    });
    if (rest > 0) {
      const li = document.createElement('li'); li.className = 'act-day-p';
      const nm = document.createElement('span'); nm.textContent = 'Private repositories';
      const bar = document.createElement('i'); bar.style.setProperty('--f', (rest / n).toFixed(3));
      const ct = document.createElement('span'); ct.className = 'act-day-n'; ct.textContent = `${rest} contribution${rest === 1 ? '' : 's'}`;
      li.append(nm, bar, ct); ul.append(li);
    }
    panel.append(ul);
  };
  document.querySelectorAll('.act-svg rect[data-d]').forEach(r => {
    r.addEventListener('click', () => show(r));
    r.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(r); } });
  });
  // Start on the most recent active day.
  const all = document.querySelectorAll('.act-svg rect[data-d]'); if (all.length) show(all[all.length - 1]);
})();

/* Stacking project cards (wide screens, motion allowed): each card sinks as the next one covers it. */
(() => {
  const ul = document.querySelector('.projects'); if (!ul) return;
  const mq = matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
  const lis = [...ul.children];
  let raf = 0;
  const upd = () => { raf = 0;
    const vis = lis.filter(li => !li.hidden);
    vis.forEach((li, i) => {
      const card = li.firstElementChild, next = vis[i + 1];
      if (!next) { card.style.setProperty('--sink', 0); return; }
      const a = li.getBoundingClientRect(), b = next.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, 1 - (b.top - a.top) / a.height));
      card.style.setProperty('--sink', p.toFixed(3));
    });
  };
  const on = () => { raf = raf || requestAnimationFrame(upd); };
  const apply = () => {
    const yes = mq.matches; ul.classList.toggle('stack', yes);
    lis.forEach((li, i) => li.style.setProperty('--i', i));
    if (yes) { addEventListener('scroll', on, { passive: true }); upd(); }
    else { removeEventListener('scroll', on); lis.forEach(li => li.firstElementChild.style.removeProperty('--sink')); }
  };
  mq.addEventListener('change', apply); apply();
})();

/* Odometer: digits of real totals roll into place once, the first time they come into view. */
(() => {
  const els = document.querySelectorAll('.act-tot b, .ms-v');
  if (!els.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  els.forEach(el => {
    const txt = el.textContent; el.setAttribute('aria-label', txt); el.classList.add('odo');
    el.replaceChildren(...[...txt].map((ch, i) => {
      const s = document.createElement('span'); s.setAttribute('aria-hidden', 'true');
      if (!/\d/.test(ch)) { s.textContent = ch; return s; }
      s.className = 'odo-c'; const col = document.createElement('span'); col.className = 'odo-s';
      col.textContent = '0123456789'.split('').join('\n'); col.dataset.d = ch; col.style.transitionDelay = `${i * 60}ms`;
      s.append(col); return s;
    }));
  });
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    e.target.querySelectorAll('.odo-s').forEach(c => c.style.transform = `translateY(${-c.dataset.d * 1.15}em)`);
  }), { threshold: 0.6 });
  els.forEach(el => io.observe(el));
})();

/* Case pages: the "On this page" list shows how far each section has been read; finished sections get a check. */
(() => {
  const links = [...document.querySelectorAll('.toc a[href^="#"]')]; if (!links.length) return;
  const items = links.map(a => [a, document.getElementById(a.hash.slice(1))]).filter(([, s]) => s);
  let q = 0;
  const upd = () => { q = 0;
    const line = innerHeight * 0.6;
    items.forEach(([a, s]) => {
      const r = s.getBoundingClientRect(), p = Math.max(0, Math.min(1, (line - r.top) / Math.max(1, r.height)));
      a.style.setProperty('--read', p.toFixed(3)); a.classList.toggle('read', p >= 0.999);
    });
  };
  addEventListener('scroll', () => { q = q || requestAnimationFrame(upd); }, { passive: true }); addEventListener('resize', upd); upd();
})();

/* Case pages: a key result copies itself with its source, so it can be quoted with credit. */
(() => {
  const lis = document.querySelectorAll('.case-page .tldr li'); if (!lis.length || !navigator.clipboard) return;
  const title = (document.querySelector('.case-head h1 .vh') || document.querySelector('h1')).textContent.trim();
  lis.forEach(li => {
    const b = li.querySelector('b');
    const val = (b.querySelector('.vh') || b).textContent.trim(), what = li.lastElementChild.textContent.trim();
    li.tabIndex = 0; li.setAttribute('role', 'button'); li.setAttribute('aria-label', `Copy ${val}, ${what}`);
    const tag = document.createElement('em'); tag.className = 'cp-tag'; tag.setAttribute('aria-hidden', 'true'); tag.textContent = 'Copy'; li.append(tag);
    const go = async () => {
      const text = `${val}: ${what}. Welch Allyn Vocal, "${title}", ${location.origin}${location.pathname}`;
      try { await navigator.clipboard.writeText(text); tag.textContent = 'Copied with source'; li.classList.add('cp-done'); setTimeout(() => { tag.textContent = 'Copy'; li.classList.remove('cp-done'); }, 1800); } catch { tag.textContent = 'Copy failed'; }
    };
    li.addEventListener('click', go);
    li.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });
})();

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

/* Visited projects: a case page remembers itself in this browser only; the homepage card's link then reads "Read again" with a check, so the mark is part of the link itself. */
(() => {
  const KEY = 'visited-projects'; let seen = [];
  try { seen = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch {}
  const slug = (location.pathname.match(/work\/([\w-]+)\.html$/) || [])[1];
  if (slug && document.body.classList.contains('case-page')) {
    if (!seen.includes(slug)) { seen.push(slug); try { localStorage.setItem(KEY, JSON.stringify(seen)); } catch {} }
    return;
  }
  document.querySelectorAll('a.proj[href^="work/"]').forEach(a => {
    const s = (a.getAttribute('href').match(/work\/([\w-]+)\.html/) || [])[1];
    if (!seen.includes(s)) return;
    a.classList.add('seen');
    const go = a.querySelector('.proj-go'); if (go) { go.textContent = 'Read again'; go.setAttribute('title', 'You have opened this case study'); }
  });
})();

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


/* Project previews: pointing at (or focusing) a link to a case study shows its headline, date and key results. */
(() => {
  const F = window.SITE_FIGS; if (!F || !matchMedia('(hover: hover)').matches) return;
  const by = Object.fromEntries(F.map(p => [p.slug, p]));
  const card = document.createElement('div'); card.className = 'lp'; card.setAttribute('role', 'tooltip'); card.hidden = true; document.body.append(card);
  let timer = 0, cur = null;
  const fill = p => {
    card.replaceChildren();
    const k = document.createElement('p'); k.className = 'lp-k'; k.textContent = `${p.name} · ${p.date}`;
    const t = document.createElement('p'); t.className = 'lp-t'; t.textContent = p.title;
    const ul = document.createElement('ul'); ul.className = 'lp-f';
    p.figs.forEach(([v, l]) => { const li = document.createElement('li'), b = document.createElement('b'), s = document.createElement('span'); b.textContent = v; s.textContent = l; li.append(b, s); ul.append(li); });
    card.append(k, t, ul);
  };
  const place = a => {
    const r = a.getBoundingClientRect(), w = card.offsetWidth, h = card.offsetHeight;
    let x = Math.min(Math.max(12, r.left), innerWidth - w - 12), y = r.bottom + 10;
    if (y + h > innerHeight - 12) y = Math.max(12, r.top - h - 10);
    card.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
  };
  const show = a => { const slug = (a.getAttribute('href').match(/work\/([\w-]+)\.html/) || [])[1] || (a.getAttribute('href').match(/^([\w-]+)\.html/) || [])[1]; const p = by[slug]; if (!p || p.slug === document.body.dataset.slug) return;
    clearTimeout(timer); timer = setTimeout(() => { cur = a; fill(p); card.hidden = false; place(a); card.classList.add('on'); }, 220); };
  const hide = () => { clearTimeout(timer); cur = null; card.classList.remove('on'); card.hidden = true; };
  document.querySelectorAll('a[href*=".html"]').forEach(a => {
    // Not in the cover: the chart viewer and the data strip already show each project's numbers there.
    if (a.closest('.proj, .next, .next-top, .pal, nav.wrap, .lp, .cover')) return;
    a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(a); });
    a.addEventListener('pointerleave', hide); a.addEventListener('focus', () => show(a)); a.addEventListener('blur', hide);
  });
  addEventListener('scroll', () => cur && hide(), { passive: true });
})();

/* Cover: the most recent day with commits, from the Build log's data (refreshed nightly). */
(() => {
  const row = document.querySelector('.last-commit'), data = document.getElementById('act-data'); if (!row || !data) return;
  const days = JSON.parse(data.textContent), last = Object.keys(days).sort().pop(); if (!last) return;
  const top = days[last].slice().sort((a, b) => b[1] - a[1])[0];
  const d0 = new Date(last + 'T00:00:00+08:00'), now = new Date();
  const ago = Math.floor((new Date(now.toLocaleDateString('en-CA', { timeZone: 'Asia/Manila' }) + 'T00:00:00+08:00') - d0) / 864e5);
  const when = ago <= 0 ? 'Today' : ago === 1 ? 'Yesterday' : `${ago} days ago`;
  const dd = row.querySelector('dd'); dd.textContent = `${when}, `;
  const a = document.createElement('a'); a.textContent = top[0]; if (top[2]) a.href = top[2]; else a.removeAttribute('href');
  dd.append(top[2] ? a : top[0]); row.hidden = false;
})();

/* Projects: filter by method (from the skills matrix); a project can match several. Visible cards renumber so the
   stacking layout keeps its even offsets; cards that return fade in. */
(() => {
  const bar = document.querySelector('.pf-bar'), ul = document.querySelector('.projects'); if (!bar || !ul) return;
  const chips = [...bar.querySelectorAll('.pf-chip')], lis = [...ul.children];
  let extra = null;
  const apply = (g, keep) => {
    if (extra && !keep) { extra.remove(); extra = null; }
    chips.forEach(c => c.setAttribute('aria-pressed', String(!keep && c.dataset.g === g)));
    let k = 0;
    lis.forEach(li => {
      const on = keep ? keep.includes(li) : !g || li.dataset.g.split(' ').includes(g);
      if (on && li.hidden) { li.classList.remove('pf-in'); void li.offsetWidth; li.classList.add('pf-in'); }
      li.hidden = !on; if (on) li.style.setProperty('--i', k++);
    });
    dispatchEvent(new Event('scroll'));
  };
  chips.forEach(c => c.addEventListener('click', () => apply(c.dataset.g)));
  /* A course link filters the projects to those made in that course, shown as a chip that clears the filter. */
  window.pfCourse = (name, keep) => {
    apply('', keep);
    extra = document.createElement('button'); extra.type = 'button'; extra.className = 'pf-chip pf-course'; extra.setAttribute('aria-pressed', 'true');
    extra.innerHTML = '<span></span><small></small><b aria-hidden="true">×</b>'; extra.querySelector('span').textContent = name; extra.querySelector('small').textContent = keep.length;
    extra.setAttribute('aria-label', `${name}, ${keep.length} projects. Show all`);
    extra.addEventListener('click', () => apply('')); bar.append(extra);
  };
})();

/* Figure viewer: an image or chart grows out of its place with a soft spring and the page blurs behind it.
   Inside: wheel or pinch zooms toward the pointer, dragging pans, double-click zooms in or resets, and dragging
   down (when not zoomed) pulls the figure away to close. Closes with Esc, the close button, the backdrop or Back;
   arrow keys step through the page's figures. Two layers: the wrapper takes the zoom and pan, the figure takes
   the open and close motion, so the two never fight. */
(() => {
  const figs = [...document.querySelectorAll('.case-body figure.cfig')]; if (!figs.length) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SPRING = 'cubic-bezier(0.16, 1, 0.3, 1)';
  let view = null, src = null, back = null, cur = 0, wrap = null, z = 1, tx = 0, ty = 0, badgeT = 0;
  const visible = f => [...f.querySelectorAll('.frame > a img, .frame > svg.chart, .frame > a > img')].find(e => e.getBoundingClientRect().width > 0) || f.querySelector('.frame img, .frame svg');
  const clone = node => { const p = node.cloneNode(true); p.classList.add('fv-pic'); p.removeAttribute('loading'); p.setAttribute('draggable', 'false'); if (p.tagName === 'svg') { p.classList.add('tr-in'); p.classList.remove('chart-m'); } return p; };
  const flip = (el, a, b, ms, backwards) => {
    if (still || !el.animate || !a.width || !b.width) return Promise.resolve();
    const k = { transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})` };
    return Promise.race([el.animate(backwards ? [{ transform: 'none' }, k] : [k, { transform: 'none' }], { duration: ms, easing: SPRING, fill: backwards ? 'forwards' : 'none' }).finished.catch(() => {}), new Promise(r => setTimeout(r, ms + 120))]);
  };
  const paint = (smooth) => {
    if (!wrap) return;
    const r = wrap.firstChild.getBoundingClientRect(), w = r.width / (z || 1), h = r.height / (z || 1);
    const mx = Math.max(0, (w * z - w) / 2), my = Math.max(0, (h * z - h) / 2);
    tx = Math.max(-mx, Math.min(mx, tx)); ty = Math.max(-my, Math.min(my, ty));
    wrap.style.transition = smooth && !still ? `transform 320ms ${SPRING}` : 'none';
    wrap.style.transform = `translate(${tx}px, ${ty}px) scale(${z})`;
    view.classList.toggle('zoomed', z > 1.01);
    const bd = view.querySelector('.fv-z'); bd.textContent = `${z.toFixed(1)}×`; bd.classList.add('on'); clearTimeout(badgeT); badgeT = setTimeout(() => bd.classList.remove('on'), 900);
  };
  const zoomAt = (nz, cx, cy, smooth) => {
    nz = Math.max(1, Math.min(4, nz));
    const r = wrap.getBoundingClientRect(), ox = cx - (r.left + r.width / 2), oy = cy - (r.top + r.height / 2);
    tx -= ox * (nz / z - 1); ty -= oy * (nz / z - 1); z = nz; if (z === 1) tx = ty = 0; paint(smooth);
  };
  const reset = () => { z = 1; tx = ty = 0; if (wrap) paint(true); };
  const fill = (f, pic) => {
    const t = f.querySelector('figcaption b')?.textContent || '';
    view.querySelector('.fv-t b').textContent = t; view.querySelector('.fv-t span').textContent = f.querySelector('figcaption span')?.textContent || '';
    view.querySelector('.fv-n').textContent = `${cur + 1} / ${figs.length}`; view.setAttribute('aria-label', t);
    wrap = document.createElement('div'); wrap.className = 'fv-wrap'; wrap.append(pic);
    const stage = view.querySelector('.fv-stage'); stage.querySelector('.fv-wrap')?.remove(); stage.append(wrap);
    z = 1; tx = ty = 0; wrap.style.transform = '';
  };
  const open = f => {
    src = visible(f); if (!src) return;
    back = document.activeElement; cur = figs.indexOf(f);
    view = document.createElement('div'); view.className = 'fv'; view.setAttribute('role', 'dialog'); view.setAttribute('aria-modal', 'true');
    view.innerHTML = `<div class="fv-bar"><p class="fv-t"><b></b><span></span></p><span class="fv-n" aria-hidden="true"></span><span class="fv-keys" aria-hidden="true">Scroll or pinch to zoom · drag down to close · <kbd>←</kbd><kbd>→</kbd> · <kbd>Esc</kbd></span><button type="button" class="iconbtn fv-x" aria-label="Close"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button></div><div class="fv-stage"></div><span class="fv-z" aria-hidden="true">1.0×</span>`;
    document.body.append(view); fill(f, clone(src));
    document.documentElement.style.overflow = 'hidden';
    const pic = wrap.firstChild;
    requestAnimationFrame(() => { view.classList.add('on'); flip(pic, src.getBoundingClientRect(), pic.getBoundingClientRect(), 560); });
    view.querySelector('.fv-x').addEventListener('click', () => history.back());
    view.addEventListener('click', e => { if (moved) return; if (e.target === view || e.target.classList.contains('fv-stage')) history.back(); });
    bind(view.querySelector('.fv-stage'));
    view.querySelector('.fv-x').focus();
    history.pushState({ fv: 1 }, '');
  };
  const step = d => {
    if (!view) return; const i = cur + d; if (i < 0 || i >= figs.length) return;
    const f = figs[i], next = visible(f); if (!next) return;
    f.scrollIntoView({ block: 'center', behavior: 'instant' });
    src = next; cur = i; fill(f, clone(next));
    if (!still) wrap.firstChild.animate([{ opacity: 0, transform: `translateX(${d * 28}px)` }, { opacity: 1, transform: 'none' }], { duration: 300, easing: SPRING });
  };
  const close = async () => {
    if (!view) return; const v = view; view = null;
    const pic = wrap.firstChild; wrap.style.transition = 'none'; wrap.style.transform = ''; v.classList.remove('on', 'zoomed', 'pull'); v.style.removeProperty('--pull');
    await flip(pic, src.getBoundingClientRect(), pic.getBoundingClientRect(), 380, true);
    v.remove(); wrap = null; document.documentElement.style.overflow = ''; back && back.focus && back.focus({ preventScroll: true });
  };
  // Pointer handling: pan when zoomed, pull down to close when not, pinch with two fingers.
  let moved = false;
  const bind = stage => {
    const pts = new Map(); let start = null, pinch = null;
    stage.addEventListener('dragstart', e => e.preventDefault());
    stage.addEventListener('wheel', e => { if (!wrap) return; e.preventDefault(); zoomAt(z * Math.exp(-e.deltaY * 0.0022), e.clientX, e.clientY, false); }, { passive: false });
    stage.addEventListener('dblclick', e => { if (!wrap) return; if (z > 1.01) reset(); else zoomAt(2.5, e.clientX, e.clientY, true); });
    stage.addEventListener('pointerdown', e => {
      if (!wrap || e.target.closest('.fv-bar')) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); stage.setPointerCapture(e.pointerId); moved = false;
      if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), z }; start = null; }
      else start = { x: e.clientX, y: e.clientY, tx, ty };
    });
    stage.addEventListener('pointermove', e => {
      if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinch && pts.size === 2) { const [a, b] = [...pts.values()]; zoomAt(pinch.z * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d, (a.x + b.x) / 2, (a.y + b.y) / 2, false); moved = true; return; }
      if (!start) return;
      const dx = e.clientX - start.x, dy = e.clientY - start.y; if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
      if (z > 1.01) { tx = start.tx + dx; ty = start.ty + dy; paint(false); }
      else if (dy > 0) { const k = Math.min(1, dy / 260); view.classList.add('pull'); view.style.setProperty('--pull', k); wrap.style.transition = 'none'; wrap.style.transform = `translate(${dx * 0.4}px, ${dy}px) scale(${1 - k * 0.12})`; }
    });
    const end = e => {
      if (!pts.has(e.pointerId)) return; pts.delete(e.pointerId); if (pts.size < 2) pinch = null;
      if (!start || pts.size) return;
      const dy = e.clientY - start.y; start = null;
      if (z <= 1.01 && view && view.classList.contains('pull')) {
        if (dy > 120) { history.back(); return; }
        view.classList.remove('pull'); view.style.removeProperty('--pull'); wrap.style.transition = still ? 'none' : `transform 420ms ${SPRING}`; wrap.style.transform = '';
      }
    };
    stage.addEventListener('pointerup', end); stage.addEventListener('pointercancel', end);
  };
  addEventListener('popstate', () => { if (view) close(); });
  addEventListener('keydown', e => {
    if (!view) return;
    if (e.key === 'Escape') { e.preventDefault(); history.back(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    else if (e.key === '+' || e.key === '=') { const r = wrap.getBoundingClientRect(); zoomAt(z * 1.5, r.left + r.width / 2, r.top + r.height / 2, true); }
    else if (e.key === '-') { const r = wrap.getBoundingClientRect(); zoomAt(z / 1.5, r.left + r.width / 2, r.top + r.height / 2, true); }
    else if (e.key === '0') reset();
  });
  figs.forEach(f => {
    const a = f.querySelector('.frame > a'), frame = f.querySelector('.frame');
    if (a) a.addEventListener('click', e => { e.preventDefault(); open(f); });
    else if (frame) { frame.classList.add('fv-zoomable'); frame.tabIndex = 0; frame.setAttribute('role', 'button'); frame.setAttribute('aria-label', 'Open the chart larger');
      frame.addEventListener('click', () => open(f)); frame.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(f); } }); }
  });
})();

/* On this page: pointing at an entry previews its section, the first figure if it has one, else its opening lines. */
(() => {
  const toc = document.querySelector('.toc'); if (!toc || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const tip = document.createElement('div'); tip.className = 'tocp'; tip.setAttribute('aria-hidden', 'true'); document.body.append(tip);
  let timer = 0;
  const show = a => {
    const sec = document.querySelector(a.getAttribute('href')); if (!sec) return;
    const fig = sec.querySelector('figure.cfig'); tip.innerHTML = '';
    if (fig) {
      const pic = [...fig.querySelectorAll('.frame img, .frame svg.chart')].find(e => e.getBoundingClientRect().width > 0) || fig.querySelector('.frame img, .frame svg');
      if (pic) { const c = pic.cloneNode(true); c.removeAttribute('loading'); c.classList.add('tr-in'); c.removeAttribute('id'); tip.append(c); }
      const b = document.createElement('b'); b.textContent = fig.querySelector('figcaption b')?.textContent || ''; tip.append(b);
      const n = sec.querySelectorAll('figure.cfig').length;
      if (n > 1) { const s = document.createElement('small'); s.textContent = `+${n - 1} more figure${n > 2 ? 's' : ''}`; tip.append(s); }
    } else {
      const p = [...sec.querySelectorAll('p, li, dd')].find(e => !e.closest('nav, figure, .tocp') && e.textContent.trim().length > 40);
      if (!p) { tip.classList.remove('on'); return; }
      const t = p.textContent.trim().replace(/\s+/g, ' ');
      const q = document.createElement('p'); q.textContent = t.length > 160 ? t.slice(0, 157).replace(/\s\S*$/, '') + '…' : t; tip.append(q);
    }
    const r = a.getBoundingClientRect();
    tip.style.left = `${toc.getBoundingClientRect().right + 12}px`; tip.style.top = `${Math.max(12, Math.min(r.top - 20, innerHeight - 260))}px`;
    tip.classList.add('on');
  };
  toc.addEventListener('pointerover', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; clearTimeout(timer); timer = setTimeout(() => show(a), 180); });
  toc.addEventListener('pointerleave', () => { clearTimeout(timer); tip.classList.remove('on'); });
  addEventListener('scroll', () => tip.classList.remove('on'), { passive: true });
})();

/* Chart readout: pointing at a row of a chart dims the other rows and shows that row's full reading. */
(() => {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const tip = document.createElement('div'); tip.className = 'ctip'; tip.setAttribute('aria-hidden', 'true'); document.body.append(tip);
  let row = null;
  const off = () => { if (row) { row.classList.remove('on'); row.ownerSVGElement?.classList.remove('c-focus'); row = null; } tip.classList.remove('on'); };
  document.addEventListener('pointermove', e => {
    const g = e.target.closest?.('svg.chart g.c-row');
    if (!g) { if (row) off(); return; }
    if (g !== row) { off(); row = g; g.classList.add('on'); g.ownerSVGElement.classList.add('c-focus'); tip.textContent = g.dataset.tip; tip.classList.add('on'); }
    const w = tip.offsetWidth;
    tip.style.left = `${Math.min(e.clientX + 14, innerWidth - w - 8)}px`; tip.style.top = `${e.clientY + 18}px`;
  }, { passive: true });
  addEventListener('scroll', off, { passive: true });
})();

/* Courses and projects point at each other. A course's project link filters the list to the projects made in it;
   a project's tag jumps back to its courses in the degree map. The pairs come from data-for on each course. */
(() => {
  const tiles = [...document.querySelectorAll('.dm-y li[data-for]')]; if (!tiles.length) return;
  const card = slug => document.querySelector(`#work li[data-g] a[href="work/${slug}.html"]`)?.closest('li');
  const name = t => t.querySelector('.dm-c')?.textContent.trim() || '';
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const go = (el, then) => { el.scrollIntoView({ behavior: still ? 'instant' : 'smooth', block: 'center' }); setTimeout(then, 450); };
  const flash = ts => { const dm = ts[0].closest('.dm'); dm.classList.add('x-dim'); ts.forEach(t => t.classList.add('x-lit'));
    setTimeout(() => { dm.classList.remove('x-dim'); ts.forEach(t => t.classList.remove('x-lit')); }, 2400); };
  const bySlug = {};
  tiles.forEach(t => {
    const mine = t.dataset.for.split(' ').map(card).filter(Boolean); if (!mine.length) return;
    t.dataset.for.split(' ').forEach(sl => (bySlug[sl] = bySlug[sl] || []).push(t));
    t.querySelector('.tie')?.addEventListener('click', e => { e.preventDefault(); window.pfCourse?.(name(t), mine); go(document.querySelector('.pf-bar') || mine[0], () => {}); });
  });
  Object.entries(bySlug).forEach(([sl, ts]) => {
    const tag = card(sl)?.querySelector('.proj-tag'); if (!tag) return;
    tag.dataset.course = ''; tag.setAttribute('role', 'link'); tag.tabIndex = 0;
    tag.title = ts.length > 1 ? `See its ${ts.length} courses` : 'See the course';
    const jump = e => { e.preventDefault(); e.stopPropagation(); const d = document.getElementById('courses'); if (d) d.open = true; go(ts[0], () => flash(ts)); };
    tag.addEventListener('click', jump); tag.addEventListener('keydown', e => { if (e.key === 'Enter') jump(e); });
  });
})();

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

/* Contact: a small stats row from activity.json, which the nightly Build log job writes: contributions, active
   days, repositories and the last commit, the same numbers as the Build log. Hidden if the file can't be read. */
(() => {
  const box = document.querySelector('.ct-stats'); if (!box) return;
  const base = document.body.dataset.slug ? '../' : '';
  fetch(base + 'activity.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : Promise.reject()).then(a => {
    const d0 = new Date(a.last_commit + 'T00:00:00+08:00');
    const ago = Math.floor((new Date(new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Manila' }) + 'T00:00:00+08:00') - d0) / 864e5);
    const v = { n: a.contributions.toLocaleString('en-US'), d: a.active_days.toLocaleString('en-US'), r: a.repositories, l: ago <= 0 ? 'Today' : ago === 1 ? 'Yesterday' : `${ago} days ago` };
    box.querySelectorAll('dd').forEach(dd => { dd.textContent = v[dd.dataset.k]; });
    box.hidden = false;
  }).catch(() => {});
})();

/* Cover: the dictionary entry cycles through the greeting, its English sense and its Spanish origin, the same
   three as the README header. A short crossfade every few seconds; still for reduced motion or a hidden tab. */
(() => {
  const box = document.querySelector('.hello.dict'); if (!box || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const w = box.querySelector('.dict-w'), d = box.querySelector('.dict-d'); if (!w || !d) return;
  const G = [
    ['kumusta', '/ku-MUS-ta/', 'Tagalog, from Spanish ¿cómo está?', 'hello; how are you'],
    ['hello', '/heh-LOH/', 'English', 'the same greeting'],
    ['¿cómo está?', '/KO-mo es-TA/', 'Spanish', 'where kumusta comes from'],
  ];
  let i = 0;
  const set = ([word, say, lang, sense]) => {
    w.firstChild.nodeValue = word; w.querySelector('.dict-p').textContent = say;
    d.querySelector('i').textContent = lang; d.lastChild.nodeValue = sense;
  };
  setInterval(() => {
    if (document.hidden) return;
    i = (i + 1) % G.length;
    const a = [w, d].map(el => el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: 'ease-in', fill: 'forwards' }));
    a[0].finished.then(() => { set(G[i]); [w, d].forEach(el => el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: 'ease-out', fill: 'forwards' })); }).catch(() => {});
  }, 3600);
})();
/* Share: where the browser offers a share sheet (phones), the case page shows a Share button that opens it. */
(() => {
  const b = document.querySelector('[data-share]');
  if (!b || !navigator.share) return;
  b.hidden = false; document.documentElement.classList.add('can-share');
  b.addEventListener('click', () => navigator.share({ title: document.title.split(' | ')[0], url: location.href.split('#')[0] }).catch(() => {}));
})();
/* Live Tableau dashboard: Tableau Public serves it at a fixed 1400 x 960 (plus its toolbar), so the iframe keeps
   that size and is scaled down to the column width; the frame's height follows the scale. */
(() => {
  document.querySelectorAll('.tab-embed').forEach(box => {
    const f = box.querySelector('iframe'), w = +box.dataset.w, h = +box.dataset.h;
    const fit = () => { const k = Math.min(1, box.clientWidth / w); f.style.transform = `scale(${k})`; box.style.height = `${Math.round(h * k)}px`; };
    fit(); new ResizeObserver(fit).observe(box);
  });
})();
/* Page buttons above the live dashboard load that page in the same frame. */
(() => {
  document.querySelectorAll('.live-pages').forEach(bar => {
    const f = bar.parentElement.querySelector('.tab-embed iframe'); if (!f) return;
    bar.addEventListener('click', e => {
      const b = e.target.closest('button[data-page]'); if (!b || b.getAttribute('aria-pressed') === 'true') return;
      bar.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      f.src = `${bar.dataset.base}/${b.dataset.page}${bar.dataset.q}`;
      f.title = `Global terrorism dashboard on Tableau Public, ${b.dataset.page} page`;
    });
  });
})();
// View count: GoatCounter's public site total, shown in the footer once it loads.
{
  const v = document.querySelector('.cl-views');
  if (v) fetch('https://wafvocal.goatcounter.com/counter/TOTAL.json')
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(d => { if (d.count === '0') return; v.querySelector('[data-views]').textContent = d.count; v.hidden = false; })
    .catch(() => {});
}
