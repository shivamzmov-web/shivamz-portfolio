/* ==========================================================================
   SH!VAM (SHIVAM YADAV · ELVOVE MEDIA) — DZ!NR STUDIO INTERACTION ENGINE
   ========================================================================== */
(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --------------------------------------------------------------------------
  // 1. DZ!NR Preloader (! Mark Upward Fill + Bottom-Left 0–100 Tabular Counter)
  // --------------------------------------------------------------------------
  const dzLoader = document.getElementById('dzLoader');
  const dzLoaderFill = document.getElementById('dzLoaderFill');
  const dzLoaderCounter = document.getElementById('dzLoaderCounter');

  let shouldPlayLoader = Boolean(dzLoader);
  try {
    if (sessionStorage.getItem('shivam_dz_intro') === '1') {
      shouldPlayLoader = false;
    }
  } catch (_) {}

  function finishLoader() {
    document.body.classList.add('is-ready');
    if (dzLoader) {
      dzLoader.classList.add('is-done');
    }
  }

  if (dzLoader && shouldPlayLoader && !prefersReducedMotion) {
    try { sessionStorage.setItem('shivam_dz_intro', '1'); } catch (_) {}
    const duration = 1350;
    const start = performance.now();

    function tickLoader(now) {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      const pct = Math.round(eased * 100);

      if (dzLoaderCounter) {
        dzLoaderCounter.textContent = String(pct);
      }
      if (dzLoaderFill) {
        dzLoaderFill.style.clipPath = 'inset(' + (100 - eased * 100).toFixed(1) + '% 0 0 0)';
      }

      if (t < 1) {
        requestAnimationFrame(tickLoader);
      } else {
        setTimeout(finishLoader, 140);
      }
    }
    requestAnimationFrame(tickLoader);
  } else {
    if (dzLoader) {
      dzLoader.style.transition = 'none';
    }
    finishLoader();
  }

  // --------------------------------------------------------------------------
  // 2. Light / Dark Theme Toggle (Persisted in localStorage)
  // --------------------------------------------------------------------------
  document.addEventListener('click', function (e) {
    const toggleBtn = e.target.closest('[data-theme-toggle]');
    if (!toggleBtn) return;
    const root = document.documentElement;
    const isDark = root.classList.toggle('dark');
    root.style.colorScheme = isDark ? 'dark' : 'light';
    try {
      localStorage.setItem('shivam_theme', isDark ? 'dark' : 'light');
    } catch (_) {}
  });

  // --------------------------------------------------------------------------
  // 3. Sticky Top Bar & Fullscreen #ff3503 Vermilion Menu Curtain
  // --------------------------------------------------------------------------
  const stickyNav = document.getElementById('dzStickyNav');
  const menuOverlay = document.getElementById('dzMenuOverlay');

  function setMenuOpen(open) {
    if (!menuOverlay) return;
    menuOverlay.classList.toggle('is-open', open);
    menuOverlay.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-menu-open]')) {
      setMenuOpen(true);
      return;
    }
    if (e.target.closest('[data-menu-close]')) {
      setMenuOpen(false);
      return;
    }
    if (menuOverlay && menuOverlay.classList.contains('is-open') && e.target.closest('.dz-menu-link a, [data-vimeo-id]')) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menuOverlay && menuOverlay.classList.contains('is-open')) {
      setMenuOpen(false);
    }
  });

  // --------------------------------------------------------------------------
  // 4. Scroll-Driven Horizontal Showcase, Inverted Standout Banner & Sticky Nav
  // --------------------------------------------------------------------------
  const showcaseOuter = document.getElementById('dzShowcaseOuter');
  const showcaseTrack = document.getElementById('dzShowcaseTrack');
  const standoutSec = document.getElementById('dzStandout');
  const standoutText = document.getElementById('dzStandoutText');
  const scrubQuote = document.getElementById('dzScrubQuote');
  const scrubWords = scrubQuote ? Array.from(scrubQuote.querySelectorAll('.dz-scrub-word')) : [];

  let scrollTicking = false;

  function onScrollFrame() {
    scrollTicking = false;
    const scrollY = window.scrollY || window.pageYOffset;
    const vh = window.innerHeight;
    const vw = window.innerWidth;

    // 4a. Sticky top bar reveal after 180px scroll on desktop
    if (stickyNav) {
      stickyNav.classList.toggle('is-visible', scrollY > 180);
    }

    if (prefersReducedMotion) return;

    // 4b. Desktop Horizontal Project Showcase Scrubbing
    if (showcaseOuter && showcaseTrack) {
      if (vw >= 1024) {
        const rect = showcaseOuter.getBoundingClientRect();
        const scrollable = rect.height - vh;
        if (scrollable > 0) {
          const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
          const maxShift = Math.max(0, showcaseTrack.scrollWidth - vw);
          showcaseTrack.style.transform = 'translate3d(' + (-progress * maxShift).toFixed(1) + 'px, 0, 0)';
        }
      } else {
        showcaseTrack.style.transform = '';
      }
    }

    // 4c. Inverted "So, are you ready to Stand out?" Horizontal Glide
    if (standoutSec && standoutText) {
      const rect = standoutSec.getBoundingClientRect();
      const total = vh + rect.height;
      const raw = (vh - rect.top) / total;
      const clamped = Math.max(0, Math.min(1, raw));
      const maxGlide = Math.max(240, standoutText.scrollWidth - vw * 0.65);
      const x = (0.22 - clamped * 0.88) * maxGlide;
      standoutText.style.transform = 'translate3d(' + x.toFixed(1) + 'px, 0, 0)';
    }

    // 4d. Word-by-Word Scroll-Scrubbed Opacity Manifesto (/about)
    if (scrubQuote && scrubWords.length > 0) {
      const rect = scrubQuote.getBoundingClientRect();
      const startY = vh * 0.82;
      const endY = vh * 0.24;
      const progress = Math.max(0, Math.min(1, (startY - rect.top) / (startY - endY + rect.height * 0.45)));
      const litCount = Math.round(progress * scrubWords.length);
      for (let i = 0; i < scrubWords.length; i++) {
        scrubWords[i].classList.toggle('is-lit', i < litCount);
      }
    }
  }

  function requestScrollFrame() {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(onScrollFrame);
    }
  }

  window.addEventListener('scroll', requestScrollFrame, { passive: true });
  window.addEventListener('resize', requestScrollFrame, { passive: true });
  requestScrollFrame();

  // --------------------------------------------------------------------------
  // 5. Marquee Pause / Play Control (WCAG 2.2.2 Pause, Stop, Hide)
  // --------------------------------------------------------------------------
  document.addEventListener('click', function (e) {
    const pauseBtn = e.target.closest('[data-marquee-toggle]');
    if (!pauseBtn) return;
    const sec = pauseBtn.closest('.dz-marquee-sec');
    if (!sec) return;
    const paused = sec.classList.toggle('is-paused');
    pauseBtn.textContent = paused ? 'Play Motion' : 'Pause Motion';
  });

  // --------------------------------------------------------------------------
  // 6. Helper: Extract Numeric Vimeo ID & Render Asymmetric 20-Col /work Grid
  // --------------------------------------------------------------------------
  function cleanVimeoId(raw) {
    if (!raw) return '';
    const str = String(raw).trim();
    const match = str.match(/(\d{6,12})/);
    return match ? match[1] : str;
  }

  function escapeAttr(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  }

  const spanPattern = ['span-13', 'span-7', 'span-7', 'span-13'];
  const portfolioGrid = document.getElementById('portfolioGrid');

  function reflowAsymmetricSpans() {
    if (!portfolioGrid) return;
    const visibleItems = Array.from(portfolioGrid.querySelectorAll('.dz-work-item:not(.hidden)'));
    visibleItems.forEach(function (item, idx) {
      item.classList.remove('span-13', 'span-7');
      item.classList.add(spanPattern[idx % 4]);
    });
  }

  if (portfolioGrid && Array.isArray(window.PORTFOLIO_VIDEOS) && window.PORTFOLIO_VIDEOS.length > 0) {
    portfolioGrid.innerHTML = window.PORTFOLIO_VIDEOS
      .map(function (v, idx) {
        const vid = cleanVimeoId(v.id);
        const title = v.title || 'Project';
        const cat = v.category || 'brand';
        const label = v.label || cat;
        const spanClass = spanPattern[idx % 4];
        return (
          '<article class="dz-work-item ' + spanClass + '" data-category="' + escapeAttr(cat) + '" data-reveal>' +
            '<div class="dz-work-card">' +
              '<div class="dz-work-video">' +
                '<iframe src="https://player.vimeo.com/video/' + vid + '?title=0&byline=0&portrait=0&dnt=1" loading="lazy" allow="fullscreen; picture-in-picture" allowfullscreen title="' + escapeAttr(title) + ' — Shivam Yadav"></iframe>' +
              '</div>' +
              '<div class="dz-work-info">' +
                '<div>' +
                  '<h3>' + escapeAttr(title) + '</h3>' +
                  '<p>' + escapeAttr(label) + ' · Shivam Yadav</p>' +
                '</div>' +
                '<button type="button" class="dz-work-launch" data-vimeo-id="' + vid + '" data-video-title="' + escapeAttr(title) + '" data-video-cat="' + escapeAttr(label) + '" aria-label="Open ' + escapeAttr(title) + ' in Cinema Theater">' +
                  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>' +
                '</button>' +
              '</div>' +
            '</div>' +
          '</article>'
        );
      })
      .join('');

    // Update filter counts dynamically
    document.querySelectorAll('[data-filter]').forEach(function (btn) {
      const f = btn.getAttribute('data-filter');
      const sup = btn.querySelector('sup');
      if (!sup) return;
      const count = f === 'all'
        ? window.PORTFOLIO_VIDEOS.length
        : window.PORTFOLIO_VIDEOS.filter(function (v) { return v.category === f; }).length;
      sup.textContent = '(' + count + ')';
    });
  }

  // Filter click handler
  document.addEventListener('click', function (e) {
    const filterBtn = e.target.closest('[data-filter]');
    if (!filterBtn || !portfolioGrid) return;
    const filter = filterBtn.getAttribute('data-filter');

    document.querySelectorAll('[data-filter]').forEach(function (b) {
      const active = b === filterBtn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    portfolioGrid.querySelectorAll('.dz-work-item').forEach(function (card) {
      const match = filter === 'all' || card.getAttribute('data-category') === filter;
      card.classList.toggle('hidden', !match);
    });

    reflowAsymmetricSpans();
  });

  // --------------------------------------------------------------------------
  // 7. Native <dialog id="videoModal"> Cinema Lightbox Modal
  // --------------------------------------------------------------------------
  const videoModal = document.getElementById('videoModal');
  const videoModalFrame = document.getElementById('videoModalFrame');
  const videoModalTitle = document.getElementById('videoModalTitle');
  const videoModalCat = document.getElementById('videoModalCat');

  window.openVideoModal = function (vimeoId, title, category) {
    if (!videoModal || !videoModalFrame) return;
    const cleanId = cleanVimeoId(vimeoId);
    if (videoModalTitle) videoModalTitle.textContent = title || 'Project Showcase — Shivam Yadav';
    if (videoModalCat) videoModalCat.textContent = category || 'ELVOVE MEDIA';

    const catLower = (category || '').toLowerCase();
    let cardRgb = '255, 53, 3'; // DZ!NR electric vermilion default
    if (catLower.includes('fizmaa')) cardRgb = '236, 72, 153';
    else if (catLower.includes('ripple')) cardRgb = '49, 168, 255';
    else if (catLower.includes('brand')) cardRgb = '124, 58, 255';
    videoModal.style.setProperty('--card-rgb', cardRgb);

    videoModalFrame.innerHTML =
      '<iframe src="https://player.vimeo.com/video/' +
      encodeURIComponent(cleanId) +
      '?autoplay=1&title=0&byline=0&portrait=0&dnt=1" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="' +
      escapeAttr(title || 'Shivam Yadav Showreel') +
      '"></iframe>';
    videoModal.showModal();
  };

  if (videoModal) {
    videoModal.addEventListener('pointermove', function (e) {
      const rect = videoModal.getBoundingClientRect();
      const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      videoModal.style.setProperty('--aura-x', (px * 100).toFixed(1) + '%');
      videoModal.style.setProperty('--aura-y', (py * 100).toFixed(1) + '%');
    }, { passive: true });

    videoModal.addEventListener('close', function () {
      if (videoModalFrame) videoModalFrame.innerHTML = '';
      videoModal.returnValue = '';
    });

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = function (e, dialog) {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      videoModal.addEventListener('pointerdown', function (e) {
        pressedOutside = isOutside(e, videoModal);
      });
      videoModal.addEventListener('pointerup', function (e) {
        if (pressedOutside && isOutside(e, videoModal)) videoModal.close();
      });
    }
  }

  document.addEventListener('click', function (e) {
    const trigger = e.target.closest('[data-vimeo-id]');
    if (!trigger) return;
    // Don't hijack clicks directly on an iframe
    if (e.target.tagName === 'IFRAME') return;
    e.preventDefault();
    window.openVideoModal(
      trigger.getAttribute('data-vimeo-id'),
      trigger.getAttribute('data-video-title'),
      trigger.getAttribute('data-video-cat')
    );
  });

  // Keyboard support for role="button" elements with [data-vimeo-id]
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const trigger = e.target.closest('[role="button"][data-vimeo-id]');
    if (!trigger) return;
    e.preventDefault();
    window.openVideoModal(
      trigger.getAttribute('data-vimeo-id'),
      trigger.getAttribute('data-video-title'),
      trigger.getAttribute('data-video-cat')
    );
  });

  // --------------------------------------------------------------------------
  // 8. Scroll Reveal Observer
  // --------------------------------------------------------------------------
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // --------------------------------------------------------------------------
  // 9. Project Brief Form -> Direct Gmail Compose (/contact)
  // --------------------------------------------------------------------------
  const briefForm = document.getElementById('projectBriefForm');
  if (briefForm) {
    briefForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = (document.getElementById('briefName') || {}).value || 'Client';
      const service = (document.getElementById('briefService') || {}).value || 'Video Editing & Motion Graphics';
      const timeline = (document.getElementById('briefTimeline') || {}).value || 'Flexible';
      const details = (document.getElementById('briefDetails') || {}).value || '';

      const subject = encodeURIComponent('Project Inquiry — ' + name + ' (' + service + ')');
      const body = encodeURIComponent(
        'Hi Shivam,\n\n' +
        'Name / Brand: ' + name + '\n' +
        'Service: ' + service + '\n' +
        'Timeline: ' + timeline + '\n\n' +
        'Project Details:\n' + details + '\n\n' +
        'Best,\n' + name
      );

      window.open(
        'https://mail.google.com/mail/?view=cm&fs=1&to=shivamz.mov@gmail.com&su=' + subject + '&body=' + body,
        '_blank',
        'noopener,noreferrer'
      );
    });
  }
})();
