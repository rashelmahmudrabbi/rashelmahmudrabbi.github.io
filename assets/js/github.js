/* GitHub Repositories: featured + all repos, live API with cache + snapshot fallback */
(function () {
  var USER = 'rashelmahmudrabbi';
  var API = 'https://api.github.com/users/' + USER + '/repos?per_page=100&sort=updated';
  var CACHE_KEY = 'rmr_github_repos_v2';
  var CACHE_TTL = 6 * 60 * 60 * 1000;

  var FEATURED = [
    { name: 'HybSwinEff', category: 'research', blurb: 'Hybrid CNN-Transformer fusion for binary and multi-stage blood cell cancer classification — flagship deep learning research.' },
    { name: 'MRCL-ELM', category: 'research', blurb: 'EfficientNet + residual blocks + LSTM + ELM hybrid model for high-accuracy satellite image classification with explainability.' },
    { name: 'GermanyCostBD', category: 'web', blurb: 'Cost planner and preparation tracker for Bangladeshi students heading to Germany, with live deployment.' },
    { name: 'CoinWheel', category: 'web', blurb: 'Fast, private expense and income tracker — log purchases in two taps, with live deployment.' },
    { name: 'chatgaboli', category: 'research', blurb: 'Bidirectional rule-based translator between the Chatgaiyya dialect and Standard Bangla (NLP).' },
    { name: 'nexora.digital', category: 'web', blurb: 'Frontend for Nexora Digital, a modern digital products e-commerce platform (TypeScript).' }
  ];

  var FALLBACK = [{"name":"academic-portfolio","description":"Backend API and admin panel for my academic portfolio (Node.js/Express, Neon Postgres, Vercel).","language":"JavaScript","stargazers_count":0,"forks_count":0,"updated_at":"2026-12-11T18:24:10Z","homepage":"https://acportfolio-backend.vercel.app/admin/","html_url":"https://github.com/rashelmahmudrabbi/academic-portfolio","topics":["admin-panel","api","express","nodejs","postgres","vercel"],"fork":false,"archived":false},{"name":"rashelmahmudrabbi","description":null,"language":null,"stargazers_count":0,"forks_count":0,"updated_at":"2026-12-11T18:13:11Z","homepage":null,"html_url":"https://github.com/rashelmahmudrabbi/rashelmahmudrabbi","topics":[],"fork":false,"archived":false},{"name":"Claude_Tocken_Counter","description":"Tool to count tokens for Claude prompts and responses.","language":"JavaScript","stargazers_count":0,"forks_count":0,"updated_at":"2026-12-11T18:12:49Z","homepage":"","html_url":"https://github.com/rashelmahmudrabbi/Claude_Tocken_Counter","topics":["claude","javascript","token-counter","tool"],"fork":false,"archived":false},{"name":"Browser_Lock_Extention","description":"Browser extension that locks the browser for privacy and security.","language":"JavaScript","stargazers_count":0,"forks_count":0,"updated_at":"2026-12-11T18:12:34Z","homepage":"","html_url":"https://github.com/rashelmahmudrabbi/Browser_Lock_Extention","topics":["browser-extension","javascript","privacy","security"],"fork":false,"archived":false},{"name":"Python-Language-Full-Course-2025-26","description":"A structured Python learning repository covering fundamentals to OOP with practice exercises and real-world preparation for AI/ML.","language":"Python","stargazers_count":0,"forks_count":0,"updated_at":"2026-12-11T18:12:19Z","homepage":"","html_url":"https://github.com/rashelmahmudrabbi/Python-Language-Full-Course-2025-26","topics":["course","learning","oop","python"],"fork":false,"archived":false},{"name":"Password-Checker","description":"🔐 Streamlit-based password strength checker that evaluates security using length, case, digits, and special characters.","language":"Python","stargazers_count":0,"forks_count":0,"updated_at":"2026-12-11T18:12:03Z","homepage":"","html_url":"https://github.com/rashelmahmudrabbi/Password-Checker","topics":["password-strength","python","security","streamlit"],"fork":false,"archived":false},{"name":"rental-hub","description":"Rental-Hub is a modern rental marketplace web app where users can browse, book, and list vehicles, electronics, event spaces, and tools. It features a responsive UI, https://rashelmahmudrabbi.github.io/rental-hub interactive booking system, integrated sign-in/sign-up pages, smooth animations, and a user-friendly modern design.","language":"HTML","stargazers_count":0,"forks_count":0,"updated_at":"2026-12-11T18:11:49Z","homepage":"","html_url":"https://github.com/rashelmahmudrabbi/rental-hub","topics":["javascript","marketplace","rental","web-app"],"fork":false,"archived":false},{"name":"our-rajshahi","description":"OUR RAJSHAHI is a modern and responsive informational website designed to showcase the beauty, culture, history, tourism, and important places of Rajshahi, Bangladesh.","language":"HTML","stargazers_count":0,"forks_count":0,"updated_at":"2026-12-11T18:11:34Z","homepage":"https://rashelmahmudrabbi.github.io/our-rajshahi/","html_url":"https://github.com/rashelmahmudrabbi/our-rajshahi","topics":["bangladesh","css","html","rajshahi","website"],"fork":false,"archived":false},{"name":"static-portfolio","description":"Rashel Mahmud Rabbi | AI & Deep Learning Research Enthusiast focused on Computer Vision, Medical Image Analysis, Remote Sensing, and Explainable AI. Showcasing research publications, hybrid deep learning projects, academic achievements, and technical expertise through a modern academic portfolio website. ","language":"HTML","stargazers_count":0,"forks_count":0,"updated_at":"2026-12-11T18:11:18Z","homepage":"https://rashelmahmudrabbi.github.io/static-portfolio/","html_url":"https://github.com/rashelmahmudrabbi/static-portfolio","topics":["css","html","javascript","portfolio"],"fork":false,"archived":false},{"name":"portfolio-v1","description":"Previous version (v1) of my personal academic portfolio website.","language":"HTML","stargazers_count":0,"forks_count":0,"updated_at":"2026-12-11T18:11:03Z","homepage":"https://rashelmahmudrabbi.github.io/portfolio-v1/","html_url":"https://github.com/rashelmahmudrabbi/portfolio-v1","topics":["css","github-pages","html","portfolio"],"fork":false,"archived":false},{"name":"old-portfolio","description":"Static academic portfolio site built with Bootstrap 5 and vanilla JavaScript — no build step required. Fetches all content (profile, education, publications, projects, gallery, blog) live from a Django REST API backend, so the site updates instantly whenever content is edited in the admin panel.","language":"HTML","stargazers_count":0,"forks_count":0,"updated_at":"2026-12-11T18:10:48Z","homepage":"https://rashelmahmudrabbi.github.io/old-portfolio/","html_url":"https://github.com/rashelmahmudrabbi/old-portfolio","topics":["bootstrap","github-pages","javascript","portfolio"],"fork":false,"archived":false},{"name":"rashelmahmudrabbi.github.io","description":"Personal academic portfolio website — research, publications, projects and achievements (Glass/Classic themes).","language":"HTML","stargazers_count":0,"forks_count":0,"updated_at":"2026-12-11T18:10:15Z","homepage":"https://rashelmahmudrabbi.github.io/","html_url":"https://github.com/rashelmahmudrabbi/rashelmahmudrabbi.github.io","topics":["academic-portfolio","github-pages","htmlcssjavascript","portfolio"],"fork":false,"archived":false},{"name":"nexora.digital","description":"Frontend application for Nexora Digital, a modern digital products e-commerce platform offering AI tools, eligible digital subscriptions, gaming top-ups, and other digital services. Features a responsive user interface, product catalog, shopping experience, and customer support.","language":"TypeScript","stargazers_count":0,"forks_count":0,"updated_at":"2026-12-11T18:09:55Z","homepage":"https://rashelmahmudrabbi.github.io/nexora.digital/","html_url":"https://github.com/rashelmahmudrabbi/nexora.digital","topics":["e-commerce","frontend","typescript"],"fork":false,"archived":false},{"name":"CoinWheel","description":"Coinwheel is a fast, private expense and income tracker. Log purchases in two taps, watch a live donut wheel break spending down by category, and browse past months at a glance. Supports multiple accounts. Built with React, Vite, Tailwind CSS, deployable to GitHub Pages. All data stays in your browser via localStorage, no server, no account needed.","language":"JavaScript","stargazers_count":0,"forks_count":0,"updated_at":"2026-12-11T18:09:40Z","homepage":"https://coinwheel.vercel.app","html_url":"https://github.com/rashelmahmudrabbi/CoinWheel","topics":["expense-tracker","localstorage","personal-finance","react","vite"],"fork":false,"archived":false},{"name":"GermanyCostBD","description":"Personal cost planner and preparation tracker for Bangladeshi students going to Germany, with live EUR→BDT rates and editable budgets.","language":"TypeScript","stargazers_count":0,"forks_count":0,"updated_at":"2026-12-11T18:09:23Z","homepage":"https://germanycostbd.vercel.app","html_url":"https://github.com/rashelmahmudrabbi/GermanyCostBD","topics":["bangladesh","cost-planner","germany","typescript","web-app"],"fork":false,"archived":false},{"name":"chatgaboli","description":"ChatgaBoli is a bidirectional rule-based translator for the Chatgaiyya dialect and Standard Bangla. It translates Chatgaiyya → Bangla and Bangla → Chatgaiyya using dictionary, sentence-matching, and rule-based linguistic processing with an interactive web interface built using Django.","language":"HTML","stargazers_count":0,"forks_count":0,"updated_at":"2026-12-11T18:09:05Z","homepage":"","html_url":"https://github.com/rashelmahmudrabbi/chatgaboli","topics":["bangla","dialect-translation","django","nlp","rule-based"],"fork":false,"archived":false},{"name":"MRCL-ELM","description":"Hybrid deep learning model (EfficientNet + Residual Blocks + LSTM + ELM) for high-accuracy satellite image classification with a built-in web application.","language":"Python","stargazers_count":0,"forks_count":0,"updated_at":"2026-12-11T18:08:48Z","homepage":"","html_url":"https://github.com/rashelmahmudrabbi/MRCL-ELM","topics":["deep-learning","lstm","remote-sensing","satellite-image-classificationexplainable-aicnn"],"fork":false,"archived":false},{"name":"HybSwinEff","description":"HybSwinEff: Hybrid CNN-Transformer Fusion for Binary and Multi-Stage Blood Cell Cancer Classification","language":"Python","stargazers_count":0,"forks_count":0,"updated_at":"2026-12-11T18:08:21Z","homepage":"","html_url":"https://github.com/rashelmahmudrabbi/HybSwinEff","topics":["cnn","computer-vision","deep-learning","leukemia-classification","medical-image-analysis","pytorch","transformer"],"fork":false,"archived":false},{"name":"NumberGuessingGame","description":"Simple number guessing game written in Python.","language":"Python","stargazers_count":0,"forks_count":0,"updated_at":"2026-12-11T17:53:51Z","homepage":"","html_url":"https://github.com/rashelmahmudrabbi/NumberGuessingGame","topics":[],"fork":false,"archived":false},{"name":"vercel-backend","description":"Backend experiment deployed on Vercel.","language":"JavaScript","stargazers_count":0,"forks_count":0,"updated_at":"2026-12-11T17:53:12Z","homepage":"https://vercel-backend-five-omega.vercel.app","html_url":"https://github.com/rashelmahmudrabbi/vercel-backend","topics":[],"fork":false,"archived":false},{"name":"vercel-frontend","description":"Frontend experiment deployed on Vercel.","language":"JavaScript","stargazers_count":0,"forks_count":0,"updated_at":"2026-12-11T17:52:59Z","homepage":"https://vercel-frontend-three-ebon.vercel.app","html_url":"https://github.com/rashelmahmudrabbi/vercel-frontend","topics":[],"fork":false,"archived":false},{"name":"portfolio-backend-u-","description":"Earlier backend service for my portfolio website.","language":"JavaScript","stargazers_count":0,"forks_count":0,"updated_at":"2026-12-11T17:52:47Z","homepage":"https://portfolio-backend-u.vercel.app","html_url":"https://github.com/rashelmahmudrabbi/portfolio-backend-u-","topics":[],"fork":false,"archived":false},{"name":"nexora-digital-backend","description":"Frontend application for Nexora Digital, a modern digital products e-commerce platform offering AI tools, eligible digital subscriptions, gaming top-ups, and other digital services. Features a responsive user interface, product catalog, shopping experience, and customer support.","language":"TypeScript","stargazers_count":0,"forks_count":0,"updated_at":"2026-10-09T22:19:18Z","homepage":"https://nexora-digital-backend.vercel.app","html_url":"https://github.com/rashelmahmudrabbi/nexora-digital-backend","topics":[],"fork":false,"archived":false},{"name":"portfolio-backend","description":"Django REST API powering an academic portfolio site — serves profile, education, publications, projects, gallery, blog, and more via SQLite. Content is managed entirely through Django's built-in admin panel, with no code changes needed after deploy. Pairs with a static Bootstrap frontend hosted separately.","language":"JavaScript","stargazers_count":0,"forks_count":0,"updated_at":"2026-07-17T16:24:21Z","homepage":"https://portfolio-backend-blond-three.vercel.app","html_url":"https://github.com/rashelmahmudrabbi/portfolio-backend","topics":[],"fork":false,"archived":false},{"name":"Simple-Calculator","description":"🧮 Menu-driven command-line calculator in Python supporting basic arithmetic operations with input validation and error handling.","language":"Python","stargazers_count":0,"forks_count":0,"updated_at":"2026-03-01T11:28:05Z","homepage":null,"html_url":"https://github.com/rashelmahmudrabbi/Simple-Calculator","topics":[],"fork":false,"archived":false}];

  var LIVE_OVERRIDES = { 'rental-hub': 'https://rashelmahmudrabbi.github.io/rental-hub/', 'nexora.digital': 'https://rashelmahmudrabbi.github.io/nexora.digital/', 'GermanyCostBD': 'https://germanycostbd-omega.vercel.app/', 'vercel-backend': '', 'portfolio-backend': '' };
  var CATEGORY_OVERRIDES = { 'nexora-digital-backend': 'web', 'static-portfolio': 'web', 'Python-Language-Full-Course-2025-26': 'tools', 'Password-Checker': 'tools' };
  var LANG_COLORS = { Python: '#3572A5', JavaScript: '#f1e05a', TypeScript: '#3178c6', HTML: '#e34c26', CSS: '#663399', Java: '#b07219', 'C++': '#f34b7d', C: '#555555', Jupyter: '#DA5B0B', Shell: '#89e051' };
  var state = { repos: [], category: 'all', language: 'all', query: '', sort: 'updated', showForks: false };

  function esc(s) { return String(s || '').replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function relTime(iso) {
    var s = (Date.now() - new Date(iso).getTime()) / 1000;
    if (s < 3600) return Math.max(1, Math.floor(s / 60)) + 'm ago';
    if (s < 86400) return Math.floor(s / 3600) + 'h ago';
    if (s < 86400 * 30) return Math.floor(s / 86400) + 'd ago';
    if (s < 86400 * 365) return Math.floor(s / 2592000) + 'mo ago';
    return Math.floor(s / 31536000) + 'y ago';
  }
  function categoryOf(r) {
    if (CATEGORY_OVERRIDES[r.name]) return CATEGORY_OVERRIDES[r.name];
    var f = FEATURED.filter(function (x) { return x.name === r.name; })[0];
    if (f) return f.category;
    var hay = (r.name + ' ' + (r.description || '') + ' ' + (r.topics || []).join(' ')).toLowerCase();
    if (/deep|neural|cnn|transformer|machine learning|computer vision|medical|satellite|remote sensing|nlp|classification|research|thesis|dataset|model|ai\b/.test(hay)) return 'research';
    if (['HTML', 'CSS', 'JavaScript', 'TypeScript'].indexOf(r.language) >= 0 || /web|frontend|backend|portfolio|site|app|platform|marketplace|tracker|planner/.test(hay)) return 'web';
    return 'tools';
  }
  function card(r, featured) {
    var f = FEATURED.filter(function (x) { return x.name === r.name; })[0];
    var desc = (featured && f && f.blurb) || r.description || 'No description provided.';
    var topics = (r.topics || []).slice(0, 5).map(function (t) { return '<span class="gh-topic">' + esc(t) + '</span>'; }).join('');
    var homepage = Object.prototype.hasOwnProperty.call(LIVE_OVERRIDES, r.name) ? LIVE_OVERRIDES[r.name] : r.homepage;
    var live = homepage ? '<a class="gh-btn-live" href="' + esc(homepage) + '" target="_blank" rel="noopener noreferrer"><i class="bi bi-box-arrow-up-right"></i> Live</a>' : '';
    return '<article class="glass-card gh-card' + (featured ? ' gh-card-featured' : '') + '">'
      + '<div class="gh-card-head"><i class="bi bi-journal-bookmark gh-repo-icon"></i>'
      + '<a class="gh-repo-name" href="' + esc(r.html_url) + '" target="_blank" rel="noopener noreferrer">' + esc(r.name) + '</a>'
      + (featured ? '<span class="gh-badge">Featured</span>' : '')
      + (r.archived ? '<span class="gh-badge gh-badge-archived">Archived</span>' : '')
      + (r.fork ? '<span class="gh-badge gh-badge-fork">Fork</span>' : '') + '</div>'
      + '<p class="gh-desc">' + esc(desc) + '</p>'
      + (topics ? '<div class="gh-topics">' + topics + '</div>' : '')
      + '<div class="gh-meta">'
      + (r.language ? '<span><span class="gh-lang-dot" style="background:' + (LANG_COLORS[r.language] || '#8b949e') + '"></span>' + esc(r.language) + '</span>' : '')
      + '<span><i class="bi bi-star"></i> ' + (r.stargazers_count || 0) + '</span>'
      + '<span><i class="bi bi-diagram-2"></i> ' + (r.forks_count || 0) + '</span>'
      + '<span>Updated ' + relTime(r.updated_at) + '</span></div>'
      + '<div class="gh-actions">' + live + '<a href="' + esc(r.html_url) + '" target="_blank" rel="noopener noreferrer"><i class="bi bi-github"></i> GitHub</a></div>'
      + '</article>';
  }
  function visible() {
    var list = state.repos.filter(function (r) { return state.showForks || !r.fork; });
    if (state.category !== 'all') list = list.filter(function (r) { return categoryOf(r) === state.category; });
    if (state.language !== 'all') list = list.filter(function (r) { return r.language === state.language; });
    if (state.query) {
      var q = state.query.toLowerCase();
      list = list.filter(function (r) { return (r.name + ' ' + (r.description || '') + ' ' + (r.language || '')).toLowerCase().indexOf(q) >= 0; });
    }
    list = list.slice();
    if (state.sort === 'stars') list.sort(function (a, b) { return b.stargazers_count - a.stargazers_count; });
    else if (state.sort === 'name') list.sort(function (a, b) { return a.name.localeCompare(b.name); });
    else list.sort(function (a, b) { return new Date(b.updated_at) - new Date(a.updated_at); });
    return list;
  }
  function render() {
    var repos = state.repos;
    document.getElementById('ghStatRepos').textContent = repos.length;
    var stars = repos.reduce(function (a, r) { return a + (r.stargazers_count || 0); }, 0);
    var forks = repos.filter(function (r) { return r.fork; }).length;
    // Hide zero stats instead of advertising them
    [['ghStatStars', stars], ['ghStatForks', forks]].forEach(function (pair) {
      var el = document.getElementById(pair[0]);
      el.textContent = pair[1];
      el.closest('.gh-stat').style.display = pair[1] > 0 ? '' : 'none';
    });
    var featured = FEATURED.map(function (f) { return repos.filter(function (r) { return r.name === f.name; })[0]; }).filter(Boolean);
    document.getElementById('ghFeatured').innerHTML = featured.length
      ? featured.map(function (r) { return card(r, true); }).join('')
      : '<div class="gh-empty">Featured repositories unavailable.</div>';
    var counts = { all: 0, research: 0, web: 0, tools: 0 };
    repos.filter(function (r) { return state.showForks || !r.fork; }).forEach(function (r) { counts.all++; counts[categoryOf(r)]++; });
    document.querySelectorAll('[data-gh-cat]').forEach(function (b) {
      var c = b.getAttribute('data-gh-cat');
      b.textContent = b.getAttribute('data-label') + ' (' + (counts[c] || 0) + ')';
      b.classList.toggle('active', state.category === c);
    });
    var langs = {};
    repos.forEach(function (r) { if (r.language) langs[r.language] = (langs[r.language] || 0) + 1; });
    var sel = document.getElementById('ghLanguage');
    var cur = sel.value || 'all';
    sel.innerHTML = '<option value="all">All languages</option>' + Object.keys(langs).sort().map(function (l) {
      return '<option value="' + esc(l) + '">' + esc(l) + ' (' + langs[l] + ')</option>';
    }).join('');
    sel.value = langs[cur] ? cur : 'all'; state.language = sel.value;
    var list = visible();
    document.getElementById('ghGrid').innerHTML = list.length
      ? list.map(function (r) { return card(r, false); }).join('')
      : '<div class="gh-empty">No repositories match your filters.</div>';
    document.getElementById('ghCount').textContent = 'Showing ' + list.length + ' of ' + repos.length + ' repositories';
  }
  function setRepos(repos, note) {
    state.repos = Array.isArray(repos) ? repos : [];
    render();
    if (note) document.getElementById('ghNote').textContent = note;
  }
  function load() {
    var cached = null;
    try { cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null'); } catch (e) {}
    if (cached && cached.repos && cached.repos.length) {
      setRepos(cached.repos, 'Showing cached GitHub data, refreshing…');
    }
    fetch(API).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (repos) {
      try { localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), repos: repos })); } catch (e) {}
      setRepos(repos, 'Live data from GitHub (@' + USER + ').');
    }).catch(function () {
      if (!state.repos.length) setRepos(FALLBACK, 'GitHub API unavailable right now — showing a saved snapshot of repositories.');
      else document.getElementById('ghNote').textContent = 'Could not refresh from GitHub — showing cached data.';
    });
    fetch('https://api.github.com/users/' + USER).then(function (r) { return r.json(); }).then(function (u) {
      if (typeof u.followers === 'number') { var fe = document.getElementById('ghStatFollowers'); fe.textContent = u.followers; fe.closest('.gh-stat').style.display = u.followers > 0 ? '' : 'none'; }
    }).catch(function () {});
  }
  document.querySelectorAll('[data-gh-cat]').forEach(function (b) {
    b.addEventListener('click', function () { state.category = b.getAttribute('data-gh-cat'); render(); });
  });
  document.getElementById('ghSearch').addEventListener('input', function (e) { state.query = e.target.value; render(); });
  document.getElementById('ghLanguage').addEventListener('change', function (e) { state.language = e.target.value; render(); });
  document.getElementById('ghSort').addEventListener('change', function (e) { state.sort = e.target.value; render(); });
  document.getElementById('ghShowForks').addEventListener('change', function (e) { state.showForks = e.target.checked; render(); });
  load();
})();
