/* ================================================================
   MAIN.JS — Rashel Mahmud Rabbi Portfolio
   Apple Glassmorphism Theme · All interactivity & rendering
================================================================ */

'use strict';

// ── Theme ────────────────────────────────────────────────────────
function initTheme() {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;
  const apply = (t) => {
    document.documentElement.setAttribute('data-theme', t);
    btn.innerHTML = t === 'dark' ? '<i class="bi bi-sun"></i>' : '<i class="bi bi-moon"></i>';
    try { localStorage.setItem('rmr_theme', t); } catch(e){}
  };
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  apply(current);
  btn.addEventListener('click', () => {
    apply(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });
}

// ── Navbar ───────────────────────────────────────────────────────
function initNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // Highlight active link on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });
  sections.forEach(s => observer.observe(s));
}

// ── Mobile Menu ──────────────────────────────────────────────────
function initMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const nav = document.getElementById('mobileNav');
  if (!btn || !nav) return;
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    nav.classList.toggle('open');
    if (nav.classList.contains('open')) {
        btn.innerHTML = '<i class="bi bi-x-lg"></i>';
        document.body.style.overflow = 'hidden';
      } else {
        btn.innerHTML = '<i class="bi bi-list"></i>';
        document.body.style.overflow = '';
      }
  });
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && e.target !== btn && !btn.contains(e.target)) {
        if(nav.classList.contains('open')) {
          nav.classList.remove('open');
          btn.innerHTML = '<i class="bi bi-list"></i>';
          document.body.style.overflow = '';
        }
      }
  });
}
function closeMobileNav() {
  const nav = document.getElementById('mobileNav');
  const btn = document.getElementById('mobileMenuBtn');
  if (nav) nav.classList.remove('open');
  if (btn) btn.innerHTML = '<i class="bi bi-list"></i>';
  document.body.style.overflow = '';
}

// ── Scroll Progress ──────────────────────────────────────────────
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    bar.style.width = Math.min(pct, 100) + '%';
  }, { passive: true });
}

// ── Scroll-to-Top ────────────────────────────────────────────────
function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ── Reveal on Scroll ─────────────────────────────────────────────
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => obs.observe(el));
}

// ── Counter Animation ────────────────────────────────────────────
function initCounters() {
  const els = document.querySelectorAll('.counter');
  if (!els.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      obs.unobserve(e.target);
      const target  = parseFloat(e.target.dataset.target || e.target.textContent) || 0;
      const decimal = parseInt(e.target.dataset.decimal || '0');
      const dur     = 1800;
      const step    = 16;
      const steps   = dur / step;
      let current   = 0;
      const inc     = target / steps;
      const timer   = setInterval(() => {
        current = Math.min(current + inc, target);
        e.target.textContent = decimal ? current.toFixed(decimal) : Math.floor(current);
        if (current >= target) clearInterval(timer);
      }, step);
    });
  }, { threshold: 0.5 });
  els.forEach(el => obs.observe(el));
}

// ── Typewriter ───────────────────────────────────────────────────
const DEFAULT_TYPEWRITER_PHRASES = [
  'Graduate Researcher – Computer Vision & AI',
  'Deep Learning Architect',
  'Medical Image Analysis',
  'Explainable AI Researcher',
  "Seeking Master's/PhD - Fall 2027"
];
let typewriterTimer = null;
function initTypewriter(customPhrases) {
  const el = document.getElementById('typewriterText');
  if (!el) return;
  const phrases = (Array.isArray(customPhrases) ? customPhrases : [])
    .map(p => String(p || '').trim()).filter(Boolean);
  const list = phrases.length ? phrases : DEFAULT_TYPEWRITER_PHRASES;
  if (typewriterTimer) clearTimeout(typewriterTimer);
  let pi = 0, ci = 0, deleting = false;
  const type = () => {
    const phrase = list[pi];
    if (!deleting) {
      el.textContent = phrase.slice(0, ++ci);
      if (ci === phrase.length) { deleting = true; typewriterTimer = setTimeout(type, 2200); return; }
    } else {
      el.textContent = phrase.slice(0, --ci);
      if (ci === 0) { deleting = false; pi = (pi + 1) % list.length; }
    }
    typewriterTimer = setTimeout(type, deleting ? 45 : 80);
  };
  type();
}

// ── About Tabs (Executive Bio vs Research Vision) ─────────────────
function switchAboutTab(tabName) {
  const btnBio = document.getElementById('tabBtnBio');
  const btnVision = document.getElementById('tabBtnVision');
  const paneBio = document.getElementById('tabPaneBio');
  const paneVision = document.getElementById('tabPaneVision');

  if (tabName === 'bio') {
    if (btnBio) { btnBio.classList.add('active'); btnBio.setAttribute('aria-selected', 'true'); }
    if (btnVision) { btnVision.classList.remove('active'); btnVision.setAttribute('aria-selected', 'false'); }
    if (paneBio) paneBio.classList.add('active');
    if (paneVision) paneVision.classList.remove('active');
  } else {
    if (btnBio) { btnBio.classList.remove('active'); btnBio.setAttribute('aria-selected', 'false'); }
    if (btnVision) { btnVision.classList.add('active'); btnVision.setAttribute('aria-selected', 'true'); }
    if (paneBio) paneBio.classList.remove('active');
    if (paneVision) paneVision.classList.add('active');
  }
}

// ── Spotlight Carousel ───────────────────────────────────────────
let spotIdx = 0;
let spotlightTimer = null;

function goToSpotlight(idx) {
  const slides = document.querySelectorAll('.spotlight-slide');
  const dots   = document.querySelectorAll('.spotlight-dot');
  const counter = document.getElementById('spotlightCounter') || document.querySelector('.spotlight-footer span:last-child');
  if (!slides.length) return;
  if (slides[spotIdx]) slides[spotIdx].classList.remove('active');
  if (dots[spotIdx]) dots[spotIdx].classList.remove('active');
  spotIdx = (idx + slides.length) % slides.length;
  if (slides[spotIdx]) slides[spotIdx].classList.add('active');
  if (dots[spotIdx]) dots[spotIdx].classList.add('active');
  if (counter) counter.textContent = `${spotIdx + 1} / ${slides.length}`;
  const bar = document.getElementById('spotlightProgressBar');
  if (bar) {
    bar.classList.remove('running');
    void bar.offsetWidth;
    if (spotlightTimer) bar.classList.add('running');
  }
}

function nextSpotlight() {
  goToSpotlight(spotIdx + 1);
  resetSpotlightTimer();
}

function prevSpotlight() {
  goToSpotlight(spotIdx - 1);
  resetSpotlightTimer();
}

function resetSpotlightTimer() {
  if (spotlightTimer) clearInterval(spotlightTimer);
  spotlightTimer = setInterval(() => {
    goToSpotlight(spotIdx + 1);
  }, 5000);
}

function initSpotlight() {
  const card = document.getElementById('spotlightCard');
  if (card) {
    card.addEventListener('mouseenter', () => {
      if (spotlightTimer) clearInterval(spotlightTimer);
    });
    card.addEventListener('mouseleave', () => {
      resetSpotlightTimer();
    });
    card.addEventListener('focusin', () => {
      if (spotlightTimer) clearInterval(spotlightTimer);
    });
    card.addEventListener('focusout', () => resetSpotlightTimer());
    let touchX = null;
    card.addEventListener('touchstart', (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
    card.addEventListener('touchend', (e) => {
      if (touchX === null) return;
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 40) { dx < 0 ? nextSpotlight() : prevSpotlight(); }
      touchX = null;
    }, { passive: true });
  }
  resetSpotlightTimer();
}

// ── Universal Interactive 3D Card Tilt & Hover Effects ──────────
function initInteractiveCards() {
  const cards = document.querySelectorAll('.research-card, .project-card, .pub-card, .edu-card, .award-card, .cert-card, .blog-card, .ref-card, .skill-group, .teaching-role-card');
  cards.forEach(card => {
    // Avoid double attaching
    if (card.dataset.tiltInit === 'true') return;
    card.dataset.tiltInit = 'true';

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;
      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// ── Project Filter ───────────────────────────────────────────────
function initProjectFilter() {
  const filterBars = document.querySelectorAll('.project-filter:not(#pubFilterBar)');
  filterBars.forEach(bar => {
    const parentSection = bar.closest('section') || document;
    const cards = parentSection.querySelectorAll('.project-card[data-category]');

    // Dynamically update counts on the filter buttons if on projects page
    if (cards.length > 0 && bar.id === 'projectFilterBar') {
      const counts = { all: cards.length, thesis: 0, research: 0, development: 0 };
      cards.forEach(card => {
        const cat = (card.dataset.category || '').toLowerCase();
        if (counts[cat] !== undefined) counts[cat]++;
      });

      bar.querySelectorAll('.filter-btn').forEach(btn => {
        const filter = (btn.dataset.filter || 'all').toLowerCase();
        const count = counts[filter] !== undefined ? counts[filter] : 0;
        const baseLabel = filter === 'all' ? 'All' : (filter.charAt(0).toUpperCase() + filter.slice(1));
        btn.textContent = `${baseLabel} (${count})`;
      });
    }

    // Avoid double attaching listener
    if (bar.dataset.filterBound === 'true') return;
    bar.dataset.filterBound = 'true';

    bar.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      bar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = (btn.dataset.filter || 'all').toLowerCase();
      const currentCards = parentSection.querySelectorAll('.project-card[data-category]');
      currentCards.forEach(card => {
        const cat = (card.dataset.category || '').toLowerCase();
        card.classList.toggle('hidden', filter !== 'all' && cat !== filter);
      });
    });
  });
}

// ── Publication Filter ───────────────────────────────────────────
function initPublicationFilter() {
  const pubBar = document.getElementById('pubFilterBar');
  if (!pubBar) return;

  const parentSection = pubBar.closest('section') || document;
  const cards = parentSection.querySelectorAll('.pub-card[data-type]');
  
  // Dynamically update counts on the filter buttons and stat cards based on actual rendered publications
  if (cards.length > 0) {
    const counts = { all: cards.length, journal: 0, conference: 0, thesis: 0 };
    let q1Count = 0;
    cards.forEach(card => {
      const type = (card.dataset.type || '').toLowerCase();
      if (counts[type] !== undefined) counts[type]++;
      if (card.textContent.includes('Q1') || (card.dataset.venue || '').includes('Neural Computing')) q1Count++;
    });

    pubBar.querySelectorAll('.filter-btn').forEach(btn => {
      const filter = (btn.dataset.filter || 'all').toLowerCase();
      const count = counts[filter] !== undefined ? counts[filter] : 0;
      const baseLabel = filter === 'all' ? 'All' : (filter === 'journal' ? 'Journals' : (filter === 'conference' ? 'Conferences' : 'Thesis'));
      btn.textContent = `${baseLabel} (${count})`;
    });

    const elPublished = document.getElementById('statPublishedPapers');
    if (elPublished) elPublished.textContent = counts.journal + counts.conference;
    const elConf = document.getElementById('statConferences');
    if (elConf) elConf.textContent = counts.conference;
    const elThesis = document.getElementById('statThesis');
    if (elThesis) elThesis.textContent = counts.thesis;
    const elQ1 = document.getElementById('statQ1');
    if (elQ1) elQ1.textContent = q1Count || 1;
  }

  if (pubBar.dataset.filterBound === 'true') return;
  pubBar.dataset.filterBound = 'true';

  pubBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    pubBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = (btn.dataset.filter || 'all').toLowerCase();
    const currentCards = parentSection.querySelectorAll('.pub-card[data-type]');
    currentCards.forEach(card => {
      const type = (card.dataset.type || '').toLowerCase();
      card.classList.toggle('hidden', filter !== 'all' && type !== filter);
    });
  });
}

// ── Gallery ──────────────────────────────────────────────────────
function openLightbox(src, caption) {
  const lb  = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  const cap = document.getElementById('lightboxCaption');
  if (!lb) return;
  img.src        = src;
  img.alt        = caption || '';
  cap.textContent = caption || '';
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (lb) lb.classList.remove('open');
  document.body.style.overflow = '';
}
function initLightbox() {
  document.querySelectorAll('.gallery-photo').forEach(photo => {
    photo.addEventListener('click', () => {
      const img = photo.querySelector('img');
      const cap = photo.querySelector('.gallery-photo-caption');
      if (img) openLightbox(img.src, cap?.textContent);
    });
  });
  document.getElementById('lightbox')?.addEventListener('click', e => {
    if (e.target === e.currentTarget) closeLightbox();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
  });
}

// ── Contact Form ─────────────────────────────────────────────────
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form || form.querySelector("[name=access_key]")) return;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('[type=submit]');
    const success = document.getElementById('formSuccess');
    const data = {
      name:    form.querySelector('[name=name]')?.value?.trim(),
      email:   form.querySelector('[name=email]')?.value?.trim(),
      subject: form.querySelector('[name=subject]')?.value?.trim() || '',
      message: form.querySelector('[name=message]')?.value?.trim()
    };
    if (!data.name || !data.email || !data.message) {
      alert('Please fill in all required fields.');
      return;
    }
    btn.disabled = true;
    btn.innerHTML = '<i class="bi bi-arrow-repeat" style="animation:spin 1s linear infinite"></i> Sending…';
    try {
      await api.contact(data);
      form.reset();
      if (success) success.style.display = 'block';
    } catch (err) {
      alert('Failed to send message. Please email me directly at raselmahmud6757@gmail.com');
    } finally {
      btn.disabled = false;
      btn.innerHTML = '<i class="bi bi-send-fill"></i> Send Message';
    }
  });
}

// ── Footer Year ──────────────────────────────────────────────────
function initFooterYear() {
  const el = document.getElementById('footerYear');
  if (el) el.textContent = new Date().getFullYear();
}

// ── Citation Generator & Modal ──────────────────────────────────
function generateBibtex(pub) {
  const type = (pub.type || '').toLowerCase();
  const authors = (pub.authors || 'Rabbi, Rashel Mahmud').replace(/;/g, ' and');
  const title = pub.title || 'Untitled';
  const year = pub.year || '2025';
  const cleanKey = ((pub.title || 'pub').split(/[\s:,-]+/)[0] || 'paper').toLowerCase() + year;
  
  if (type === 'journal') {
    return `@article{${cleanKey},
  author    = {${authors}},
  title     = {${title}},
  journal   = {${pub.venue || 'Neural Computing and Applications'}},
  year      = {${year}}${pub.doi_link || pub.doiLink ? `,\n  doi       = {${pub.doi_link || pub.doiLink}}` : ''}
}`;
  } else if (type === 'conference') {
    return `@inproceedings{${cleanKey},
  author    = {${authors}},
  title     = {${title}},
  booktitle = {${pub.venue || 'International Conference on Quantum Photonics, Artificial Intelligence, and Networking (QPAIN)'}},
  year      = {${year}}${pub.doi_link || pub.doiLink ? `,\n  doi       = {${pub.doi_link || pub.doiLink}}` : ''}
}`;
  } else {
    return `@mastersthesis{${cleanKey},
  author    = {${authors}},
  title     = {${title}},
  school    = {${pub.venue || 'North Bengal International University'}},
  year      = {${year}}
}`;
  }
}

let activeCitationText = '';
window.openCiteModal = function(title, authors, venue, year, type, doi) {
  const bib = generateBibtex({ title, authors, venue, year, type, doi_link: doi });
  activeCitationText = bib;
  const modal = document.getElementById('citeModal');
  const codeBox = document.getElementById('citeModalCode');
  const btn = document.getElementById('copyCiteBtn');
  if (codeBox) codeBox.textContent = bib;
  if (btn) btn.innerHTML = '<i class="bi bi-clipboard"></i> Copy BibTeX';
  if (modal) modal.classList.add('active');
};

window.closeCiteModal = function() {
  const modal = document.getElementById('citeModal');
  if (modal) modal.classList.remove('active');
};

window.copyCitationText = function() {
  if (!activeCitationText) return;
  navigator.clipboard.writeText(activeCitationText).then(() => {
    const btn = document.getElementById('copyCiteBtn');
    if (btn) btn.innerHTML = '<i class="bi bi-check-lg text-success"></i> Copied!';
    setTimeout(() => {
      if (btn) btn.innerHTML = '<i class="bi bi-clipboard"></i> Copy BibTeX';
    }, 2500);
  }).catch(() => {
    alert('Citation copied to clipboard!');
  });
};

// ── Pub Abstract Toggle ──────────────────────────────────────────
function initAbstractToggle() {
  document.querySelectorAll('.pub-abstract-toggle').forEach(btn => {
    if (btn.dataset.toggleBound === 'true') return;
    btn.dataset.toggleBound = 'true';
    btn.addEventListener('click', () => {
      const abs = btn.previousElementSibling;
      if (!abs) return;
      const exp = abs.classList.toggle('expanded');
      btn.innerHTML = exp 
        ? '<i class="bi bi-chevron-up"></i> Hide Abstract' 
        : '<i class="bi bi-chevron-right"></i> Abstract';
    });
  });
}

// ── Project Description Toggle ───────────────────────────────────
function initProjectDescToggle() {
  document.querySelectorAll('.project-desc-toggle').forEach(btn => {
    if (btn.dataset.toggleBound === 'true') return;
    btn.dataset.toggleBound = 'true';
    btn.addEventListener('click', () => {
      const desc = btn.previousElementSibling;
      if (!desc) return;
      const exp = desc.classList.toggle('expanded');
      btn.innerHTML = exp 
        ? 'Show less <i class="bi bi-chevron-up"></i>' 
        : 'Read full description <i class="bi bi-chevron-down"></i>';
    });
  });
}

// ── Page-Specific Rendering ───────────────────────────────────────
// Publications page
async function renderPublicationsPage() {
  const container = document.getElementById('allPubsList');
  if (!container) return;
  container.innerHTML = '<div style="text-align:center;padding:3rem;color:var(--text-3)"><i class="bi bi-arrow-repeat" style="font-size:2rem;animation:spin 1s linear infinite;display:block;margin-bottom:1rem"></i>Loading…</div>';
  const pubs = await api.publications();
  
  // Update dynamic stats
  let published = 0, conf = 0, thesis = 0, q1 = 0;
  pubs.forEach(p => {
    if (p.status === 'published' || p.status === 'completed') published++;
    if (p.type === 'conference') conf++;
    if (p.type === 'thesis') thesis++;
    const q1Text = [p.quartile, p.venue, p.title, p.badge, p.doiLink, p.doi_link].filter(Boolean).join(' ').toLowerCase();
    if (q1Text.includes('q1') || q1Text.includes('neural computing and applications') || q1Text.includes('springer')) q1++;
  });
  if (document.getElementById('statPublishedPapers')) document.getElementById('statPublishedPapers').textContent = published;
  if (document.getElementById('statConferences')) document.getElementById('statConferences').textContent = conf;
  if (document.getElementById('statThesis')) document.getElementById('statThesis').textContent = thesis;
  if (document.getElementById('statQ1')) document.getElementById('statQ1').textContent = q1;

  const typeLabels = { journal: { label: 'Journal', cls: 'badge-blue', icon: 'bi-journal-check' }, conference: { label: 'Conference', cls: 'badge-purple', icon: 'bi-building' }, thesis: { label: 'Thesis', cls: 'badge-glass', icon: 'bi-mortarboard-fill' } };
  const statusLabels = { published: { label: 'Published', cls: 'badge-green', icon: 'bi-check-circle-fill' }, completed: { label: 'Completed', cls: 'badge-green', icon: 'bi-check-circle-fill' }, accepted: { label: 'Accepted', cls: 'badge-blue', icon: 'bi-check-circle' }, review: { label: 'Under Review', cls: 'badge-orange', icon: 'bi-hourglass-split' } };
  container.innerHTML = pubs.map((p, i) => {
    const t = typeLabels[p.type] || typeLabels.conference;
    const s = statusLabels[p.status] || statusLabels.published;
    const doi = p.doi_link || p.doiLink || '';
    const pdf = p.pdf_link || p.pdfLink || '';
    const safeTitle = (p.title || '').replace(/'/g, "\\'").replace(/"/g, '&quot;');
    const safeAuthors = (p.authors || '').replace(/'/g, "\\'").replace(/"/g, '&quot;');
    const safeVenue = (p.venue || '').replace(/'/g, "\\'").replace(/"/g, '&quot;');
    return `<div class="glass-card pub-card reveal reveal-delay-${i % 3}" data-type="${esc(p.type)}" data-venue="${esc(p.venue || '')}" style="margin-bottom:0">
      <div class="pub-meta">
        <span class="pub-number" style="font-size:0.88rem;font-weight:700;color:var(--text-3);margin-right:0.25rem">[${i + 1}]</span>
        <span class="badge ${t.cls}"><i class="bi ${t.icon}"></i> ${t.label}</span>
        <span class="badge ${s.cls}"><i class="bi ${s.icon}"></i> ${s.label}</span>
        ${p.year ? `<span class="badge badge-glass">${esc(p.year)}</span>` : ''}
      </div>
      <h4 class="pub-title">${esc(p.title)}</h4>
      <p class="pub-authors">${highlightSelfAuthor(p.authors || '')}</p>
      <p class="pub-venue">${esc(p.venue || '')}</p>
      ${p.abstract ? `
        <div style="margin-bottom:0.75rem">
          <button class="pub-abstract-toggle" type="button"><i class="bi bi-chevron-right"></i> Abstract</button>
          <div class="pub-abstract">${renderRichText(p.abstract)}</div>
        </div>
      ` : ''}
      <div class="pub-links">
        ${pdf ? `<a href="${esc(pdf)}" target="_blank" rel="noopener noreferrer" class="btn btn-glass btn-sm"><i class="bi bi-file-earmark-pdf"></i> PDF</a>` : ''}
        ${doi ? `<a href="${esc(doi)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm"><i class="bi bi-box-arrow-up-right"></i> ${doi.includes('springer') ? 'DOI / Springer' : doi.includes('ieee') ? 'DOI / IEEE' : 'DOI'}</a>` : ''}
      </div>
    </div>`;
  }).join('');
  initAbstractToggle();
  initPublicationFilter();
  initReveal();
  initInteractiveCards();
}

// Projects page
async function renderProjectsPage() {
  const container = document.getElementById('allProjectsGrid');
  if (!container) return;
  container.innerHTML = '<div style="text-align:center;padding:3rem;color:var(--text-3)"><i class="bi bi-arrow-repeat" style="font-size:2rem;animation:spin 1s linear infinite;display:block;margin-bottom:1rem"></i>Loading…</div>';
  const projects = await api.projects();
  const catMap = { thesis: { label: 'Thesis', cls: 'badge-purple', icon: 'bi-mortarboard-fill', color: 'rgba(191,90,242,0.15),rgba(0,113,227,0.15)', fgColor: 'var(--purple)' }, research: { label: 'Research', cls: 'badge-green', icon: 'bi-graph-up', color: 'rgba(52,199,89,0.15),rgba(0,113,227,0.12)', fgColor: 'var(--green)' }, development: { label: 'Development', cls: 'badge-blue', icon: 'bi-code-slash', color: 'rgba(0,113,227,0.12),rgba(90,200,250,0.1)', fgColor: 'var(--blue)' } };
  container.innerHTML = projects.map((p, i) => {
    const c = catMap[p.category] || catMap.research;
    return `<div class="glass-card project-card reveal reveal-delay-${i % 3}" data-category="${esc(p.category)}">
      <div class="project-thumb" style="background:linear-gradient(135deg,${c.color})">
        <i class="bi bi-stars" style="color:${c.fgColor};position:relative;z-index:1;font-size:2.5rem"></i>
      </div>
      <div class="project-body">
        <span class="badge ${c.cls} mb-0"><i class="bi ${c.icon}"></i> ${c.label}</span>
        <h4 class="project-title">${esc(p.title)}</h4>
        <div class="project-desc">${renderRichText(p.description || '')}</div>
        ${(p.description && p.description.length > 120) ? `<button class="project-desc-toggle" type="button">Read full description <i class="bi bi-chevron-down"></i></button>` : ''}
        <div class="project-tech">${(Array.isArray(p.tech) ? p.tech : String(p.tech || '').split(',')).map(t => `<span class="tag">${esc(t.trim())}</span>`).join('')}</div>
        <div class="project-links">
          ${(p.github_link||p.githubLink) && !(p.github_link||p.githubLink).includes('/CNN-LSTM') && (p.github_link||p.githubLink) !== 'https://github.com/rashelmahmudrabbi' ? `<a href="${esc(p.github_link||p.githubLink)}" target="_blank" rel="noopener noreferrer" class="btn btn-glass btn-sm"><i class="bi bi-github"></i> GitHub</a>` : ''}
          ${(p.paper_link||p.paperLink) ? `<a href="${esc(p.paper_link||p.paperLink)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm"><i class="bi bi-box-arrow-up-right"></i> Live</a>` : ''}
          <span class="tag" style="align-self:center">${esc(p.year || '')}</span>
        </div>
      </div>
    </div>`;
  }).join('');
  initProjectDescToggle();
  initProjectFilter();
  initReveal();
  initInteractiveCards();
}

// Blog page
async function renderBlogPage() {
  const container = document.getElementById('allBlogGrid');
  if (!container) return;
  container.innerHTML = '<div style="text-align:center;padding:3rem;color:var(--text-3)"><i class="bi bi-arrow-repeat" style="font-size:2rem;animation:spin 1s linear infinite;display:block;margin-bottom:1rem"></i>Loading…</div>';
  const posts = await api.blog();
  const catColors = { 'Explainable AI': 'badge-orange', 'Computer Vision': 'badge-blue', 'Deep Learning': 'badge-purple', 'Academic Life': 'badge-green', 'Resources': 'badge-glass' };
  const catIcons  = { 'Explainable AI': 'bi-lightbulb-fill', 'Computer Vision': 'bi-eye-fill', 'Deep Learning': 'bi-cpu-fill', 'Academic Life': 'bi-mortarboard-fill', 'Resources': 'bi-bookmark-fill' };
  container.innerHTML = posts.map((p, i) => {
    const cls  = catColors[p.category] || 'badge-glass';
    const icon = catIcons[p.category]  || 'bi-pencil-fill';
    return `<div class="glass-card blog-card reveal reveal-delay-${i % 3}">
      <div class="blog-card-top"><i class="bi ${icon}" style="color:var(--blue);font-size:2.5rem;position:relative;z-index:1"></i></div>
      <div class="blog-card-body">
        <div class="blog-meta">
          <span class="badge ${cls}">${esc(p.category)}</span>
          <span style="font-size:0.78rem;color:var(--text-3)">${esc(p.date)} · ${esc(p.read_time)}</span>
          ${p.featured ? '<span class="badge badge-orange"><i class="bi bi-star-fill"></i> Featured</span>' : ''}
        </div>
        <h4 class="blog-title">${esc(p.title)}</h4>
        <div class="blog-excerpt">${renderRichText(p.excerpt)}</div>
        ${p.content ? `<div class="blog-full" hidden>${renderRichText(p.content)}</div>
        <button class="blog-read-more" type="button" onclick="const f=this.previousElementSibling;const open=f.hidden;f.hidden=!open;this.innerHTML=open?'Show less <i class=&quot;bi bi-arrow-up&quot;></i>':'Read more <i class=&quot;bi bi-arrow-right&quot;></i>';">Read more <i class="bi bi-arrow-right"></i></button>` : ''}
      </div>
    </div>`;
  }).join('');
  initReveal();
  initInteractiveCards();
}

// ── Dynamic Live Hydration from Backend / Admin Panel ──────────────
async function hydrateHomePage() {
  try {
    const settings = await api.settings();
    if (!settings) return;

    // 1. Profile / Hero & About
    const profile = settings.profile || settings;
    if (profile.name) {
      document.querySelectorAll('.hero-name').forEach(el => el.textContent = profile.name);
      document.title = `${profile.name} — Portfolio`;
    }
    if (Array.isArray(profile.typewriterPhrases) && profile.typewriterPhrases.length) {
      initTypewriter(profile.typewriterPhrases);
    } else if (profile.title) {
      const tw = document.getElementById('typewriterText');
      if (tw) tw.textContent = profile.title;
    }
    if (profile.location) {
      document.querySelectorAll('.hero-meta-item:nth-child(1)').forEach(el => {
        el.innerHTML = `<i class="bi bi-geo-alt-fill"></i> ${esc(profile.location)}`;
      });
    }
    if (profile.email) {
      if (profile.email === 'raselmahud6757@gmail.com') profile.email = 'raselmahmud6757@gmail.com'; // correct known typo in backend data
      document.querySelectorAll('.hero-meta-item a, .footer-dock-btn[href^="mailto:"]').forEach(el => {
        el.href = `mailto:${profile.email}`;
        if (el.textContent.includes('@')) el.textContent = profile.email;
      });
    }
    if (profile.avatar) {
      document.querySelectorAll('.hero-avatar').forEach(img => {
        img.src = profile.avatar;
      });
    }
    if (profile.hero_status_text) {
      document.querySelectorAll('.hero-status').forEach(el => {
        el.textContent = profile.hero_status_text;
      });
    }

    // Social Links
    const socials = profile.socials || profile;
    if (socials.github) document.querySelectorAll('a.social-pill[href*="github"], a.footer-social[href*="github"], a.footer-dock-btn[href*="github"]').forEach(a => a.href = socials.github);
    if (socials.linkedin) document.querySelectorAll('a.social-pill[href*="linkedin"], a.footer-social[href*="linkedin"], a.footer-dock-btn[href*="linkedin"]').forEach(a => a.href = socials.linkedin);
    document.querySelectorAll('a[href*="researchgate.net/profile/"]').forEach(a => a.href = 'https://www.researchgate.net/profile/Rashel-Mahmud-Rabbi');
    if (socials.scholar) document.querySelectorAll('a.social-pill[href*="scholar"], a.footer-dock-btn[href*="scholar"]').forEach(a => a.href = socials.scholar);
    if (socials.orcid) document.querySelectorAll('a.social-pill[href*="orcid"], a.footer-dock-btn[href*="orcid"]').forEach(a => a.href = socials.orcid);
    if (socials.social_x) document.querySelectorAll('a.social-pill[href*="twitter"], a.social-pill[href*="x.com"], a.footer-dock-btn[href*="twitter"], a.footer-dock-btn[href*="x.com"]').forEach(a => a.href = socials.social_x);

    // Footer Custom Certification Text
    if (settings.footerText || settings.footer_text) {
      const footerCert = document.querySelector('.footer-cert-note');
      if (footerCert) {
        footerCert.innerHTML = `<i class="bi bi-shield-check"></i> ${esc(settings.footerText || settings.footer_text)}`;
      }
    }

    // CV Download Links
    const cvUrl = profile.cv_download_url || settings.cvDownloadUrl;
    if (cvUrl) {
      document.querySelectorAll('a[href*="1ezs8hs6v_8_XickPu8nDRnsOSmf9bYvE"]').forEach(a => a.href = cvUrl); // CV links only; leave publication PDF Drive links untouched
    }

    // About Section (Kicker, Headline, Status, Bio, Statement & Pills)
    const aboutData = settings.about || {};
    const aboutKickerEl = document.getElementById('aboutKicker');
    if (aboutKickerEl && (aboutData.kicker || settings.about_kicker)) {
      aboutKickerEl.textContent = aboutData.kicker || settings.about_kicker;
    }

    const aboutHeadlineEl = document.getElementById('aboutHeadline');
    if (aboutHeadlineEl && (aboutData.headline || settings.about_headline)) {
      aboutHeadlineEl.textContent = aboutData.headline || settings.about_headline;
    }

    // Status Pill in About
    const statusPillEl = document.getElementById('aboutStatusPill');
    const statusText = aboutData.statusText || settings.about_status_text || profile.hero_status_text;
    if (statusPillEl && statusText) {
      statusPillEl.innerHTML = `<span class="dot"></span> ${esc(statusText)}`;
    }

    // Dynamic Meta Pills
    const pills = aboutData.pills || [];
    if (Array.isArray(pills) && pills.length > 0) {
      const pillsContainer = document.getElementById('aboutPillsContainer');
      if (pillsContainer) {
        const colorClassMap = {
          primary: 'text-primary',
          danger: 'text-danger',
          success: 'text-success',
          warning: 'text-warning',
          info: 'text-info',
          secondary: 'text-secondary'
        };
        const renderedPills = pills.map(p => {
          const colorClass = colorClassMap[p.colorType] || 'text-primary';
          const iconHtml = p.icon ? `<i class="bi ${esc(p.icon)} ${colorClass}"></i> ` : '';
          return `<span class="about-pill">${iconHtml}${esc(p.label)}</span>`;
        }).join('');
        const statusHtml = statusText ? `<span class="about-pill" id="aboutStatusPill"><span class="dot"></span> ${esc(statusText)}</span>` : '';
        pillsContainer.innerHTML = renderedPills + statusHtml;
      }
    }

    // Executive Bio Tab
    const bioText = aboutData.text || settings.about_text || profile.objective;
    if (bioText) {
      const bioEl = document.getElementById('aboutBioContent') || document.querySelector('.about-bio');
      if (bioEl) {
        if (bioText.includes('<')) {
          bioEl.innerHTML = sanitizeHTML(bioText);
        } else {
          bioEl.innerHTML = `<p>${esc(bioText)}</p>`;
        }
      }
    }

    // Research Statement / Vision Tab
    const visionText = aboutData.research_statement_text || settings.research_statement_text;
    if (visionText) {
      const visionEl = document.getElementById('aboutVisionContent');
      if (visionEl) {
        if (visionText.includes('<')) {
          visionEl.innerHTML = sanitizeHTML(visionText);
        } else {
          visionEl.innerHTML = `<p>${esc(visionText)}</p>`;
        }
      }
    }

    // Hero Stats (Dynamic live sync with admin site_settings)
    if (profile.stats) {
      const stats = profile.stats;
      const heroStats = document.querySelectorAll('.hero-stat');
      if (heroStats.length >= 4) {
        // [0] Q1 Journal, [1] Conference, [2] AI Projects, [3] Honors & Awards
        if (stats.publications !== undefined) {
          // If total publications is known, ensure counters reflect updated values
        }
        if (stats.projects !== undefined) {
          const numEl = heroStats[2].querySelector('.stat-num');
          if (numEl) {
            numEl.dataset.target = stats.projects;
            numEl.textContent = stats.projects;
          }
        }
        if (stats.awards !== undefined) {
          const numEl = heroStats[3].querySelector('.stat-num');
          if (numEl) {
            numEl.dataset.target = stats.awards;
            numEl.textContent = stats.awards;
          }
        }
      }
    }

    // Dynamic Spotlight Highlights
    try {
      const spotlights = await api.spotlights();
      if (Array.isArray(spotlights) && spotlights.length > 0) {
        const carousel = document.getElementById('spotlightCarousel');
        const dotsContainer = document.getElementById('spotlightDots');
        const counterEl = document.getElementById('spotlightCounter');

        if (carousel) {
          carousel.innerHTML = spotlights.map((s, idx) => {
            const badgeClass = s.badgeType || 'badge-pub';
            const iconBadge = badgeClass === 'badge-proj' ? 'bi-cpu' : (badgeClass === 'badge-xai' ? 'bi-eye' : 'bi-journal-check');
            let linkHref = s.linkUrl || '#';
            linkHref = linkHref.replace(/^(publications|projects|blog|teaching|contact|github)\/index\.html$/, '$1.html');
            const linkText = s.linkLabel || 'Learn More';
            const media = s.image
              ? `<img src="${esc(s.image)}" alt="${esc(s.title || '')}" width="800" height="400" loading="${idx === 0 ? 'eager' : 'lazy'}" decoding="async" onerror="this.outerHTML='<div class=spotlight-media-placeholder><i class=bi.${iconBadge}></i></div>'">`
              : `<div class="spotlight-media-placeholder"><i class="bi ${iconBadge}"></i></div>`;
            return `
              <div class="spotlight-slide ${idx === 0 ? 'active' : ''}">
                <div class="spotlight-media">
                  ${media}
                  <span class="spotlight-badge ${esc(badgeClass)}"><i class="bi ${iconBadge}"></i> ${esc(s.badge || 'Highlight')}</span>
                </div>
                <div class="spotlight-body">
                  <h4>${esc(s.title || '')}</h4>
                  <div class="spotlight-desc">${sanitizeHTML(s.description || '')}</div>
                  <div class="spotlight-meta">
                    ${s.tag ? `<span class="spotlight-tag-pill">${esc(s.tag)}</span>` : '<span></span>'}
                    ${linkHref !== '#' ? `<a href="${esc(linkHref)}" class="btn btn-glass btn-sm"><i class="bi bi-arrow-right-circle"></i> ${esc(linkText)}</a>` : ''}
                  </div>
                </div>
              </div>
            `;
          }).join('');
        }

        if (dotsContainer) {
          dotsContainer.innerHTML = spotlights.map((_, idx) => `
            <div class="spotlight-dot ${idx === 0 ? 'active' : ''}" onclick="goToSpotlight(${idx})"></div>
          `).join('');
        }

        if (counterEl) {
          counterEl.textContent = `1 / ${spotlights.length}`;
        }

        // Reset spotlight carousel index and timer to guarantee seamless cycling
        spotIdx = 0;
        goToSpotlight(0);
        resetSpotlightTimer();
      }
    } catch (e) {
      console.warn('Could not hydrate spotlights:', e.message);
    }

    // 2. Research Interests
    const interests = settings.researchInterests;
    if (Array.isArray(interests) && interests.length > 0) {
      const grid = document.getElementById('researchGrid');
      if (grid) {
        const topicTags = {
          'computer vision': { badge: 'Vision AI', icon: 'bi-cpu' },
          'medical image analysis': { badge: 'Healthcare', icon: 'bi-activity' },
          'deep learning': { badge: 'Architectures', icon: 'bi-layers' },
          'explainable ai': { badge: 'Interpretability', icon: 'bi-shield-check' },
          'remote sensing': { badge: 'Geospatial', icon: 'bi-satellite' },
          'natural language processing': { badge: 'NLP & LLM', icon: 'bi-translate' }
        };
        grid.innerHTML = interests.map((r, i) => {
          const key = (r.topic || '').trim().toLowerCase();
          const tagInfo = topicTags[key] || { badge: 'Specialization', icon: 'bi-stars' };
          return `
            <div class="glass-card research-card reveal reveal-delay-${i % 3}">
              <div class="research-icon"><i class="bi ${r.icon ? (r.icon.startsWith('bi-') ? r.icon : 'bi-' + r.icon) : 'bi-stars'}"></i></div>
              <h4>${esc(r.topic)}</h4>
              <p>${esc(r.desc || r.description || '')}</p>
              <span class="research-card-badge"><i class="bi ${tagInfo.icon}"></i> ${esc(tagInfo.badge)}</span>
            </div>
          `;
        }).join('');
        initInteractiveCards();
      }
    }

    // 3. Education
    const education = await api.education();
    if (Array.isArray(education) && education.length > 0) {
      const eduGrid = document.getElementById('educationGrid');
      if (eduGrid) {
        eduGrid.innerHTML = education.filter(e => !/^(PSC|JSC)\b/i.test(e.degree || '')).map((e, i) => `
          <div class="glass-card edu-card reveal reveal-delay-${i % 3}">
            <div class="edu-year">${esc(e.year)}</div>
            <div class="edu-info">
              <h4 class="edu-degree">${esc(e.degree)}</h4>
              <p class="edu-major">${esc(e.major)}</p>
              <p class="edu-inst"><i class="bi bi-bank me-1"></i>${esc(e.institution)}</p>
              ${e.grade ? `<div class="edu-grade"><i class="bi bi-star-fill"></i> ${esc(e.grade)}</div>` : ''}
            </div>
          </div>
        `).join('');
      }
    }

    // 4. Experience
    const experience = await api.experience();
    if (Array.isArray(experience) && experience.length > 0) {
      const expTimeline = document.getElementById('experienceTimeline');
      if (expTimeline) {
        expTimeline.innerHTML = experience.map((ex, i) => `
          <div class="timeline-item reveal reveal-delay-${i % 3}">
            <div class="timeline-dot"><i class="bi bi-briefcase-fill"></i></div>
            <div class="timeline-content">
              <div class="timeline-period">${esc(ex.period)}</div>
              <h4 class="timeline-title">${esc(ex.title)}</h4>
              <p class="timeline-org">${esc(ex.org)}</p>
              <ul class="timeline-bullets">
                ${(Array.isArray(ex.bullets) ? ex.bullets : String(ex.bullets||'').split('\n')).map(b => b.trim()).filter(b => b).map(b => `<li>${b.includes('<strong>') ? b : esc(b)}</li>`).join('')}
              </ul>
            </div>
          </div>
        `).join('');
      }
    }

    // 4b. Publications (Home Page Preview)
    try {
      const pubs = await api.publications();
      if (Array.isArray(pubs) && pubs.length > 0) {
        const pubList = document.getElementById('pubList');
        if (pubList) {
          const typeLabels = {
            journal: { label: 'Journal', cls: 'badge-blue', icon: 'bi-journal-check' },
            conference: { label: 'Conference', cls: 'badge-purple', icon: 'bi-building' },
            thesis: { label: 'Thesis', cls: 'badge-glass', icon: 'bi-mortarboard-fill' }
          };
          const statusLabels = {
            published: { label: 'Published', cls: 'badge-green', icon: 'bi-check-circle-fill' },
            completed: { label: 'Completed', cls: 'badge-green', icon: 'bi-check-circle-fill' },
            accepted: { label: 'Accepted', cls: 'badge-blue', icon: 'bi-check-circle' },
            review: { label: 'Under Review', cls: 'badge-orange', icon: 'bi-hourglass-split' }
          };
          // Display latest 1 publication on home page preview
          const featuredPubs = pubs.filter(p => p.featured === true || p.featured === 'true' || p.featured === 1);
          const otherPubs = pubs.filter(p => !p.featured || p.featured === 'false' || p.featured === 0);
          const displayPubs = [...featuredPubs, ...otherPubs].slice(0, 3);
          pubList.innerHTML = displayPubs.map((p, i) => {
            const t = typeLabels[p.type] || typeLabels.conference;
            const s = statusLabels[p.status] || statusLabels.published;
            const doi = p.doi_link || p.doiLink || '';
            const pdf = p.pdf_link || p.pdfLink || '';
            const safeTitle = (p.title || '').replace(/'/g, "\\'").replace(/"/g, '&quot;');
            const safeAuthors = (p.authors || '').replace(/'/g, "\\'").replace(/"/g, '&quot;');
            const safeVenue = (p.venue || '').replace(/'/g, "\\'").replace(/"/g, '&quot;');
            return `
              <div class="glass-card pub-card reveal reveal-delay-${i % 3}">
                <div class="pub-meta">
                  <span class="badge ${t.cls}"><i class="bi ${t.icon}"></i> ${t.label}</span>
                  <span class="badge ${s.cls}"><i class="bi ${s.icon}"></i> ${s.label}</span>
                  ${p.year ? `<span class="badge badge-glass">${esc(p.year)}</span>` : ''}
                </div>
                <h4 class="pub-title">${esc(p.title)}</h4>
                <p class="pub-authors">${highlightSelfAuthor(p.authors || '')}</p>
                <p class="pub-venue">${esc(p.venue || '')}</p>
                <div class="pub-links">
                  ${doi ? `<a href="${esc(doi)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm"><i class="bi bi-box-arrow-up-right"></i> ${doi.includes('springer') ? 'DOI / Springer' : doi.includes('ieee') ? 'DOI / IEEE' : 'DOI'}</a>` : ''}
                  ${pdf ? `<a href="${esc(pdf)}" target="_blank" rel="noopener noreferrer" class="btn btn-glass btn-sm"><i class="bi bi-file-earmark-pdf"></i> PDF</a>` : ''}
                </div>
              </div>
            `;
          }).join('');
        }
      }
    } catch(e) {
      console.warn('Home pubs hydration notice:', e);
    }

    // 4c. Projects (Home Page Preview)
    try {
      const projects = await api.projects();
      if (Array.isArray(projects) && projects.length > 0) {
        const projectGrid = document.getElementById('projectGrid');
        if (projectGrid) {
          const catMap = {
            thesis: { label: 'Thesis', cls: 'badge-purple', icon: 'bi-mortarboard-fill', color: 'rgba(191,90,242,0.15),rgba(0,113,227,0.15)', fgColor: 'var(--purple)', thumbIcon: 'bi-dna' },
            research: { label: 'Research', cls: 'badge-green', icon: 'bi-graph-up', color: 'rgba(52,199,89,0.15),rgba(0,113,227,0.12)', fgColor: 'var(--green)', thumbIcon: 'bi-satellite' },
            development: { label: 'Development', cls: 'badge-blue', icon: 'bi-code-slash', color: 'rgba(0,113,227,0.12),rgba(90,200,250,0.1)', fgColor: 'var(--blue)', thumbIcon: 'bi-laptop' }
          };
          // Display top 3 projects on home page (prioritize admin-selected featured items, then latest)
          const featuredProjects = projects.filter(p => p.featured === true || p.featured === 'true' || p.featured === 1);
          const otherProjects = projects.filter(p => !p.featured || p.featured === 'false' || p.featured === 0);
          const displayProjects = [...featuredProjects, ...otherProjects].slice(0, 3);
          projectGrid.innerHTML = displayProjects.map((p, i) => {
            const c = catMap[p.category] || catMap.research;
            const techList = Array.isArray(p.tech) ? p.tech : String(p.tech || '').split(',');
            const techHtml = techList.map(t => `<span class="tag">${esc(t.trim())}</span>`).join('');
            let gh = p.github_link || p.githubLink; if (gh && (gh.includes('/CNN-LSTM') || gh === 'https://github.com/rashelmahmudrabbi')) gh = ''; // broken/profile-only repo links from backend data
            const paper = p.paper_link || p.paperLink;
            return `
              <div class="glass-card project-card reveal reveal-delay-${i % 3}" data-category="${esc(p.category)}">
                <div class="project-thumb" style="background:linear-gradient(135deg,${c.color})">
                  <i class="bi ${c.thumbIcon}" style="color:${c.fgColor};position:relative;z-index:1;font-size:2.5rem"></i>
                </div>
                <div class="project-body">
                  <span class="badge ${c.cls} mb-0"><i class="bi ${c.icon}"></i> ${c.label}</span>
                  <h4 class="project-title">${esc(p.title)}</h4>
                  <div class="project-desc">${renderRichText(p.description || '')}</div>
                  ${(p.description && p.description.length > 120) ? `<button class="project-desc-toggle" type="button">Read full description <i class="bi bi-chevron-down"></i></button>` : ''}
                  <div class="project-tech">${techHtml}</div>
                  <div class="project-links">
                    ${gh ? `<a href="${esc(gh)}" target="_blank" rel="noopener noreferrer" class="btn btn-glass btn-sm"><i class="bi bi-github"></i> GitHub</a>` : ''}
                    ${paper ? `<a href="${esc(paper)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm"><i class="bi bi-box-arrow-up-right"></i> Live / Paper</a>` : ''}
                    ${p.year ? `<span class="tag" style="align-self:center">${esc(p.year)}</span>` : ''}
                  </div>
                </div>
              </div>
            `;
          }).join('');
          initProjectDescToggle();
          initProjectFilter();
        }
      }
    } catch(e) {
      console.warn('Home projects hydration notice:', e);
    }

    // 5. Certifications
    const certs = await api.certifications();
    if (Array.isArray(certs) && certs.length > 0) {
      const certGrid = document.querySelector('#certifications .cert-grid');
      if (certGrid) {
        certGrid.innerHTML = certs.map((c, i) => {
          const imgUrl = c.image || '';
          const pdfUrl = c.pdfLink || '';
          return `
          <div class="glass-card cert-card reveal reveal-delay-${i % 3}">
            <img class="cert-thumb" src="${esc(imgUrl)}" loading="lazy" decoding="async" alt="${esc(c.title)}" onerror="this.outerHTML='<div class=cert-thumb-placeholder><i class=bi.bi-award-fill></i></div>'" />
            <div class="cert-info">
              <h4 class="cert-title">${esc(c.title)}</h4>
              <p class="cert-issuer"><i class="bi bi-building me-1"></i>${esc(c.issuer)} ${c.year ? '&bull; ' + esc(c.year) : ''}</p>
              <div class="cert-links">
                ${c.verifyLink ? `<a href="${esc(c.verifyLink)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm"><i class="bi bi-patch-check-fill"></i> Verify</a>` : ''}
                ${pdfUrl ? `<a href="${esc(pdfUrl)}" target="_blank" class="btn btn-glass btn-sm"><i class="bi bi-file-earmark-pdf"></i> PDF</a>` : ''}
              </div>
            </div>
          </div>`;
        }).join('');
      }
    }

    // 6. Awards
    const awards = await api.awards();
    if (Array.isArray(awards) && awards.length > 0) {
      const awardGrid = document.querySelector('#awards .awards-grid');
      if (awardGrid) {
        awardGrid.innerHTML = awards.map((a, i) => `
          <div class="glass-card award-card reveal reveal-delay-${i % 3}">
            <div class="award-icon"><i class="bi bi-trophy-fill"></i></div>
            <h4 class="award-title">${esc(a.title)}</h4>
            <p class="award-org">${esc(a.org)} ${a.year ? '&bull; ' + esc(a.year) : ''}</p>
            ${a.image ? `<img src="${esc(a.image)}" alt="${esc(a.title)}" loading="lazy" decoding="async" style="border-radius:var(--r-md);width:100%;max-height:120px;object-fit:cover;margin-top:0.5rem;cursor:pointer" onclick="openLightbox(this.src,'${esc(a.title)}')" onerror="this.style.display='none'" />` : ''}
          </div>
        `).join('');
      }
    }


    // 8a. Skills Section
    const skills = settings.skills;
    if (skills) {
      const skillsContainer = document.querySelector('#skills .skills-grid');
      if (skillsContainer) {
        const renderTags = (arr) => (arr || []).map(t => `<span class="skill-tag">${esc(t.trim())}</span>`).join('');
        skillsContainer.innerHTML = `
          <div class="glass-card skill-group reveal">
            <div class="skill-group-icon" style="background:var(--blue-bg);color:var(--blue);border:1px solid var(--blue-border)"><i class="bi bi-code-slash"></i></div>
            <div class="skill-group-label">Programming Languages</div>
            <div class="skill-tags">${renderTags(skills.languages)}</div>
          </div>
          <div class="glass-card skill-group reveal reveal-delay-1">
            <div class="skill-group-icon" style="background:var(--purple-bg);color:var(--purple);border:1px solid rgba(191,90,242,0.22)"><i class="bi bi-cpu-fill"></i></div>
            <div class="skill-group-label">Frameworks &amp; Libraries</div>
            <div class="skill-tags">${renderTags(skills.frameworks)}</div>
          </div>
          <div class="glass-card skill-group reveal reveal-delay-2">
            <div class="skill-group-icon" style="background:var(--orange-bg);color:var(--orange);border:1px solid rgba(255,149,0,0.22)"><i class="bi bi-tools"></i></div>
            <div class="skill-group-label">Tools &amp; Environments</div>
            <div class="skill-tags">${renderTags(skills.tools)}</div>
          </div>
          <div class="glass-card skill-group reveal reveal-delay-3">
            <div class="skill-group-icon" style="background:var(--green-bg);color:var(--green);border:1px solid rgba(52,199,89,0.22)"><i class="bi bi-graph-up-arrow"></i></div>
            <div class="skill-group-label">Research Methods</div>
            <div class="skill-tags">${renderTags(skills.researchMethods)}</div>
          </div>
        `;
      }
    }

    // 8b. Spoken Languages
    const spokenLangs = settings.spokenLanguages;
    if (Array.isArray(spokenLangs) && spokenLangs.length > 0) {
      const langGrid = document.querySelector('#skills .lang-grid');
      if (langGrid) {
        const flagMap = { bangla: '🇧🇩', bengali: '🇧🇩', english: '🇬🇧', hindi: '🇮🇳', urdu: '🇵🇰', arabic: '🇸🇦', french: '🇫🇷', german: '🇩🇪', spanish: '🇪🇸' };
        langGrid.innerHTML = spokenLangs.map((l, i) => {
          const flag = flagMap[(l.name || '').toLowerCase()] || '🌐';
          return `
            <div class="glass-card lang-card reveal reveal-delay-${i % 3}">
              <span class="lang-flag">${flag}</span>
              <div><p class="lang-name">${esc(l.name)}</p><p class="lang-level text-muted">${esc(l.level)}</p></div>
            </div>
          `;
        }).join('');
      }
    }

    // 8c. Teaching Section
    const teaching = settings.teaching;
    if (teaching) {
      if (teaching.philosophy) {
        const philosophyEl = document.querySelector('#teaching .section-desc');
        if (philosophyEl) philosophyEl.innerHTML = sanitizeHTML(teaching.philosophy);
      }
      if (Array.isArray(teaching.roles) && teaching.roles.length > 0) {
        const rolesContainer = document.querySelector('#teaching .teaching-roles');
        if (rolesContainer) {
          const isDedicatedTeachingPage = window.location.pathname.endsWith('teaching.html');
          const rolesToDisplay = isDedicatedTeachingPage ? teaching.roles : teaching.roles.slice(0, 2);
          rolesContainer.innerHTML = rolesToDisplay.map((r, i) => `
            <div class="glass-card teaching-role-card reveal reveal-delay-${i % 3}">
              <div class="teaching-role-icon"><i class="bi ${i % 2 === 0 ? 'bi-people-fill' : 'bi-display'}"></i></div>
              <h4 class="teaching-role-title">${esc(r.title)}</h4>
              <p class="teaching-role-desc">${esc(r.desc || r.description || '')}</p>
            </div>
          `).join('');
        }
      }
      if (Array.isArray(teaching.areas) && teaching.areas.length > 0) {
        const areasContainer = document.querySelector('#teaching .teaching-areas');
        if (areasContainer) {
          areasContainer.innerHTML = teaching.areas.map(a => `
            <span class="teaching-area-tag">${esc(a.topic || a.title || '')}</span>
          `).join('');
        }
      }
    }

    // 8d. Blog Preview (Home Page)
    try {
      const blogPosts = await api.blog();
      if (Array.isArray(blogPosts) && blogPosts.length > 0) {
        const blogGrid = document.querySelector('#blog-preview .blog-grid');
        if (blogGrid) {
          const catColors = { 'Explainable AI': 'badge-orange', 'Computer Vision': 'badge-blue', 'Deep Learning': 'badge-purple', 'Academic Life': 'badge-green', 'Resources': 'badge-glass' };
          const catIcons  = { 'Explainable AI': 'bi-lightbulb-fill', 'Computer Vision': 'bi-eye-fill', 'Deep Learning': 'bi-cpu-fill', 'Academic Life': 'bi-mortarboard-fill', 'Resources': 'bi-bookmark-fill' };
          // Display top 3 blog posts on home page (prioritize admin-selected featured items, then latest)
          const featuredPosts = blogPosts.filter(p => p.featured === true || p.featured === 'true' || p.featured === 1);
          const otherPosts = blogPosts.filter(p => !p.featured || p.featured === 'false' || p.featured === 0);
          const displayPosts = [...featuredPosts, ...otherPosts].slice(0, 3);
          blogGrid.innerHTML = displayPosts.map((p, i) => {
            const cls = catColors[p.category] || 'badge-glass';
            const icon = catIcons[p.category] || 'bi-pencil-fill';
            return `
              <div class="glass-card blog-card reveal reveal-delay-${i % 3}">
                <div class="blog-card-top"><i class="bi ${icon}" style="color:var(--blue);font-size:2.5rem;position:relative;z-index:1"></i></div>
                <div class="blog-card-body">
                  <div class="blog-meta">
                    <span class="badge ${cls}">${esc(p.category || 'AI')}</span>
                    <span style="font-size:0.78rem;color:var(--text-3)">${esc(p.date || '')} · ${esc(p.readTime || p.read_time || '5 min')}</span>
                  </div>
                  <h4 class="blog-title">${esc(p.title)}</h4>
                  <div class="blog-excerpt">${renderRichText(p.excerpt || '')}</div>
                  <a href="blog.html" class="blog-read-more">Read more <i class="bi bi-arrow-right"></i></a>
                </div>
              </div>
            `;
          }).join('');
        }
      }
    } catch(e) {
      console.warn('Home blog preview notice:', e);
    }

    // 8e. Gallery (Home Page) - Support both .gallery-grid and #gallery container
    try {
      const gallery = null; // Achievement Gallery rendered by assets/js/gallery.js from assets/data/gallery.json
      if (Array.isArray(gallery) && gallery.length > 0) {
        const galContainer = document.querySelector('#gallery .container');
        if (galContainer) {
          const headerHtml = `
            <div class="section-header">
              <span class="section-label">Moments</span>
              <h2 class="section-title">Achievement Gallery</h2>
            </div>
          `;
          const groupsHtml = gallery.map((g, i) => {
            const photos = g.photos || [];
            if (!photos.length) return '';
            return `
              <div class="gallery-group reveal reveal-delay-${i % 3}">
                <h3 class="gallery-group-title">${esc(g.title)}</h3>
                ${g.year ? `<p class="gallery-group-meta"><i class="bi bi-calendar3 me-1"></i>${esc(g.year)}</p>` : ''}
                <div class="gallery-photos">
                  ${photos.map(p => `
                    <div class="gallery-photo">
                      <img src="${esc(p.src)}" alt="${esc(p.caption || g.title)}" loading="lazy" decoding="async" onclick="openLightbox(this.src,'${esc(p.caption || g.title)}')" />
                      ${p.caption ? `<div class="gallery-photo-caption">${esc(p.caption)}</div>` : ''}
                    </div>
                  `).join('')}
                </div>
              </div>
            `;
          }).join('');
          if (groupsHtml) {
            galContainer.innerHTML = headerHtml + groupsHtml;
          }
        }
      }
    } catch(e) {
      console.warn('Gallery hydration notice:', e);
    }

    // 8f. Co-curricular Activities
    try {
      const activities = await api.activities();
      if (Array.isArray(activities) && activities.length > 0) {
        const actList = document.querySelector('.activity-list');
        if (actList) {
          actList.innerHTML = activities.map((a, i) => `
            <div class="activity-item reveal reveal-delay-${i % 3}">
              <i class="bi bi-lightning-fill"></i> ${esc(a.text || a.title || a.name || '')}
            </div>
          `).join('');
        }
      }
    } catch(e) {
      console.warn('Activities hydration notice:', e);
    }

    // 9. References
    const refs = await api.references();
    if (Array.isArray(refs) && refs.length > 0) {
      const refGrid = document.querySelector('#references .ref-grid');
      if (refGrid) {
        const avatarGradients = [
          'linear-gradient(135deg, var(--blue), var(--purple))',
          'linear-gradient(135deg, var(--purple), var(--pink))',
          'linear-gradient(135deg, var(--green), var(--teal))'
        ];
        const noteBadgeCls = ['badge-blue', 'badge-purple', 'badge-green'];
        refGrid.innerHTML = refs.map((r, i) => {
          const initials = (r.name || '')
            .split(' ')
            .filter(Boolean)
            .map(w => w[0])
            .slice(-2)
            .join('')
            .toUpperCase() || 'R';
          const bgGrad = avatarGradients[i % avatarGradients.length];
          const badgeCls = noteBadgeCls[i % noteBadgeCls.length];
          const role = r.role || r.designation || '';
          const org = r.org || r.organization || '';
          const note = r.note || '';
          const email = r.email || '';

          return `
            <div class="glass-card ref-card reveal reveal-delay-${i % 3}">
              <div class="ref-avatar" style="background:${bgGrad}">${esc(initials)}</div>
              <h4 class="ref-name">${esc(r.name)}</h4>
              ${role ? `<p class="ref-role">${esc(role)}</p>` : ''}
              ${org ? `<p class="ref-org">${esc(org)}</p>` : ''}
              ${note ? `<span class="badge ${badgeCls} ref-note">${esc(note)}</span><br/><br/>` : '<br/>'}
              ${email ? `<a class="ref-email" href="mailto:${esc(email)}" style="word-break: break-all;"><i class="bi bi-envelope me-1"></i>${esc(email)}</a>` : ''}
            </div>
          `;
        }).join('');
      }
    }

    initReveal();
    initInteractiveCards();
  } catch (err) {
    console.warn('[Hydration] Notice:', err);
  }
}

// ── Utility ──────────────────────────────────────────────────────

function renderRichText(content) {
  if (!content) return '';
  return String(content)
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/on\w+\s*=\s*(["'][^"']*["']|[^\s>]+)/gi, '');
}

// Highlight Rashel's own name in publication author lists.
function highlightSelfAuthor(authors) {
  return esc(authors).replace(
    /\b(Rabbi, Rashel Mahmud|Rashel Mahmud Rabbi|Rashel Mahmud|Rashel M\. Rabbi)\b/g,
    '<strong class="author-self">$1</strong>'
  );
}

function sanitizeHTML(html) {
  const allowed = new Set(['P','BR','STRONG','B','EM','I','UL','OL','LI','A','SPAN']);
  const doc = new DOMParser().parseFromString(String(html || ''), 'text/html');
  doc.body.querySelectorAll('*').forEach(el => {
    if (!allowed.has(el.tagName)) { el.replaceWith(...el.childNodes); return; }
    [...el.attributes].forEach(attr => {
      const keep = (el.tagName === 'A' && attr.name === 'href' && /^https?:\/\//i.test(attr.value))
        || (attr.name === 'style' && /^text-align:\s*(left|right|center|justify);?$/i.test(attr.value.trim()));
      if (!keep) el.removeAttribute(attr.name);
    });
    if (el.tagName === 'A') { el.target = '_blank'; el.rel = 'noopener noreferrer'; }
  });
  return doc.body.innerHTML;
}

function esc(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;')
    .replace(/'/g,'&#39;');
}

// CSS keyframes for spinner
const spinStyle = document.createElement('style');
spinStyle.textContent = '@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}';
document.head.appendChild(spinStyle);

// ── Bootstrap ────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbar();
  initMobileMenu();
  initScrollProgress();
  initScrollTop();
  initReveal();
  initCounters();
  initTypewriter();
  initSpotlight();
  initProjectFilter();
  initLightbox();
  initContactForm();
  initFooterYear();
  initAbstractToggle();
  initProjectDescToggle();
  initInteractiveCards();

    // Dynamic Content Hydration from Admin / Backend API
  hydrateHomePage();

  // Page-specific
  if (document.getElementById('allPubsList'))     renderPublicationsPage();
  if (document.getElementById('allProjectsGrid')) renderProjectsPage();
  if (document.getElementById('allBlogGrid'))     renderBlogPage();
});