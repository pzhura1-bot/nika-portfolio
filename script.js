/* ==========================================================================
   NIKA — portfolio 2026 · interactions
   ========================================================================== */
(() => {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const pad = (n) => String(n).padStart(2, '0');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------------------
     Translations
     ------------------------------------------------------------------------ */
  const t = {
    ru: {
      'meta.title': 'NIKA — UX/UI/WEB-дизайнер · Портфолио 2026',
      'meta.desc': 'Ника Орлова — UX/UI/WEB-дизайнер. Создаю цифровые продукты, которые запоминают: e-commerce, приложения, сайты и дизайн-системы.',
      'sr.h1': 'NIKA — портфолио UX/UI/WEB-дизайнера',
      'nav.work': 'Работы', 'nav.about': 'Обо мне', 'nav.contact': 'Контакты',
      'menu.label': 'Меню', 'menu.open': 'Открыть меню', 'menu.close': 'Закрыть меню',
      'grid.toggle': 'Показать сетку 12 колонок (G)', 'grid.hide': 'Скрыть сетку 12 колонок (G)',
      'grid.tag': '12 колонок · grid overlay',
      'status.aria': 'Свободна для проектов — связаться',
      'hero.prev': 'Предыдущий слайд', 'hero.next': 'Следующий слайд',
      'hero.1.eyebrow': 'NIKA ORLOVA · UX/UI/WEB DESIGNER',
      'hero.1.title': 'Дизайн, который<br><em>запоминают</em>',
      'hero.1.cta': 'Смотреть работы',
      'hero.2.eyebrow': 'AURA · E-COMMERCE · 2026',
      'hero.2.title': 'Свет как <em>интерфейс</em>',
      'hero.2.cta': 'Смотреть кейс',
      'hero.3.eyebrow': 'PULSE · MOBILE APP · 2026',
      'hero.3.title': 'Ритм в каждом<br><em>касании</em>',
      'hero.3.cta': 'Смотреть кейс',
      'card.cta': 'Смотреть кейс',
      'card.aura.eyebrow': 'AURA · E-COMMERCE',
      'card.aura.title': 'Свет в твоём <em>ритме</em>',
      'card.aura.chip': '2700 K · 12 900 ₽',
      'card.aura.addedMeta': 'В корзине · 12 900 ₽',
      'card.aura.add': 'Добавить AURA Disc в корзину',
      'card.aura.added': 'AURA Disc добавлен в корзину',
      'card.flow.eyebrow': 'FLOW · FINTECH',
      'card.flow.title': 'Деньги без <em>трения</em>',
      'card.flow.balance': 'Баланс',
      'card.pulse.eyebrow': 'PULSE · WELLNESS APP',
      'card.pulse.title': 'Ритм в каждом<br><em>касании</em>',
      'card.pulse.widgetLabel': 'Дыхательная практика',
      'card.pulse.widgetSub': '4–7–8 · 4 минуты',
      'card.pulse.play': 'Запустить дыхательную практику',
      'card.pulse.pause': 'Остановить дыхательную практику',
      'card.terra.eyebrow': 'TERRA · WEB-ПЛАТФОРМА',
      'card.terra.title': 'Атмосфера, в которую <em>входят</em>',
      'card.terra.widgetTitle': 'Столик на двоих',
      'card.terra.widgetSub': 'Сегодня · 19:30',
      'card.tune.eyebrow': 'TUNE · SMART HOME APP',
      'card.tune.title': 'Один жест — <em>весь дом</em>',
      'footer.status': 'Открыта для проектов · 2027',
      'footer.title': 'Есть идея?<br><em>Сделаем красиво.</em>',
      'footer.text': 'UX/UI, сайты и айдентика для брендов, которым важно выделяться.',
      'footer.cta': 'Обсудить проект',
      'footer.stat1': 'лет в digital-дизайне', 'footer.stat2': 'запущенных проектов',
      'footer.stat3': 'колонок в основе', 'footer.stat4': 'на ответ клиенту',
      'footer.col1.title': 'Навигация', 'footer.col2.title': 'Услуги', 'footer.col3.title': 'Соцсети', 'footer.col4.title': 'На связи',
      'footer.col2.a': 'UX/UI-дизайн', 'footer.col2.b': 'Web-сайты', 'footer.col2.c': 'Дизайн-системы', 'footer.col2.d': 'Айдентика',
      'footer.col4.city': 'Москва · Remote', 'footer.col4.hours': 'Пн–Пт · 10:00–19:00',
      'footer.made': 'Сделано вручную. Никаких шаблонов.', 'footer.toTop': 'Наверх',
      'modal.close': 'Закрыть окно',
      'case.cta': 'Хочу так же', 'case.next': 'Следующий кейс',
      'contact.eyebrow': 'Свободна для проектов',
      'contact.title': 'Давайте сделаем <em>красиво</em>',
      'contact.lead': 'Расскажите пару слов о задаче — вернусь с идеями и оценкой в течение 24 часов.',
      'form.name': 'Как вас зовут?', 'form.name.ph': 'Имя',
      'form.contact': 'Email или Telegram', 'form.contact.ph': '@nickname или email',
      'form.need': 'Что нужно?', 'form.need.web': 'Сайт', 'form.need.brand': 'Бренд', 'form.need.ds': 'Дизайн-система',
      'form.about': 'Пара слов о проекте', 'form.about.ph': 'Необязательно',
      'form.error': 'Заполните имя и контакт — остальное обсудим.',
      'form.submit': 'Отправить заявку',
      'form.hint': 'Откроется почтовый клиент с готовым письмом.',
      'form.success.title': 'Письмо <em>готово</em>',
      'form.success.text': 'Если почтовый клиент не открылся — просто напишите на hello@nika.design.',
      'form.success.close': 'Закрыть'
    },
    en: {
      'meta.title': 'NIKA — UX/UI/WEB designer · Portfolio 2026',
      'meta.desc': 'Nika Orlova is a UX/UI/WEB designer crafting digital products people remember: e-commerce, apps, websites and design systems.',
      'sr.h1': 'NIKA — UX/UI/WEB designer portfolio',
      'nav.work': 'Work', 'nav.about': 'About', 'nav.contact': 'Contact',
      'menu.label': 'Menu', 'menu.open': 'Open menu', 'menu.close': 'Close menu',
      'grid.toggle': 'Show 12-column grid (G)', 'grid.hide': 'Hide 12-column grid (G)',
      'grid.tag': '12 columns · grid overlay',
      'status.aria': 'Available for projects — get in touch',
      'hero.prev': 'Previous slide', 'hero.next': 'Next slide',
      'hero.1.eyebrow': 'NIKA ORLOVA · UX/UI/WEB DESIGNER',
      'hero.1.title': 'Design people<br><em>remember</em>',
      'hero.1.cta': 'View selected work',
      'hero.2.eyebrow': 'AURA · E-COMMERCE · 2026',
      'hero.2.title': 'Light as an <em>interface</em>',
      'hero.2.cta': 'View case',
      'hero.3.eyebrow': 'PULSE · MOBILE APP · 2026',
      'hero.3.title': 'A rhythm in<br>every <em>touch</em>',
      'hero.3.cta': 'View case',
      'card.cta': 'View case',
      'card.aura.eyebrow': 'AURA · E-COMMERCE',
      'card.aura.title': 'Light, tuned to <em>you</em>',
      'card.aura.chip': '2700 K · 12 900 ₽',
      'card.aura.addedMeta': 'In cart · 12 900 ₽',
      'card.aura.add': 'Add AURA Disc to cart',
      'card.aura.added': 'AURA Disc added to cart',
      'card.flow.eyebrow': 'FLOW · FINTECH',
      'card.flow.title': 'Money without <em>friction</em>',
      'card.flow.balance': 'Balance',
      'card.pulse.eyebrow': 'PULSE · WELLNESS APP',
      'card.pulse.title': 'A rhythm in<br>every <em>touch</em>',
      'card.pulse.widgetLabel': 'Breathing practice',
      'card.pulse.widgetSub': '4–7–8 · 4 minutes',
      'card.pulse.play': 'Start breathing practice',
      'card.pulse.pause': 'Stop breathing practice',
      'card.terra.eyebrow': 'TERRA · WEB PLATFORM',
      'card.terra.title': 'An atmosphere you step <em>into</em>',
      'card.terra.widgetTitle': 'Table for two',
      'card.terra.widgetSub': 'Today · 19:30',
      'card.tune.eyebrow': 'TUNE · SMART HOME APP',
      'card.tune.title': 'One gesture — <em>whole home</em>',
      'footer.status': 'Available for projects · 2027',
      'footer.title': 'Have an idea?<br><em>Let’s make it beautiful.</em>',
      'footer.text': 'UX/UI, websites and identity for brands that want to stand out.',
      'footer.cta': 'Start a project',
      'footer.stat1': 'years in digital design', 'footer.stat2': 'projects launched',
      'footer.stat3': 'columns at the core', 'footer.stat4': 'to reply to you',
      'footer.col1.title': 'Navigate', 'footer.col2.title': 'Services', 'footer.col3.title': 'Socials', 'footer.col4.title': 'Get in touch',
      'footer.col2.a': 'UX/UI design', 'footer.col2.b': 'Websites', 'footer.col2.c': 'Design systems', 'footer.col2.d': 'Brand identity',
      'footer.col4.city': 'Moscow · Remote', 'footer.col4.hours': 'Mon–Fri · 10:00–19:00',
      'footer.made': 'Made by hand. No templates.', 'footer.toTop': 'Back to top',
      'modal.close': 'Close dialog',
      'case.cta': 'I want the same', 'case.next': 'Next case',
      'contact.eyebrow': 'Available for projects',
      'contact.title': 'Let’s make it <em>beautiful</em>',
      'contact.lead': 'Tell me a little about your task — I’ll come back with ideas and an estimate within 24 hours.',
      'form.name': 'Your name', 'form.name.ph': 'Name',
      'form.contact': 'Email or Telegram', 'form.contact.ph': '@nickname or email',
      'form.need': 'What do you need?', 'form.need.web': 'Website', 'form.need.brand': 'Brand', 'form.need.ds': 'Design system',
      'form.about': 'A few words about the project', 'form.about.ph': 'Optional',
      'form.error': 'Please fill in your name and contact — we’ll discuss the rest.',
      'form.submit': 'Send request',
      'form.hint': 'Your email app will open with a ready-to-send letter.',
      'form.success.title': 'Letter is <em>ready</em>',
      'form.success.text': 'If your email app didn’t open — just write to hello@nika.design.',
      'form.success.close': 'Close'
    }
  };

  /* ------------------------------------------------------------------------
     Projects
     ------------------------------------------------------------------------ */
  const projects = {
    aura: {
      index: '01', year: '2026', art: 'aura',
      ru: {
        meta: 'E-commerce · 2026', eyebrow: 'AURA · E-COMMERCE',
        title: 'Свет в твоём <em>ритме</em>',
        desc: 'E-commerce для бренда дизайнерского света: скульптурные карточки товаров, живой выбор температуры и покупка в три касания.',
        metrics: [['+38%', 'конверсия в заказ'], ['×1,6', 'средний чек'], ['0,9 с', 'загрузка сайта']],
        tags: ['UX/UI', 'E-commerce', 'Art direction', 'Motion']
      },
      en: {
        meta: 'E-commerce · 2026', eyebrow: 'AURA · E-COMMERCE',
        title: 'Light, tuned to <em>you</em>',
        desc: 'An e-commerce experience for a designer lighting brand: sculptural product cards, a live colour-temperature picker and checkout in three taps.',
        metrics: [['+38%', 'checkout conversion'], ['×1.6', 'average order'], ['0.9s', 'page load']],
        tags: ['UX/UI', 'E-commerce', 'Art direction', 'Motion']
      }
    },
    flow: {
      index: '02', year: '2026', art: 'flow',
      ru: {
        meta: 'Fintech · Mobile app · 2026', eyebrow: 'FLOW · FINTECH',
        title: 'Деньги без <em>трения</em>',
        desc: 'Мобильный банк для тех, кто ценит скорость: понятный онбординг, карта и аналитика расходов на одном экране.',
        metrics: [['90 с', 'до первой карты'], ['+27%', 'retention'], ['NPS 74', 'лояльность']],
        tags: ['UX/UI', 'Mobile app', 'Fintech', 'Design system']
      },
      en: {
        meta: 'Fintech · Mobile app · 2026', eyebrow: 'FLOW · FINTECH',
        title: 'Money without <em>friction</em>',
        desc: 'A mobile bank for people who value speed: a clear onboarding, a card and spending insights on a single screen.',
        metrics: [['90s', 'to first card'], ['+27%', 'retention'], ['NPS 74', 'loyalty']],
        tags: ['UX/UI', 'Mobile app', 'Fintech', 'Design system']
      }
    },
    pulse: {
      index: '03', year: '2026', art: 'pulse',
      ru: {
        meta: 'Wellness · Mobile app · 2026', eyebrow: 'PULSE · WELLNESS APP',
        title: 'Ритм в каждом <em>касании</em>',
        desc: 'Приложение для сна, дыхания и восстановления: мягкие сценарии, тактильная типографика и интерфейс, который замедляет.',
        metrics: [['46%', 'DAU / MAU'], ['+31%', 'D30 retention'], ['4,9', 'рейтинг в App Store']],
        tags: ['UX/UI', 'Mobile app', 'Wellness', 'Motion']
      },
      en: {
        meta: 'Wellness · Mobile app · 2026', eyebrow: 'PULSE · WELLNESS APP',
        title: 'A rhythm in every <em>touch</em>',
        desc: 'A sleep, breathing and recovery app: gentle scenarios, tactile typography and an interface designed to slow you down.',
        metrics: [['46%', 'DAU / MAU'], ['+31%', 'D30 retention'], ['4.9', 'App Store rating']],
        tags: ['UX/UI', 'Mobile app', 'Wellness', 'Motion']
      }
    },
    terra: {
      index: '04', year: '2026', art: 'terra',
      ru: {
        meta: 'Web-платформа · 2026', eyebrow: 'TERRA · WEB-ПЛАТФОРМА',
        title: 'Атмосфера, в которую <em>входят</em>',
        desc: 'Сайт и система бронирования для ресторана авторской кухни: атмосфера места перенесена в интерфейс — от меню до подтверждения столика.',
        metrics: [['+52%', 'онлайн-броней'], ['−18%', 'неявок'], ['1,2 с', 'загрузка']],
        tags: ['UX/UI', 'Web platform', 'Booking', 'Art direction']
      },
      en: {
        meta: 'Web platform · 2026', eyebrow: 'TERRA · WEB PLATFORM',
        title: 'An atmosphere you step <em>into</em>',
        desc: 'A website and booking system for a chef-driven restaurant: the atmosphere of the place is carried into the interface, from menu to table confirmation.',
        metrics: [['+52%', 'online bookings'], ['−18%', 'no-shows'], ['1.2s', 'page load']],
        tags: ['UX/UI', 'Web platform', 'Booking', 'Art direction']
      }
    },
    tune: {
      index: '05', year: '2026', art: 'tune',
      ru: {
        meta: 'Smart home · UX/UI · 2026', eyebrow: 'TUNE · SMART HOME APP',
        title: 'Один жест — <em>весь дом</em>',
        desc: 'UX/UI для приложения умного света и дизайн-система из 120+ компонентов: сценарии, климат и свет в одном спокойном интерфейсе.',
        metrics: [['120+', 'компонентов'], ['82%', 'сценариев с первого касания'], ['4,9', 'рейтинг приложения']],
        tags: ['UX/UI', 'Design system', 'IoT', 'Prototyping']
      },
      en: {
        meta: 'Smart home · UX/UI · 2026', eyebrow: 'TUNE · SMART HOME APP',
        title: 'One gesture — <em>whole home</em>',
        desc: 'UX/UI for a smart lighting app plus a design system of 120+ components: scenes, climate and light in one calm interface.',
        metrics: [['120+', 'components'], ['82%', 'scenarios in one tap'], ['4.9', 'app rating']],
        tags: ['UX/UI', 'Design system', 'IoT', 'Prototyping']
      }
    }
  };
  const projectOrder = ['aura', 'flow', 'pulse', 'terra', 'tune'];

  /* ------------------------------------------------------------------------
     State + helpers
     ------------------------------------------------------------------------ */
  const state = { lang: 'ru', cartAdded: false, breathing: false, activeCase: 'aura', grid: false };
  const getLang = () => state.lang;
  const tr = (key) => (t[state.lang] && t[state.lang][key]) || key;

  const frame = $('.frame');
  const hero = $('#hero');
  const slides = $$('.hero__slide', hero);
  const heroDots = $$('[data-hero-dot]', hero);
  const heroCurrent = $('#heroCurrent');
  const progressBar = $('#heroProgress');
  const header = $('#siteHeader');
  const mobileMenu = $('#mobileMenu');
  const menuToggle = $('#menuToggle');
  const menuClose = $('#menuClose');
  const gridToggle = $('#gridToggle');
  const gridCols = $('#gridCols');
  const gridOverlay = $('#gridOverlay');
  const caseDialog = $('#caseDialog');
  const contactDialog = $('#contactDialog');
  const contactForm = $('#contactForm');
  const contactSuccess = $('#contactSuccess');
  const formError = $('#formError');
  const auraChip = $('#auraChip');
  const addToCartBtn = $('[data-add-to-cart]');
  const pulseWidget = $('#pulseWidget');
  const breathBtn = $('[data-breath-toggle]');

  /* ------------------------------------------------------------------------
     Language
     ------------------------------------------------------------------------ */
  function updateAuraChip() {
    if (!auraChip) return;
    const meta = $('.aura-chip__meta', auraChip);
    auraChip.classList.toggle('is-added', state.cartAdded);
    addToCartBtn.setAttribute('aria-pressed', String(state.cartAdded));
    addToCartBtn.setAttribute('aria-label', tr(state.cartAdded ? 'card.aura.added' : 'card.aura.add'));
    meta.textContent = tr(state.cartAdded ? 'card.aura.addedMeta' : 'card.aura.chip');
  }

  function updateBreathUI() {
    if (!pulseWidget || !breathBtn) return;
    pulseWidget.classList.toggle('is-breathing', state.breathing);
    breathBtn.setAttribute('aria-pressed', String(state.breathing));
    breathBtn.setAttribute('aria-label', tr(state.breathing ? 'card.pulse.pause' : 'card.pulse.play'));
  }

  function updateGridButton() {
    if (!gridToggle) return;
    const label = tr(state.grid ? 'grid.hide' : 'grid.toggle');
    gridToggle.setAttribute('aria-label', label);
    gridToggle.setAttribute('title', label);
  }

  function updateGridTag() {
    const tagSpan = $('.grid-overlay__tag span');
    if (!tagSpan) return;
    const gap = getComputedStyle(gridCols).columnGap || getComputedStyle(gridCols).gap || '8px';
    const gapPx = parseInt(gap, 10) || 8;
    tagSpan.textContent = (state.lang === 'ru' ? '12 КОЛОНОК' : '12 COLUMNS') + ' · GAP ' + gapPx + ' PX';
  }

  function applyLanguage() {
    const dict = t[state.lang];
    document.documentElement.lang = state.lang;
    document.title = dict['meta.title'];
    const metaDesc = $('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', dict['meta.desc']);

    $$('[data-i18n]').forEach((el) => { if (dict[el.dataset.i18n] != null) el.textContent = dict[el.dataset.i18n]; });
    $$('[data-i18n-html]').forEach((el) => { if (dict[el.dataset.i18nHtml] != null) el.innerHTML = dict[el.dataset.i18nHtml]; });
    $$('[data-i18n-aria]').forEach((el) => { if (dict[el.dataset.i18nAria] != null) el.setAttribute('aria-label', dict[el.dataset.i18nAria]); });
    $$('[data-i18n-title]').forEach((el) => { if (dict[el.dataset.i18nTitle] != null) el.setAttribute('title', dict[el.dataset.i18nTitle]); });
    $$('[data-i18n-placeholder]').forEach((el) => { if (dict[el.dataset.i18nPlaceholder] != null) el.setAttribute('placeholder', dict[el.dataset.i18nPlaceholder]); });

    heroDots.forEach((dot, i) => dot.setAttribute('aria-label', (state.lang === 'ru' ? 'Слайд ' : 'Slide ') + (i + 1)));

    $$('.lang-switch__btn').forEach((btn) => {
      const active = btn.dataset.lang === state.lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (hero) hero.setAttribute('aria-label', state.lang === 'ru' ? 'Избранные работы' : 'Featured work');
    updateAuraChip();
    updateBreathUI();
    updateGridButton();
    updateGridTag();
    if (caseDialog.open) renderCase(state.activeCase);
  }

  function setLanguage(lang) {
    if (lang !== 'ru' && lang !== 'en') return;
    state.lang = lang;
    try { localStorage.setItem('nika-lang', lang); } catch (e) {}
    applyLanguage();
  }

  $$('.lang-switch__btn').forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  /* ------------------------------------------------------------------------
     Hero slider
     ------------------------------------------------------------------------ */
  let slideIndex = 0;
  const pauseReasons = new Set();

  function setPaused(reason, on) {
    if (on) pauseReasons.add(reason); else pauseReasons.delete(reason);
    hero.classList.toggle('is-paused', pauseReasons.size > 0);
  }

  function restartProgress() {
    if (reduceMotion.matches) return;
    progressBar.style.animation = 'none';
    void progressBar.offsetWidth;
    progressBar.style.animation = '';
  }

  function goToSlide(index) {
    slideIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === slideIndex;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
      slide.inert = !active;
      if (active) {
        const content = $('.hero__content', slide);
        if (content) {
          content.style.animation = 'none';
          void content.offsetWidth;
          content.style.animation = '';
        }
      }
    });
    heroDots.forEach((dot, i) => {
      const active = i === slideIndex;
      dot.classList.toggle('is-active', active);
      if (active) dot.setAttribute('aria-current', 'true'); else dot.removeAttribute('aria-current');
    });
    heroCurrent.textContent = pad(slideIndex + 1);
    restartProgress();
  }

  $('#heroPrev').addEventListener('click', () => goToSlide(slideIndex - 1));
  $('#heroNext').addEventListener('click', () => goToSlide(slideIndex + 1));
  heroDots.forEach((dot) => dot.addEventListener('click', () => goToSlide(Number(dot.dataset.heroDot))));

  progressBar.addEventListener('animationend', () => {
    if (reduceMotion.matches || document.hidden || pauseReasons.size > 0) return;
    goToSlide(slideIndex + 1);
  });

  hero.addEventListener('mouseenter', () => setPaused('hover', true));
  hero.addEventListener('mouseleave', () => setPaused('hover', false));
  hero.addEventListener('focusin', () => setPaused('focus', true));
  hero.addEventListener('focusout', (e) => { if (!hero.contains(e.relatedTarget)) setPaused('focus', false); });

  hero.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); goToSlide(slideIndex - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); goToSlide(slideIndex + 1); }
  });

  let touchStartX = 0, touchStartY = 0;
  hero.addEventListener('touchstart', (e) => {
    const touch = e.changedTouches[0];
    touchStartX = touch.clientX; touchStartY = touch.clientY;
  }, { passive: true });
  hero.addEventListener('touchend', (e) => {
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartX;
    const dy = touch.clientY - touchStartY;
    if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.4) goToSlide(slideIndex + (dx < 0 ? 1 : -1));
  }, { passive: true });

  if (reduceMotion.matches) hero.classList.add('is-autoplay-off');
  const onMotionChange = () => {
    hero.classList.toggle('is-autoplay-off', reduceMotion.matches);
    if (!reduceMotion.matches) restartProgress();
  };
  if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', onMotionChange);
  else if (reduceMotion.addListener) reduceMotion.addListener(onMotionChange);

  document.addEventListener('visibilitychange', () => {
    setPaused('hidden', document.hidden);
  });

  /* ------------------------------------------------------------------------
     Grid overlay
     ------------------------------------------------------------------------ */
  (function buildGrid() {
    if (!gridCols) return;
    for (let i = 1; i <= 12; i++) {
      const col = document.createElement('div');
      col.className = 'grid-overlay__col';
      const label = document.createElement('span');
      label.textContent = pad(i);
      col.appendChild(label);
      gridCols.appendChild(col);
    }
  })();

  function setGrid(on) {
    state.grid = Boolean(on);
    document.body.classList.toggle('show-grid', state.grid);
    gridToggle.setAttribute('aria-pressed', String(state.grid));
    updateGridButton();
    updateGridTag();
  }

  gridToggle.addEventListener('click', () => setGrid(!state.grid));
  window.addEventListener('resize', () => { if (state.grid) updateGridTag(); });

  /* ------------------------------------------------------------------------
     Header state + mobile menu
     ------------------------------------------------------------------------ */
  let scrollTicking = false;
  function onScroll() {
    header.classList.toggle('is-stuck', window.scrollY > 36);
    scrollTicking = false;
  }
  window.addEventListener('scroll', () => {
    if (!scrollTicking) { requestAnimationFrame(onScroll); scrollTicking = true; }
  }, { passive: true });
  onScroll();

  function setMenu(open, returnFocus) {
    const isOpen = Boolean(open);
    if (isOpen && mobileMenu.classList.contains('is-open')) return;
    mobileMenu.classList.toggle('is-open', isOpen);
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    mobileMenu.inert = !isOpen;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    frame.inert = isOpen;
    document.documentElement.classList.toggle('menu-open', isOpen);
    if (isOpen) {
      window.setTimeout(() => menuClose.focus(), 80);
    } else if (returnFocus) {
      menuToggle.focus();
    }
  }
  mobileMenu.inert = true;

  menuToggle.addEventListener('click', () => setMenu(true, false));
  menuClose.addEventListener('click', () => setMenu(false, true));
  $$('[data-menu-link]', mobileMenu).forEach((link) => {
    link.addEventListener('click', () => setMenu(false, false));
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 960 && mobileMenu.classList.contains('is-open')) setMenu(false, false);
  });

  $('#toTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  });

  /* ------------------------------------------------------------------------
     Modals
     ------------------------------------------------------------------------ */
  function anyModalOpen() { return caseDialog.open || contactDialog.open; }

  function syncModalState() {
    const open = anyModalOpen();
    document.documentElement.classList.toggle('modal-open', open);
    setPaused('overlay', open);
  }

  function closeDialog(dialog) {
    if (dialog && dialog.open) dialog.close();
  }

  [caseDialog, contactDialog].forEach((dialog) => {
    dialog.addEventListener('close', () => {
      syncModalState();
      if (dialog === contactDialog) {
        const opener = dialog._opener;
        if (opener && typeof opener.focus === 'function' && document.contains(opener)) {
          window.setTimeout(() => opener.focus(), 20);
        }
      }
    });
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) closeDialog(dialog);
    });
  });

  /* ---------- Case modal ---------- */
  function flowSceneMarkup() {
    return '' +
      '<div class="flow-scene flow-scene--modal">' +
        '<span class="flow-scene__word">FLOW</span>' +
        '<div class="flow-scene__objects">' +
          '<div class="bank-card">' +
            '<div class="bank-card__top"><span class="bank-card__brand">FLOW</span><svg class="bank-card__wave" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9c4-4 10-4 14 0M7.5 12c3-3 6-3 9 0M10 15c1.4-1.4 2.6-1.4 4 0" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg></div>' +
            '<div class="bank-card__chip"></div>' +
            '<div class="bank-card__number"><span>••••</span><span>••••</span><span>••••</span><span>4821</span></div>' +
            '<div class="bank-card__bottom"><span>NIKA ORLOVA</span><span>09/29</span></div>' +
          '</div>' +
          '<div class="flow-chip">' +
            '<div class="flow-chip__head"><span>' + tr('card.flow.balance') + '</span><span class="flow-chip__delta">+12,4%</span></div>' +
            '<b class="flow-chip__amount">248 560 ₽</b>' +
            '<svg class="flow-chip__chart" viewBox="0 0 120 30" preserveAspectRatio="none" aria-hidden="true"><path d="M0 25C10 23 14 16 24 18s16 6 24-3 16-8 26-4 18 4 26-5 14-5 20-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="118" cy="4" r="2.2" fill="currentColor"/></svg>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function tuneSceneMarkup() {
    return '' +
      '<div class="tune-scene tune-scene--modal">' +
        '<div class="tune-scene__glow"></div>' +
        '<div class="tune-stage">' +
          '<div class="phone-slot phone-slot--left"><span class="phone-cord"></span>' +
            '<div class="phone"><span class="phone__island"></span><div class="phone__screen screen--warm">' +
              '<div class="p-status"><span>21:30</span><span class="p-status__dots"><i></i><i></i><i></i></span></div>' +
              '<div class="p-head"><span class="p-brand"><i></i>TUNE</span><span class="p-ava"></span></div>' +
              '<div class="p-wheel"><span class="p-wheel__core">2700<small>K</small></span></div>' +
              '<div class="p-label"><b>Warm light</b><span>Living room</span></div>' +
              '<div class="p-chips"><span class="is-active">Warm</span><span>Focus</span></div>' +
              '<span class="p-home"></span>' +
            '</div></div>' +
          '</div>' +
          '<div class="phone-slot phone-slot--center"><span class="phone-cord"></span>' +
            '<div class="phone phone--center"><span class="phone__island"></span><div class="phone__screen screen--dark">' +
              '<div class="p-status"><span>21:30</span><span class="p-status__dots"><i></i><i></i><i></i></span></div>' +
              '<div class="p-hello"><small>LIVING ROOM</small><b>Good evening</b></div>' +
              '<div class="p-gauge"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="48" fill="none" stroke="rgba(255,244,232,.11)" stroke-width="7"/><circle class="p-gauge__arc" cx="60" cy="60" r="48" fill="none" stroke="#ffa255" stroke-width="7" stroke-linecap="round" stroke-dasharray="301.6" stroke-dashoffset="84" transform="rotate(-90 60 60)"/></svg>' +
                '<div class="p-gauge__center"><b>23°</b><span>Comfort</span></div></div>' +
              '<div class="p-modes"><span class="is-active"><i></i>Light</span><span><i></i>Climate</span><span><i></i>Music</span></div>' +
              '<div class="p-rooms"><span>Living room</span><span>Kitchen</span></div>' +
              '<span class="p-home"></span>' +
            '</div></div>' +
          '</div>' +
          '<div class="phone-slot phone-slot--right"><span class="phone-cord"></span>' +
            '<div class="phone"><span class="phone__island"></span><div class="phone__screen screen--cool">' +
              '<div class="p-status"><span>21:30</span><span class="p-status__dots"><i></i><i></i><i></i></span></div>' +
              '<div class="p-head"><span class="p-brand">SCENES</span><span class="p-ava"></span></div>' +
              '<div class="p-scene"><b>Evening</b><small>19:30 · 40%</small></div>' +
              '<div class="p-slider"><span></span><i></i></div>' +
              '<div class="p-toggles"><span>Light</span><span class="is-on">Climate</span></div>' +
              '<span class="p-home"></span>' +
            '</div></div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  const caseArts = {
    aura: () => '<div class="case-art case-art--photo case-art--aura"><img src="assets/aura-lamp.webp" alt="" width="1200" height="1500"></div>',
    flow: () => '<div class="case-art case-art--flow" aria-hidden="true">' + flowSceneMarkup() + '</div>',
    pulse: () => '<div class="case-art case-art--photo case-art--pulse"><img src="assets/pulse-halo.webp" alt="" width="1200" height="1801"></div>',
    terra: () => '<div class="case-art case-art--photo case-art--terra"><img src="assets/terra.webp" alt="" width="1200" height="1600"></div>',
    tune: () => '<div class="case-art case-art--tune" aria-hidden="true">' + tuneSceneMarkup() + '</div>'
  };

  function renderCase(id) {
    const project = projects[id] || projects.aura;
    const data = project[state.lang] || project.ru;
    state.activeCase = id in projects ? id : 'aura';
    $('#caseIndex').textContent = project.index + ' / ' + pad(projectOrder.length);
    $('#caseMeta').textContent = data.meta;
    $('#caseEyebrow').textContent = data.eyebrow;
    $('#caseTitle').innerHTML = data.title;
    $('#caseDesc').textContent = data.desc;
    $('#caseMetrics').innerHTML = data.metrics.map((m) => '<li><b>' + m[0] + '</b><span>' + m[1] + '</span></li>').join('');
    $('#caseTags').innerHTML = data.tags.map((tag) => '<li>' + tag + '</li>').join('');
    $('#caseVisual').innerHTML = caseArts[project.art]();
    const inner = $('.case-modal__inner', caseDialog);
    if (inner) inner.scrollTop = 0;
  }

  function openCase(id) {
    if (mobileMenu.classList.contains('is-open')) setMenu(false, false);
    caseDialog._opener = document.activeElement;
    renderCase(id);
    if (!caseDialog.open) caseDialog.showModal();
    syncModalState();
    window.setTimeout(() => { const close = $('.modal__close', caseDialog); if (close) close.focus(); }, 30);
  }

  $('#caseNext').addEventListener('click', () => {
    const nextIndex = (projectOrder.indexOf(state.activeCase) + 1) % projectOrder.length;
    renderCase(projectOrder[nextIndex]);
    const visual = $('#caseVisual');
    if (visual && !reduceMotion.matches) {
      visual.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.22,.75,.22,1)' });
    }
  });

  /* ---------- Contact modal ---------- */
  function resetContact() {
    contactForm.reset();
    contactForm.hidden = false;
    contactSuccess.hidden = true;
    formError.hidden = true;
    $$('input[aria-invalid]', contactForm).forEach((el) => el.removeAttribute('aria-invalid'));
  }

  function openContact() {
    if (mobileMenu.classList.contains('is-open')) setMenu(false, false);
    const opener = document.activeElement;
    const fromCase = caseDialog.open;
    if (fromCase) caseDialog.close();
    contactDialog._opener = fromCase ? caseDialog._opener : opener;
    resetContact();
    if (!contactDialog.open) contactDialog.showModal();
    syncModalState();
    window.setTimeout(() => { const first = $('input[name="name"]', contactForm); if (first) first.focus(); }, 60);
  }

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = contactForm.elements.name;
    const contactInput = contactForm.elements.contact;
    const name = nameInput.value.trim();
    const contact = contactInput.value.trim();
    [nameInput, contactInput].forEach((input) => {
      if (input.value.trim()) input.removeAttribute('aria-invalid'); else input.setAttribute('aria-invalid', 'true');
    });
    if (!name || !contact) {
      formError.hidden = false;
      (!name ? nameInput : contactInput).focus();
      return;
    }
    formError.hidden = true;
    const about = contactForm.elements.about.value.trim();
    const needs = $$('input[name="need"]:checked', contactForm).map((el) => el.value);
    const subject = (state.lang === 'ru' ? 'Новый проект' : 'New project') + ' — ' + name;
    const lines = state.lang === 'ru'
      ? ['Имя: ' + name, 'Контакт: ' + contact, 'Задача: ' + (needs.length ? needs.join(', ') : 'обсудим'), '', about]
      : ['Name: ' + name, 'Contact: ' + contact, 'Scope: ' + (needs.length ? needs.join(', ') : 'to discuss'), '', about];
    const mailto = 'mailto:hello@nika.design?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
    window.location.href = mailto;
    contactForm.hidden = true;
    contactSuccess.hidden = false;
    const next = $('button', contactSuccess);
    if (next) next.focus();
  });

  $$('input', contactForm).forEach((input) => {
    input.addEventListener('input', () => {
      input.removeAttribute('aria-invalid');
      const stillInvalid = $$('[aria-invalid="true"]', contactForm).length > 0;
      if (!stillInvalid) formError.hidden = true;
    });
  });

  /* ------------------------------------------------------------------------
     Click delegation
     ------------------------------------------------------------------------ */
  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    const contactTrigger = target.closest('[data-open-contact]');
    if (contactTrigger) { e.preventDefault(); openContact(); return; }

    const closeTrigger = target.closest('[data-close-dialog]');
    if (closeTrigger) { closeDialog(closeTrigger.closest('dialog')); return; }

    const cartBtn = target.closest('[data-add-to-cart]');
    if (cartBtn) {
      e.preventDefault();
      state.cartAdded = !state.cartAdded;
      updateAuraChip();
      if (state.cartAdded && !reduceMotion.matches && auraChip.animate) {
        auraChip.animate([{ transform: 'translateY(-5px) scale(1)' }, { transform: 'translateY(-7px) scale(1.035)' }, { transform: 'translateY(-5px) scale(1)' }], { duration: 420, easing: 'ease-out' });
      }
      return;
    }

    const breathTrigger = target.closest('[data-breath-toggle]');
    if (breathTrigger) {
      e.preventDefault();
      state.breathing = !state.breathing;
      updateBreathUI();
      return;
    }

    const projectTrigger = target.closest('[data-project-open]');
    if (projectTrigger) {
      e.preventDefault();
      openCase(projectTrigger.dataset.projectOpen);
      return;
    }

    const card = target.closest('[data-project-card]');
    if (card) {
      openCase(card.dataset.projectCard);
    }
  });

  /* ------------------------------------------------------------------------
     Keyboard shortcuts
     ------------------------------------------------------------------------ */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (mobileMenu.classList.contains('is-open')) { setMenu(false, true); return; }
      if (state.grid && !anyModalOpen()) { setGrid(false); return; }
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (anyModalOpen() || mobileMenu.classList.contains('is-open')) return;
    const el = e.target;
    if (el instanceof Element && (el.closest('input, textarea, select, [contenteditable="true"]'))) return;
    if (e.key === 'g' || e.key === 'G' || e.key === 'п' || e.key === 'П') {
      e.preventDefault();
      setGrid(!state.grid);
    }
  });

  /* ------------------------------------------------------------------------
     Subtle pointer parallax on FLOW
     ------------------------------------------------------------------------ */
  const flowCard = $('.project--flow');
  if (flowCard && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    flowCard.addEventListener('pointermove', (e) => {
      if (reduceMotion.matches || e.pointerType !== 'mouse') return;
      const rect = flowCard.getBoundingClientRect();
      const mx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
      const my = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2));
      flowCard.style.setProperty('--mx', mx.toFixed(3));
      flowCard.style.setProperty('--my', my.toFixed(3));
    });
    flowCard.addEventListener('pointerleave', () => {
      flowCard.style.setProperty('--mx', '0');
      flowCard.style.setProperty('--my', '0');
    });
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  (function init() {
    let saved = null;
    try { saved = localStorage.getItem('nika-lang'); } catch (e) {}
    state.lang = saved === 'en' ? 'en' : 'ru';
    applyLanguage();
    slides.forEach((slide, i) => {
      const active = i === 0;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
      slide.inert = !active;
    });
    slideIndex = 0;
    heroCurrent.textContent = '01';
  })();
})();
