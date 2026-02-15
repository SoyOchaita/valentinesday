/* ============================================================
   PARA TI, MI AMOR ❤️
   Script — Interactividad romántica premium
   Flipbook · Galería · Lightbox · Dark mode · Toast
   ============================================================ */

;(function () {
  'use strict';

  /* ===================== CONSTANTES ===================== */
  const TOTAL_PHOTOS = 30;
  const PHOTO_PATH   = 'assets/photos/';

  /* Frases románticas — una por cada foto */
  const FRASES = [
    'Desde el primer momento supe que eras especial ❤️',
    'Tu sonrisa es mi lugar favorito en el mundo',
    'Contigo los días grises se vuelven de colores',
    'Cada momento juntos es un tesoro que guardo',
    'Eres la razón de mis sonrisas más sinceras',
    'Mi corazón late más fuerte cuando estás cerca',
    'Amar es poco para lo que siento por ti',
    'Eres mi mejor decisión, hoy y siempre',
    'Contigo descubrí lo que realmente significa amar',
    'Tu abrazo es mi refugio perfecto',
    'Cada día a tu lado es mi día favorito',
    'Eres todo lo que soñé y mucho más',
    'Gracias por ser mi compañera de vida',
    'Tu risa es la melodía más hermosa que conozco',
    'Me haces querer ser la mejor versión de mí',
    'Eres mi presente favorito y mi futuro soñado',
    'Contigo cada 15 es una celebración de amor',
    'Tu amor me inspira a dar lo mejor de mí',
    'Eres la calma en medio de mi tormenta',
    'No cambiaría ni un segundo de nuestra historia',
    'Mi amor por ti crece con cada amanecer',
    'Eres mi persona favorita en todo el universo',
    'Juntos somos invencibles, mi amor bella',
    'Tu mirada es el hogar al que siempre quiero volver',
    'Eres la poesía más hermosa que he leído',
    'Cada foto nuestra cuenta una historia de amor',
    'Contigo aprendí que el amor verdadero sí existe',
    'Eres mi todo, mi gordita bella ❤️',
    'Nuestra historia apenas comienza y ya es perfecta',
    'Te amo infinitamente, hoy, mañana y siempre ❤️'
  ];

  /* ===================== UTILIDADES ===================== */

  /** Genera la ruta de la foto dado su índice (0-based) */
  function photoSrc(index) {
    return PHOTO_PATH + String(index + 1).padStart(2, '0') + '.jpg';
  }

  /** Shorthand para querySelector */
  function $(sel, ctx) {
    return (ctx || document).querySelector(sel);
  }

  /** Shorthand para querySelectorAll */
  function $$(sel, ctx) {
    return (ctx || document).querySelectorAll(sel);
  }

  /* ===================== DARK MODE ===================== */
  const btnTheme  = $('#btnTheme');
  const themeIcon = $('.theme-icon');
  const THEME_KEY = 'amor_theme';

  function applyTheme(dark) {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    themeIcon.textContent = dark ? '☀️' : '🌙';
    btnTheme.title = dark ? 'Modo día' : 'Modo noche';
    try { localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light'); } catch (_) {}
  }

  /* Inicializar con preferencia guardada o del sistema */
  (function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (_) {}
    if (saved) {
      applyTheme(saved === 'dark');
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      applyTheme(prefersDark);
    }
  })();

  btnTheme.addEventListener('click', function () {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    applyTheme(!isDark);
    showToast(!isDark ? '🌙 Modo noche activado' : '☀️ Modo día activado');
  });

  /* ===================== HEADER SCROLL ===================== */
  const header = $('#header');
  let lastScroll = 0;

  window.addEventListener('scroll', function () {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 30);
    lastScroll = y;
  }, { passive: true });

  /* ===================== TOAST ===================== */
  const toastEl   = $('#toast');
  const toastText = $('#toastText');
  let toastTimer  = null;

  function showToast(msg, duration) {
    duration = duration || 3000;
    clearTimeout(toastTimer);
    toastText.textContent = msg;
    toastEl.hidden = false;
    /* Forzar reflow para reiniciar transición */
    void toastEl.offsetWidth;
    toastEl.classList.add('show');
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('show');
      setTimeout(function () { toastEl.hidden = true; }, 400);
    }, duration);
  }

  /* Toast romántico de bienvenida */
  setTimeout(function () {
    showToast('💕 Ya pueees… esto es para ti, amorcito', 4500);
  }, 2200);

  /* ===================== INTERSECTION OBSERVER ===================== */
  /** Observador genérico que agrega clase 'visible' al entrar al viewport */
  function createRevealObserver(selector, options) {
    var opts = options || {};
    var threshold = opts.threshold || 0.15;
    var stagger   = opts.stagger   || 0;

    var targets = $$(selector);
    if (!targets.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          if (stagger) {
            var idx = Array.from(targets).indexOf(entry.target);
            entry.target.style.transitionDelay = (idx * stagger) + 'ms';
          }
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: threshold });

    targets.forEach(function (el) { observer.observe(el); });
  }

  /* Revelar la carta/pergamino */
  createRevealObserver('.paper', { threshold: 0.1 });

  /* ===================== FLIPBOOK / LIBRO ===================== */
  var bookContainer = $('#bookContainer');
  var bookPrev      = $('#bookPrev');
  var bookNext      = $('#bookNext');
  var bookCounter   = $('#bookCounter');
  var currentPage   = 0;

  /* Generar todas las páginas */
  (function buildBook() {
    for (var i = 0; i < TOTAL_PHOTOS; i++) {
      var page = document.createElement('div');
      page.className = 'book-page' + (i === 0 ? ' active' : '');
      page.setAttribute('data-index', i);

      page.innerHTML =
        '<div class="book-page-img-wrapper">' +
          '<img class="book-page-img" src="' + photoSrc(i) + '" alt="Foto ' + (i + 1) + '" loading="lazy" />' +
        '</div>' +
        '<div class="book-page-caption">' + FRASES[i] + '</div>';

      bookContainer.appendChild(page);
    }
  })();

  var bookPages = $$('.book-page');

  function goToPage(newIdx, direction) {
    if (newIdx < 0 || newIdx >= TOTAL_PHOTOS || newIdx === currentPage) return;

    var oldPage = bookPages[currentPage];
    var newPage = bookPages[newIdx];

    /* Clase de salida según dirección */
    var exitClass = direction === 'next' ? 'exit-left' : 'exit-right';

    oldPage.classList.remove('active');
    oldPage.classList.add(exitClass);

    /* Limpiar clase de salida después de la transición */
    setTimeout(function () { oldPage.classList.remove(exitClass); }, 550);

    newPage.classList.add('active');

    currentPage = newIdx;
    updateBookControls();
  }

  function updateBookControls() {
    bookCounter.textContent = (currentPage + 1) + ' / ' + TOTAL_PHOTOS;
    bookPrev.disabled = currentPage === 0;
    bookNext.disabled = currentPage === TOTAL_PHOTOS - 1;
  }

  bookPrev.addEventListener('click', function () {
    goToPage(currentPage - 1, 'prev');
  });

  bookNext.addEventListener('click', function () {
    goToPage(currentPage + 1, 'next');
  });

  /* Soporte teclado para el libro */
  document.addEventListener('keydown', function (e) {
    /* Solo si la sección del libro está visible en pantalla */
    var libroSection = $('#libro');
    var rect = libroSection.getBoundingClientRect();
    var visible = rect.top < window.innerHeight && rect.bottom > 0;
    if (!visible) return;

    if (e.key === 'ArrowLeft')  goToPage(currentPage - 1, 'prev');
    if (e.key === 'ArrowRight') goToPage(currentPage + 1, 'next');
  });

  /* Soporte swipe táctil para el libro */
  (function bookSwipe() {
    var startX  = 0;
    var startY  = 0;
    var swiping = false;

    bookContainer.addEventListener('touchstart', function (e) {
      startX  = e.touches[0].clientX;
      startY  = e.touches[0].clientY;
      swiping = true;
    }, { passive: true });

    bookContainer.addEventListener('touchend', function (e) {
      if (!swiping) return;
      swiping = false;

      var endX = e.changedTouches[0].clientX;
      var endY = e.changedTouches[0].clientY;
      var dx   = endX - startX;
      var dy   = endY - startY;

      /* Solo swipe horizontal significativo */
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) goToPage(currentPage + 1, 'next');
        else        goToPage(currentPage - 1, 'prev');
      }
    }, { passive: true });
  })();

  updateBookControls();

  /* ===================== GALERÍA ===================== */
  var galleryGrid = $('#galleryGrid');

  (function buildGallery() {
    for (var i = 0; i < TOTAL_PHOTOS; i++) {
      var item = document.createElement('div');
      item.className = 'gallery-item';
      item.setAttribute('tabindex', '0');
      item.setAttribute('role', 'button');
      item.setAttribute('aria-label', 'Ver foto ' + (i + 1));
      item.setAttribute('data-index', i);

      item.innerHTML =
        '<div class="gallery-img-wrapper">' +
          '<img class="gallery-img" src="' + photoSrc(i) + '" alt="Foto ' + (i + 1) + '" loading="lazy" />' +
        '</div>' +
        '<p class="gallery-caption">' + FRASES[i] + '</p>';

      galleryGrid.appendChild(item);
    }

    /* Revelar con stagger */
    createRevealObserver('.gallery-item', { threshold: 0.05, stagger: 60 });
  })();

  /* ===================== LIGHTBOX ===================== */
  var lightbox        = $('#lightbox');
  var lightboxOverlay = $('#lightboxOverlay');
  var lightboxClose   = $('#lightboxClose');
  var lightboxImg     = $('#lightboxImg');
  var lightboxCaption = $('#lightboxCaption');
  var lightboxCounter = $('#lightboxCounter');
  var lightboxPrev    = $('#lightboxPrev');
  var lightboxNext    = $('#lightboxNext');
  var lightboxIdx     = 0;
  var previousFocus   = null;

  function openLightbox(idx) {
    lightboxIdx = idx;
    previousFocus = document.activeElement;
    updateLightbox();
    lightbox.hidden = false;
    /* Forzar reflow */
    void lightbox.offsetWidth;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(function () {
      lightbox.hidden = true;
    }, 360);
    if (previousFocus) previousFocus.focus();
  }

  function updateLightbox() {
    lightboxImg.src       = photoSrc(lightboxIdx);
    lightboxImg.alt       = 'Foto ' + (lightboxIdx + 1);
    lightboxCaption.textContent = FRASES[lightboxIdx];
    lightboxCounter.textContent = (lightboxIdx + 1) + ' / ' + TOTAL_PHOTOS;
  }

  function lightboxGo(dir) {
    lightboxIdx = (lightboxIdx + dir + TOTAL_PHOTOS) % TOTAL_PHOTOS;
    updateLightbox();
  }

  /* Eventos del lightbox */
  lightboxClose.addEventListener('click', closeLightbox);
  lightboxOverlay.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', function () { lightboxGo(-1); });
  lightboxNext.addEventListener('click', function () { lightboxGo(1); });

  /* Click/Enter en galería abre lightbox */
  galleryGrid.addEventListener('click', function (e) {
    var item = e.target.closest('.gallery-item');
    if (item) openLightbox(parseInt(item.getAttribute('data-index'), 10));
  });

  galleryGrid.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      var item = e.target.closest('.gallery-item');
      if (item) {
        e.preventDefault();
        openLightbox(parseInt(item.getAttribute('data-index'), 10));
      }
    }
  });

  /* Teclado: ESC cierra, flechas navegan */
  document.addEventListener('keydown', function (e) {
    if (!lightbox.classList.contains('open')) return;

    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowLeft')  lightboxGo(-1);
    if (e.key === 'ArrowRight') lightboxGo(1);
  });

  /* Swipe en lightbox */
  (function lightboxSwipe() {
    var startX = 0;

    lightbox.addEventListener('touchstart', function (e) {
      startX = e.touches[0].clientX;
    }, { passive: true });

    lightbox.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) {
        if (dx < 0) lightboxGo(1);
        else        lightboxGo(-1);
      }
    }, { passive: true });
  })();

  /* ===================== SMOOTH SCROLL NAV LINKS ===================== */
  $$('.nav-links a, .hero-cta').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        var target = $(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          history.pushState(null, '', href);
        }
      }
    });
  });

  /* ===================== PARTICLES HERO ===================== */
  (function heroParticles() {
    var container = $('.hero-particles');
    if (!container) return;

    /* Respetar reduced motion */
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    for (var i = 0; i < 25; i++) {
      var dot = document.createElement('span');
      dot.style.cssText =
        'position:absolute;' +
        'width:' + (2 + Math.random() * 3) + 'px;' +
        'height:' + (2 + Math.random() * 3) + 'px;' +
        'background:' + (Math.random() > 0.5 ? 'var(--rosa-pastel)' : 'var(--dorado-claro)') + ';' +
        'border-radius:50%;' +
        'left:' + (Math.random() * 100) + '%;' +
        'top:' + (Math.random() * 100) + '%;' +
        'opacity:' + (0.15 + Math.random() * 0.25) + ';' +
        'animation:floatHeart ' + (10 + Math.random() * 15) + 's linear infinite;' +
        'animation-delay:' + (Math.random() * 10) + 's;' +
        'pointer-events:none;';
      container.appendChild(dot);
    }
  })();

  /* ===================== FIN ===================== */
  console.log('💕 Hecho con amor para mi gordita bella.');

})();
