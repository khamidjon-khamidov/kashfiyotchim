/* ==========================================================================
   Kashfiyotchim Klubi — Lean Flagship Landing App (kashfiyotchim.uz)
   1. Zero-Flicker Automatic 2-Day Discount Engine (UTC+5 Tashkent)
   2. Click-Time Telegram CTA Sync Guard
   3. Compact «May · Asalari» Unit Study Pill Strip
   4. Cinema Video Cards + Modal & Zoomable 2027 Poster Lightbox
   5. 17 Clean Scannable Mother Testimonials (3 featured + expand 14)
   6. Smart Mobile Sticky Bar, Scroll-Spy & Single-Open FAQ
   ========================================================================== */
(function () {
  'use strict';

  const NBSP = '\u00A0';
  const fmt = (str) => String(str).replace(/ /g, NBSP);

  /* ========================================================================
     1. AUTOMATIC 2-DAY DISCOUNT ENGINE (SINGLE SOURCE OF TRUTH)
     ======================================================================== */
  const PRICING_CONFIG = {
    DISCOUNT_END_ISO: '2026-12-14T23:59:59+05:00',
    ENROLLMENT_END_ISO: '2027-01-10T23:59:59+05:00',

    PREVIEW_ACTIVE_MS: (38 * 3600 + 14 * 60) * 1000,
    PREVIEW_ENDING_MS: 10 * 1000,

    TELEGRAM_HANDLE: 'guzalmoonummuMustafo',

    PLANS: {
      yearly: {
        active: {
          amount: fmt('1 199 000'),
          price: fmt('1 199 000 so‘m'),
          original: fmt('1 500 000 so‘m'),
          save: fmt('−301 000 so‘m'),
          perMonth: 'Oyiga ' + fmt('~99 900 so‘m'),
          perDay: 'Kuniga atigi ' + fmt('~3 300 so‘m'),
          vsQuarterlySave: fmt('397 000 so‘m')
        },
        regular: {
          amount: fmt('1 500 000'),
          price: fmt('1 500 000 so‘m'),
          original: '',
          save: '',
          perMonth: 'Oyiga ' + fmt('125 000 so‘m'),
          perDay: 'Kuniga ' + fmt('~4 100 so‘m'),
          vsQuarterlySave: fmt('296 000 so‘m')
        }
      },
      quarterly: {
        active: {
          amount: fmt('399 000'),
          price: fmt('399 000 so‘m'),
          original: fmt('449 000 so‘m'),
          save: fmt('−50 000 so‘m'),
          perMonth: 'Oyiga ' + fmt('133 000 so‘m'),
          perDayShort: fmt('~4 400 so‘m/kun')
        },
        regular: {
          amount: fmt('449 000'),
          price: fmt('449 000 so‘m'),
          original: '',
          save: '',
          perMonth: 'Oyiga ' + fmt('~149 700 so‘m'),
          perDayShort: fmt('~5 000 so‘m/kun')
        }
      }
    },

    TELEGRAM_MESSAGES: {
      yearly: {
        active:
          'Assalomu alaykum! Kashfiyotchim Klubi 1 yillik «Kashfiyotchim 2027» paketiga 2 kunlik chegirma bilan (1 199 000 so‘m) yozilmoqchiman.',
        expired:
          'Assalomu alaykum! Kashfiyotchim Klubi 1 yillik «Kashfiyotchim 2027» paketiga (1 500 000 so‘m) yozilmoqchiman.',
        closed:
          'Assalomu alaykum! Kashfiyotchim Klubi 1 yillik paketi uchun keyingi qabulga oldindan yozilib qo‘ymoqchiman.'
      },
      quarterly: {
        active:
          'Assalomu alaykum! Kashfiyotchim Klubi 3 oylik «Fasl paketi»ga 2 kunlik chegirma bilan (399 000 so‘m) yozilmoqchiman.',
        expired:
          'Assalomu alaykum! Kashfiyotchim Klubi 3 oylik «Fasl paketi»ga (449 000 so‘m) yozilmoqchiman.',
        closed:
          'Assalomu alaykum! Kashfiyotchim Klubi 3 oylik paketi uchun keyingi qabulga oldindan yozilib qo‘ymoqchiman.'
      },
      question: {
        active:
          'Assalomu alaykum! Kashfiyotchim Klubi 2027 va 2 kunlik chegirma haqida savolim bor edi.',
        expired:
          'Assalomu alaykum! Kashfiyotchim Klubi 2027 (12-dekabr — 10-yanvar qabuli) haqida savolim bor edi.',
        closed:
          'Assalomu alaykum! Kashfiyotchim Klubi keyingi qabuli haqida savolim bor edi.'
      }
    }
  };

  const bootNowMs = Date.now();
  const realDiscountEndMs = Date.parse(PRICING_CONFIG.DISCOUNT_END_ISO);
  const realEnrollmentEndMs = Date.parse(PRICING_CONFIG.ENROLLMENT_END_ISO);
  const previewParam = (new URLSearchParams(window.location.search).get('preview') || '').toLowerCase().trim();

  let effectiveDiscountEndMs = realDiscountEndMs;
  let effectiveEnrollmentEndMs = realEnrollmentEndMs;
  let forcedState = null;

  if (previewParam === 'expired') {
    forcedState = 'expired';
  } else if (previewParam === 'closed') {
    forcedState = 'closed';
  } else if (previewParam === 'active') {
    if (!Number.isFinite(realDiscountEndMs) || bootNowMs >= realDiscountEndMs) {
      effectiveDiscountEndMs = bootNowMs + PRICING_CONFIG.PREVIEW_ACTIVE_MS;
    }
    if (!Number.isFinite(realEnrollmentEndMs) || effectiveDiscountEndMs >= realEnrollmentEndMs) {
      effectiveEnrollmentEndMs = effectiveDiscountEndMs + 27 * 86400 * 1000;
    }
  } else if (previewParam === 'ending') {
    effectiveDiscountEndMs = bootNowMs + PRICING_CONFIG.PREVIEW_ENDING_MS;
    effectiveEnrollmentEndMs = effectiveDiscountEndMs + 27 * 86400 * 1000;
  }

  function computePromoState(nowMs) {
    if (forcedState) return forcedState;
    if (!Number.isFinite(effectiveDiscountEndMs)) return 'expired';
    if (nowMs < effectiveDiscountEndMs) return 'active';
    if (Number.isFinite(effectiveEnrollmentEndMs) && nowMs >= effectiveEnrollmentEndMs) return 'closed';
    return 'expired';
  }

  const root = document.documentElement;
  const priceSlotEls = Array.from(document.querySelectorAll('[data-price-slot]'));
  const tgCtaEls = Array.from(document.querySelectorAll('[data-tg-cta]'));
  const cdTextEls = Array.from(document.querySelectorAll('[data-countdown-text]'));
  const announcerEl = document.getElementById('promoLiveAnnouncer');
  const pad2 = (n) => (n < 10 ? '0' + n : String(n));

  function buildTelegramUrl(ctaType, state) {
    const group = PRICING_CONFIG.TELEGRAM_MESSAGES[ctaType] || PRICING_CONFIG.TELEGRAM_MESSAGES.yearly;
    const msg = group[state] || group.expired;
    return `https://t.me/${PRICING_CONFIG.TELEGRAM_HANDLE}?text=${encodeURIComponent(msg)}`;
  }

  function updatePriceSlots(state) {
    const tier = state === 'active' ? 'active' : 'regular';
    const y = PRICING_CONFIG.PLANS.yearly[tier];
    const q = PRICING_CONFIG.PLANS.quarterly[tier];
    const dict = {
      'yearly.price': y.price,
      'yearly.amount': y.amount,
      'yearly.original': y.original,
      'yearly.save': y.save,
      'yearly.perMonth': y.perMonth,
      'yearly.perDay': y.perDay,
      'yearly.vsQuarterlySave': y.vsQuarterlySave,
      'quarterly.price': q.price,
      'quarterly.amount': q.amount,
      'quarterly.original': q.original,
      'quarterly.save': q.save,
      'quarterly.perMonth': q.perMonth,
      'quarterly.perDayShort': q.perDayShort
    };
    priceSlotEls.forEach((el) => {
      const val = dict[el.dataset.priceSlot];
      if (val !== undefined && el.textContent !== val) el.textContent = val;
    });
  }

  function updateTelegramCtas(state) {
    tgCtaEls.forEach((el) => {
      const nextHref = buildTelegramUrl(el.dataset.tgCta || 'yearly', state);
      if (el.getAttribute('href') !== nextHref) el.setAttribute('href', nextHref);

      const nextLabel =
        state === 'active'
          ? el.dataset.labelActive
          : state === 'closed'
            ? el.dataset.labelClosed
            : el.dataset.labelExpired;
      if (nextLabel) {
        const target = el.querySelector('[data-cta-label]') || el;
        if (target.textContent !== nextLabel) target.textContent = nextLabel;
      }
    });
  }

  let currentPromoState = null;
  let tickTimerId = null;
  let lastRenderedSec = -1;

  function renderCountdown(remainingMs) {
    const totalSec = Math.max(0, Math.floor(remainingMs / 1000));
    if (totalSec === lastRenderedSec) return;
    lastRenderedSec = totalSec;

    const d = pad2(Math.floor(totalSec / 86400));
    const h = pad2(Math.floor((totalSec % 86400) / 3600));
    const m = pad2(Math.floor((totalSec % 3600) / 60));
    const s = pad2(totalSec % 60);
    const clock = `${d}:${h}:${m}:${s}`;

    cdTextEls.forEach((el) => {
      if (el.textContent !== clock) el.textContent = clock;
    });
  }

  function stopTicker() {
    if (tickTimerId !== null) {
      clearTimeout(tickTimerId);
      tickTimerId = null;
    }
  }

  function syncPromoDom(announceTransition) {
    const nowMs = Date.now();
    const nextState = computePromoState(nowMs);
    const prevState = currentPromoState;

    if (nextState !== prevState) {
      currentPromoState = nextState;
      root.dataset.promoState = nextState;
      updatePriceSlots(nextState);
      updateTelegramCtas(nextState);

      if (announceTransition && prevState === 'active' && nextState === 'expired' && announcerEl) {
        announcerEl.textContent = '2 kunlik chegirma yakunlandi. Asosiy narxlar ko‘rsatilmoqda.';
      }
    }

    if (nextState === 'active') {
      const remainingMs = Math.max(0, effectiveDiscountEndMs - nowMs);
      renderCountdown(remainingMs);
      stopTicker();
      if (remainingMs <= 0) {
        syncPromoDom(true);
      } else {
        tickTimerId = setTimeout(() => syncPromoDom(true), (remainingMs % 1000 || 1000) + 15);
      }
    } else {
      stopTicker();
    }
  }

  // Click-time re-sync guard so throttled mobile tabs never open Telegram with an expired discount
  document.addEventListener('click', (e) => {
    const cta = e.target.closest('[data-tg-cta]');
    if (!cta) return;
    syncPromoDom(false);
    cta.setAttribute('href', buildTelegramUrl(cta.dataset.tgCta || 'yearly', computePromoState(Date.now())));
  });

  const handleWakeup = () => {
    if (document.visibilityState !== 'hidden') syncPromoDom(true);
  };
  document.addEventListener('visibilitychange', handleWakeup);
  window.addEventListener('focus', handleWakeup);
  window.addEventListener('pageshow', handleWakeup);

  syncPromoDom(false);
  if (window.__kkHydrateFailSafe) clearTimeout(window.__kkHydrateFailSafe);
  root.classList.remove('promo-hydrating');

  window.KKPricing = {
    getState: () => currentPromoState,
    getConfig: () => PRICING_CONFIG,
    refresh: () => syncPromoDom(true)
  };

  /* ========================================================================
     2. COMPACT «MAY · ASALARI» UNIT STUDY PILL STRIP
     ======================================================================== */
  const UNIT_EXAMPLES = {
    science:
      '<strong>Changlatish tajribasi:</strong> sariq kukun va paxta tayoqcha bilan guldan gulga chang ko‘chirish orqali tabiat qonunini qo‘l bilan tushunadi.',
    math:
      '<strong>Oltiburchak va sanash:</strong> asalari uyasining 6 burchagini sanaydi, kataklarga 1 dan 6 gacha rangli shariklar joylaydi.',
    lang:
      '<strong>Til va ertak:</strong> «asal», «gul», «vizz» tovushlari bilan nutq mashqi qiladi va mavzuli ertak tinglab hikoya tuzadi.',
    art:
      '<strong>Ijodiy motorika:</strong> sariq barmoq izidan quvnoq asalarilar chizadi, qog‘ozdan qanotchalar yopishtiradi.',
    life:
      '<strong>Amaliy hayot:</strong> o‘z qo‘li bilan iliq choyga bir qoshiq asal solib, oila dasturxonini bezatishda qatnashadi.',
    values:
      '<strong>Axloqiy qadriyat:</strong> mehnatsevarlik va hamjihatlik — «birga ishlagan oila hamma ishni uddalaydi» sabog‘i.'
  };

  const unitPills = Array.from(document.querySelectorAll('[data-unit-lens]'));
  const unitReadout = document.getElementById('unitReadout');

  unitPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const key = pill.dataset.unitLens;
      if (!UNIT_EXAMPLES[key]) return;
      unitPills.forEach((p) => {
        const on = p === pill;
        p.classList.toggle('is-active', on);
        p.setAttribute('aria-selected', String(on));
      });
      if (unitReadout) unitReadout.innerHTML = UNIT_EXAMPLES[key];
    });
  });

  /* ========================================================================
     3. RENDER 3 VIDEO CARDS + 17 CLEAN MOTHER REVIEWS (3 FEATURED DEFAULT)
     ======================================================================== */
  const escHtml = (str) =>
    String(str).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const videoGrid = document.getElementById('videoGrid');
  const videos = window.KK_VIDEOS || [];
  if (videoGrid && videos.length) {
    videoGrid.innerHTML = videos
      .map(
        (v) => `
      <button type="button" class="video-card" data-open-video="${escHtml(v.id)}">
        <div class="video-card__thumb">
          <img src="${escHtml(v.poster)}" alt="${escHtml(v.title)}" style="object-position:${escHtml(v.objPos || 'center')}" loading="lazy" />
          <span class="video-card__badge">${escHtml(v.badge)}</span>
          <span class="video-card__play" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.12-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" />
            </svg>
          </span>
        </div>
        <div class="video-card__body">
          <h4>${escHtml(v.title)}</h4>
          <p>${escHtml(v.caption)}</p>
        </div>
      </button>`
      )
      .join('');
  }

  const filterWrap = document.getElementById('testimonialFilters');
  const reviewsGrid = document.getElementById('testimonialsGrid');
  const moreWrap = document.getElementById('reviewsMoreWrap');
  const moreBtn = document.getElementById('showMoreReviews');
  const tabs = window.KK_TESTIMONIAL_TABS || [];
  const allReviews = window.KK_TESTIMONIALS || [];
  let activeCategory = 'all';
  let expandedAll = false;

  if (filterWrap && tabs.length) {
    filterWrap.innerHTML = tabs
      .map(
        (t, idx) => `
      <button type="button" class="filter-tab${idx === 0 ? ' is-active' : ''}" role="tab" aria-selected="${idx === 0}" data-rev-cat="${escHtml(t.key)}">
        ${escHtml(t.label)} (${t.count})
      </button>`
      )
      .join('');
  }

  function renderReviews() {
    if (!reviewsGrid) return;
    const filtered = activeCategory === 'all' ? allReviews : allReviews.filter((r) => r.category === activeCategory);
    const isCollapsed = activeCategory === 'all' && !expandedAll;
    const list = isCollapsed ? filtered.slice(0, 3) : filtered;
    reviewsGrid.dataset.expanded = String(!isCollapsed);

    reviewsGrid.innerHTML = list
      .map(
        (r) => `
      <article class="review-card">
        <span class="review-card__tag">${escHtml(r.tag)}</span>
        <h4 class="review-card__hl">${escHtml(r.highlight)}</h4>
        <p class="review-card__quote" data-full="false">${escHtml(r.excerpt)}</p>
        <button type="button" class="review-card__toggle" data-toggle-quote="${r.id}">To‘liq o‘qish</button>
        <footer class="review-card__foot">
          <span class="review-avatar" style="background:${escHtml(r.avatarBg)}" aria-hidden="true">${escHtml(r.initials)}</span>
          <div>
            <strong>${escHtml(r.author)}</strong>
            <small>${escHtml(r.detail)}</small>
          </div>
        </footer>
      </article>`
      )
      .join('');

    if (moreWrap && moreBtn) {
      if (activeCategory !== 'all') {
        moreWrap.hidden = true;
      } else {
        moreWrap.hidden = false;
        const remaining = filtered.length - 3;
        moreBtn.textContent = expandedAll
          ? 'Qisqartirish (3 tasini ko‘rsatish)'
          : `Yana ${remaining} ta onaning fikrini ko‘rish`;
      }
    }
  }

  if (filterWrap) {
    filterWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-rev-cat]');
      if (!btn) return;
      activeCategory = btn.dataset.revCat;
      expandedAll = false;
      filterWrap.querySelectorAll('.filter-tab').forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      renderReviews();
    });
  }

  if (moreBtn) {
    moreBtn.addEventListener('click', () => {
      expandedAll = !expandedAll;
      renderReviews();
    });
  }

  if (reviewsGrid) {
    reviewsGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-toggle-quote]');
      if (!btn) return;
      const item = allReviews.find((r) => r.id === Number(btn.dataset.toggleQuote));
      const p = btn.closest('.review-card')?.querySelector('.review-card__quote');
      if (!item || !p) return;
      const isFull = p.dataset.full === 'true';
      p.textContent = isFull ? item.excerpt : `«${item.quote}»`;
      p.dataset.full = String(!isFull);
      btn.textContent = isFull ? 'To‘liq o‘qish' : 'Qisqartirish';
    });
  }

  renderReviews();

  /* ========================================================================
     4. MODALS: CINEMA VIDEO + ZOOMABLE POSTER / PHOTO LIGHTBOX
     ======================================================================== */
  const videoModal = document.getElementById('videoModal');
  const videoModalTitle = document.getElementById('videoModalTitle');
  const videoModalPlayer = document.getElementById('videoModalPlayer');
  const videoModalQuote = document.getElementById('videoModalQuote');

  const photoModal = document.getElementById('photoModal');
  const photoModalTitle = document.getElementById('photoModalTitle');
  const photoModalImg = document.getElementById('photoModalImg');
  const photoModalCaption = document.getElementById('photoModalCaption');
  const posterZoomTools = document.getElementById('posterZoomTools');
  const photoScrollWrap = document.getElementById('photoScrollWrap');
  const zoomInBtn = document.getElementById('zoomIn');
  const zoomOutBtn = document.getElementById('zoomOut');
  const zoomLevelEl = document.getElementById('zoomLevel');
  const openPosterBtn = document.getElementById('openPosterBtn');

  let anyModalOpen = false;
  let currentZoom = 100;

  function applyPosterZoom(pct) {
    currentZoom = Math.max(100, Math.min(240, pct));
    if (zoomLevelEl) zoomLevelEl.textContent = `${currentZoom}%`;
    if (photoScrollWrap && photoModalImg) {
      const zoomed = currentZoom > 100;
      photoScrollWrap.classList.toggle('is-zoomed', zoomed);
      photoModalImg.style.width = zoomed ? `${currentZoom}%` : '';
    }
  }

  function openVideoModalById(id) {
    const v = videos.find((item) => item.id === id) || videos[0];
    if (!v || !videoModal || !videoModalPlayer) return;
    if (videoModalTitle) videoModalTitle.textContent = v.modalTitle;
    if (videoModalQuote) videoModalQuote.textContent = v.modalQuote;
    videoModalPlayer.poster = v.poster;
    videoModalPlayer.src = v.src;
    videoModal.hidden = false;
    anyModalOpen = true;
    document.body.style.overflow = 'hidden';
    syncStickyBar();
    videoModalPlayer.play().catch(() => {});
  }

  function openPhotoLightbox(src, caption, enableZoom) {
    if (!photoModal || !photoModalImg) return;
    photoModalImg.src = src;
    photoModalImg.alt = caption || 'Kashfiyotchim klubi lavhasi';
    if (photoModalTitle) {
      photoModalTitle.textContent = enableZoom ? 'Kashfiyotchim 2027 — Rasmiy dastur afishasi' : 'Klubdan jonli lavha';
    }
    if (photoModalCaption) photoModalCaption.textContent = caption || '';
    if (posterZoomTools) posterZoomTools.hidden = !enableZoom;
    applyPosterZoom(100);
    photoModal.hidden = false;
    anyModalOpen = true;
    document.body.style.overflow = 'hidden';
    syncStickyBar();
  }

  function closeAllModals() {
    if (videoModal && !videoModal.hidden) {
      videoModal.hidden = true;
      if (videoModalPlayer) {
        videoModalPlayer.pause();
        videoModalPlayer.currentTime = 0;
        videoModalPlayer.removeAttribute('src');
        videoModalPlayer.load();
      }
    }
    if (photoModal && !photoModal.hidden) {
      photoModal.hidden = true;
      applyPosterZoom(100);
    }
    anyModalOpen = false;
    document.body.style.overflow = '';
    syncStickyBar();
  }

  document.addEventListener('click', (e) => {
    const vidBtn = e.target.closest('[data-open-video]');
    if (vidBtn) {
      openVideoModalById(vidBtn.dataset.openVideo);
      return;
    }
    const imgBtn = e.target.closest('[data-lightbox-src]');
    if (imgBtn) {
      openPhotoLightbox(imgBtn.dataset.lightboxSrc, imgBtn.dataset.lightboxCaption, false);
      return;
    }
    if (e.target.closest('[data-close-modal]') || e.target === videoModal || e.target === photoModal) {
      closeAllModals();
    }
  });

  if (openPosterBtn) {
    openPosterBtn.addEventListener('click', () => {
      openPhotoLightbox(
        'assets/photos/kashfiyotchim-2027-plan.jpg',
        'Kashfiyotchim 2027 · 12 oylik Unit Study rasmiy xaritasi (1,5–6 yosh uchun 3 bosqich).',
        true
      );
    });
  }

  if (zoomInBtn) zoomInBtn.addEventListener('click', () => applyPosterZoom(currentZoom + 35));
  if (zoomOutBtn) zoomOutBtn.addEventListener('click', () => applyPosterZoom(currentZoom - 35));
  if (photoModalImg) {
    photoModalImg.addEventListener('click', () => {
      if (posterZoomTools && !posterZoomTools.hidden) {
        applyPosterZoom(currentZoom > 100 ? 100 : 175);
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      setDrawerOpen(false);
    }
  });

  /* ========================================================================
     5. HEADER SCROLL + MOBILE DRAWER + SMART STICKY BAR + SINGLE-OPEN FAQ
     ======================================================================== */
  const siteHeader = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const stickyBar = document.getElementById('stickyBar');
  let drawerOpen = false;
  const hiddenSentinels = new Set();

  function syncStickyBar() {
    if (!stickyBar) return;
    stickyBar.dataset.hidden = String(hiddenSentinels.size > 0 || anyModalOpen || drawerOpen);
  }

  function setDrawerOpen(open) {
    drawerOpen = open;
    if (mobileDrawer) mobileDrawer.hidden = !open;
    if (menuToggle) menuToggle.setAttribute('aria-expanded', String(open));
    syncStickyBar();
  }

  if (menuToggle) menuToggle.addEventListener('click', () => setDrawerOpen(!drawerOpen));
  document.querySelectorAll('[data-drawer-link]').forEach((a) => a.addEventListener('click', () => setDrawerOpen(false)));

  if ('IntersectionObserver' in window) {
    const barObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) hiddenSentinels.add(entry.target.id);
          else hiddenSentinels.delete(entry.target.id);
        });
        syncStickyBar();
      },
      { threshold: 0.08 }
    );
    ['hero', 'narxlar', 'closingCta', 'siteFooter'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) barObserver.observe(el);
    });

    const navLinks = Array.from(document.querySelectorAll('[data-nav-link]'));
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`));
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    navLinks.forEach((a) => {
      const sec = document.querySelector(a.getAttribute('href'));
      if (sec) spyObserver.observe(sec);
    });
  }

  window.addEventListener(
    'scroll',
    () => {
      if (siteHeader) siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
    },
    { passive: true }
  );

  const faqItems = Array.from(document.querySelectorAll('#faqList .faq-item'));
  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      faqItems.forEach((other) => {
        if (other !== item && other.open) other.open = false;
      });
    });
  });
})();
