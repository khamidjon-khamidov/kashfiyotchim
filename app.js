/* ==========================================================================
   Kashfiyotchim Klubi Flagship Landing App (kashfiyotchim.uz)
   1. Zero-Flicker Dynamic 2-Day Discount & Auto-Revert Engine (UTC+5)
   2. Interactive Value Calculator
   3. Animated «Asalari» 6-Lens SVG Lab
   4. Multilevel Age Switcher (1,5–6 yosh)
   5. 2027 4-Season Explorer + Zoomable Poster Lightbox
   6. 3D Open-Book Spread Flip
   7. iPhone 15 Pro 3-Screen Sync
   8. Live 5-Template Certificate Studio
   9. Cinema Video Modal + Photo Lightbox + 18 Filterable Testimonials
   10. Smart Sticky Mobile Bar + Scroll-Spy + Mobile Drawer
   ========================================================================== */
(function () {
  'use strict';

  const NBSP = '\u00A0';
  const fmt = (str) => String(str).replace(/ /g, NBSP);

  /* ========================================================================
     1. DYNAMIC PRICING & 2-DAY DISCOUNT ENGINE (SINGLE SOURCE OF TRUTH)
     ======================================================================== */
  const PRICING_CONFIG = {
    // Strict Tashkent UTC+5 ISO-8601 timestamps -> exact same cutoff worldwide
    DISCOUNT_END_ISO: '2026-12-14T23:59:59+05:00',
    ENROLLMENT_END_ISO: '2027-01-10T23:59:59+05:00',

    // QA preview durations (?preview=active | ?preview=ending | ?preview=expired | ?preview=closed)
    PREVIEW_ACTIVE_MS: (38 * 3600 + 14 * 60) * 1000,
    PREVIEW_ENDING_MS: 10 * 1000,

    TELEGRAM_HANDLE: 'guzalmoonummuMustafo',

    BENCHMARKS: {
      toysMonthly: 250000,
      tutorMonthly: 600000
    },

    PLANS: {
      yearly: {
        label: '1 yillik',
        active: {
          numericTotal: 1199000,
          numericMonthly: 99917,
          amount: fmt('1 199 000'),
          price: fmt('1 199 000 so‘m'),
          original: fmt('1 500 000 so‘m'),
          save: fmt('−301 000 so‘m'),
          perMonth: 'Oyiga ' + fmt('~99 900 so‘m'),
          perMonthAmount: fmt('~99 900 so‘m'),
          perDay: 'Kuniga atigi ' + fmt('~3 300 so‘m'),
          perDayShort: fmt('~3 300 so‘m/kun'),
          vsQuarterlySave: fmt('397 000 so‘m')
        },
        regular: {
          numericTotal: 1500000,
          numericMonthly: 125000,
          amount: fmt('1 500 000'),
          price: fmt('1 500 000 so‘m'),
          original: '',
          save: '',
          perMonth: 'Oyiga ' + fmt('125 000 so‘m'),
          perMonthAmount: fmt('125 000 so‘m'),
          perDay: 'Kuniga ' + fmt('~4 100 so‘m'),
          perDayShort: fmt('~4 100 so‘m/kun'),
          vsQuarterlySave: fmt('296 000 so‘m')
        }
      },
      quarterly: {
        label: '3 oylik',
        active: {
          numericTotal: 399000,
          numericMonthly: 133000,
          amount: fmt('399 000'),
          price: fmt('399 000 so‘m'),
          original: fmt('449 000 so‘m'),
          save: fmt('−50 000 so‘m'),
          perMonth: 'Oyiga ' + fmt('133 000 so‘m'),
          perMonthAmount: fmt('133 000 so‘m'),
          perDay: 'Kuniga ' + fmt('~4 400 so‘m'),
          perDayShort: fmt('~4 400 so‘m/kun')
        },
        regular: {
          numericTotal: 449000,
          numericMonthly: 149667,
          amount: fmt('449 000'),
          price: fmt('449 000 so‘m'),
          original: '',
          save: '',
          perMonth: 'Oyiga ' + fmt('~149 700 so‘m'),
          perMonthAmount: fmt('~149 700 so‘m'),
          perDay: 'Kuniga ' + fmt('~5 000 so‘m'),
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
      general: {
        active:
          'Assalomu alaykum! Kashfiyotchim Klubi 2027 qabuliga 2 kunlik maxsus chegirma bilan (1 yillik — 1 199 000 so‘m / 3 oylik — 399 000 so‘m) yozilmoqchiman.',
        expired:
          'Assalomu alaykum! Kashfiyotchim Klubi 2027 qabuliga (1 yillik — 1 500 000 so‘m / 3 oylik — 449 000 so‘m) yozilmoqchiman.',
        closed:
          'Assalomu alaykum! Kashfiyotchim Klubi keyingi qabuli ochilganda xabar berishingizni so‘rayman.'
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
    if (Number.isFinite(effectiveEnrollmentEndMs) && nowMs >= effectiveEnrollmentEndMs) {
      return 'closed';
    }
    return 'expired';
  }

  const root = document.documentElement;
  const priceSlotEls = Array.from(document.querySelectorAll('[data-price-slot]'));
  const tgCtaEls = Array.from(document.querySelectorAll('[data-tg-cta]'));
  const cdUnitEls = Array.from(document.querySelectorAll('[data-countdown-unit]'));
  const cdTextEls = Array.from(document.querySelectorAll('[data-countdown-text]'));
  const announcerEl = document.getElementById('promoLiveAnnouncer');

  const calcRoot = document.querySelector('[data-value-calc]');
  const calcTabs = calcRoot ? Array.from(calcRoot.querySelectorAll('[data-calc-plan]')) : [];
  let selectedCalcPlan = 'yearly';

  const pad2 = (n) => (n < 10 ? '0' + n : String(n));
  const formatUzNumber = (num) => String(Math.round(num)).replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);

  function buildTelegramUrl(ctaType, state) {
    const group = PRICING_CONFIG.TELEGRAM_MESSAGES[ctaType] || PRICING_CONFIG.TELEGRAM_MESSAGES.general;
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
      'yearly.perMonthAmount': y.perMonthAmount,
      'yearly.perDay': y.perDay,
      'yearly.perDayShort': y.perDayShort,
      'yearly.vsQuarterlySave': y.vsQuarterlySave,
      'quarterly.price': q.price,
      'quarterly.amount': q.amount,
      'quarterly.original': q.original,
      'quarterly.save': q.save,
      'quarterly.perMonth': q.perMonth,
      'quarterly.perMonthAmount': q.perMonthAmount,
      'quarterly.perDay': q.perDay,
      'quarterly.perDayShort': q.perDayShort
    };
    priceSlotEls.forEach((el) => {
      const val = dict[el.dataset.priceSlot];
      if (val !== undefined && el.textContent !== val) {
        el.textContent = val;
      }
    });
  }

  function updateTelegramCtas(state) {
    tgCtaEls.forEach((el) => {
      const nextHref = buildTelegramUrl(el.dataset.tgCta || 'general', state);
      if (el.getAttribute('href') !== nextHref) {
        el.setAttribute('href', nextHref);
      }
      const nextLabel =
        state === 'active'
          ? el.dataset.labelActive
          : state === 'closed'
            ? el.dataset.labelClosed
            : el.dataset.labelExpired;
      if (nextLabel) {
        const target = el.querySelector('[data-cta-label]') || el;
        if (target.textContent !== nextLabel) {
          target.textContent = nextLabel;
        }
      }
    });
  }

  function updateValueCalculator(state) {
    if (!calcRoot) return;
    const tier = state === 'active' ? 'active' : 'regular';
    const planMeta = PRICING_CONFIG.PLANS[selectedCalcPlan] || PRICING_CONFIG.PLANS.yearly;
    const data = planMeta[tier];
    const tutorMonthly = PRICING_CONFIG.BENCHMARKS.tutorMonthly;
    const toysMonthly = PRICING_CONFIG.BENCHMARKS.toysMonthly;

    const clubPct = Math.max(14, Math.min(100, (data.numericMonthly / tutorMonthly) * 100));
    const toysPct = Math.max(14, Math.min(100, (toysMonthly / tutorMonthly) * 100));
    const roundedRatio = Math.round((tutorMonthly / data.numericMonthly) * 10) / 10;
    const ratioStr = Number.isInteger(roundedRatio)
      ? String(roundedRatio)
      : String(roundedRatio).replace('.', ',');

    const annualSaveRaw = Math.max(0, (tutorMonthly - data.numericMonthly) * 12);
    const annualSaveRounded = Math.round(annualSaveRaw / 10000) * 10000;
    const prefix = annualSaveRaw === annualSaveRounded ? '' : '~';

    const slots = {
      planLabel: planMeta.label,
      dailyText: data.perDay,
      monthlyText: data.perMonth,
      clubBarValue: data.perMonthAmount + '/oy',
      ratioBadge: `${ratioStr} baravar arzon`,
      annualSaveText: `${prefix}${formatUzNumber(annualSaveRounded)}${NBSP}so‘m`,
      reframeNote:
        selectedCalcPlan === 'yearly'
          ? '1 ta kichik shirinlik narxidan ham arzon — lekin farzandingiz uchun 365 kunlik tayyor Montessori tizimi!'
          : 'Qisqa muddatda klub formatini sinab ko‘rish uchun qulay boshlanish!'
    };

    Object.keys(slots).forEach((key) => {
      const target = calcRoot.querySelector(`[data-calc-slot="${key}"]`);
      if (target && target.textContent !== slots[key]) {
        target.textContent = slots[key];
      }
    });

    const clubBar = calcRoot.querySelector('[data-calc-bar="club"]');
    if (clubBar) clubBar.style.width = `${clubPct.toFixed(1)}%`;
    const toysBar = calcRoot.querySelector('[data-calc-bar="toys"]');
    if (toysBar) toysBar.style.width = `${toysPct.toFixed(1)}%`;
  }

  let currentPromoState = null;
  let tickTimerId = null;
  let lastRenderedSec = -1;

  function renderCountdown(remainingMs) {
    const totalSec = Math.max(0, Math.floor(remainingMs / 1000));
    if (totalSec === lastRenderedSec) return;
    lastRenderedSec = totalSec;

    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;

    const parts = {
      days: pad2(days),
      hours: pad2(hours),
      minutes: pad2(minutes),
      seconds: pad2(seconds)
    };
    const clockText = `${parts.days}:${parts.hours}:${parts.minutes}:${parts.seconds}`;

    cdUnitEls.forEach((el) => {
      const val = parts[el.dataset.countdownUnit];
      if (val !== undefined && el.textContent !== val) el.textContent = val;
    });
    cdTextEls.forEach((el) => {
      if (el.textContent !== clockText) el.textContent = clockText;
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
      updateValueCalculator(nextState);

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
        const msToNextSecond = remainingMs % 1000 || 1000;
        tickTimerId = setTimeout(() => syncPromoDom(true), msToNextSecond + 15);
      }
    } else {
      stopTicker();
    }
  }

  calcTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const plan = btn.dataset.calcPlan;
      if (!plan || plan === selectedCalcPlan) return;
      selectedCalcPlan = plan;
      calcTabs.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      updateValueCalculator(currentPromoState || computePromoState(Date.now()));
    });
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
     2. INTERACTIVE ANIMATED «ASALARI» 6-LENS SVG LAB
     ======================================================================== */
  const LENSES = {
    science: {
      num: '1 / 6',
      title: '01 · Ilm-fan · Changlatish',
      text: '«Tajriba: sariq kukun va paxta tayoqcha bilan guldan gulga chang ko‘chirish»'
    },
    math: {
      num: '2 / 6',
      title: '02 · Matematika · Oltiburchak',
      text: '«Asalari uyasining 6 burchagini sanaymiz, kataklarga rangli shariklar joylaymiz»'
    },
    lang: {
      num: '3 / 6',
      title: '03 · Til va kitobxonlik',
      text: '«Mavzuli ertak o‘qib, “asal”, “gul”, “vizz” so‘zlari bilan gap tuzamiz»'
    },
    art: {
      num: '4 / 6',
      title: '04 · Ijod va san’at',
      text: '«Sariq barmoq izidan quvnoq asalarilar chizamiz va qanotchalar yopishtiramiz»'
    },
    life: {
      num: '5 / 6',
      title: '05 · Amaliy hayot · Mustaqillik',
      text: '«Bola o‘z qo‘li bilan iliq choyga bir qoshiq asal solib, dasturxon bezatadi»'
    },
    values: {
      num: '6 / 6',
      title: '06 · Axloqiy qadriyatlar',
      text: '«Mehnatsevarlik va hamjihatlik: birga ishlagan oila hamma ishni uddalaydi»'
    }
  };

  const beeLab = document.getElementById('beeLab');
  const labCounter = document.getElementById('labStageCounter');
  const labBox = document.getElementById('labActivityBox');
  const labTitle = document.getElementById('labActivityTitle');
  const labText = document.getElementById('labActivityText');
  const labScenes = Array.from(document.querySelectorAll('.lab-scene'));
  const lensTriggers = Array.from(document.querySelectorAll('[data-lens]'));
  const lensDots = Array.from(document.querySelectorAll('[data-lens-dot]'));
  let labSwapTimer = null;

  function setActiveLens(key) {
    const info = LENSES[key];
    if (!info || !beeLab) return;
    beeLab.dataset.activeLens = key;

    labScenes.forEach((s) => s.classList.toggle('is-active', s.dataset.scene === key));
    lensTriggers.forEach((btn) => {
      const on = btn.dataset.lens === key;
      btn.classList.toggle('is-active', on);
      if (btn.hasAttribute('aria-pressed')) btn.setAttribute('aria-pressed', String(on));
    });
    lensDots.forEach((dot) => dot.classList.toggle('is-active', dot.dataset.lensDot === key));

    if (labCounter) labCounter.textContent = info.num;
    if (labBox) {
      labBox.classList.add('is-swapping');
      clearTimeout(labSwapTimer);
      labSwapTimer = setTimeout(() => {
        if (labTitle) labTitle.textContent = info.title;
        if (labText) labText.textContent = info.text;
        labBox.classList.remove('is-swapping');
      }, 110);
    }
  }

  lensTriggers.forEach((btn) => btn.addEventListener('click', () => setActiveLens(btn.dataset.lens)));
  lensDots.forEach((dot) => dot.addEventListener('click', () => setActiveLens(dot.dataset.lensDot)));

  /* ========================================================================
     3. MULTILEVEL AGE SWITCHER (1,5–6 YOSH)
     ======================================================================== */
  const AGE_DATA = {
    toddler: {
      badge: 'Ilk kashfiyot · 1,5–2,5 yosh',
      title: 'Hissiyot, qo‘l harakati va ilk so‘zlar',
      desc: 'Sariq-qora shariklarni idishga soladi, barmog‘i bilan asalari izini bosadi va «vizz-vizz» tovushini takrorlaydi. Qisqa, xavfsiz, o‘yin shaklida.',
      focus: 'mayda motorika, e’tibor va ilk so‘z boyligi'
    },
    preschool: {
      badge: 'Faol o‘rganish · 2,5–4 yosh',
      title: 'Sanash, ranglarni ajratish va mustaqil ijod',
      desc: 'Qisqich yordamida oltiburchak kataklarga 1 dan 6 gacha sharik joylaydi, qaychi va yelim bilan uya yasaydi, rasmlarga qarab qisqa hikoya aytadi.',
      focus: 'nutq ravonligi, mantiq va sabr-toqat'
    },
    older: {
      badge: 'Maktabga tayyorgarlik · 4–6 yosh',
      title: 'Tajriba, sabab-oqibat va ilk muhandislik',
      desc: 'Asalari changlatish tajribasini mustaqil o‘tkazadi, oltiburchak shaklini chizib o‘lchaydi, «nega?» savollariga kitobdan javob izlaydi.',
      focus: 'mustaqil fikrlash, qiziquvchanlik va o‘ziga ishonch'
    }
  };

  const ageTabs = Array.from(document.querySelectorAll('[data-age-tab]'));
  const ageBadge = document.getElementById('ageBadge');
  const ageTitle = document.getElementById('ageTitle');
  const ageDesc = document.getElementById('ageDesc');
  const ageFocus = document.getElementById('ageFocus');

  ageTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.ageTab;
      const d = AGE_DATA[key];
      if (!d) return;
      ageTabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      if (ageBadge) ageBadge.textContent = d.badge;
      if (ageTitle) ageTitle.textContent = d.title;
      if (ageDesc) ageDesc.textContent = d.desc;
      if (ageFocus) ageFocus.innerHTML = `<strong>Asosiy natija:</strong> ${d.focus}`;
    });
  });

  /* ========================================================================
     4. 2027 12-MONTH 4-SEASON EXPLORER
     ======================================================================== */
  const SEASON_THEMES = {
    qish: '<strong>Qish · Osmon va tabiat sirlari:</strong> sokin qish oqshomlarida osmon, Ramazon nuri va muz tajribalari.',
    bahor: '<strong>Bahor · Hayotning uyg‘onishi:</strong> suv, urug‘ unishi va asalari bilan jonli bahor kashfiyotlari.',
    yoz: '<strong>Yoz · Harakat, energiya va ixtirolar:</strong> qushlar, quyosh nuri va qog‘oz ko‘priklar muhandisligi.',
    kuz: '<strong>Kuz · Tabiat va inson hayoti:</strong> non pishirish, kuzgi daraxtlar va mehrli uy an’analari.',
    all: '<strong>To‘liq 2027-yil · 12 oy:</strong> barcha 4 fasl, 12 ta hayotiy mavzu va uzluksiz rivojlanish yo‘li.'
  };

  const seasonTabs = Array.from(document.querySelectorAll('[data-season]'));
  const monthCards = Array.from(document.querySelectorAll('[data-month-season]'));
  const seasonThemeEl = document.getElementById('seasonTheme');

  seasonTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const season = tab.dataset.season;
      seasonTabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      if (seasonThemeEl && SEASON_THEMES[season]) {
        seasonThemeEl.innerHTML = SEASON_THEMES[season];
      }
      monthCards.forEach((card) => {
        card.hidden = season !== 'all' && card.dataset.monthSeason !== season;
      });
    });
  });

  /* ========================================================================
     5. 3D OPEN-BOOK SPREAD FLIP
     ======================================================================== */
  const bookTabs = Array.from(document.querySelectorAll('[data-book-spread]'));
  const bookSpread1 = document.getElementById('bookSpread1');
  const bookSpread2 = document.getElementById('bookSpread2');

  bookTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = tab.dataset.bookSpread;
      bookTabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      if (bookSpread1) bookSpread1.hidden = idx !== '1';
      if (bookSpread2) bookSpread2.hidden = idx !== '2';
    });
  });

  /* ========================================================================
     6. IPHONE 15 PRO 3-SCREEN BIDIRECTIONAL SYNC
     ======================================================================== */
  const phoneTriggers = Array.from(document.querySelectorAll('[data-phone-tab]'));
  const phonePanels = Array.from(document.querySelectorAll('[data-phone-panel]'));

  function setPhoneScreen(key) {
    phoneTriggers.forEach((btn) => {
      const on = btn.dataset.phoneTab === key;
      btn.classList.toggle('is-active', on);
      if (btn.getAttribute('role') === 'tab') btn.setAttribute('aria-selected', String(on));
    });
    phonePanels.forEach((panel) => {
      panel.classList.toggle('is-active', panel.dataset.phonePanel === key);
    });
  }

  phoneTriggers.forEach((btn) => btn.addEventListener('click', () => setPhoneScreen(btn.dataset.phoneTab)));

  /* ========================================================================
     7. LIVE 5-TEMPLATE CERTIFICATE STUDIO
     ======================================================================== */
  const CERT_SKINS = {
    annual: {
      cls: 'kk-cert--annual',
      badge: 'YILLIK MAXSUS SERTIFIKAT',
      reason:
        '«Kashfiyotchim 2027» 12 oylik Unit Study dasturida oz-oz, muntazamlik va mehr bilan ishtirok etgani uchun',
      date: 'Dekabr, 2027'
    },
    classic: {
      cls: 'kk-cert--classic',
      badge: 'FAOL KASHFIYOTCHI',
      reason: 'Mavzuli mashg‘ulotlar va oilaviy kitobxonlik chellenjida faol qatnashgani uchun',
      date: 'May, 2027'
    },
    dawn: {
      cls: 'kk-cert--dawn',
      badge: 'MEHRLI ONALIK',
      reason: 'Har kuni 15 daqiqa mehrli o‘yinlar bilan farzandiga iliq muhit yaratgani uchun',
      date: 'Bahor, 2027'
    },
    cosmos: {
      cls: 'kk-cert--cosmos',
      badge: 'KICHIK KASHFIYOTCHI',
      reason: '«Oy» va «Quyosh» mavzularidagi barcha qiziqarli tajribalarni bajargani uchun',
      date: 'Iyul, 2027'
    },
    sun: {
      cls: 'kk-cert--sun',
      badge: 'ASALARI OYI G‘OLIBI',
      reason: 'May oyi «Asalari» Unit Study dasturida barcha 6 yo‘nalishni muvaffaqiyatli yakunlagani uchun',
      date: 'May, 2027'
    }
  };

  const certNameInput = document.getElementById('certNameInput');
  const liveCert = document.getElementById('liveCert');
  const certHolderName = document.getElementById('certHolderName');
  const certBadge = document.getElementById('certBadge');
  const certReason = document.getElementById('certReason');
  const certDate = document.getElementById('certDate');
  const skinPills = Array.from(document.querySelectorAll('[data-skin]'));

  if (certNameInput && certHolderName) {
    certNameInput.addEventListener('input', () => {
      const val = certNameInput.value.trim();
      certHolderName.textContent = val || 'Madina va Mustafo';
    });
  }

  skinPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const key = pill.dataset.skin;
      const skin = CERT_SKINS[key];
      if (!skin || !liveCert) return;
      skinPills.forEach((p) => {
        const on = p === pill;
        p.classList.toggle('is-active', on);
        p.setAttribute('aria-selected', String(on));
      });
      liveCert.classList.add('is-swapping');
      setTimeout(() => {
        liveCert.className = `kk-cert ${skin.cls}`;
        if (certBadge) certBadge.textContent = skin.badge;
        if (certReason) certReason.textContent = skin.reason;
        if (certDate) certDate.textContent = skin.date;
      }, 120);
    });
  });

  /* ========================================================================
     8. RENDER VIDEO CARDS, 18 FILTERABLE TESTIMONIALS & 9-PHOTO MOSAIC
     ======================================================================== */
  function escHtml(str) {
    return String(str).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }

  // Video cards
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
            <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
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

  // Filterable 18 Testimonials (6 featured first, expand +12)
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
    const filtered =
      activeCategory === 'all' ? allReviews : allReviews.filter((r) => r.category === activeCategory);
    const list = activeCategory === 'all' && !expandedAll ? filtered.slice(0, 6) : filtered;

    reviewsGrid.innerHTML = list
      .map(
        (r) => `
      <article class="review-card" data-rev-id="${r.id}">
        <span class="review-card__tag">${escHtml(r.tag)}</span>
        <h4 class="review-card__hl">${escHtml(r.highlight)}</h4>
        <p class="review-card__quote" data-full="false">${escHtml(r.excerpt)}</p>
        <button type="button" class="review-card__toggle" data-toggle-quote="${r.id}">To‘liq o‘qish ▾</button>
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
      const remaining = filtered.length - list.length;
      moreWrap.hidden = remaining <= 0;
      if (remaining > 0) {
        moreBtn.textContent = `Yana ${remaining} ta onaning fikrini ko‘rish`;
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
      expandedAll = true;
      renderReviews();
    });
  }

  if (reviewsGrid) {
    reviewsGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-toggle-quote]');
      if (!btn) return;
      const id = Number(btn.dataset.toggleQuote);
      const item = allReviews.find((r) => r.id === id);
      const card = btn.closest('.review-card');
      const p = card && card.querySelector('.review-card__quote');
      if (!item || !p) return;
      const isFull = p.dataset.full === 'true';
      p.textContent = isFull ? item.excerpt : `«${item.quote}»`;
      p.dataset.full = String(!isFull);
      btn.textContent = isFull ? 'To‘liq o‘qish ▾' : 'Qisqartirish ▴';
    });
  }

  renderReviews();

  // 9-Photo Real Club Mosaic
  const photoMosaic = document.getElementById('photoMosaic');
  const mosaicPhotos = window.KK_MOSAIC_PHOTOS || [];
  if (photoMosaic && mosaicPhotos.length) {
    photoMosaic.innerHTML = mosaicPhotos
      .map(
        (ph) => `
      <button type="button" class="mosaic-item" data-lightbox-src="${escHtml(ph.src)}" data-lightbox-caption="${escHtml(ph.caption)} — ${escHtml(ph.tag)}">
        <img class="${ph.cropBars ? 'img-crop-bars' : ''}" src="${escHtml(ph.src)}" alt="${escHtml(ph.alt)}" loading="lazy" />
        <div class="mosaic-item__cap">
          <small>${escHtml(ph.tag)}</small>
          <strong>${escHtml(ph.caption)}</strong>
        </div>
      </button>`
      )
      .join('');
  }

  /* ========================================================================
     9. MODALS: CINEMA VIDEO + PHOTO / ZOOMABLE POSTER LIGHTBOX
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
    if (photoModalTitle) photoModalTitle.textContent = enableZoom ? 'Kashfiyotchim 2027 — Rasmiy dastur afishasi' : 'Klubdan jonli lavha';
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
        'Kashfiyotchim 2027 · 12 oylik Unit Study rasmiy xaritasi (1,5–6 yosh uchun 3 bosqich). Kattalashtirish uchun + tugmasini bosing.',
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
     10. HEADER SCROLL + MOBILE DRAWER + SMART STICKY BAR + FAQ SINGLE-OPEN
     ======================================================================== */
  const siteHeader = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const stickyBar = document.getElementById('stickyBar');
  let drawerOpen = false;
  let inputFocused = false;
  const hiddenSentinels = new Set();

  function syncStickyBar() {
    if (!stickyBar) return;
    const hide = hiddenSentinels.size > 0 || anyModalOpen || drawerOpen || inputFocused;
    stickyBar.dataset.hidden = String(hide);
  }

  function setDrawerOpen(open) {
    drawerOpen = open;
    if (mobileDrawer) mobileDrawer.hidden = !open;
    if (menuToggle) menuToggle.setAttribute('aria-expanded', String(open));
    syncStickyBar();
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => setDrawerOpen(!drawerOpen));
  }
  document.querySelectorAll('[data-drawer-link]').forEach((a) => {
    a.addEventListener('click', () => setDrawerOpen(false));
  });

  if (certNameInput) {
    certNameInput.addEventListener('focus', () => {
      inputFocused = true;
      syncStickyBar();
    });
    certNameInput.addEventListener('blur', () => {
      inputFocused = false;
      syncStickyBar();
    });
  }

  if ('IntersectionObserver' in window) {
    const barObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            hiddenSentinels.add(entry.target.id);
          } else {
            hiddenSentinels.delete(entry.target.id);
          }
        });
        syncStickyBar();
      },
      { threshold: 0.08 }
    );
    ['hero', 'narxlar', 'closingCta'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) barObserver.observe(el);
    });

    // Nav Scroll Spy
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
      if (siteHeader) siteHeader.classList.toggle('is-scrolled', window.scrollY > 18);
    },
    { passive: true }
  );

  // Single-open FAQ accordion for short-attention-span neatness
  const faqItems = Array.from(document.querySelectorAll('#faqList .faq-item'));
  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      faqItems.forEach((other) => {
        if (other !== item && other.open) other.open = false;
      });
    });
  });

  // Respect prefers-reduced-motion for ambient hero video
  const heroVideo = document.getElementById('heroAmbientVideo');
  if (heroVideo && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    heroVideo.removeAttribute('autoplay');
    heroVideo.pause();
  }
})();
