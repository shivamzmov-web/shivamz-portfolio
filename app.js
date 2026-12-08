/* ==========================================================================
   SHIVAM YADAV (SHIVAMZ) — 3D PRELOADER, INTERACTIVE 3D ENGINE & VIDEO MODAL
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 0. Exact shivamz.netlify.app Intro Animation (2200ms ease-out-cubic + 300ms hold)
  // Plays on first entry OR explicit page reload (F5 / Ctrl+R) on any page
  let siteLoader = document.getElementById('siteLoader');
  let loaderPercent = document.getElementById('loaderPercent');
  let loaderBar = document.getElementById('loaderBar');

  function revealHero() {
    document.body.classList.add('site-ready');
  }

  let hasEntered = false;
  try {
    hasEntered = sessionStorage.getItem('shivam_splash_v4') === '1';
  } catch (_) {}

  const navEntries = performance.getEntriesByType ? performance.getEntriesByType('navigation') : [];
  const isReload = navEntries.length > 0 && navEntries[0].type === 'reload';
  const shouldPlayLoader = !hasEntered || isReload;

  if (shouldPlayLoader && !siteLoader) {
    const loaderEl = document.createElement('div');
    loaderEl.className = 'site-loader';
    loaderEl.id = 'siteLoader';
    loaderEl.setAttribute('aria-hidden', 'true');
    loaderEl.innerHTML =
      '<div class="loader-aura" aria-hidden="true"></div>' +
      '<div class="loader-inner">' +
        '<div class="loader-name" aria-hidden="true"><span>S</span><span>H</span><span>I</span><span>V</span><span>A</span><span>M</span></div>' +
        '<div class="loader-meta"><span>PORTFOLIO / 2026</span><span id="loaderPercent">00%</span></div>' +
        '<div class="loader-progress"><span id="loaderBar"></span></div>' +
      '</div>';
    document.body.prepend(loaderEl);
    siteLoader = loaderEl;
    loaderPercent = document.getElementById('loaderPercent');
    loaderBar = document.getElementById('loaderBar');
  }

  if (shouldPlayLoader && siteLoader && loaderPercent && loaderBar) {
    try {
      sessionStorage.setItem('shivam_splash_v4', '1');
    } catch (_) {}

    let start = null;
    const duration = 2200;

    function animate(now) {
      if (start === null) start = now;
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(eased * 100);
      loaderPercent.textContent = String(value).padStart(2, '0') + '%';
      loaderBar.style.width = value + '%';

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setTimeout(function () {
          siteLoader.classList.add('is-done');
          revealHero();
        }, 300);
      }
    }
    requestAnimationFrame(animate);
  } else {
    if (siteLoader) {
      siteLoader.style.transition = 'none';
      siteLoader.classList.add('is-done');
    }
    revealHero();
  }

  // 0b. Directional Cross-Document Page Transitions + Smooth Studio Curtain Fallback
  const pageOrder = ['index', 'work', 'services', 'about', 'contact'];
  function getPageIndex(urlStr) {
    try {
      const path = new URL(urlStr, window.location.href).pathname.toLowerCase().replace(/\/+$/, '');
      const slug = (!path || path === '') ? 'index' : (path.split('/').pop() || 'index').replace(/\.html$/, '');
      const idx = pageOrder.indexOf(slug);
      return idx === -1 ? 0 : idx;
    } catch (_) {
      return 0;
    }
  }

  if ('onpagereveal' in window) {
    window.addEventListener('pagereveal', function (e) {
      if (e.viewTransition && window.navigation && window.navigation.activation) {
        const fromUrl = window.navigation.activation.from ? window.navigation.activation.from.url : '';
        const toUrl = window.navigation.activation.entry ? window.navigation.activation.entry.url : window.location.href;
        const fromIdx = getPageIndex(fromUrl);
        const toIdx = getPageIndex(toUrl);
        if (fromIdx !== toIdx) {
          e.viewTransition.types.add(toIdx > fromIdx ? 'next' : 'previous');
        }
      }
    });
  } else {
    // Sleek studio wipe curtain fallback for browsers without cross-document View Transitions
    const curtain = document.createElement('div');
    curtain.className = 'page-curtain';
    curtain.setAttribute('aria-hidden', 'true');
    curtain.innerHTML = '<span class="curtain-mark">shivam<span>.</span></span>';
    document.body.appendChild(curtain);

    let cameFromTransition = false;
    try {
      cameFromTransition = sessionStorage.getItem('shivam_page_wipe') === '1';
      sessionStorage.removeItem('shivam_page_wipe');
    } catch (_) {}

    if (cameFromTransition && !shouldPlayLoader) {
      curtain.classList.add('is-covering');
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          curtain.classList.remove('is-covering');
          curtain.classList.add('is-leaving');
        });
      });
    }

    window.addEventListener('pageshow', function (e) {
      if (e.persisted) {
        curtain.classList.remove('is-covering', 'is-entering', 'is-leaving');
      }
    });

    document.addEventListener('click', function (e) {
      const link = e.target.closest('a[href]');
      if (!link) return;
      if (link.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;

      const dest = new URL(link.href, window.location.href);
      if (dest.origin !== window.location.origin) return;
      if (dest.pathname === window.location.pathname && dest.search === window.location.search) return;

      e.preventDefault();
      try { sessionStorage.setItem('shivam_page_wipe', '1'); } catch (_) {}
      curtain.classList.remove('is-leaving');
      curtain.classList.add('is-entering');
      setTimeout(function () {
        window.location.href = dest.href;
      }, 320);
    });
  }

  // Helper: extract numeric Vimeo ID even if user pastes a full https://vimeo.com/... URL
  function cleanVimeoId(raw) {
    if (!raw) return '';
    const str = String(raw).trim();
    const match = str.match(/(\d{6,12})/);
    return match ? match[1] : str;
  }

  // 1. Auto-render portfolio grid from videos.js (window.PORTFOLIO_VIDEOS)
  const portfolioGrid = document.getElementById('portfolioGrid');
  const isWorkPage = /(?:^|\/)work(?:\.html)?\/?$/i.test(window.location.pathname);

  if (portfolioGrid && Array.isArray(window.PORTFOLIO_VIDEOS) && window.PORTFOLIO_VIDEOS.length > 0) {
    const videosToRender = isWorkPage
      ? window.PORTFOLIO_VIDEOS
      : window.PORTFOLIO_VIDEOS.filter(function (v) { return v.featured; });

    portfolioGrid.innerHTML = videosToRender
      .map(function (v) {
        const vid = cleanVimeoId(v.id);
        const title = v.title || 'Project';
        const cat = v.category || 'brand';
        const label = v.label || cat;
        return (
          '<article class="project-card tilt-3d" data-category="' + cat + '" data-reveal>' +
            '<div class="project-video-wrap">' +
              '<iframe src="https://player.vimeo.com/video/' + vid + '?title=0&byline=0&portrait=0&dnt=1" loading="lazy" allow="fullscreen; picture-in-picture" allowfullscreen title="' + title.replace(/"/g, '&quot;') + '"></iframe>' +
            '</div>' +
            '<div class="project-info">' +
              '<div><span>' + label + '</span><strong>' + title + '</strong></div>' +
              '<button type="button" class="btn-theater" data-vimeo-id="' + vid + '" data-video-title="' + title.replace(/"/g, '&quot;') + '" data-video-cat="' + label.replace(/"/g, '&quot;') + '">Theater ↗</button>' +
            '</div>' +
          '</article>'
        );
      })
      .join('');

    document.querySelectorAll('[data-filter]').forEach(function (btn) {
      const f = btn.getAttribute('data-filter');
      const countSpan = btn.querySelector('.filter-count');
      if (!countSpan) return;
      const total =
        f === 'all'
          ? window.PORTFOLIO_VIDEOS.length
          : window.PORTFOLIO_VIDEOS.filter(function (v) { return v.category === f; }).length;
      countSpan.textContent = '(' + total + ')';
    });
  }

  // 2. Native <dialog> Cinema Lightbox Modal (Modern Web Guidance Compliant)
  const videoModal = document.getElementById('videoModal');
  const videoModalFrame = document.getElementById('videoModalFrame');
  const videoModalTitle = document.getElementById('videoModalTitle');
  const videoModalCat = document.getElementById('videoModalCat');

  window.openVideoModal = function (vimeoId, title, category) {
    if (!videoModal || !videoModalFrame) return;
    const cleanId = cleanVimeoId(vimeoId);
    if (videoModalTitle) videoModalTitle.textContent = title || 'Project Showcase — Shivam Yadav';
    if (videoModalCat) videoModalCat.textContent = category || 'ELVOVE MEDIA';

    // Match gradient box palette to active category
    const catLower = (category || '').toLowerCase();
    let cardRgb = '124, 58, 255'; // electric violet default
    if (catLower.includes('motion')) cardRgb = '246, 101, 21'; // warm flame
    else if (catLower.includes('fizmaa')) cardRgb = '236, 72, 153'; // neon pink
    else if (catLower.includes('ripple')) cardRgb = '49, 168, 255'; // cyan wave
    videoModal.style.setProperty('--card-rgb', cardRgb);

    videoModalFrame.innerHTML =
      '<iframe src="https://player.vimeo.com/video/' +
      encodeURIComponent(cleanId) +
      '?autoplay=1&title=0&byline=0&portrait=0&dnt=1" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="' +
      (title || 'Shivam Yadav Portfolio Video') +
      '"></iframe>';
    videoModal.showModal();
  };

  if (videoModal) {
    // Dynamic interactive aura spotlight follows cursor across the dotted gradient surface
    videoModal.addEventListener('pointermove', function (e) {
      const rect = videoModal.getBoundingClientRect();
      const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      videoModal.style.setProperty('--aura-x', (px * 100).toFixed(1) + '%');
      videoModal.style.setProperty('--aura-y', (py * 100).toFixed(1) + '%');
    }, { passive: true });

    videoModal.addEventListener('pointerleave', function () {
      videoModal.style.setProperty('--aura-x', '50%');
      videoModal.style.setProperty('--aura-y', '80%');
    });

    videoModal.addEventListener('close', function () {
      if (videoModalFrame) videoModalFrame.innerHTML = '';
      videoModal.returnValue = '';
    });

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = function (e, dialog) {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
        let pressedOutside = false;
        dialog.addEventListener('pointerdown', function (e) {
          pressedOutside = isOutside(e, dialog);
        });
        dialog.addEventListener('pointerup', function (e) {
          if (pressedOutside && isOutside(e, dialog)) dialog.close();
        });
      }
    }
  }

  // Delegate clicks on any element with [data-vimeo-id]
  document.addEventListener('click', function (e) {
    const trigger = e.target.closest('[data-vimeo-id]');
    if (!trigger) return;
    e.preventDefault();
    const id = trigger.getAttribute('data-vimeo-id');
    const title = trigger.getAttribute('data-video-title') || 'Selected Work';
    const cat = trigger.getAttribute('data-video-cat') || 'Shivam Yadav';
    window.openVideoModal(id, title, cat);
  });

  // 3. Interactive Category Filter Pills
  const filterButtons = document.querySelectorAll('[data-filter]');

  function applyPortfolioFilter(category) {
    filterButtons.forEach(function (btn) {
      const isMatch = btn.getAttribute('data-filter') === category;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });

    const projectCards = document.querySelectorAll('.project-card[data-category]');
    projectCards.forEach(function (card) {
      const cardCat = card.getAttribute('data-category');
      const show =
        category === 'all' ||
        cardCat === category ||
        (category === 'podcast' && (cardCat === 'brand' || cardCat === 'podcast'));
      card.classList.toggle('hidden', !show);
      if (show) card.classList.add('is-visible');
    });
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const selected = btn.getAttribute('data-filter') || 'all';
      applyPortfolioFilter(selected);
    });
  });

  // 4. 3D Separated-Layer "About Me" Interactive Stage (Tap toggle + Mouse Depth Parallax)
  const aboutStages = document.querySelectorAll('.about-depth-stage');
  aboutStages.forEach(function (stage) {
    stage.addEventListener('click', function (e) {
      if (e.target.closest('a, button')) return;
      stage.classList.toggle('is-revealed');
    });

    stage.addEventListener('keydown', function (e) {
      if (e.target !== stage) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        stage.classList.toggle('is-revealed');
      }
    });

    if (!prefersReducedMotion) {
      stage.addEventListener('pointermove', function (e) {
        const rect = stage.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;

        stage.style.setProperty('--bg-tx', (-nx * 18).toFixed(1) + 'px');
        stage.style.setProperty('--bg-ty', (-ny * 14).toFixed(1) + 'px');
        stage.style.setProperty('--wm-tx', (nx * 10).toFixed(1) + 'px');
        stage.style.setProperty('--wm-ty', (ny * 8).toFixed(1) + 'px');
        stage.style.setProperty('--subj-tx', (nx * 22).toFixed(1) + 'px');
        stage.style.setProperty('--subj-ty', (ny * 12).toFixed(1) + 'px');
      }, { passive: true });

      stage.addEventListener('pointerleave', function () {
        stage.style.setProperty('--bg-tx', '0px');
        stage.style.setProperty('--bg-ty', '0px');
        stage.style.setProperty('--wm-tx', '0px');
        stage.style.setProperty('--wm-ty', '0px');
        stage.style.setProperty('--subj-tx', '0px');
        stage.style.setProperty('--subj-ty', '0px');
      });
    }
  });

  // 5. Interactive Box Gradient Spotlight + 3D Perspective Tilt Engine
  // Cursor-tracking gradient pool works on ALL cards; 3D perspective tilt runs smoothly on hover
  const interactiveCards = document.querySelectorAll('.clean-card, .tool-pill, .stat-box, .project-card, .contact-item, .form-box');
  interactiveCards.forEach(function (el) {
    el.classList.add('tilt-3d');
    const isForm = el.classList.contains('form-box');
    const maxTilt = el.classList.contains('tool-pill') ? 13 : isForm ? 2.5 : 6.5;

    el.addEventListener('pointermove', function (e) {
      const rect = el.getBoundingClientRect();
      const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      const xPct = (px * 100).toFixed(1) + '%';
      const yPct = (py * 100).toFixed(1) + '%';

      // Move live colored gradient pool & border spotlight directly under cursor
      el.style.setProperty('--glare-x', xPct);
      el.style.setProperty('--glare-y', yPct);
      el.style.setProperty('--glare-opacity', '1');
      el.style.setProperty('--aura-x', xPct);
      el.style.setProperty('--aura-y', yPct);

      if (!prefersReducedMotion) {
        const rx = ((0.5 - py) * maxTilt * 2).toFixed(2);
        const ry = ((px - 0.5) * maxTilt * 2).toFixed(2);
        const lift = isForm ? -2 : -6;
        const scale = isForm ? 1.005 : 1.018;
        el.style.transform =
          'perspective(950px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) translateY(' + lift + 'px) scale3d(' + scale + ',' + scale + ',' + scale + ')';
      }
    });

    el.addEventListener('pointerleave', function () {
      el.style.transform = '';
      el.style.setProperty('--glare-opacity', '0');
      el.style.setProperty('--aura-x', '50%');
      el.style.setProperty('--aura-y', '104%');
    });
  });

  if (!prefersReducedMotion) {
    // 5a. Smooth Trailing Custom Cursor Ring + Dot-Grid Spotlight (Desktop Fine Pointer Only)
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    let cursorRing = null;
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 3;
    let ringX = mouseX;
    let ringY = mouseY;

    if (isFinePointer) {
      cursorRing = document.createElement('div');
      cursorRing.className = 'cursor-ring';
      cursorRing.setAttribute('aria-hidden', 'true');
      document.body.appendChild(cursorRing);

      function animateRing() {
        ringX += (mouseX - ringX) * 0.16;
        ringY += (mouseY - ringY) * 0.16;
        cursorRing.style.left = ringX.toFixed(1) + 'px';
        cursorRing.style.top = ringY.toFixed(1) + 'px';
        requestAnimationFrame(animateRing);
      }
      requestAnimationFrame(animateRing);

      window.addEventListener('pointermove', function (e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorRing.classList.add('is-visible');
        document.documentElement.style.setProperty('--cursor-x', e.clientX + 'px');
        document.documentElement.style.setProperty('--cursor-y', e.clientY + 'px');

        const interactive = e.target.closest('a, button, .tool-pill, .clean-card, .qintara-crystal-btn, .project-card, .about-depth-stage');
        cursorRing.classList.toggle('is-hovering', Boolean(interactive));
      }, { passive: true });

      document.addEventListener('pointerleave', function () {
        cursorRing.classList.remove('is-visible');
      });
    }

    // 5b. Interactive 3D Parallax on Qintara Halftone Hands & Glowing 3D Crystal Star
    const qintaraStage = document.getElementById('qintaraStage');
    const heroCrystal3d = document.getElementById('heroCrystal3d');
    if (qintaraStage && heroCrystal3d) {
      qintaraStage.addEventListener('pointermove', function (e) {
        const rect = qintaraStage.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;

        // 3D tilt on the center glowing crystal
        heroCrystal3d.style.transform =
          'perspective(1000px) rotateY(' + (nx * 26).toFixed(2) + 'deg) rotateX(' + (-ny * 20).toFixed(2) + 'deg) scale(1.03)';

        // Subtle opposing depth parallax on the reaching halftone hands
        qintaraStage.style.setProperty('--hl-tx', (-nx * 24).toFixed(1) + 'px');
        qintaraStage.style.setProperty('--hl-ty', (-ny * 16).toFixed(1) + 'px');
        qintaraStage.style.setProperty('--hr-tx', (nx * 24).toFixed(1) + 'px');
        qintaraStage.style.setProperty('--hr-ty', (ny * 16).toFixed(1) + 'px');
      }, { passive: true });

      qintaraStage.addEventListener('pointerleave', function () {
        heroCrystal3d.style.transform = '';
        qintaraStage.style.setProperty('--hl-tx', '0px');
        qintaraStage.style.setProperty('--hl-ty', '0px');
        qintaraStage.style.setProperty('--hr-tx', '0px');
        qintaraStage.style.setProperty('--hr-ty', '0px');
      });
    }

    // 5c. Magnetic Pill Buttons
    const magneticBtns = document.querySelectorAll('.btn-hero-white, .btn-primary, .btn-secondary, .nav-cta');
    magneticBtns.forEach(function (btn) {
      btn.addEventListener('pointermove', function (e) {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.2;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.24;
        btn.style.transform = 'translate(' + dx.toFixed(1) + 'px, ' + dy.toFixed(1) + 'px)';
      });
      btn.addEventListener('pointerleave', function () {
        btn.style.transform = '';
      });
    });
  }

  // 6. Staggered 3D Scroll Reveal (IntersectionObserver)
  const revealNodes = document.querySelectorAll('.section-head, .clean-card, .tool-pill, .stat-box, .project-card, .about-depth-stage, .about-grid, .contact-grid');
  revealNodes.forEach(function (el, idx) {
    el.setAttribute('data-reveal', '');
    el.style.transitionDelay = ((idx % 4) * 55) + 'ms';
  });

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealNodes.forEach(function (el) { observer.observe(el); });
  } else {
    revealNodes.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // 7. Interactive Project Inquiry Form (Auto-generates Gmail compose URL)
  const briefForm = document.getElementById('projectBriefForm');
  if (briefForm) {
    briefForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = (document.getElementById('briefName')?.value || '').trim();
      const service = (document.getElementById('briefService')?.value || 'Video Editing & Motion Graphics').trim();
      const timeline = (document.getElementById('briefTimeline')?.value || 'Flexible').trim();
      const details = (document.getElementById('briefDetails')?.value || '').trim();

      const subject = encodeURIComponent('Project Inquiry — ' + service + (name ? ' (' + name + ')' : ''));
      const body = encodeURIComponent(
        'Hi Shivam,\n\n' +
          "I'd like to discuss a content project with you and Elvove Media.\n\n" +
          'Name / Brand: ' + (name || 'Not specified') + '\n' +
          'Service Needed: ' + service + '\n' +
          'Timeline / Budget: ' + timeline + '\n' +
          'Project Details:\n' + (details || 'Let’s hop on a quick call to discuss.') + '\n\n' +
          'Thanks!'
      );
      const gmailUrl =
        'https://mail.google.com/mail/?view=cm&fs=1&to=shivamz.mov@gmail.com&su=' + subject + '&body=' + body;
      window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    });
  }
})();
