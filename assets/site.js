(function () {
  'use strict';

  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  var menuToggle = document.querySelector('.menu-toggle');
  var mobileNav = document.getElementById('mobileNav');
  var mobileNavClose = document.querySelector('.mobile-nav-close');

  function openMenu() {
    if (!mobileNav) return;
    mobileNav.classList.add('is-open');
    mobileNav.setAttribute('aria-hidden', 'false');
    document.body.classList.add('menu-open');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
  }

  function closeMenu() {
    if (!mobileNav) return;
    mobileNav.classList.remove('is-open');
    mobileNav.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-open');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      if (mobileNav && mobileNav.classList.contains('is-open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  if (mobileNavClose) mobileNavClose.addEventListener('click', closeMenu);

  if (mobileNav) {
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeMenu();
  });

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealItems = document.querySelectorAll('[data-reveal]');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (el) { el.classList.add('reveal', 'is-visible'); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealItems.forEach(function (el) {
      el.classList.add('reveal');
      observer.observe(el);
    });
  }

  var todayHours = {
    0: 'Сьогодні вихідний',
    1: 'Сьогодні: 9:00–18:00',
    2: 'Сьогодні: 9:00–18:00',
    3: 'Сьогодні: 9:00–18:00',
    4: 'Сьогодні: 9:00–18:30',
    5: 'Сьогодні: 9:00–18:00',
    6: 'Сьогодні: 9:00–17:00'
  };
  var todayIndex = new Date().getDay();
  document.querySelectorAll('[data-today-hours]').forEach(function (el) {
    el.textContent = todayHours[todayIndex];
  });

  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();

(function () {
  'use strict';

  var dayIndex = new Date().getDay();
  document.querySelectorAll('.hours-row[data-day]').forEach(function (row) {
    if (Number(row.getAttribute('data-day')) === dayIndex) {
      row.classList.add('is-today');
    }
  });

  var faqItems = document.querySelectorAll('.faq-item');

  function setFaqState(item, open) {
    var button = item.querySelector('.faq-question');
    var answer = item.querySelector('.faq-answer');
    if (!button || !answer) return;
    item.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
    answer.style.maxHeight = open ? answer.scrollHeight + 'px' : '0px';
  }

  faqItems.forEach(function (item) {
    var button = item.querySelector('.faq-question');
    if (!button) return;
    setFaqState(item, item.classList.contains('is-open'));
    button.addEventListener('click', function () {
      var willOpen = !item.classList.contains('is-open');
      faqItems.forEach(function (other) { setFaqState(other, false); });
      if (willOpen) setFaqState(item, true);
    });
  });

  window.addEventListener('resize', function () {
    document.querySelectorAll('.faq-item.is-open').forEach(function (item) {
      setFaqState(item, true);
    });
  });

  var filterButtons = document.querySelectorAll('.filter-chip');
  var worksGrid = document.getElementById('worksGrid');
  var worksCount = document.getElementById('worksCount');
  var workCards = worksGrid ? Array.prototype.slice.call(worksGrid.querySelectorAll('.work-card')) : [];

  function pluralWorks(n) {
    var mod100 = n % 100;
    var mod10 = n % 10;
    if (mod100 >= 11 && mod100 <= 14) return 'робіт';
    if (mod10 === 1) return 'робота';
    if (mod10 >= 2 && mod10 <= 4) return 'роботи';
    return 'робіт';
  }

  function updateWorksCount() {
    if (!worksCount) return;
    var visible = workCards.filter(function (card) { return !card.classList.contains('is-hidden'); }).length;
    worksCount.textContent = visible + ' ' + pluralWorks(visible);
  }

  if (worksGrid && filterButtons.length) {
    filterButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        var filter = button.getAttribute('data-filter');
        filterButtons.forEach(function (chip) {
          var active = chip === button;
          chip.classList.toggle('is-active', active);
          chip.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        workCards.forEach(function (card) {
          var show = filter === 'all' || card.getAttribute('data-cat') === filter;
          card.classList.toggle('is-hidden', !show);
        });
        updateWorksCount();
      });
    });
    updateWorksCount();
  }

  var lightboxItems = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));

  if (lightboxItems.length) {
    var lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Перегляд зображень');
    lightbox.setAttribute('aria-hidden', 'true');
    lightbox.innerHTML =
      '<div class="lightbox-stage">' +
        '<img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" alt="">' +
        '<p class="lightbox-caption"></p>' +
      '</div>' +
      '<button class="lightbox-close" type="button" aria-label="Закрити перегляд">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>' +
      '</button>' +
      '<button class="lightbox-prev" type="button" aria-label="Попереднє фото">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>' +
      '</button>' +
      '<button class="lightbox-next" type="button" aria-label="Наступне фото">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>' +
      '</button>';
    document.body.appendChild(lightbox);

    var lightboxImage = lightbox.querySelector('img');
    var lightboxCaption = lightbox.querySelector('.lightbox-caption');
    var closeButton = lightbox.querySelector('.lightbox-close');
    var prevButton = lightbox.querySelector('.lightbox-prev');
    var nextButton = lightbox.querySelector('.lightbox-next');
    var gallery = [];
    var currentIndex = 0;
    var lastFocus = null;

    function visibleItems() {
      return lightboxItems.filter(function (item) {
        return !item.classList.contains('is-hidden') && item.offsetParent !== null;
      });
    }

    function showImage(index) {
      if (!gallery.length) return;
      currentIndex = (index + gallery.length) % gallery.length;
      var item = gallery[currentIndex];
      var full = item.getAttribute('data-full') || (item.querySelector('img') ? item.querySelector('img').src : '');
      var caption = item.getAttribute('data-caption') || (item.querySelector('img') ? item.querySelector('img').alt : '');
      lightboxImage.src = full;
      lightboxImage.alt = caption;
      lightboxCaption.textContent = caption;
      var nextItem = gallery[(currentIndex + 1) % gallery.length];
      var nextSrc = nextItem.getAttribute('data-full');
      if (nextSrc) { var preload = new Image(); preload.src = nextSrc; }
    }

    function openLightbox(item) {
      gallery = visibleItems();
      var index = gallery.indexOf(item);
      if (index === -1) return;
      lastFocus = document.activeElement;
      showImage(index);
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('lightbox-open');
      closeButton.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('lightbox-open');
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    }

    lightboxItems.forEach(function (item) {
      item.addEventListener('click', function () { openLightbox(item); });
    });

    closeButton.addEventListener('click', closeLightbox);
    prevButton.addEventListener('click', function () { showImage(currentIndex - 1); });
    nextButton.addEventListener('click', function () { showImage(currentIndex + 1); });
    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', function (event) {
      if (!lightbox.classList.contains('is-open')) return;
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showImage(currentIndex - 1);
      if (event.key === 'ArrowRight') showImage(currentIndex + 1);
    });

    var touchStartX = null;
    lightbox.addEventListener('touchstart', function (event) {
      touchStartX = event.changedTouches[0].clientX;
    }, { passive: true });
    lightbox.addEventListener('touchend', function (event) {
      if (touchStartX === null) return;
      var delta = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(delta) > 45) {
        showImage(delta > 0 ? currentIndex - 1 : currentIndex + 1);
      }
      touchStartX = null;
    }, { passive: true });
  }
})();
