(function () {
  'use strict';

  const root = document.documentElement;
  const stage = document.getElementById('deckStage');
  const slides = Array.from(document.querySelectorAll('.slide'));
  const totalSlides = slides.length;

  const progressFill = document.getElementById('progressFill');
  const deckDock = document.getElementById('deckDock');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const currentSlideNumEl = document.getElementById('currentSlideNum');
  const slidePickerBtn = document.getElementById('slidePickerBtn');
  const slidePickerMenu = document.getElementById('slidePickerMenu');
  const slidePickerList = document.getElementById('slidePickerList');
  const gridBtn = document.getElementById('gridBtn');
  const gridModal = document.getElementById('gridModal');
  const overviewGrid = document.getElementById('overviewGrid');
  const modeToggleBtn = document.getElementById('modeToggleBtn');
  const modeToggleLabel = document.getElementById('modeToggleLabel');
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const announcer = document.getElementById('slideAnnouncer');

  let currentIdx = 0;
  let lastNavAt = 0;
  let countersAnimated = false;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ========================================================================
     1. Build Slide Picker & Grid Overview
     ======================================================================== */
  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function buildMenus() {
    if (slidePickerList) {
      slidePickerList.innerHTML = slides
        .map(
          (s, i) => `
          <button type="button" class="picker-item" data-goto="${i + 1}">
            <span>${pad2(i + 1)}</span>
            ${s.dataset.title || `Slayd ${i + 1}`}
          </button>`
        )
        .join('');
    }
    if (overviewGrid) {
      overviewGrid.innerHTML = slides
        .map(
          (s, i) => `
          <button type="button" class="ov-card ${s.dataset.theme === 'light' ? 'is-light' : ''}" data-goto="${i + 1}">
            <small>${pad2(i + 1)} / ${totalSlides}</small>
            <strong>${s.dataset.title || `Slayd ${i + 1}`}</strong>
          </button>`
        )
        .join('');
    }
  }
  buildMenus();

  /* ========================================================================
     2. Core Slide Navigation Engine
     ======================================================================== */
  function pauseAllVideos() {
    const cinemaVideo = document.getElementById('cinemaVideo');
    if (cinemaVideo && !cinemaVideo.paused) {
      cinemaVideo.pause();
    }
    const videoModal = document.getElementById('videoModal');
    if (videoModal && !videoModal.hidden) {
      videoModal.hidden = true;
    }
  }

  function syncThemeAndChrome(idx) {
    const activeSlide = slides[idx];
    const theme = activeSlide?.dataset.theme || 'light';
    const act = activeSlide?.dataset.act || 'offer';
    root.dataset.theme = theme;
    root.dataset.act = act;
    if (deckDock) {
      deckDock.dataset.theme = theme;
      deckDock.dataset.act = act;
    }

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#0e2147' : '#fbf1e6');

    if (currentSlideNumEl) currentSlideNumEl.textContent = pad2(idx + 1);
    if (progressFill && root.dataset.mode === 'deck') {
      progressFill.style.transform = `scaleX(${(idx + 1) / totalSlides})`;
    }
    if (prevBtn) prevBtn.disabled = idx === 0;
    if (nextBtn) nextBtn.disabled = idx === totalSlides - 1;

    document.querySelectorAll('.picker-item').forEach((el, i) => {
      el.classList.toggle('is-active', i === idx);
    });
    document.querySelectorAll('.ov-card').forEach((el, i) => {
      el.classList.toggle('is-current', i === idx);
    });
  }

  function goToSlide(oneBased, { updateHash = true } = {}) {
    const targetIdx = Math.max(0, Math.min(totalSlides - 1, oneBased - 1));
    const now = performance.now();
    root.classList.toggle('rapid-nav', now - lastNavAt < 230);
    lastNavAt = now;

    if (targetIdx !== currentIdx) {
      pauseAllVideos();
      const posterModal = document.getElementById('posterModal');
      if (posterModal && !posterModal.hidden) posterModal.hidden = true;
    }

    currentIdx = targetIdx;

    if (root.dataset.mode === 'scroll') {
      slides[currentIdx].scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
      syncThemeAndChrome(currentIdx);
    } else {
      if (stage) {
        stage.scrollLeft = 0;
        stage.scrollTop = 0;
      }
      window.scrollTo(0, 0);
      slides.forEach((slide, i) => {
        const state = i < currentIdx ? 'before' : i > currentIdx ? 'after' : 'active';
        slide.dataset.state = state;
        const isActive = state === 'active';
        slide.setAttribute('aria-hidden', String(!isActive));
        if ('inert' in slide) slide.inert = !isActive;
        if (isActive) {
          slide.scrollTop = 0;
          slide.scrollLeft = 0;
        }
      });
      syncThemeAndChrome(currentIdx);
    }

    if (updateHash) {
      const hash = `#slide-${pad2(currentIdx + 1)}`;
      if (window.location.hash !== hash) {
        history.replaceState(null, '', hash);
      }
    }

    if (announcer) {
      announcer.textContent = `Slayd ${currentIdx + 1} / ${totalSlides}: ${slides[currentIdx].dataset.title || ''}`;
    }

    // Science counters live on Slide 06 (index 5)
    if (currentIdx === 5 && !countersAnimated) {
      animateScienceCounters();
    }
  }

  /* ========================================================================
     3. Dual Mode Toggle: Keynote Deck <-> Scroll ("Sahifa rejimi")
     ======================================================================== */
  let scrollObserver = null;

  function setMode(mode) {
    root.dataset.mode = mode;
    const isScroll = mode === 'scroll';
    if (modeToggleLabel) modeToggleLabel.textContent = isScroll ? 'Slaydlar' : 'Sahifa';
    if (modeToggleBtn) {
      modeToggleBtn.setAttribute(
        'aria-label',
        isScroll ? 'Taqdimot slayd rejimiga qaytish' : 'Sahifa rejimiga o‘tish'
      );
    }

    if (isScroll) {
      slides.forEach((s) => {
        s.setAttribute('aria-hidden', 'false');
        if ('inert' in s) s.inert = false;
      });
      if (!countersAnimated) animateScienceCounters();
      requestAnimationFrame(() => {
        slides[currentIdx].scrollIntoView({ behavior: 'auto', block: 'start' });
      });
      setupScrollObserver();
    } else {
      teardownScrollObserver();
      goToSlide(currentIdx + 1, { updateHash: false });
    }
  }

  function setupScrollObserver() {
    teardownScrollObserver();
    if (!('IntersectionObserver' in window)) return;
    scrollObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const idx = slides.indexOf(entry.target);
          if (idx >= 0) {
            currentIdx = idx;
            syncThemeAndChrome(idx);
          }
        });
      },
      { threshold: 0.42 }
    );
    slides.forEach((s) => scrollObserver.observe(s));
  }

  function teardownScrollObserver() {
    if (scrollObserver) {
      scrollObserver.disconnect();
      scrollObserver = null;
    }
  }

  window.addEventListener(
    'scroll',
    () => {
      if (root.dataset.mode !== 'scroll' || !progressFill) return;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0.03, window.scrollY / maxScroll));
      progressFill.style.transform = `scaleX(${ratio})`;
    },
    { passive: true }
  );

  modeToggleBtn?.addEventListener('click', () => {
    setMode(root.dataset.mode === 'deck' ? 'scroll' : 'deck');
  });

  /* ========================================================================
     4. Dock Controls, Popovers, Grid Modal & Fullscreen
     ======================================================================== */
  prevBtn?.addEventListener('click', () => goToSlide(currentIdx));
  nextBtn?.addEventListener('click', () => goToSlide(currentIdx + 2));

  function setPickerOpen(open) {
    if (!slidePickerBtn || !slidePickerMenu) return;
    slidePickerBtn.setAttribute('aria-expanded', String(open));
    slidePickerMenu.hidden = !open;
  }

  slidePickerBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    setPickerOpen(slidePickerMenu.hidden);
  });

  document.addEventListener('click', (e) => {
    if (slidePickerMenu && !slidePickerMenu.hidden && !e.target.closest('.dock-picker-wrap')) {
      setPickerOpen(false);
    }
    const gotoBtn = e.target.closest('[data-goto]');
    if (gotoBtn) {
      const target = Number(gotoBtn.dataset.goto);
      if (target) {
        setPickerOpen(false);
        if (gridModal && !gridModal.hidden) gridModal.hidden = true;
        goToSlide(target);
      }
    }
  });

  gridBtn?.addEventListener('click', () => {
    setPickerOpen(false);
    if (gridModal) gridModal.hidden = !gridModal.hidden;
  });

  if (fullscreenBtn && !document.fullscreenEnabled) {
    fullscreenBtn.hidden = true;
  }
  fullscreenBtn?.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  });

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.dataset.closeModal;
      const modal = document.getElementById(id);
      if (modal) modal.hidden = true;
      if (id === 'videoModal') pauseAllVideos();
    });
  });

  /* ========================================================================
     5. Keyboard Shortcuts (Respects Input Focus & All Modals)
     ======================================================================== */
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.isContentEditable) {
      if (e.key === 'Escape') document.activeElement.blur();
      return;
    }

    const videoModal = document.getElementById('videoModal');
    const posterModal = document.getElementById('posterModal');
    if (e.key === 'Escape') {
      if (posterModal && !posterModal.hidden) {
        posterModal.hidden = true;
        return;
      }
      if (videoModal && !videoModal.hidden) {
        pauseAllVideos();
        return;
      }
      if (gridModal && !gridModal.hidden) {
        gridModal.hidden = true;
        return;
      }
      if (slidePickerMenu && !slidePickerMenu.hidden) {
        setPickerOpen(false);
        return;
      }
      return;
    }

    if (
      (videoModal && !videoModal.hidden) ||
      (gridModal && !gridModal.hidden) ||
      (posterModal && !posterModal.hidden)
    ) {
      return;
    }

    if (e.key === 'g' || e.key === 'G') {
      e.preventDefault();
      setPickerOpen(false);
      if (gridModal) gridModal.hidden = !gridModal.hidden;
      return;
    }

    if (e.key === 'f' || e.key === 'F') {
      if (document.fullscreenEnabled) {
        e.preventDefault();
        fullscreenBtn?.click();
      }
      return;
    }

    if (root.dataset.mode !== 'deck') return;

    if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey && tag !== 'BUTTON')) {
      e.preventDefault();
      goToSlide(currentIdx + 2);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp' || (e.key === ' ' && e.shiftKey)) {
      e.preventDefault();
      goToSlide(currentIdx);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToSlide(1);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToSlide(totalSlides);
    }
  });

  /* ========================================================================
     6. Touch Swipe with Axis Hysteresis & Apple Rubber-Banding
     ======================================================================== */
  let touchStartX = 0;
  let touchStartY = 0;
  let touchStartTime = 0;
  let swipeAxis = null;
  let activeDragSlide = null;

  stage?.addEventListener(
    'touchstart',
    (e) => {
      if (root.dataset.mode !== 'deck' || e.touches.length !== 1) return;
      if (e.target.closest('input, video, .quarter-tabs, .cert-swatches, .poster-viewport')) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchStartTime = performance.now();
      swipeAxis = null;
      activeDragSlide = slides[currentIdx];
    },
    { passive: true }
  );

  stage?.addEventListener(
    'touchmove',
    (e) => {
      if (!activeDragSlide || root.dataset.mode !== 'deck') return;
      const dx = e.touches[0].clientX - touchStartX;
      const dy = e.touches[0].clientY - touchStartY;

      if (!swipeAxis) {
        if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
        swipeAxis = Math.abs(dx) > Math.abs(dy) * 1.25 ? 'x' : 'y';
      }
      if (swipeAxis !== 'x') return;

      let offset = dx;
      const atBoundary = (currentIdx === 0 && dx > 0) || (currentIdx === totalSlides - 1 && dx < 0);
      if (atBoundary) {
        const w = window.innerWidth || 390;
        offset = (dx * w * 0.35) / (w + 0.35 * Math.abs(dx));
      } else {
        offset = dx * 0.55;
      }
      activeDragSlide.style.transition = 'none';
      activeDragSlide.style.transform = `translate3d(${offset}px, 0, 0)`;
    },
    { passive: true }
  );

  stage?.addEventListener(
    'touchend',
    (e) => {
      if (!activeDragSlide) return;
      const slideEl = activeDragSlide;
      activeDragSlide = null;
      slideEl.style.transition = '';
      slideEl.style.transform = '';

      if (swipeAxis !== 'x') return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dt = Math.max(1, performance.now() - touchStartTime);
      const velocity = Math.abs(dx) / dt;

      if (Math.abs(dx) > 60 || velocity > 0.38) {
        if (dx < 0 && currentIdx < totalSlides - 1) goToSlide(currentIdx + 2);
        else if (dx > 0 && currentIdx > 0) goToSlide(currentIdx);
      }
    },
    { passive: true }
  );

  /* ========================================================================
     7. Animated Science Counters (Slide 05)
     ======================================================================== */
  function animateScienceCounters() {
    countersAnimated = true;
    const counters = Array.from(document.querySelectorAll('.counter'));
    if (reducedMotion.matches) return;

    counters.forEach((el) => {
      const target = parseFloat(el.dataset.target || '0');
      const decimals = Number(el.dataset.decimals || '0');
      const suffix = el.dataset.suffix || '';
      const duration = 680;
      const start = performance.now();

      function tick(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = target * eased;
        const formatted = decimals > 0 ? val.toFixed(decimals).replace('.', ',') : String(Math.round(val));
        el.textContent = formatted + suffix;
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  /* ========================================================================
     8. Slide 09 — Interactive Animated «Asalari» Unit Study Lab
     ======================================================================== */
  const ASALARI_LENSES = {
    science: {
      index: 1,
      title: 'Ilm-fan · Changlatish',
      activity: '«Tajriba: sariq kukun va paxta tayoqcha bilan guldan gulga chang ko‘chirish»'
    },
    math: {
      index: 2,
      title: 'Matematika · Oltiburchak siri',
      activity: '«6 burchakni sanash, qog‘oz kataklardan uya terish va juftlash»'
    },
    lang: {
      index: 3,
      title: 'Til va kitobxonlik',
      activity: '«“Kichik asalarining sayohati” kitobchasi va rasmlar bo‘yicha hikoya»'
    },
    art: {
      index: 4,
      title: 'Ijod va san’at',
      activity: '«Barmoq izlari va pufakli plyonka bilan asalari uyasi bo‘yash»'
    },
    life: {
      index: 5,
      title: 'Amaliy hayot',
      activity: '«Qoshiqcha bilan asal solib, asalli iliq choy va nonushta tayyorlash»'
    },
    values: {
      index: 6,
      title: 'Axloqiy qadriyatlar',
      activity: '«Oilaviy suhbat: asalarilar kabi uyda bir-birimizga qanday yordam beramiz?»'
    }
  };

  const lensShowcase = document.getElementById('unitLensShowcase');
  const labStage = document.getElementById('unitLabStage');
  const labCounter = document.getElementById('labStageCounter');
  const labActivityBox = document.getElementById('labActivityBox');
  const labActivityTitle = document.getElementById('labActivityTitle');
  const labActivityText = document.getElementById('labActivityText');
  let labSwapTimer = null;

  function activateAsalariLens(lensKey) {
    const data = ASALARI_LENSES[lensKey];
    if (!data || !lensShowcase || !labStage) return;
    if (labStage.dataset.activeLens === lensKey) return;

    labStage.dataset.activeLens = lensKey;

    lensShowcase.querySelectorAll('.lens-card').forEach((card) => {
      const isMatch = card.dataset.lens === lensKey;
      card.classList.toggle('is-active', isMatch);
      card.setAttribute('aria-selected', String(isMatch));
    });

    labStage.querySelectorAll('.lab-scene').forEach((svg) => {
      svg.classList.toggle('is-active', svg.dataset.scene === lensKey);
    });

    labStage.querySelectorAll('.lab-dot').forEach((dot) => {
      dot.classList.toggle('is-active', dot.dataset.lensDot === lensKey);
    });

    if (labCounter) labCounter.textContent = `${data.index} / 6`;

    if (labActivityBox && labActivityTitle && labActivityText) {
      clearTimeout(labSwapTimer);
      if (reducedMotion.matches) {
        labActivityTitle.textContent = data.title;
        labActivityText.textContent = data.activity;
      } else {
        labActivityBox.classList.add('is-swapping');
        labSwapTimer = setTimeout(() => {
          labActivityTitle.textContent = data.title;
          labActivityText.textContent = data.activity;
          labActivityBox.classList.remove('is-swapping');
        }, 115);
      }
    }
  }

  lensShowcase?.addEventListener('click', (e) => {
    const card = e.target.closest('.lens-card');
    if (card?.dataset.lens) {
      activateAsalariLens(card.dataset.lens);
      return;
    }
    const dot = e.target.closest('.lab-dot');
    if (dot?.dataset.lensDot) {
      activateAsalariLens(dot.dataset.lensDot);
    }
  });

  /* ========================================================================
     9. Slide 09 — Official 2027 12-Month Unit Study Roadmap + Poster Lightbox
     ======================================================================== */
  const ROADMAP_MONTHS = [
    // Exact 12 months from official 2027 poster (stored chronologically for "Barcha 12 oy" & year dots)
    { q: 'qish', short: 'Yan', num: 'Yanvar', title: 'Oy', skill: 'Kuzatish · Astronomiya', bg: '#e2edfb', fg: '#1d4f97', desc: 'Tungi osmon, oy shakllari, yulduzlar va koinotga ilk bolalarcha hayrat.' },
    { q: 'qish', short: 'Fev', num: 'Fevral', title: 'Ramazon (yengil dastur)', skill: 'Ma’naviyat · Qadriyat', bg: '#e2edfb', fg: '#1d4f97', desc: 'Mehr, sabr, saxovat va oilaviy iliqlik — Ramazonga mos sokin, bosimsiz ritmda.' },
    { q: 'bahor', short: 'Mar', num: 'Mart', title: 'Suv', skill: 'Fizika · Ekologiya', bg: '#e3f3ea', fg: '#1c6d43', desc: 'Tomchidan daryogacha — suv aylanishi, suzish-cho‘kish tajribalari va tejamkorlik.' },
    { q: 'bahor', short: 'Apr', num: 'Aprel', title: 'Urug‘', skill: 'Biologiya · G‘amxo‘rlik', bg: '#e3f3ea', fg: '#1c6d43', desc: 'Kichik donadan hayot unishi — o‘z qo‘li bilan ekish, parvarishlash va sabr maktabi.' },
    { q: 'bahor', short: 'May', num: 'May', title: 'Asalari', skill: 'Geometriya · Tabiat', bg: '#e3f3ea', fg: '#1c6d43', desc: 'Oltiburchak mo‘jizasi, gullarni changlatish va hamjihat mehnat siri.' },
    { q: 'yoz', short: 'Iyn', num: 'Iyun', title: 'Qushlar', skill: 'Tabiat · Ijod', bg: '#fef4dd', fg: '#9e6200', desc: 'Parvoz qanotlari, uya qurish va atrofimizdagi qanotli do‘stlarni kuzatish.' },
    { q: 'yoz', short: 'Iyl', num: 'Iyul', title: 'Quyosh', skill: 'Ilm-fan · Tajriba', bg: '#fef4dd', fg: '#9e6200', desc: 'Yorug‘lik, soya teatrlari, issiqlik va tabiatdagi hayot energiyasi.' },
    { q: 'yoz', short: 'Avg', num: 'Avgust', title: 'Ko‘priklar', skill: 'Muhandislik · Mantiq', bg: '#fef4dd', fg: '#9e6200', desc: 'Muvozanat, tayanch va uydagi buyumlardan mustahkam ko‘prik qurish ixtirolari.' },
    { q: 'kuz', short: 'Sen', num: 'Sentabr', title: 'Non', skill: 'Amaliy hayot · Shukr', bg: '#fdeade', fg: '#b44a07', desc: 'Bug‘doydan issiq dasturxongacha — mehnat qadri, xamir va oilaviy pazandalik.' },
    { q: 'kuz', short: 'Okt', num: 'Oktabr', title: 'Daraxt', skill: 'Ekologiya · San’at', bg: '#fdeade', fg: '#b44a07', desc: 'Ildizdan barggacha — fasllar almashinuvi, barglar san’ati va tabiat bilan do‘stlik.' },
    { q: 'kuz', short: 'Noy', num: 'Noyabr', title: 'Uy', skill: 'Me’morchilik · Oila', bg: '#fdeade', fg: '#b44a07', desc: 'Dunyo uylari, me’morchilik asoslari va o‘z uyingizning iliq makoni.' },
    { q: 'qish', short: 'Dek', num: 'Dekabr', title: 'Muz', skill: 'Tajriba · Sensorika', bg: '#e2edfb', fg: '#1d4f97', desc: 'Suvning qishki mo‘jizasi, erish-muzlatish tajribalari va qor sirlari.' }
  ];

  const QUARTER_DESC = {
    qish: '<strong>❄️ Qish · Osmon va tabiat sirlari:</strong> Yanvar (Oy) · Fevral (Ramazon — yengil dastur) · Dekabr (Muz)',
    bahor: '<strong>🌱 Bahor · Hayotning uyg‘onishi:</strong> Mart (Suv) · Aprel (Urug‘) · May (Asalari)',
    yoz: '<strong>☀️ Yoz · Harakat, energiya va ixtirolar:</strong> Iyun (Qushlar) · Iyul (Quyosh) · Avgust (Ko‘priklar)',
    kuz: '<strong>🍂 Kuz · Tabiat va inson hayoti:</strong> Sentabr (Non) · Oktabr (Daraxt) · Noyabr (Uy)',
    all: '<strong>To‘liq 2027-yil (12 oy):</strong> Fasllar bilan hamnafas 12 ta Unit Study mavzusi'
  };

  const roadmapGrid = document.getElementById('roadmapGrid');
  const quarterSubtitle = document.getElementById('quarterSubtitle');
  const yearDots = document.getElementById('yearDots');
  const qTabs = Array.from(document.querySelectorAll('.q-tab'));

  function renderRoadmap(quarter) {
    if (!roadmapGrid) return;
    const isAll = quarter === 'all';
    roadmapGrid.classList.toggle('is-all', isAll);
    const items = isAll ? ROADMAP_MONTHS : ROADMAP_MONTHS.filter((m) => m.q === quarter);

    if (quarterSubtitle) quarterSubtitle.innerHTML = QUARTER_DESC[quarter] || '';

    roadmapGrid.innerHTML = items
      .map(
        (m, i) => `
        <article class="kk-card month-card" style="animation-delay:${Math.min(i, 6) * 30}ms">
          <div class="month-top">
            <span class="month-num" style="background:${m.bg};color:${m.fg}">${m.num}</span>
            <span class="month-skill">${m.skill}</span>
          </div>
          <h3>${m.title}</h3>
          <p>${m.desc}</p>
        </article>`
      )
      .join('');

    if (yearDots) {
      yearDots.innerHTML = ROADMAP_MONTHS.map(
        (m) => `
        <button type="button" class="year-dot-btn ${isAll || m.q === quarter ? 'is-in-quarter' : ''}" data-select-q="${m.q}">
          ${m.short}
        </button>`
      ).join('');
    }
  }

  function selectQuarter(q) {
    qTabs.forEach((btn) => {
      const active = btn.dataset.quarter === q;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    renderRoadmap(q);
  }

  qTabs.forEach((btn) => btn.addEventListener('click', () => selectQuarter(btn.dataset.quarter)));
  yearDots?.addEventListener('click', (e) => {
    const dot = e.target.closest('[data-select-q]');
    if (dot) selectQuarter(dot.dataset.selectQ);
  });
  selectQuarter('qish');

  // Official 2027 Plan Poster Lightbox
  const posterModal = document.getElementById('posterModal');
  const openPosterBtn = document.getElementById('openPosterBtn');
  const posterImg = document.getElementById('posterImg');
  const posterZoomIn = document.getElementById('posterZoomIn');
  const posterZoomOut = document.getElementById('posterZoomOut');
  const posterZoomReset = document.getElementById('posterZoomReset');

  let posterZoom = 1;
  function setPosterZoom(next) {
    posterZoom = Math.max(1, Math.min(2.4, Math.round(next * 100) / 100));
    if (!posterImg) return;
    posterImg.style.setProperty('--poster-zoom', String(posterZoom));
    posterImg.classList.toggle('is-zoomed', posterZoom > 1.01);
    if (posterZoomReset) posterZoomReset.textContent = `${Math.round(posterZoom * 100)}%`;
  }

  openPosterBtn?.addEventListener('click', () => {
    if (!posterModal) return;
    setPosterZoom(1);
    posterModal.hidden = false;
  });
  posterImg?.addEventListener('click', () => setPosterZoom(posterZoom > 1.05 ? 1 : 1.75));
  posterZoomIn?.addEventListener('click', () => setPosterZoom(posterZoom + 0.35));
  posterZoomOut?.addEventListener('click', () => setPosterZoom(posterZoom - 0.35));
  posterZoomReset?.addEventListener('click', () => setPosterZoom(1));

  /* ========================================================================
     10. Slide 11 — Interactive @KashfiyotchimBot Phone Showcase
     ======================================================================== */
  const phoneTabButtons = Array.from(document.querySelectorAll('[data-phone-tab]'));
  const phoneViews = Array.from(document.querySelectorAll('[data-phone-view]'));

  function selectPhoneTab(tabName) {
    phoneTabButtons.forEach((btn) => {
      const isCurrent = btn.dataset.phoneTab === tabName;
      btn.classList.toggle('is-active', isCurrent);
      if (btn.getAttribute('role') === 'tab') btn.setAttribute('aria-selected', String(isCurrent));
    });
    phoneViews.forEach((view) => {
      const match = view.dataset.phoneView === tabName;
      view.hidden = !match;
      view.classList.toggle('is-active', match);
    });
  }

  phoneTabButtons.forEach((btn) => {
    btn.addEventListener('click', () => selectPhoneTab(btn.dataset.phoneTab));
  });

  /* ========================================================================
     11. Slide 12 — Interactive 5-Template Certificate Studio + Live Name
     ======================================================================== */
  const liveCert = document.getElementById('liveCert');
  const certPaperWrap = document.getElementById('certPaperWrap');
  const certTitle = document.getElementById('certTitle');
  const certHolderName = document.getElementById('certHolderName');
  const certReason = document.getElementById('certReason');
  const certDate = document.getElementById('certDate');
  const certNameInput = document.getElementById('certNameInput');
  const swatchButtons = Array.from(document.querySelectorAll('.swatch-btn'));

  const SKIN_META = {
    YILLIK: {
      title: 'Yillik maxsus sertifikat',
      reason: '2027-yil davomida farzandi bilan mehr va davomiylik bilan 12 oylik yo‘lni bosib o‘tgani uchun',
      date: '20-dekabr 2027'
    },
    KLASSIK: {
      title: 'Yanvar kashfiyotchisi',
      reason: '«Oy» Unit Study oyida farzandi bilan mehr va faollik bilan qatnashgani uchun',
      date: '31-yanvar 2027'
    },
    TONG: {
      title: 'Bahor kashfiyotchisi',
      reason: '«Asalari» oyida farzandi bilan ijodiy kashfiyotlar qilgani uchun',
      date: '31-may 2027'
    },
    KOSMOS: {
      title: 'Kichik muhandis onasi',
      reason: '«Ko‘priklar» oyida izchil va ilhom bilan qatnashgani uchun',
      date: '31-avgust 2027'
    },
    QUYOSH: {
      title: 'Kuz kashfiyotchisi',
      reason: '«Non» oyida farzandi bilan birga o‘sgani va amaliy tajribalar qilgani uchun',
      date: '30-sentabr 2027'
    }
  };

  function setCertSkin(skin) {
    if (!liveCert) return;
    if (certPaperWrap) {
      certPaperWrap.classList.add('is-switching');
      setTimeout(() => certPaperWrap.classList.remove('is-switching'), 160);
    }
    liveCert.className = `kk-cert kk-cert--${skin}`;
    const meta = SKIN_META[skin] || SKIN_META.YILLIK;
    if (certTitle) certTitle.textContent = meta.title;
    if (certReason) certReason.textContent = meta.reason;
    if (certDate) certDate.textContent = meta.date;

    swatchButtons.forEach((b) => b.classList.toggle('is-active', b.dataset.skin === skin));
  }

  swatchButtons.forEach((btn) => {
    btn.addEventListener('click', () => setCertSkin(btn.dataset.skin));
  });

  certNameInput?.addEventListener('input', () => {
    if (!certHolderName) return;
    const raw = certNameInput.value.trim();
    certHolderName.textContent = raw || 'Sizning ismingiz';
  });

  /* ========================================================================
     12. Slide 13 — Cinema Video Theater Modal
     ======================================================================== */
  const videoModal = document.getElementById('videoModal');
  const cinemaVideo = document.getElementById('cinemaVideo');
  const cinemaTitle = document.getElementById('cinemaTitle');
  const cinemaQuote = document.getElementById('cinemaQuote');

  document.querySelectorAll('[data-video-src]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!videoModal || !cinemaVideo) return;
      cinemaVideo.src = btn.dataset.videoSrc || '';
      cinemaVideo.poster = btn.dataset.videoPoster || '';
      if (cinemaTitle) cinemaTitle.textContent = btn.dataset.videoTitle || '';
      if (cinemaQuote) cinemaQuote.textContent = btn.dataset.videoQuote || '';
      videoModal.hidden = false;
      cinemaVideo.play().catch(() => {});
    });
  });

  /* ========================================================================
     13. Live Dynamic Countdown to 10-yanvar 2027 (Tashkent UTC+5)
     ======================================================================== */
  const WINDOW_START = new Date('2026-12-12T00:00:00+05:00').getTime();
  const WINDOW_END = new Date('2027-01-10T23:59:59+05:00').getTime();

  const cdDays = document.getElementById('cdDays');
  const cdHours = document.getElementById('cdHours');
  const cdMins = document.getElementById('cdMins');
  const cdSecs = document.getElementById('cdSecs');
  const countdownLabel = document.getElementById('countdownLabel');
  const coverCountdownText = document.getElementById('coverCountdownText');
  const windowProgressFill = document.getElementById('windowProgressFill');

  function updateCountdown() {
    const now = Date.now();
    const diff = WINDOW_END - now;

    if (windowProgressFill) {
      const pct = Math.max(8, Math.min(100, ((now - WINDOW_START) / (WINDOW_END - WINDOW_START)) * 100));
      windowProgressFill.style.width = `${pct}%`;
    }

    if (diff <= 0) {
      if (countdownLabel) countdownLabel.textContent = 'Qabul oynasi yakunlandi — keyingi mavsum uchun administratorga yozing.';
      if (coverCountdownText) coverCountdownText.textContent = 'Keyingi qabul uchun administratorga yozing';
      if (cdDays) cdDays.textContent = '00';
      if (cdHours) cdHours.textContent = '00';
      if (cdMins) cdMins.textContent = '00';
      if (cdSecs) cdSecs.textContent = '00';
      return;
    }

    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    if (cdDays) cdDays.textContent = pad2(days);
    if (cdHours) cdHours.textContent = pad2(hours);
    if (cdMins) cdMins.textContent = pad2(mins);
    if (cdSecs) cdSecs.textContent = pad2(secs);

    if (coverCountdownText) {
      coverCountdownText.textContent = `10-yanvargacha: ${days} kun · ${pad2(hours)} soat qoldi`;
    }
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ========================================================================
     14. Initial Route Resolution (#slide-XX & ?mode=scroll)
     ======================================================================== */
  function readHashSlide() {
    const m = window.location.hash.match(/slide-(\d+)/i);
    return m ? Number(m[1]) : 1;
  }

  const params = new URLSearchParams(window.location.search);
  const initialSlide = readHashSlide();
  goToSlide(initialSlide, { updateHash: false });
  if (params.get('mode') === 'scroll') {
    setMode('scroll');
  }

  window.addEventListener('hashchange', () => {
    const n = readHashSlide();
    if (n - 1 !== currentIdx) goToSlide(n, { updateHash: false });
  });
})();
