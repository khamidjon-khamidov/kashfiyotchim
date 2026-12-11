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
    root.dataset.theme = theme;
    if (deckDock) deckDock.dataset.theme = theme;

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

    if (currentIdx === 3 && !countersAnimated) {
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
     5. Keyboard Shortcuts (Respects Input Focus!)
     ======================================================================== */
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.isContentEditable) {
      if (e.key === 'Escape') document.activeElement.blur();
      return;
    }

    const videoModal = document.getElementById('videoModal');
    if (e.key === 'Escape') {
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

    if ((videoModal && !videoModal.hidden) || (gridModal && !gridModal.hidden)) return;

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
      if (e.target.closest('input, video, .quarter-tabs, .cert-swatches')) return;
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
     7. Animated Science Counters (Slide 03)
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
     8. Slide 07 — Interactive 12-Month 2027 Roadmap
     ======================================================================== */
  const ROADMAP_MONTHS = [
    { q: 'q1', num: '01 · Yanvar', title: 'Hissiyotlar olami', skill: 'Hissiy intellekt', bg: '#e2edfb', fg: '#1d4f97', desc: 'Hislarni tanish, so‘z bilan ifodalash va injiqliklarni mehr bilan tushunish.' },
    { q: 'q1', num: '02 · Fevral', title: 'Odob va mehr', skill: 'Munosabatlar', bg: '#e2edfb', fg: '#1d4f97', desc: 'Oilada hurmat, hamdardlik, minnatdorlik va iliq munosabat madaniyati.' },
    { q: 'q1', num: '03 · Mart', title: 'Sog‘lom odatlar', skill: 'Kun tartibi', bg: '#e2edfb', fg: '#1d4f97', desc: 'Tish yuvish, uyqu tartibi, foydali tanovul va harakatli o‘yinlar odati.' },
    { q: 'q2', num: '04 · Aprel', title: 'Tabiat va hayvonlar', skill: 'Kuzatuvchanlik', bg: '#e3f3ea', fg: '#1c6d43', desc: '«Daraxtlar qanday o‘sadi?», fasllar, jonivorlar va atrof-muhitga muhabbat.' },
    { q: 'q2', num: '05 · May', title: 'Nutq va muloqot', skill: 'Ravon nutq', bg: '#e3f3ea', fg: '#1c6d43', desc: 'So‘z boyligi, ravon hikoya tuzish, savol-javoblar va jonli suhbatlar.' },
    { q: 'q2', num: '06 · Iyun', title: 'Kitobxonlik oyi', skill: 'Mutolaa', bg: '#e3f3ea', fg: '#1c6d43', desc: '«Kitoblar olamiga sayohat», har kungi birgalikdagi mutolaa va diqqatni charxlash.' },
    { q: 'q3', num: '07 · Iyul', title: 'Kichik muhandislar', skill: 'Mantiq', bg: '#fef4dd', fg: '#9e6200', desc: 'Uydagi buyumlardan qurish, kichik tajribalar, mantiq va fazoviy tafakkur.' },
    { q: 'q3', num: '08 · Avgust', title: 'Ijodkorlik fasli', skill: 'Mayda motorika', bg: '#fef4dd', fg: '#9e6200', desc: 'Plastilin, bo‘yoqlar, applikatsiya — barmoqlar mahorati va erkin tasavvur.' },
    { q: 'q3', num: '09 · Sentyabr', title: '«Men o‘zim qila olaman»', skill: 'Mustaqillik', bg: '#fef4dd', fg: '#9e6200', desc: 'Mustaqil kiyinish, o‘yinchoqlarni yig‘ish, o‘ziga ishonch va kichik mas’uliyat.' },
    { q: 'q4', num: '10 · Oktyabr', title: 'Mahramiyat va chegaralar', skill: 'Xavfsizlik', bg: '#fdeade', fg: '#b44a07', desc: 'Shaxsiy chegaralar, «yo‘q» deya olish va yoshga mos nozik himoya tarbiyasi.' },
    { q: 'q4', num: '11 · Noyabr', title: 'Vaqtni qadrlash', skill: 'Intizom', bg: '#fdeade', fg: '#b44a07', desc: 'Kun tartibi, kutish sabri, «hozir va keyin» tushunchasi va tartibli kun.' },
    { q: 'q4', num: '12 · Dekabr', title: 'Yillik sarhisob', skill: 'Bayram', bg: '#fdeade', fg: '#b44a07', desc: 'Bir yillik kashfiyotlar bayrami, farzandning o‘sishini nishonlash va xotiralar.' }
  ];

  const QUARTER_DESC = {
    q1: '<strong>1-fasl · Qish (Yanvar — Mart):</strong> Ichki dunyo, hissiy xotirjamlik va sog‘lom poydevor',
    q2: '<strong>2-fasl · Bahor (Aprel — Iyun):</strong> Dunyoni kashf etish, ravon nutq va kitobxonlik',
    q3: '<strong>3-fasl · Yoz (Iyul — Sentyabr):</strong> Kichik muhandislik, ijodkorlik va «Men o‘zim!» mustaqilligi',
    q4: '<strong>4-fasl · Kuz (Oktyabr — Dekabr):</strong> Shaxsiy chegaralar, vaqt qadri va yillik katta sarhisob',
    all: '<strong>To‘liq 2027-yil (12 oy):</strong> Bolajonni ichki xotirjamlikdan mustaqillikkacha yetaklaydigan yaxlit yo‘l'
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
      const shortNames = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyn', 'Iyl', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];
      yearDots.innerHTML = ROADMAP_MONTHS.map(
        (m, i) => `
        <button type="button" class="year-dot-btn ${isAll || m.q === quarter ? 'is-in-quarter' : ''}" data-select-q="${m.q}">
          ${shortNames[i]}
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
  selectQuarter('q1');

  /* ========================================================================
     9. Slide 08 — Interactive @KashfiyotchimBot Phone Showcase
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
     10. Slide 10 — Cinema Video Theater Modal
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
     11. Slide 11 — Interactive 5-Template Certificate Studio + Live Name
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
      reason: 'Yanvar oyi davomida mashg‘ulotlarda mehr va faollik bilan qatnashgani uchun',
      date: '31-yanvar 2027'
    },
    TONG: {
      title: 'Bahor kashfiyotchisi',
      reason: 'Aprel oyi davomida farzandi bilan ijodiy kashfiyotlar qilgani uchun',
      date: '30-aprel 2027'
    },
    KOSMOS: {
      title: 'Kichik muhandis onasi',
      reason: 'Iyul oyi mashg‘ulotlarida izchil va ilhom bilan qatnashgani uchun',
      date: '31-iyul 2027'
    },
    QUYOSH: {
      title: 'Sentyabr kashfiyotchisi',
      reason: '«Men o‘zim qila olaman» oyida farzandi bilan birga o‘sgani uchun',
      date: '30-sentyabr 2027'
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
     12. Live Dynamic Countdown to 10-yanvar 2027 (Tashkent UTC+5)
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

    // Update enrollment bar progress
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
     13. Initial Route Resolution (#slide-XX & ?mode=scroll)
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
