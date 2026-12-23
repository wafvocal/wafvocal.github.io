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
    ['Project', 'Wikipedia traffic routes', home + 'work/wikipedia-routes.html', 'big data cloud computing spark sql clickstream decomposition parquet'],
    ['Project', 'Coursera next-course recommender', home + 'work/coursera-recommender.html', 'big data cloud computing association rules fp-growth prefixspan als collaborative filtering recommender bootstrap'],
    ['Project', 'Competitive team performance prediction', home + 'work/pokemon-team-performance.html', 'pokemon machine learning gradient boosting gbm classification scraping'],
    ['Project', 'Reddit network and bridge users', home + 'work/reddit-bridges.html', 'polars k-means louvain network analysis collaborative filtering pushshift'],
    ['Project', 'Business location intelligence for MSMEs', home + 'work/location-intelligence.html', 'marketing introduction to marketing university of houston market research competitor brand assessment positioning 4ps pitch location intelligence gis msme barangay business intelligence'],
    ['Project', 'Philippine address intelligence', home + 'work/ph-address-intelligence.html', 'psgc python matching benchmark wilson intervals open source converge'],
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
  const COURSES = [["Business Computer Applications", "Year 1"], ["Business Principles", "Year 1"], ["Calculus", "Year 1"], ["Finite Math with Applications", "Year 1"], ["General Introduction to Programming", "Year 1"], ["First Year Writing I", "Year 1"], ["United States Since 1877", "Year 1"], ["Business Statistics", "Year 1"], ["Principles of Financial Accounting", "Year 1"], ["Principles of Microeconomics", "Year 1"], ["Movement Competency Training (MCT)", "Year 1"], ["University Physics I", "Year 1"], ["Data Structures & Algorithms", "Year 1"], ["Fitness Training", "Year 1"], ["First Year Writing II", "Year 2"], ["United States to 1877", "Year 2"], ["Principles of Macroeconomics", "Year 2"], ["Principles of Managerial Accounting", "Year 2"], ["World Cultures Thru Literature and Arts", "Year 2"], ["Physical Activities Towards Health and Fitness 3", "Year 2"], ["National Service Training Program 1", "Year 2"], ["US Government: Congress, President and Courts", "Year 2"], ["University Physics II", "Year 2"], ["Data Visualization & Storytelling", "Year 2"], ["Data Mining and Wrangling", "Year 2"], ["Machine Learning I", "Year 2"], ["Physical Activities Towards Health and Fitness 4", "Year 2"], ["National Service Training Program 2", "Year 2"], ["Rizal's Life and Works", "Year 2"], ["Introduction to Marketing", "Year 2"], ["Introduction to Organizational Behavior and Management", "Year 2"], ["Art History (15th Century to Present)", "Year 3"], ["Big Data & Cloud Computing", "Year 3"], ["Global Environment of Business", "Year 3"], ["Machine Learning II", "Year 3"], ["Professional Selling", "Year 3"], ["Machine Learning III", "Year 3"], ["Pitching and Scientific Writing", "Year 3"], ["Information Systems Development Tools", "Year 3"], ["Business Law and Ethics", "Year 3"], ["Data Science Work Immersion 1", "Year 3"], ["Data Science Work Immersion 2", "Year 3"], ["ML Ops and Deployment", "Year 3"], ["Systems Analysis and Design", "Year 3"], ["Elements of Marketing Administration", "Year 3"], ["US and Texas Constitution and Politics", "Year 3"], ["Supply Chain Management Fundamentals", "Year 4"], ["Transaction Processing Systems I", "Year 4"], ["Business Applications of Database Management I", "Year 4"], ["Principles of Financial Management", "Year 4"], ["Information Technology Project Management", "Year 4"], ["Administration of Computer-Based MIS", "Year 4"], ["Two advanced MIS electives", "Year 4"]];
  COURSES.forEach(([n, y]) => CMD.push(['Course', n, sec('courses'), y.toLowerCase() + ' course class subject']));
  // Every key result on the case pages is searchable by its number or its words ("2.2", "hit rate", "AUC").
  (window.SITE_FIGS || []).forEach(p => p.figs.forEach(([v, l]) => CMD.push(['Figure', `${v} · ${l}`, home + 'work/' + p.slug + '.html', `${p.short} ${p.name} ${v} result number figure`])));
  const q = document.getElementById('pal-q'), list = document.getElementById('pal-list'), cnt = document.getElementById('pal-count');
  let hits = [], sel = 0;
  const draw = () => {
    const t = q.value.trim().toLowerCase();
    hits = CMD.filter(c => { const hay = (c[1] + ' ' + c[3] + ' ' + c[0]).toLowerCase(); return !t ? c[0] !== 'Figure' : t.split(/\s+/).every(w => hay.includes(w)); });
    sel = Math.min(sel, Math.max(0, hits.length - 1));
    list.innerHTML = hits.length
      ? hits.map((c, i) => `<li role="option" id="pal-${i}" aria-selected="${i === sel}" data-i="${i}"><span class="pal-k">${c[0]}</span><span class="pal-n">${c[1]}${c[0] === 'Course' ? `<small>${c[3].split(' course')[0].replace(/^y/, 'Y')}</small>` : ''}</span></li>`).join('')
      : '<li class="pal-empty">No match. Try “spark”, “hit rate”, “2.2” or a course name.</li>';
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

