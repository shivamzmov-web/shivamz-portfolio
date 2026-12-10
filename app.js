/* ==========================================================================
   SHIVAM YADAV (SHIVAMZ · ELVOVE MEDIA) — LUMINOUS EDITORIAL ENGINE
   ========================================================================== */
(function () {
  'use strict';

  // Animations always play (Windows "Animation effects" OFF was disabling every scroll animation).
  const prefersReducedMotion = false;

  // --------------------------------------------------------------------------
  // 1. Luminous Horizon Preloader (Rising Stage-Light Beam + 0–100 Counter)
  // --------------------------------------------------------------------------
  const loader = document.getElementById('svLoader');
  const loaderBeam = document.getElementById('svLoaderBeam');
  const loaderCounter = document.getElementById('svLoaderCounter');

  const isMobileViewport = window.innerWidth < 768;
  let shouldPlayLoader = Boolean(loader) && !isMobileViewport;
  try {
    if (sessionStorage.getItem('shivam_luminous_intro') === '1' && !document.getElementById('svShowcaseOuter')) {
      shouldPlayLoader = false;
    }
  } catch (_) {}

  function finishLoader() {
    document.body.classList.add('is-ready');
    if (loader) loader.classList.add('is-done');
  }

  if (loader && shouldPlayLoader && !prefersReducedMotion) {
    try { sessionStorage.setItem('shivam_luminous_intro', '1'); } catch (_) {}
    const duration = 520;
    const start = performance.now();

    function tickLoader(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const pct = Math.round(eased * 100);

      if (loaderCounter) loaderCounter.textContent = String(pct).padStart(2, '0');
      if (loaderBeam) {
        loaderBeam.style.transform = 'translateX(-50%) scaleY(' + (0.32 + eased * 0.92).toFixed(3) + ')';
        loaderBeam.style.opacity = (0.35 + eased * 0.65).toFixed(3);
      }

      if (t < 1) {
        requestAnimationFrame(tickLoader);
      } else {
        setTimeout(finishLoader, 80);
      }
    }
    requestAnimationFrame(tickLoader);
  } else {
    if (loader) loader.style.display = 'none';
    finishLoader();
  }

  // --------------------------------------------------------------------------
  // 2. Ambient Lighting Mood Switcher (Ultraviolet / Sunset / Ocean / Light)
  // --------------------------------------------------------------------------
  function syncMoodButtons(activeMood) {
    document.querySelectorAll('[data-mood-set]').forEach(function (btn) {
      const isMatch = btn.getAttribute('data-mood-set') === activeMood;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });
  }

  const initialMood = document.documentElement.getAttribute('data-mood') || 'violet';
  syncMoodButtons(initialMood);

  document.addEventListener('click', function (e) {
    const btn = e.target.closest('[data-mood-set]');
    if (!btn) return;
    const mood = btn.getAttribute('data-mood-set') || 'violet';
    if (mood === 'violet') {
      document.documentElement.removeAttribute('data-mood');
    } else {
      document.documentElement.setAttribute('data-mood', mood);
    }
    document.documentElement.style.colorScheme = mood === 'light' ? 'light' : 'dark';
    syncMoodButtons(mood);
    try { localStorage.setItem('shivam_mood', mood); } catch (_) {}
  });

  // --------------------------------------------------------------------------
  // 3. Sticky Glass Nav & Fullscreen Obsidian-Aura Menu Curtain
  // --------------------------------------------------------------------------
  const stickyNav = document.getElementById('svStickyNav');
  const menuOverlay = document.getElementById('svMenuOverlay');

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
    if (menuOverlay && menuOverlay.classList.contains('is-open') && e.target.closest('.sv-menu-link a, [data-vimeo-id]')) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menuOverlay && menuOverlay.classList.contains('is-open')) {
      setMenuOpen(false);
    }
  });

  // --------------------------------------------------------------------------
  // 4. Lenis-Style Smooth Inertia Scroll + Reference-Style Scroll Choreography
  // --------------------------------------------------------------------------
  const showcaseOuter = document.getElementById('svShowcaseOuter');
  const showcaseTrack = document.getElementById('svShowcaseTrack');
  const standoutSec = document.getElementById('svStandout');
  const standoutText = document.getElementById('svStandoutText');
  const scrubQuote = document.getElementById('svScrubQuote');
  const scrubWords = scrubQuote ? Array.from(scrubQuote.querySelectorAll('.sv-scrub-word')) : [];
  const reelStage = document.querySelector('.sv-reel-frame');
  const footerWordmark = document.querySelector('.sv-footer-wordmark');

  // 4a. Auto-wrap Homepage Manifesto words for word-by-word scroll illumination
  const manifestoEl = document.querySelector('.sv-manifesto-statement');
  let manifestoWords = [];
  if (manifestoEl && !prefersReducedMotion) {
    const walker = document.createTreeWalker(manifestoEl, NodeFilter.SHOW_TEXT, null);
    const textNodes = [];
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue && node.nodeValue.trim().length > 0) {
        textNodes.push(node);
      }
    }
    textNodes.forEach(function (tn) {
      const frag = document.createDocumentFragment();
      tn.nodeValue.split(/(\s+)/).forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
        } else {
          const span = document.createElement('span');
          span.className = 'sv-manifesto-word';
          span.textContent = part;
          frag.appendChild(span);
          manifestoWords.push(span);
        }
      });
      tn.parentNode.replaceChild(frag, tn);
    });
  }

  // 4b. Inject Live Horizontal Showcase Progress HUD (01 / 06 + Glowing Bar)
  let showcaseBarFill = null;
  let showcaseIndexEl = null;
  let panelCards = [];
  if (showcaseOuter && showcaseTrack) {
    panelCards = Array.from(showcaseTrack.querySelectorAll('.sv-panel-card'));
    const stickyBox = showcaseOuter.querySelector('.sv-showcase-sticky');
    if (stickyBox && !stickyBox.querySelector('.sv-showcase-hud')) {
      stickyBox.insertAdjacentHTML(
        'beforeend',
        '<div class="sv-showcase-hud" aria-hidden="true">' +
          '<span id="svShowcaseIdx">01 / 0' + showcaseTrack.children.length + '</span>' +
          '<div class="sv-showcase-bar"><div class="sv-showcase-bar-fill" id="svShowcaseBarFill"></div></div>' +
        '</div>'
      );
      showcaseBarFill = document.getElementById('svShowcaseBarFill');
      showcaseIndexEl = document.getElementById('svShowcaseIdx');
    }
  }

  // 4c. Auto-wrap Giant Section Headings for Masked Clip-Up Reveal
  if (!prefersReducedMotion) {
    document.querySelectorAll('.sv-giant-h2, .sv-faq-heading').forEach(function (h) {
      const lines = h.innerHTML.split(/<br\s*\/?>/i);
      h.innerHTML = lines
        .map(function (line, i) {
          return '<span class="sv-mask-wrap"><span class="sv-mask-inner" style="transition-delay:' + (i * 0.09).toFixed(2) + 's">' + line + '</span></span>';
        })
        .join('<br>');
    });
  }

  // 4d. Silky Smooth Inertia Wheel Scrolling (Desktop)
  let targetScrollY = window.scrollY || window.pageYOffset;
  let currentScrollY = targetScrollY;
  let isSmoothActive = false;

  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  if (!prefersReducedMotion && !isTouchDevice) {
    document.documentElement.classList.add('has-smooth-scroll');
    window.addEventListener('wheel', function (e) {
      // Allow native scroll inside open modals, menu overlay, or ctrl+zoom
      if (e.ctrlKey || document.querySelector('dialog[open]') || (menuOverlay && menuOverlay.classList.contains('is-open'))) {
        return;
      }
      e.preventDefault();
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      if (!isSmoothActive) {
        currentScrollY = window.scrollY || window.pageYOffset;
        targetScrollY = currentScrollY;
      }
      targetScrollY = Math.max(0, Math.min(maxScroll, targetScrollY + e.deltaY * 0.92));
      isSmoothActive = true;
    }, { passive: false });

    // Sync if user drags scrollbar or uses keyboard/anchor jump
    window.addEventListener('scroll', function () {
      if (!isSmoothActive) {
        currentScrollY = window.scrollY || window.pageYOffset;
        targetScrollY = currentScrollY;
      }
    }, { passive: true });
  }

  // Smooth lerped animation states
  let lerpedShowcase = 0;
  let lerpedStandout = 0;
  let lerpedReel = 0.94;
  let lerpedFooterY = 36;

  function tickChoreography() {
    const vh = window.innerHeight;
    const vw = window.innerWidth;

    // Apply smooth inertia wheel scroll
    if (isSmoothActive) {
      currentScrollY += (targetScrollY - currentScrollY) * 0.095;
      if (Math.abs(targetScrollY - currentScrollY) < 0.45) {
        currentScrollY = targetScrollY;
        isSmoothActive = false;
      }
      window.scrollTo(0, currentScrollY);
    }

    const scrollY = window.scrollY || window.pageYOffset;

    if (stickyNav) {
      stickyNav.classList.toggle('is-visible', scrollY > 180);
    }

    if (!prefersReducedMotion) {
      // 1. Hero Showreel Stage Scroll-Expand (0.93 -> 1.0)
      if (reelStage) {
        const rr = reelStage.getBoundingClientRect();
        const prog = Math.max(0, Math.min(1, (vh * 0.92 - rr.top) / (vh * 0.65)));
        const targetScale = 0.93 + prog * 0.07;
        lerpedReel += (targetScale - lerpedReel) * 0.12;
        reelStage.style.setProperty('--reel-scale', lerpedReel.toFixed(4));
      }

      // 2. Homepage Manifesto Word-by-Word Illumination
      if (manifestoEl && manifestoWords.length > 0) {
        const mr = manifestoEl.getBoundingClientRect();
        const startY = vh * 0.86;
        const endY = vh * 0.28;
        const mProg = Math.max(0, Math.min(1, (startY - mr.top) / (startY - endY + mr.height * 0.45)));
        const lit = Math.round(mProg * manifestoWords.length);
        for (let i = 0; i < manifestoWords.length; i++) {
          manifestoWords[i].classList.toggle('is-lit', i < lit);
        }
      }

      // 3. Lerped Desktop Horizontal Project Showcase + Active Panel Scale + HUD
      if (showcaseOuter && showcaseTrack) {
        if (vw >= 1024) {
          const rect = showcaseOuter.getBoundingClientRect();
          const scrollable = rect.height - vh;
          if (scrollable > 0) {
            const targetP = Math.max(0, Math.min(1, -rect.top / scrollable));
            lerpedShowcase += (targetP - lerpedShowcase) * 0.11;
            const maxShift = Math.max(0, showcaseTrack.scrollWidth - vw);
            showcaseTrack.style.transform = 'translate3d(' + (-lerpedShowcase * maxShift).toFixed(1) + 'px, 0, 0)';

            if (showcaseBarFill) {
              showcaseBarFill.style.transform = 'scaleX(' + Math.max(0.03, lerpedShowcase).toFixed(4) + ')';
            }
            if (showcaseIndexEl) {
              const totalP = showcaseTrack.children.length;
              const idx = Math.min(totalP, Math.max(1, Math.round(lerpedShowcase * (totalP - 1)) + 1));
              showcaseIndexEl.textContent = '0' + idx + ' / 0' + totalP;
            }
            for (let i = 0; i < panelCards.length; i++) {
              const pr = panelCards[i].getBoundingClientRect();
              const centerDist = Math.abs((pr.left + pr.width * 0.5) - vw * 0.5) / vw;
              const scale = Math.max(0.93, 1 - centerDist * 0.09);
              panelCards[i].style.setProperty('--panel-scale', scale.toFixed(4));
            }
          }
        } else {
          showcaseTrack.style.transform = '';
        }
      }

      // 4. Lerped Horizontal Statement Glide (Desktop / Tablet Only)
      if (standoutSec && standoutText) {
        if (vw >= 768) {
          const rect = standoutSec.getBoundingClientRect();
          const total = vh + rect.height;
          const clamped = Math.max(0, Math.min(1, (vh - rect.top) / total));
          lerpedStandout += (clamped - lerpedStandout) * 0.1;
          const maxGlide = Math.max(240, standoutText.scrollWidth - vw * 0.65);
          const x = (0.24 - lerpedStandout * 0.9) * maxGlide;
          standoutText.style.transform = 'translate3d(' + x.toFixed(1) + 'px, 0, 0)';
        } else {
          standoutText.style.transform = '';
        }
      }

      // 5. /about Word-by-Word Scroll Quote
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

      // 6. Monumental Footer Wordmark Parallax Rise
      if (footerWordmark) {
        const fr = footerWordmark.getBoundingClientRect();
        const fProg = Math.max(0, Math.min(1, (vh - fr.top) / (vh * 0.7)));
        const targetY = (1 - fProg) * 44;
        lerpedFooterY += (targetY - lerpedFooterY) * 0.1;
        footerWordmark.style.setProperty('--footer-y', lerpedFooterY.toFixed(1) + 'px');
      }
    }

    requestAnimationFrame(tickChoreography);
  }

  requestAnimationFrame(tickChoreography);

  // --------------------------------------------------------------------------
  // 5. Marquee Pause / Play Control
  // --------------------------------------------------------------------------
  document.addEventListener('click', function (e) {
    const pauseBtn = e.target.closest('[data-marquee-toggle]');
    if (!pauseBtn) return;
    const sec = pauseBtn.closest('.sv-marquee-sec');
    if (!sec) return;
    const paused = sec.classList.toggle('is-paused');
    pauseBtn.textContent = paused ? 'Play Motion' : 'Pause Motion';
  });

  // --------------------------------------------------------------------------
  // 6. Asymmetric 20-Col /work Portfolio Renderer & Filter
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
    const visibleItems = Array.from(portfolioGrid.querySelectorAll('.sv-work-item:not(.hidden)'));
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
          '<article class="sv-work-item ' + spanClass + '" data-category="' + escapeAttr(cat) + '" data-reveal>' +
            '<div class="sv-work-card">' +
              '<div class="sv-work-video">' +
                '<iframe src="https://player.vimeo.com/video/' + vid + '?title=0&byline=0&portrait=0&dnt=1" loading="lazy" allow="fullscreen; picture-in-picture" allowfullscreen title="' + escapeAttr(title) + ' — Shivam Yadav"></iframe>' +
              '</div>' +
              '<div class="sv-work-info">' +
                '<div>' +
                  '<h3>' + escapeAttr(title) + '</h3>' +
                  '<p>' + escapeAttr(label) + ' · Shivam Yadav</p>' +
                '</div>' +
                '<button type="button" class="sv-work-launch" data-vimeo-id="' + vid + '" data-video-title="' + escapeAttr(title) + '" data-video-cat="' + escapeAttr(label) + '" aria-label="Open ' + escapeAttr(title) + ' in Cinema Theater">' +
                  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>' +
                '</button>' +
              '</div>' +
            '</div>' +
          '</article>'
        );
      })
      .join('');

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

  document.addEventListener('click', function (e) {
    const filterBtn = e.target.closest('[data-filter]');
    if (!filterBtn || !portfolioGrid) return;
    const filter = filterBtn.getAttribute('data-filter');

    document.querySelectorAll('[data-filter]').forEach(function (b) {
      const active = b === filterBtn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    portfolioGrid.querySelectorAll('.sv-work-item').forEach(function (card) {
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
    let cardRgb = '124, 58, 255';
    if (catLower.includes('fizmaa')) cardRgb = '219, 39, 119';
    else if (catLower.includes('ripple')) cardRgb = '37, 99, 235';
    else if (catLower.includes('motion')) cardRgb = '234, 88, 12';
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
      videoModal.addEventListener('pointerdown', function (e) { pressedOutside = isOutside(e, videoModal); });
      videoModal.addEventListener('pointerup', function (e) { if (pressedOutside && isOutside(e, videoModal)) videoModal.close(); });
    }
  }

  document.addEventListener('click', function (e) {
    const trigger = e.target.closest('[data-vimeo-id]');
    if (!trigger || e.target.tagName === 'IFRAME') return;
    e.preventDefault();
    window.openVideoModal(
      trigger.getAttribute('data-vimeo-id'),
      trigger.getAttribute('data-video-title'),
      trigger.getAttribute('data-video-cat')
    );
  });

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
          const target = entry.target;
          target.classList.add('is-visible');
          setTimeout(function () { target.classList.add('is-settled'); }, 1050);
          io.unobserve(target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
      el.classList.add('is-settled');
    });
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

  // --------------------------------------------------------------------------
  // 10. Curved Liquid Wave-Fill SVG Injection for Every .sv-aura-btn
  // --------------------------------------------------------------------------
  document.querySelectorAll('.sv-aura-btn').forEach(function (btn) {
    if (btn.querySelector('.sv-wave-svg')) return;
    btn.insertAdjacentHTML(
      'afterbegin',
      '<svg class="sv-wave-svg" viewBox="0 0 200 120" preserveAspectRatio="none" aria-hidden="true">' +
        '<path d="M0 32C48 6 96 54 148 24C172 10 188 16 200 28V120H0V32Z"/>' +
      '</svg>'
    );
  });

  // --------------------------------------------------------------------------
  // 11. Site-Wide Custom Magnetic Luminous Cursor (Desktop Fine-Pointer Only)
  // --------------------------------------------------------------------------
  const hasFinePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (hasFinePointer && !isTouchDevice) {
    document.documentElement.classList.add('has-custom-cursor');

    const dotEl = document.createElement('div');
    dotEl.className = 'sv-cursor-dot';
    dotEl.setAttribute('aria-hidden', 'true');

    const ringEl = document.createElement('div');
    ringEl.className = 'sv-cursor-ring';
    ringEl.setAttribute('aria-hidden', 'true');

    document.body.appendChild(dotEl);
    document.body.appendChild(ringEl);

    let mx = -100, my = -100;
    let rx = -100, ry = -100;
    let cursorVisible = false;

    function setCursorVisibility(show) {
      if (cursorVisible === show) return;
      cursorVisible = show;
      dotEl.classList.toggle('is-visible', show);
      ringEl.classList.toggle('is-visible', show);
    }

    function updateCursorState(target) {
      if (!target || !target.closest) return;
      if (target.tagName === 'IFRAME' || target.closest('input, textarea, select')) {
        setCursorVisibility(false);
        return;
      }
      setCursorVisibility(true);

      const clientCard = target.closest('.sv-client-card');
      const videoCard = target.closest('.sv-reel-frame, .sv-panel-card, .sv-work-item');
      const interactive = target.closest('a, button, summary, [role="button"]');

      if (clientCard) {
        ringEl.textContent = 'View Reels';
        ringEl.classList.add('is-label');
        ringEl.classList.remove('is-hover');
        dotEl.classList.add('is-label');
        dotEl.classList.remove('is-hover');
      } else if (videoCard) {
        ringEl.textContent = '▶ Play';
        ringEl.classList.add('is-label');
        ringEl.classList.remove('is-hover');
        dotEl.classList.add('is-label');
        dotEl.classList.remove('is-hover');
      } else if (interactive) {
        ringEl.textContent = '';
        ringEl.classList.remove('is-label');
        ringEl.classList.add('is-hover');
        dotEl.classList.remove('is-label');
        dotEl.classList.add('is-hover');
      } else {
        ringEl.textContent = '';
        ringEl.classList.remove('is-label', 'is-hover');
        dotEl.classList.remove('is-label', 'is-hover');
      }
    }

    window.addEventListener('pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      mx = e.clientX;
      my = e.clientY;
      if (!cursorVisible) {
        rx = mx;
        ry = my;
      }
      dotEl.style.transform = 'translate3d(' + mx + 'px, ' + my + 'px, 0)';
      updateCursorState(e.target);
    }, { passive: true });

    window.addEventListener('pointerdown', function () {
      ringEl.classList.add('is-down');
    }, { passive: true });

    window.addEventListener('pointerup', function () {
      ringEl.classList.remove('is-down');
    }, { passive: true });

    document.addEventListener('mouseleave', function () {
      setCursorVisibility(false);
    });

    function tickCursor() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ringEl.style.transform = 'translate3d(' + rx.toFixed(1) + 'px, ' + ry.toFixed(1) + 'px, 0)';
      requestAnimationFrame(tickCursor);
    }
    requestAnimationFrame(tickCursor);
  }

  // --------------------------------------------------------------------------
  // 12. Magnetic Pointer Spotlight & Subtle 3D Tilt on Aura / Client Cards
  // --------------------------------------------------------------------------
  function bindInteractiveTilt(rootEl) {
    if (prefersReducedMotion || isTouchDevice) return;
    (rootEl || document).querySelectorAll('.sv-aura-card, .sv-client-card').forEach(function (card) {
      if (card.dataset.tiltBound === '1') return;
      card.dataset.tiltBound = '1';

      card.addEventListener('pointermove', function (e) {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (y * 100).toFixed(1) + '%');
        card.style.setProperty('--rx', ((0.5 - y) * 6).toFixed(2) + 'deg');
        card.style.setProperty('--ry', ((x - 0.5) * 6).toFixed(2) + 'deg');
      }, { passive: true });

      card.addEventListener('pointerleave', function () {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  bindInteractiveTilt(document);

  // --------------------------------------------------------------------------
  // 13. Client / Creator Profiles Grid & Interactive Work Showcase Modal
  // --------------------------------------------------------------------------
  const clientGrid = document.getElementById('clientProfilesGrid');
  const profileModal = document.getElementById('clientProfileModal');

  function extractInstagramCode(url) {
    if (!url) return '';
    const match = String(url).match(/instagram\.com\/(?:reel|p|tv)\/([A-Za-z0-9_-]+)/i);
    return match ? match[1] : '';
  }

  function getVideosForClient(profile) {
    const items = [];
    if (Array.isArray(profile.reels) && profile.reels.length > 0) {
      profile.reels.forEach(function (r) {
        const code = extractInstagramCode(r.url);
        if (code) {
          items.push({
            type: 'instagram',
            code: code,
            url: r.url,
            views: r.views || '',
            title: r.title || profile.name
          });
        }
      });
    }
    const all = Array.isArray(window.PORTFOLIO_VIDEOS) ? window.PORTFOLIO_VIDEOS : [];
    if (Array.isArray(profile.videoIds) && profile.videoIds.length > 0) {
      profile.videoIds.forEach(function (id) {
        const cid = cleanVimeoId(id);
        const found = all.find(function (v) { return cleanVimeoId(v.id) === cid; }) || { id: cid, title: profile.name, label: profile.role };
        items.push({ type: 'vimeo', id: cid, title: found.title, label: found.label });
      });
    } else if (profile.category) {
      all.filter(function (v) { return v.category === profile.category; }).forEach(function (v) {
        items.push({ type: 'vimeo', id: cleanVimeoId(v.id), title: v.title, label: v.label });
      });
    }
    return items;
  }

  const accentRgbMap = {
    violet: '124, 58, 255',
    orange: '234, 88, 12',
    rose: '219, 39, 119',
    cobalt: '37, 99, 235'
  };

  function openClientProfile(profileId) {
    if (!profileModal || !Array.isArray(window.CLIENT_PROFILES)) return;
    const profile = window.CLIENT_PROFILES.find(function (p) { return p.id === profileId; });
    if (!profile) return;

    const vids = getVideosForClient(profile);
    const isReelsOnly = vids.length > 0 && vids.every(function (v) { return v.type === 'instagram'; });
    const rgb = accentRgbMap[profile.accent] || '124, 58, 255';
    profileModal.style.setProperty('--card-rgb', rgb);

    const avatarHtml = profile.avatar
      ? '<img src="' + escapeAttr(profile.avatar) + '" alt="' + escapeAttr(profile.name) + '">'
      : escapeAttr(profile.initials || profile.name.slice(0, 2).toUpperCase());

    const headEl = document.getElementById('clientModalHeader');
    const bodyEl = document.getElementById('clientModalBody');
    const unitLabel = isReelsOnly ? (vids.length === 1 ? 'Reel' : 'Reels') : 'Videos';
    const viewsSuffix = profile.totalViews ? ' · ' + escapeAttr(profile.totalViews) + ' Views' : '';

    if (headEl) {
      headEl.innerHTML =
        '<div class="sv-client-id">' +
          '<div class="sv-client-avatar" style="--card-c1:' + rgb + ';--card-c2:232,121,249;">' + avatarHtml + '</div>' +
          '<div>' +
            '<h2 style="font-size:clamp(20px,2.2vw,28px);font-weight:600;letter-spacing:-0.025em;">' + escapeAttr(profile.name) + '</h2>' +
            '<p style="font-size:13.5px;color:rgba(255,255,255,0.72);margin-top:2px;">' + escapeAttr(profile.role) + ' · ' + vids.length + ' ' + unitLabel + viewsSuffix + ' (' + escapeAttr(profile.year || '2026') + ')</p>' +
          '</div>' +
        '</div>';
    }

    if (bodyEl) {
      const tagsHtml = (profile.services || [])
        .map(function (s) { return '<span>' + escapeAttr(s) + '</span>'; })
        .join('');

      const vidsHtml = vids
        .map(function (v) {
          if (v.type === 'instagram') {
            const viewsBadge = v.views
              ? '<span class="sv-reel-views-badge">' + escapeAttr(v.views) + ' Views</span>'
              : '';
            return (
              '<div class="sv-profile-vid-card sv-profile-vid-card--reel">' +
                '<div class="sv-profile-vid-top">' +
                  '<span class="sv-profile-vid-title">' + escapeAttr(v.title) + '</span>' +
                  viewsBadge +
                '</div>' +
                '<div class="sv-profile-vid-frame sv-profile-vid-frame--reel">' +
                  '<iframe src="https://www.instagram.com/reel/' + escapeAttr(v.code) + '/embed/" loading="lazy" allowtransparency="true" allowfullscreen="true" scrolling="no" title="' + escapeAttr(v.title) + ' — ' + escapeAttr(profile.name) + '"></iframe>' +
                '</div>' +
                '<div class="sv-profile-vid-meta">' +
                  '<span></span>' +
                  '<a class="modal-footer-cta" href="' + escapeAttr(v.url) + '" target="_blank" rel="noopener noreferrer">Open Reel ↗</a>' +
                '</div>' +
              '</div>'
            );
          }

          const vid = cleanVimeoId(v.id);
          const vTitle = v.title || profile.name;
          const vLabel = v.label || profile.name;
          return (
            '<div class="sv-profile-vid-card">' +
              '<div class="sv-profile-vid-frame">' +
                '<iframe src="https://player.vimeo.com/video/' + vid + '?title=0&byline=0&portrait=0&dnt=1" loading="lazy" allow="fullscreen; picture-in-picture" allowfullscreen title="' + escapeAttr(vTitle) + ' — ' + escapeAttr(profile.name) + '"></iframe>' +
              '</div>' +
              '<div class="sv-profile-vid-meta">' +
                '<span>' + escapeAttr(vTitle) + '</span>' +
                '<button type="button" class="modal-footer-cta" data-vimeo-id="' + vid + '" data-video-title="' + escapeAttr(vTitle + ' — ' + profile.name) + '" data-video-cat="' + escapeAttr(vLabel) + '">Theater ↗</button>' +
              '</div>' +
            '</div>'
          );
        })
        .join('');

      bodyEl.innerHTML =
        '<div class="sv-profile-videos' + (isReelsOnly ? ' sv-profile-videos--reels' : '') + '">' + vidsHtml + '</div>';
    }

    profileModal.showModal();
  }

  if (profileModal) {
    profileModal.addEventListener('close', function () {
      const bodyEl = document.getElementById('clientModalBody');
      if (bodyEl) bodyEl.innerHTML = '';
    });
  }

  if (clientGrid && Array.isArray(window.CLIENT_PROFILES)) {
    clientGrid.innerHTML = window.CLIENT_PROFILES
      .map(function (p) {
        const vids = getVideosForClient(p);
        const isReels = Array.isArray(p.reels) && p.reels.length > 0;
        const countLabel = isReels
          ? vids.length + (vids.length === 1 ? ' Reel' : ' Reels')
          : vids.length + ' Edits';
        const viewsPill = p.totalViews
          ? '<span class="sv-client-views">' + escapeAttr(p.totalViews) + ' Views</span>'
          : '<span class="sv-client-views">' + countLabel + '</span>';
        const accentClass = 'sv-client-card--' + (p.accent || 'violet');
        const photoHtml = p.avatar
          ? '<img class="sv-client-photo" src="' + escapeAttr(p.avatar) + '" alt="' + escapeAttr(p.name) + '" width="1024" height="1024" loading="lazy" decoding="async">'
          : '<div class="sv-client-photo-fallback">' + escapeAttr(p.initials || p.name.slice(0, 2).toUpperCase()) + '</div>';

        return (
          '<article class="sv-client-card ' + accentClass + '" role="button" tabindex="0" data-client-id="' + escapeAttr(p.id) + '" aria-label="View work done for ' + escapeAttr(p.name) + '">' +
            photoHtml +
            '<div class="sv-client-scrim" aria-hidden="true"></div>' +
            '<div class="sv-client-top">' +
              viewsPill +
              '<span class="sv-client-arrow" aria-hidden="true">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>' +
              '</span>' +
            '</div>' +
            '<div class="sv-client-bottom">' +
              '<h3 class="sv-client-name">' + escapeAttr(p.name) + '</h3>' +
              '<div class="sv-client-meta">' +
                '<span>' + escapeAttr(countLabel) + '</span>' +
                '<span class="sv-client-dot" aria-hidden="true">·</span>' +
                '<span>' + escapeAttr(p.role.split('·')[0].trim()) + '</span>' +
              '</div>' +
            '</div>' +
          '</article>'
        );
      })
      .join('');

    bindInteractiveTilt(clientGrid);
  }

  document.addEventListener('click', function (e) {
    const clientTrigger = e.target.closest('[data-client-id]');
    if (!clientTrigger) return;
    e.preventDefault();
    openClientProfile(clientTrigger.getAttribute('data-client-id'));
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const clientTrigger = e.target.closest('[role="button"][data-client-id]');
    if (!clientTrigger) return;
    e.preventDefault();
    openClientProfile(clientTrigger.getAttribute('data-client-id'));
  });

  // --------------------------------------------------------------------------
  // 14. Lazy Vimeo Iframe Hydration (Zero Third-Party Blocking on Initial Load)
  // --------------------------------------------------------------------------
  const heroIframe = document.querySelector('iframe[data-lazy-hero][data-src]');
  if (heroIframe) {
    let heroLoaded = false;
    function hydrateHeroIframe() {
      if (heroLoaded) return;
      heroLoaded = true;
      heroIframe.src = heroIframe.getAttribute('data-src');
      heroIframe.removeAttribute('data-src');
    }
    ['pointerdown', 'scroll', 'keydown'].forEach(function (evt) {
      window.addEventListener(evt, hydrateHeroIframe, { once: true, passive: true });
    });
    window.addEventListener('load', function () {
      setTimeout(hydrateHeroIframe, 2800);
    }, { once: true });
  }

  const lazyIframes = Array.from(document.querySelectorAll('iframe[data-src]:not([data-lazy-hero])'));
  if (lazyIframes.length > 0) {
    if ('IntersectionObserver' in window) {
      const iframeIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const src = el.getAttribute('data-src');
          if (src) {
            el.src = src;
            el.removeAttribute('data-src');
          }
          iframeIO.unobserve(el);
        });
      }, { rootMargin: '320px 0px' });
      lazyIframes.forEach(function (el) { iframeIO.observe(el); });
    } else {
      lazyIframes.forEach(function (el) {
        el.src = el.getAttribute('data-src');
        el.removeAttribute('data-src');
      });
    }
  }
})();

