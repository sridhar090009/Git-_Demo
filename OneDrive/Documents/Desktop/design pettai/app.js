/* ============================================================
   Design Pettai — Interactive Working Website Model Logic
   ============================================================ */

(function () {
  'use strict';

  const data = window.SITE_DATA;
  const STORAGE_KEY = 'designpettai_demo_enquiries_v1';

  /* Inline SVG icon library (zero CDN dependency) */
  const ICONS = {
    'ui-ux': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"></path><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path><path d="M2 2l7.586 7.586"></path><circle cx="11" cy="11" r="2"></circle></svg>',
    'product-design': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>',
    'website-design': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>',
    'app-development': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>',
    'branding': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg>',
    'digital-marketing': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l18-5v12L3 14v-3z"></path><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"></path></svg>',
    arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>',
    arrowUpRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>',
    process: [
      '<svg class="process-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>',
      '<svg class="process-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>',
      '<svg class="process-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"></polyline><line x1="12" y1="19" x2="20" y2="19"></line></svg>',
      '<svg class="process-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path></svg>',
    ],
  };

  let activeModal = null;
  let lastFocusedEl = null;
  let activeProjectIndex = 0;
  let activeService = null;
  let selectedTimeline = 'ASAP (2-4 Weeks)';
  let toastTimer = null;

  /* ---------------- Toast Helper ---------------- */
  const toastEl = document.getElementById('toast');
  const toastTextEl = document.getElementById('toast-text');
  function showToast(message) {
    if (!toastEl || !toastTextEl) return;
    toastTextEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2800);
  }

  /* ---------------- Safe HTML helper ---------------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ---------------- Scroll Header, Progress & Active Spy ---------------- */
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const trackedSections = ['home', 'about', 'services', 'portfolio', 'process', 'faq', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateScrollState() {
    const scrollY = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', scrollY > 12);

    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
      progressBar.style.width = `${pct.toFixed(1)}%`;
    }
  }

  // Highlight active navigation link based on current HTML page
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const pageMap = {
    '': 'home',
    'index.html': 'home',
    'about.html': 'about',
    'services.html': 'services',
    'portfolio.html': 'portfolio',
    'contact.html': 'contact',
  };
  const currentPageKey = pageMap[currentPath] || 'home';
  navLinks.forEach((link) => {
    const match = link.dataset.section === currentPageKey;
    link.classList.toggle('is-active', match);
    if (match) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();

  /* ---------------- Mobile Navigation Drawer ---------------- */
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('mobile-menu-icon-open');
  const iconClose = document.getElementById('mobile-menu-icon-close');

  function setMenuOpen(open) {
    if (!mobileMenu || !menuBtn) return;
    mobileMenu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (iconOpen) iconOpen.hidden = open;
    if (iconClose) iconClose.hidden = !open;
  }

  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      setMenuOpen(mobileMenu.hidden);
    });
  }
  if (mobileMenu) {
    mobileMenu.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => setMenuOpen(false));
    });
  }

  /* ---------------- Animated Counters & Scroll Reveal ---------------- */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function animateCounter(el) {
    const target = Number(el.dataset.count || 0);
    const suffix = el.dataset.suffix || '';
    if (prefersReducedMotion || !target) {
      el.textContent = `${target}${suffix}`;
      return;
    }
    const duration = 1100;
    const start = performance.now();
    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    document.querySelectorAll('[data-count]').forEach((el) => counterObserver.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------------- Modal Controller ---------------- */
  function openModal(modalEl) {
    if (!modalEl) return;
    lastFocusedEl = document.activeElement;
    activeModal = modalEl;
    modalEl.hidden = false;
    document.body.classList.add('modal-open');
    requestAnimationFrame(() => {
      modalEl.classList.add('is-open');
      const closeBtn = modalEl.querySelector('[data-close-modal]');
      if (closeBtn) closeBtn.focus();
    });
  }

  function closeModal() {
    if (!activeModal) return;
    const modalEl = activeModal;
    modalEl.classList.remove('is-open');
    document.body.classList.remove('modal-open');
    activeModal = null;
    setTimeout(() => {
      modalEl.hidden = true;
      if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
        lastFocusedEl.focus();
      }
    }, prefersReducedMotion ? 0 : 240);
  }

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal();
    });
    backdrop.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', closeModal);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (activeModal) {
        closeModal();
      } else if (mobileMenu && !mobileMenu.hidden) {
        setMenuOpen(false);
        menuBtn.focus();
      }
    }
    if (activeModal === caseModal) {
      if (e.key === 'ArrowRight') {
        showCaseStudy((activeProjectIndex + 1) % data.projects.length);
      } else if (e.key === 'ArrowLeft') {
        showCaseStudy((activeProjectIndex - 1 + data.projects.length) % data.projects.length);
      }
    }
  });

  /* ---------------- Pre-fill Contact Form Helper ---------------- */
  const serviceSelect = document.getElementById('field-service');
  const contextBanner = document.getElementById('form-context-banner');
  const contextText = document.getElementById('form-context-text');
  const contextDismiss = document.getElementById('form-context-dismiss');
  const detailsField = document.getElementById('field-details');
  const formEl = document.getElementById('enquiry-form');
  const formSuccessEl = document.getElementById('form-success');

  function prefillEnquiry(serviceName, contextLabel, starterNote) {
    // If we are not on contact.html, navigate there with query params so the form pre-fills cleanly
    if (!formEl) {
      const params = new URLSearchParams();
      if (serviceName) params.set('service', serviceName);
      if (contextLabel) params.set('context', contextLabel);
      if (starterNote) params.set('note', starterNote);
      window.location.href = `./contact.html?${params.toString()}`;
      return;
    }

    if (formSuccessEl) {
      formEl.hidden = false;
      formSuccessEl.hidden = true;
    }
    if (serviceSelect && serviceName) {
      serviceSelect.value = serviceName;
    }
    if (contextBanner && contextText && contextLabel) {
      contextText.textContent = contextLabel;
      contextBanner.hidden = false;
    }
    if (detailsField && starterNote && !detailsField.value.trim()) {
      detailsField.value = starterNote;
    }
    const contactSec = document.getElementById('contact');
    if (contactSec) {
      contactSec.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      setTimeout(() => {
        const nameField = document.getElementById('field-name');
        if (nameField) nameField.focus({ preventScroll: true });
      }, 450);
    }
  }

  // Apply pre-filled query parameters when arriving on contact.html from another page
  if (formEl) {
    const urlParams = new URLSearchParams(window.location.search);
    const paramService = urlParams.get('service');
    const paramContext = urlParams.get('context');
    const paramNote = urlParams.get('note');
    if (paramService && serviceSelect) serviceSelect.value = paramService;
    if (paramContext && contextBanner && contextText) {
      contextText.textContent = paramContext;
      contextBanner.hidden = false;
    }
    if (paramNote && detailsField && !detailsField.value.trim()) {
      detailsField.value = paramNote;
    }
  }

  if (contextDismiss) {
    contextDismiss.addEventListener('click', () => {
      contextBanner.hidden = true;
    });
  }

  /* ---------------- Studio Story Modal ---------------- */
  const storyModal = document.getElementById('story-modal');
  const openStoryBtn = document.getElementById('open-story-btn');
  const storyIntro = document.getElementById('story-modal-intro');
  const storyTimeline = document.getElementById('story-timeline');
  const storyPrinciples = document.getElementById('story-principles');
  const storyCtaBtn = document.getElementById('story-cta-btn');

  if (storyIntro) storyIntro.textContent = data.story.intro;
  if (storyTimeline) {
    storyTimeline.innerHTML = data.story.milestones
      .map(
        (m) => `
        <div class="story-milestone">
          <div class="story-year tabular-nums">${escapeHtml(m.year)}</div>
          <div>
            <h4>${escapeHtml(m.title)}</h4>
            <p class="body-sm">${escapeHtml(m.text)}</p>
          </div>
        </div>`
      )
      .join('');
  }
  if (storyPrinciples) {
    storyPrinciples.innerHTML = data.story.principles
      .map((p) => `<span class="tag-pill">${escapeHtml(p)}</span>`)
      .join('');
  }
  if (openStoryBtn) {
    openStoryBtn.addEventListener('click', () => openModal(storyModal));
  }
  if (storyCtaBtn) {
    storyCtaBtn.addEventListener('click', () => closeModal());
  }

  /* ---------------- Interactive Koi Pond Hero Canvas ---------------- */
  const koiCanvas = document.getElementById('hero-koi-canvas');
  if (koiCanvas && heroSection) {
    const ctx = koiCanvas.getContext('2d');
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { x: -9999, y: -9999, active: false };
    const ripples = [];

    const KOI_PALETTES = [
      { body: '#FF6B4A', accent: '#FFF6EE', fin: 'rgba(255, 160, 120, 0.5)' },
      { body: '#F4F5FA', accent: '#FF5733', fin: 'rgba(255, 255, 255, 0.45)' },
      { body: '#C6FF33', accent: '#0A0A0E', fin: 'rgba(198, 255, 51, 0.42)' },
      { body: '#9D66FF', accent: '#F4F5FA', fin: 'rgba(157, 102, 255, 0.48)' },
      { body: '#FF8A3D', accent: '#12131C', fin: 'rgba(255, 180, 110, 0.45)' },
      { body: '#F8FAFC', accent: '#C6FF33', fin: 'rgba(248, 250, 252, 0.4)' },
      { body: '#FF5E5B', accent: '#FFFFFF', fin: 'rgba(255, 130, 120, 0.46)' },
    ];

    const lilyPads = Array.from({ length: 6 }, (_, i) => ({
      xPct: (i + 0.5) / 6 + (Math.random() - 0.5) * 0.08,
      yPct: 0.22 + (i % 3) * 0.26 + (Math.random() - 0.5) * 0.08,
      r: 22 + (i % 3) * 11,
      rot: i * 1.1,
      drift: 0.2 + i * 0.07,
    }));

    const kois = KOI_PALETTES.map((palette, i) => ({
      x: 120 + i * 140,
      y: 120 + (i % 3) * 140,
      angle: i * 0.9,
      speed: 1.05 + (i % 3) * 0.24,
      baseSpeed: 1.05 + (i % 3) * 0.24,
      size: 13 + (i % 3) * 3.5,
      phase: i * 1.4,
      turnNoise: Math.random() * 100,
      palette,
    }));

    function resizeCanvas() {
      const rect = heroSection.getBoundingClientRect();
      width = Math.max(320, rect.width);
      height = Math.max(320, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      koiCanvas.width = width * dpr;
      koiCanvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function addRipple(x, y, maxR = 85, alpha = 0.35) {
      ripples.push({ x, y, r: 6, maxR, alpha });
      if (ripples.length > 26) ripples.shift();
    }

    let lastRippleAt = 0;
    heroSection.addEventListener('pointermove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      const now = performance.now();
      if (now - lastRippleAt > 140) {
        addRipple(pointer.x, pointer.y, 58, 0.22);
        lastRippleAt = now;
      }
    });

    heroSection.addEventListener('pointerleave', () => {
      pointer.active = false;
    });

    heroSection.addEventListener('click', (e) => {
      const rect = heroSection.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      addRipple(cx, cy, 130, 0.45);
      kois.forEach((k) => {
        const dx = k.x - cx;
        const dy = k.y - cy;
        if (Math.hypot(dx, dy) < 180) {
          k.speed = k.baseSpeed * 2.1;
          k.angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.5;
        }
      });
    });

    function drawKoi(k, t) {
      ctx.save();
      ctx.translate(k.x, k.y);
      ctx.rotate(k.angle);

      const s = k.size;
      const wag = Math.sin(t * 0.0055 * (k.speed / k.baseSpeed) + k.phase);

      // Soft underwater shadow
      ctx.save();
      ctx.translate(4, 9);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
      ctx.beginPath();
      ctx.ellipse(0, 0, s * 1.45, s * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Pectoral fins
      ctx.fillStyle = k.palette.fin;
      ctx.beginPath();
      ctx.ellipse(s * 0.2, -s * 0.42, s * 0.48, s * 0.2, -0.55 + wag * 0.15, 0, Math.PI * 2);
      ctx.ellipse(s * 0.2, s * 0.42, s * 0.48, s * 0.2, 0.55 - wag * 0.15, 0, Math.PI * 2);
      ctx.fill();

      // Tail fin
      ctx.beginPath();
      ctx.moveTo(-s * 1.15, wag * s * 0.18);
      ctx.quadraticCurveTo(-s * 1.85, -s * 0.55 + wag * s * 0.45, -s * 2.05, wag * s * 0.35);
      ctx.quadraticCurveTo(-s * 1.75, s * 0.55 + wag * s * 0.45, -s * 1.15, wag * s * 0.18);
      ctx.fillStyle = k.palette.fin;
      ctx.fill();

      // Segmented flowing spine body
      const segments = [
        { x: s * 0.85, y: 0, r: s * 0.36 },
        { x: s * 0.42, y: wag * s * 0.04, r: s * 0.46 },
        { x: 0, y: wag * s * 0.09, r: s * 0.42 },
        { x: -s * 0.45, y: wag * s * 0.15, r: s * 0.31 },
        { x: -s * 0.88, y: wag * s * 0.22, r: s * 0.19 },
      ];

      ctx.fillStyle = k.palette.body;
      segments.forEach((seg) => {
        ctx.beginPath();
        ctx.arc(seg.x, seg.y, seg.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Signature koi spot pattern
      ctx.fillStyle = k.palette.accent;
      ctx.beginPath();
      ctx.ellipse(s * 0.35, wag * s * 0.04, s * 0.28, s * 0.22, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(-s * 0.3, wag * s * 0.12, s * 0.2, s * 0.14, -0.3, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    function drawFrame(t) {
      ctx.clearRect(0, 0, width, height);

      // Subtle drifting caustics
      const causticX = width * 0.5 + Math.sin(t * 0.0004) * 90;
      const causticY = height * 0.42 + Math.cos(t * 0.0003) * 50;
      const grad = ctx.createRadialGradient(causticX, causticY, 20, causticX, causticY, width * 0.55);
      grad.addColorStop(0, 'rgba(125, 57, 235, 0.12)');
      grad.addColorStop(0.5, 'rgba(20, 184, 166, 0.05)');
      grad.addColorStop(1, 'rgba(7, 8, 14, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Lily pads
      lilyPads.forEach((pad) => {
        const px = pad.xPct * width + Math.sin(t * 0.0004 + pad.drift) * 10;
        const py = pad.yPct * height + Math.cos(t * 0.00035 + pad.drift) * 8;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(pad.rot + Math.sin(t * 0.00025) * 0.08);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, pad.r, 0.22, Math.PI * 2 - 0.22);
        ctx.closePath();
        ctx.fillStyle = 'rgba(22, 101, 52, 0.22)';
        ctx.strokeStyle = 'rgba(198, 255, 51, 0.16)';
        ctx.lineWidth = 1;
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      });

      // Expanding water ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 1.35;
        rp.alpha *= 0.968;
        if (rp.r >= rp.maxR || rp.alpha <= 0.015) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(198, 255, 51, ${rp.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      // Update & draw koi
      kois.forEach((k) => {
        k.speed += (k.baseSpeed - k.speed) * 0.03;
        k.turnNoise += 0.012;
        let desiredTurn = Math.sin(k.turnNoise) * 0.022;

        if (pointer.active) {
          const dx = pointer.x - k.x;
          const dy = pointer.y - k.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 45 && dist < 290) {
            const targetAngle = Math.atan2(dy, dx);
            let diff = targetAngle - k.angle;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            desiredTurn += diff * 0.025;
          }
        }

        k.angle += desiredTurn;
        k.x += Math.cos(k.angle) * k.speed;
        k.y += Math.sin(k.angle) * k.speed;

        const pad = 65;
        if (k.x < -pad) k.x = width + pad;
        if (k.x > width + pad) k.x = -pad;
        if (k.y < -pad) k.y = height + pad;
        if (k.y > height + pad) k.y = -pad;

        drawKoi(k, t);
      });
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    if (prefersReducedMotion) {
      drawFrame(0);
    } else {
      const loop = (t) => {
        drawFrame(t);
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }
  }

  /* ---------------- 3D Hero Project Ribbon (Home) ---------------- */
  const heroRibbonTrack = document.getElementById('hero-ribbon-track');
  const heroRibbonStage = document.getElementById('hero-ribbon-stage');
  const heroSection = document.getElementById('home');

  if (heroRibbonTrack && data.projects.length) {
    const ribbonItems = [...data.projects, ...data.projects];
    heroRibbonTrack.innerHTML = ribbonItems
      .map(
        (p) => `
        <a href="./portfolio.html#${escapeHtml(p.id)}" class="hero-ribbon-card" aria-label="${escapeHtml(p.title)} — ${escapeHtml(p.category)}">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.alt)}" loading="eager" />
          <div class="hero-ribbon-overlay">
            <span class="hero-ribbon-cat">${escapeHtml(p.category)}</span>
            <span class="hero-ribbon-title">${escapeHtml(p.title)}</span>
          </div>
        </a>`
      )
      .join('');
  }

  const kineticTop = document.querySelector('.kinetic-line--top');
  const kineticBottom = document.querySelector('.kinetic-line--bottom');

  if (heroSection && heroRibbonStage && !prefersReducedMotion) {
    heroSection.addEventListener('pointermove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      const rotX = 10 - ny * 7;
      const rotY = nx * 8;
      heroRibbonStage.style.transform = `rotate(-5.5deg) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      if (kineticTop) kineticTop.style.transform = `translate3d(${(nx * 24).toFixed(1)}px, 0, 0)`;
      if (kineticBottom) kineticBottom.style.transform = `translate3d(${(-nx * 24).toFixed(1)}px, 0, 0)`;
    });
    heroSection.addEventListener('pointerleave', () => {
      heroRibbonStage.style.transform = 'rotate(-5.5deg) rotateX(10deg) rotateY(0deg)';
      if (kineticTop) kineticTop.style.transform = '';
      if (kineticBottom) kineticBottom.style.transform = '';
    });

    window.addEventListener(
      'scroll',
      () => {
        const sy = Math.min(window.scrollY, 500);
        if (kineticTop) kineticTop.style.transform = `translate3d(${(sy * 0.14).toFixed(1)}px, 0, 0)`;
        if (kineticBottom) kineticBottom.style.transform = `translate3d(${(-sy * 0.14).toFixed(1)}px, 0, 0)`;
      },
      { passive: true }
    );
  }

  /* ---------------- Render Services & Service Modal ---------------- */
  const servicesListEl = document.getElementById('services-list');
  const serviceModal = document.getElementById('service-modal');

  if (servicesListEl) {
    servicesListEl.innerHTML = data.services
      .map(
        (s) => `
        <button type="button" class="service-row" data-service-id="${escapeHtml(s.id)}">
          <div class="service-row-left">
            <div class="service-icon" aria-hidden="true">${ICONS[s.id] || ICONS['ui-ux']}</div>
            <div>
              <h3 class="service-row-title">${escapeHtml(s.title)}</h3>
              <p class="service-row-desc">${escapeHtml(s.summary)}</p>
            </div>
          </div>
          <span class="service-row-arrow" aria-hidden="true">${ICONS.arrowRight}</span>
        </button>`
      )
      .join('');

    servicesListEl.querySelectorAll('.service-row').forEach((btn) => {
      btn.addEventListener('click', () => {
        const svc = data.services.find((s) => s.id === btn.dataset.serviceId);
        if (!svc) return;
        activeService = svc;
        document.getElementById('service-modal-title').textContent = svc.title;
        document.getElementById('service-modal-desc').textContent = svc.description;
        document.getElementById('service-modal-timeline').textContent = svc.timeline;
        document.getElementById('service-modal-engagement').textContent = svc.engagement;
        document.getElementById('service-modal-highlight').textContent = svc.highlight;
        document.getElementById('service-modal-deliverables').innerHTML = svc.deliverables
          .map((d) => `<li class="process-detail-item">${ICONS.check}<span>${escapeHtml(d)}</span></li>`)
          .join('');
        document.getElementById('service-modal-tools').innerHTML = svc.tools
          .map((t) => `<span class="tag-pill">${escapeHtml(t)}</span>`)
          .join('');
        openModal(serviceModal);
      });
    });
  }

  const serviceEnquireBtn = document.getElementById('service-enquire-btn');
  if (serviceEnquireBtn) {
    serviceEnquireBtn.addEventListener('click', () => {
      if (!activeService) return;
      const svc = activeService;
      closeModal();
      setTimeout(() => {
        prefillEnquiry(
          svc.title,
          `Pre-selected service: ${svc.title} (${svc.timeline})`,
          `Hi Design Pettai, we are interested in ${svc.title} and would love to discuss scope and timelines.`
        );
      }, 260);
    });
  }

  /* ---------------- Render Portfolio Filters & Cards ---------------- */
  const filtersEl = document.getElementById('portfolio-filters');
  const gridEl = document.getElementById('portfolio-grid');
  const emptyEl = document.getElementById('portfolio-empty');
  const categories = ['all', 'UI/UX Design', 'Product Design', 'Mobile App Design', 'Branding'];
  let activeFilter = 'all';

  function renderFilters() {
    if (!filtersEl) return;
    filtersEl.innerHTML = categories
      .map((cat) => {
        const count =
          cat === 'all'
            ? data.projects.length
            : data.projects.filter((p) => p.category === cat).length;
        const label = cat === 'all' ? 'All' : cat;
        const isActive = cat === activeFilter;
        return `
          <button type="button" class="filter-btn${isActive ? ' is-active' : ''}" data-filter="${escapeHtml(cat)}" aria-pressed="${isActive ? 'true' : 'false'}">
            <span>${escapeHtml(label)}</span>
            <span class="filter-count tabular-nums">(${count})</span>
          </button>`;
      })
      .join('');

    filtersEl.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter;
        renderFilters();
        applyPortfolioFilter();
      });
    });
  }

  function renderPortfolioCards() {
    if (!gridEl) return;
    gridEl.innerHTML = data.projects
      .map(
        (p, idx) => `
        <article class="project-card" data-category="${escapeHtml(p.category)}" data-project-index="${idx}" tabindex="0" role="button" aria-label="View case study for ${escapeHtml(p.title)}">
          <div style="display:flex; flex-direction:column; gap:14px;">
            <div class="project-card-media">
              <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.alt)}" loading="lazy" />
              <span class="project-year-badge tabular-nums">${escapeHtml(p.year)}</span>
            </div>
            <div class="project-card-body">
              <span class="project-card-category">${escapeHtml(p.category)}</span>
              <h3 class="project-card-title">${escapeHtml(p.title)}</h3>
              <p class="project-card-desc">${escapeHtml(p.summary)}</p>
            </div>
          </div>
          <div class="project-card-footer">
            <span class="project-card-action">
              <span>View Case Study</span>
              ${ICONS.arrowUpRight}
            </span>
            <span class="project-metric-pill">${escapeHtml(p.badge)}</span>
          </div>
        </article>`
      )
      .join('');

    gridEl.querySelectorAll('.project-card').forEach((card) => {
      const openHandler = () => {
        showCaseStudy(Number(card.dataset.projectIndex));
        openModal(caseModal);
      };
      card.addEventListener('click', openHandler);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openHandler();
        }
      });
    });
  }

  function applyPortfolioFilter() {
    if (!gridEl) return;
    let visibleCount = 0;
    gridEl.querySelectorAll('.project-card').forEach((card) => {
      const show = activeFilter === 'all' || card.dataset.category === activeFilter;
      card.hidden = !show;
      if (show) visibleCount += 1;
    });
    if (emptyEl) emptyEl.hidden = visibleCount > 0;
  }

  /* ---------------- Case Study Modal ---------------- */
  const caseModal = document.getElementById('case-study-modal');
  function showCaseStudy(index) {
    activeProjectIndex = index;
    const p = data.projects[index];
    if (!p) return;

    const imgEl = document.getElementById('case-modal-img');
    imgEl.src = p.image;
    imgEl.alt = p.alt;
    document.getElementById('case-modal-category').textContent = p.category;
    document.getElementById('case-modal-title').textContent = p.title;
    document.getElementById('case-modal-summary').textContent = p.summary;
    document.getElementById('case-modal-client').textContent = p.client;
    document.getElementById('case-modal-year').textContent = p.year;
    document.getElementById('case-modal-role').textContent = p.role;
    document.getElementById('case-modal-duration').textContent = p.duration;
    document.getElementById('case-modal-challenge').textContent = p.challenge;
    document.getElementById('case-modal-solution').textContent = p.solution;

    document.getElementById('case-modal-impact').innerHTML = p.impact
      .map(
        (m) => `
        <div class="impact-card">
          <div class="impact-val tabular-nums">${escapeHtml(m.value)}</div>
          <div class="impact-label">${escapeHtml(m.label)}</div>
        </div>`
      )
      .join('');

    document.getElementById('case-modal-deliverables').innerHTML = p.deliverables
      .map((d) => `<span class="tag-pill">${escapeHtml(d)}</span>`)
      .join('');
  }

  document.getElementById('case-prev-btn')?.addEventListener('click', () => {
    showCaseStudy((activeProjectIndex - 1 + data.projects.length) % data.projects.length);
  });
  document.getElementById('case-next-btn')?.addEventListener('click', () => {
    showCaseStudy((activeProjectIndex + 1) % data.projects.length);
  });
  document.getElementById('case-enquire-btn')?.addEventListener('click', () => {
    const p = data.projects[activeProjectIndex];
    closeModal();
    setTimeout(() => {
      prefillEnquiry(
        p.linkedService,
        `Inspired by case study: ${p.title} (${p.category})`,
        `Hi Design Pettai, we loved the ${p.title} project and would like to explore a similar ${p.linkedService} engagement.`
      );
    }, 260);
  });

  renderFilters();
  renderPortfolioCards();

  // Open specific case study modal when navigated via ./portfolio.html#<id>
  if (gridEl && window.location.hash) {
    const targetId = window.location.hash.slice(1);
    const matchIndex = data.projects.findIndex((p) => p.id === targetId);
    if (matchIndex !== -1) {
      showCaseStudy(matchIndex);
      openModal(caseModal);
    }
  }

  /* ---------------- Process Interactive Steps ---------------- */
  const processGrid = document.getElementById('process-grid');
  const processDetail = document.getElementById('process-detail');
  let activeStepIndex = 0;

  function renderProcess() {
    if (!processGrid || !processDetail) return;
    processGrid.innerHTML = data.processSteps
      .map(
        (step, idx) => `
        <button type="button" class="process-card${idx === activeStepIndex ? ' is-active' : ''}" role="tab" aria-selected="${idx === activeStepIndex ? 'true' : 'false'}" data-step-index="${idx}">
          <div class="process-card-top">
            <span class="process-num tabular-nums">${escapeHtml(step.num)}</span>
            ${ICONS.process[idx] || ''}
          </div>
          <div>
            <h3>${escapeHtml(step.title)}</h3>
            <p>${escapeHtml(step.short)}</p>
          </div>
        </button>`
      )
      .join('');

    const current = data.processSteps[activeStepIndex];
    processDetail.innerHTML = `
      <div>
        <div class="process-detail-meta">
          <span class="duration-badge">${escapeHtml(current.duration)}</span>
          <span class="eyebrow">Stage ${escapeHtml(current.num)} Breakdown</span>
        </div>
        <h3 class="title-lg" style="margin-bottom: 6px;">${escapeHtml(current.title)}</h3>
        <p class="body-md">${escapeHtml(current.headline)}</p>
      </div>
      <ul class="process-detail-list">
        ${current.details.map((d) => `<li class="process-detail-item">${ICONS.check}<span>${escapeHtml(d)}</span></li>`).join('')}
      </ul>`;

    processGrid.querySelectorAll('.process-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeStepIndex = Number(btn.dataset.stepIndex);
        renderProcess();
      });
    });
  }
  renderProcess();

  /* ---------------- FAQ Smooth Accordion ---------------- */
  document.querySelectorAll('.faq-item').forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      document.querySelectorAll('.faq-item').forEach((other) => {
        other.classList.remove('is-open');
        const otherBtn = other.querySelector('.faq-trigger');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------------- Copy Email Button ---------------- */
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = data.brand.email;
      try {
        await navigator.clipboard.writeText(email);
      } catch (_err) {
        const tmp = document.createElement('textarea');
        tmp.value = email;
        tmp.style.position = 'fixed';
        tmp.style.opacity = '0';
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        document.body.removeChild(tmp);
      }
      copyEmailBtn.textContent = 'Copied!';
      showToast(`Copied ${email}`);
      setTimeout(() => {
        copyEmailBtn.textContent = 'Copy';
      }, 2000);
    });
  }

  /* ---------------- Timeline Selector Chips ---------------- */
  document.querySelectorAll('.timeline-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      selectedTimeline = chip.dataset.timeline;
      document.querySelectorAll('.timeline-chip').forEach((c) => {
        c.classList.toggle('is-selected', c === chip);
      });
    });
  });

  /* ---------------- Enquiry Form + Server Database & Local Persistence ---------------- */
  const historyToggleBtn = document.getElementById('history-toggle-btn');
  const historyCountEl = document.getElementById('history-count');
  const historyPanel = document.getElementById('history-panel');
  const historyListEl = document.getElementById('history-list');
  const historyClearBtn = document.getElementById('history-clear-btn');
  const historyStorageLabel = document.getElementById('history-storage-label');

  function loadLocalEnquiries() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_err) {
      return [];
    }
  }

  function saveLocalEnquiries(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (_err) {
      /* Storage unavailable */
    }
  }

  async function syncEnquiryHistory() {
    if (!historyToggleBtn || !historyCountEl || !historyListEl) return;
    let list = loadLocalEnquiries();
    let usingServerDb = false;

    try {
      const res = await fetch('./api/enquiries');
      if (res.ok) {
        const json = await res.json();
        if (json && json.ok && Array.isArray(json.enquiries)) {
          list = json.enquiries;
          usingServerDb = true;
          saveLocalEnquiries(list.slice(0, 15));
        }
      }
    } catch (_err) {
      usingServerDb = false;
    }

    if (historyStorageLabel) {
      historyStorageLabel.textContent = usingServerDb
        ? 'Stored in enquiries.json'
        : 'Saved locally in browser';
    }

    historyToggleBtn.hidden = list.length === 0;
    historyCountEl.textContent = String(list.length);
    if (list.length === 0 && historyPanel) historyPanel.hidden = true;

    historyListEl.innerHTML = '';
    list.slice(0, 10).forEach((item) => {
      const row = document.createElement('div');
      row.className = 'history-item';

      const top = document.createElement('div');
      top.className = 'history-item-top';

      const ref = document.createElement('span');
      ref.className = 'history-ref tabular-nums';
      ref.textContent = item.refId;

      const date = document.createElement('span');
      date.className = 'history-date';
      date.textContent = item.date || '';

      top.append(ref, date);

      const svc = document.createElement('div');
      svc.className = 'history-service';
      svc.textContent = `${item.service} · ${item.timeline}`;

      const contactLine = document.createElement('div');
      contactLine.className = 'history-msg';
      contactLine.textContent = `${item.name} (${item.email})${item.company ? ` · ${item.company}` : ''}`;

      const msg = document.createElement('div');
      msg.className = 'history-msg';
      msg.textContent = `${item.details.slice(0, 110)}${item.details.length > 110 ? '…' : ''}`;

      row.append(top, svc, contactLine, msg);
      historyListEl.appendChild(row);
    });
  }

  historyToggleBtn?.addEventListener('click', () => {
    const open = historyPanel.hidden;
    historyPanel.hidden = !open;
    historyToggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  historyClearBtn?.addEventListener('click', async () => {
    try {
      await fetch('./api/enquiries', { method: 'DELETE' });
    } catch (_err) {
      /* Ignore if static host */
    }
    saveLocalEnquiries([]);
    await syncEnquiryHistory();
    showToast('Cleared enquiry database');
  });

  syncEnquiryHistory();

  function setFieldError(inputId, errId, msg) {
    const input = document.getElementById(inputId);
    const err = document.getElementById(errId);
    if (input) input.classList.toggle('is-invalid', Boolean(msg));
    if (err) err.textContent = msg || '';
  }

  const submitBtn = document.getElementById('submit-enquiry-btn');
  const submitBtnLabel = document.getElementById('submit-btn-label');
  const formStorageNote = document.getElementById('form-storage-note');
  const sheetUrl = (data.brand.googleSheetWebAppUrl || '').trim();

  if (formStorageNote && sheetUrl) {
    formStorageNote.textContent = 'Submissions are saved directly to Google Sheets.';
  }

  formEl?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('field-name').value.trim();
    const email = document.getElementById('field-email').value.trim();
    const company = document.getElementById('field-company').value.trim();
    const service = document.getElementById('field-service').value;
    const details = document.getElementById('field-details').value.trim();

    let valid = true;
    if (name.length < 2) {
      setFieldError('field-name', 'err-name', 'Please enter your full name.');
      valid = false;
    } else {
      setFieldError('field-name', 'err-name', '');
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      setFieldError('field-email', 'err-email', 'Please enter a valid email address.');
      valid = false;
    } else {
      setFieldError('field-email', 'err-email', '');
    }

    if (details.length < 12) {
      setFieldError('field-details', 'err-details', 'Please share a brief overview (at least 12 characters).');
      valid = false;
    } else {
      setFieldError('field-details', 'err-details', '');
    }

    if (!valid) {
      showToast('Please fix the highlighted form fields.');
      return;
    }

    const refId = `DP-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const record = {
      refId,
      name,
      email,
      company,
      service,
      timeline: selectedTimeline,
      details,
      submittedAt: new Date().toISOString(),
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
    };

    if (submitBtn) submitBtn.disabled = true;
    if (submitBtnLabel) submitBtnLabel.textContent = sheetUrl ? 'Saving to Sheet…' : 'Saving…';

    let savedToServerDb = false;
    try {
      const dbRes = await fetch('./api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record),
      });
      if (dbRes.ok) savedToServerDb = true;
    } catch (_err) {
      savedToServerDb = false;
    }

    let syncedToSheet = false;
    if (sheetUrl) {
      try {
        // Use text/plain to avoid CORS preflight failures with Google Apps Script Web Apps
        await fetch(sheetUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(record),
        });
        syncedToSheet = true;
      } catch (_err) {
        syncedToSheet = false;
      }
    }

    const existing = loadLocalEnquiries();
    saveLocalEnquiries([record, ...existing].slice(0, 15));
    await syncEnquiryHistory();

    if (submitBtn) submitBtn.disabled = false;
    if (submitBtnLabel) submitBtnLabel.textContent = 'Send Your Enquiry';

    const statusParts = [];
    if (savedToServerDb) statusParts.push('saved to the local database');
    if (syncedToSheet) statusParts.push('synced to Google Sheets');
    if (!statusParts.length) statusParts.push('saved in browser storage');

    document.getElementById('success-message').textContent = `Thanks, ${name}! Your ${service} enquiry (${selectedTimeline}) has been ${statusParts.join(' and ')}.`;
    document.getElementById('success-ref-id').textContent = refId;
    document.getElementById('success-service').textContent = service;

    formEl.hidden = true;
    formSuccessEl.hidden = false;
    if (contextBanner) contextBanner.hidden = true;
    formEl.reset();
    showToast(syncedToSheet ? `Saved to Google Sheet (${refId})` : `Enquiry saved (${refId})`);
  });

  ['field-name', 'field-email', 'field-details'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => {
      el.classList.remove('is-invalid');
      const errId = id.replace('field-', 'err-');
      const err = document.getElementById(errId);
      if (err) err.textContent = '';
    });
  });

  document.getElementById('send-another-btn')?.addEventListener('click', () => {
    formSuccessEl.hidden = true;
    formEl.hidden = false;
    document.getElementById('field-name')?.focus();
  });

  /* ---------------- Back to Top ---------------- */
  document.getElementById('back-to-top-btn')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
})();
