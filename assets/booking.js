(function () {
  'use strict';

  var CATEGORIES = [
    { id: 'hair', name: 'Волосся' },
    { id: 'nails', name: 'Манікюр і педикюр' },
    { id: 'eyes', name: 'Вії та брови' },
    { id: 'makeup', name: 'Макіяж' }
  ];

  var SERVICES = [
    { id: 'hair-color', cat: 'hair', name: 'Складне фарбування', price: [1500, 4500], duration: 180 },
    { id: 'hair-keratin', cat: 'hair', name: 'Кератин / ботокс', price: [1500, 4000], duration: 180 },
    { id: 'hair-ext', cat: 'hair', name: 'Нарощування волосся', price: [3500, 6500], duration: 240 },
    { id: 'hair-restore', cat: 'hair', name: 'Відновлення волосся', price: [1000, 2500], duration: 120 },
    { id: 'manicure-gel', cat: 'nails', name: 'Гель-лак', price: [500, 550], duration: 90 },
    { id: 'manicure-strength', cat: 'nails', name: 'Укріплення гелем', price: [550, 600], duration: 90 },
    { id: 'manicure-ext', cat: 'nails', name: 'Нарощування нігтів', price: [700, 950], duration: 120 },
    { id: 'pedicure', cat: 'nails', name: 'Педикюр', price: [500, 650], duration: 90 },
    { id: 'lashes-2d', cat: 'eyes', name: 'Нарощування вій 2D–3D', price: [600, 850], duration: 150 },
    { id: 'lashes-4d', cat: 'eyes', name: 'Нарощування вій 4D–5D', price: [700, 950], duration: 180 },
    { id: 'lashes-mega', cat: 'eyes', name: 'Мега-обʼєм', price: [900, 900], duration: 210 },
    { id: 'lashes-lam', cat: 'eyes', name: 'Ламінування вій', price: [700, 700], duration: 90 },
    { id: 'brows-lam', cat: 'eyes', name: 'Ламінування брів', price: [500, 500], duration: 60 },
    { id: 'brows-color', cat: 'eyes', name: 'Фарбування + корекція брів', price: [200, 300], duration: 60 },
    { id: 'makeup-day', cat: 'makeup', name: 'Денний / вечірній макіяж', price: [700, 1000], duration: 90 },
    { id: 'makeup-bride', cat: 'makeup', name: 'Весільний макіяж', price: [1500, 1500], duration: 90 },
    { id: 'hair-style', cat: 'makeup', name: 'Зачіска / укладка', price: [500, 1500], duration: 90 }
  ];

  var MASTERS = [
    { id: 'olena', name: 'Олена', role: 'перукар-колорист', photo: 'img/master-olena.jpg', cats: ['hair'], note: 'фарбування · кератин · ботокс' },
    { id: 'khrystyna', name: 'Христина', role: 'перукар-стиліст', photo: 'img/master-khrystyna.jpg', cats: ['hair', 'makeup'], note: 'зачіски · укладки · нарощування' },
    { id: 'maria', name: 'Марія', role: 'манікюр і педикюр', photo: 'img/master-maria.jpg', cats: ['nails'], note: 'гель-лак · укріплення · педикюр' },
    { id: 'sofia', name: 'Софія', role: 'вії · брови · макіяж', photo: 'img/master-sofia.jpg', cats: ['eyes', 'makeup'], note: 'вії · брови · макіяж' }
  ];

  var SCHEDULE = {
    0: null,
    1: ['09:00', '18:00'],
    2: ['09:00', '18:00'],
    3: ['09:00', '18:00'],
    4: ['09:00', '18:30'],
    5: ['09:00', '18:00'],
    6: ['09:00', '17:00']
  };

  var WEEKDAY_SHORT = ['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  var MONTH_SHORT = ['січ', 'лют', 'бер', 'кві', 'тра', 'чер', 'лип', 'сер', 'вер', 'жов', 'лис', 'гру'];
  var WEEKDAY_FULL = ['неділя', 'понеділок', 'вівторок', 'середа', 'четвер', 'пʼятниця', 'субота'];
  var MONTH_FULL = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];

  var ICON_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>';
  var ICON_USER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 21c.7-4 3.9-6 7.5-6s6.8 2 7.5 6"/></svg>';

  var state = {
    cat: null,
    serviceId: null,
    masterId: null,
    dateKey: null,
    time: null,
    step: 1
  };

  var catTabs = document.getElementById('catTabs');
  var serviceOptions = document.getElementById('serviceOptions');
  var serviceNext = document.getElementById('serviceNext');
  var masterOptions = document.getElementById('masterOptions');
  var masterNext = document.getElementById('masterNext');
  var masterBack = document.getElementById('masterBack');
  var dateStrip = document.getElementById('dateStrip');
  var slots = document.getElementById('slots');
  var timeNext = document.getElementById('timeNext');
  var timeBack = document.getElementById('timeBack');
  var form = document.getElementById('bookingForm');
  var formBack = document.getElementById('formBack');
  var nameInput = document.getElementById('clientName');
  var phoneInput = document.getElementById('clientPhone');
  var commentInput = document.getElementById('clientComment');
  var nameError = document.getElementById('nameError');
  var phoneError = document.getElementById('phoneError');
  var resetButton = document.getElementById('resetBooking');
  var successPanel = document.getElementById('panel-success');
  var calendarLink = document.getElementById('calendarLink');

  var summary = {
    service: document.getElementById('summaryService'),
    master: document.getElementById('summaryMaster'),
    date: document.getElementById('summaryDate'),
    time: document.getElementById('summaryTime'),
    duration: document.getElementById('summaryDuration'),
    total: document.getElementById('summaryTotal')
  };

  var success = {
    service: document.getElementById('successService'),
    master: document.getElementById('successMaster'),
    date: document.getElementById('successDate'),
    time: document.getElementById('successTime'),
    total: document.getElementById('successTotal')
  };

  if (!catTabs || !serviceOptions || !form) return;

  function pad(value) {
    return String(value).padStart(2, '0');
  }

  function keyOf(date) {
    return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate());
  }

  function parseKey(key) {
    var parts = key.split('-').map(Number);
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function toMinutes(value) {
    var parts = value.split(':').map(Number);
    return parts[0] * 60 + parts[1];
  }

  function fromMinutes(value) {
    return pad(Math.floor(value / 60)) + ':' + pad(value % 60);
  }

  function formatNumber(value) {
    return value.toLocaleString('uk-UA').replace(/\u00A0/g, ' ');
  }

  function priceLabel(service) {
    var min = service.price[0];
    var max = service.price[1];
    if (min === max) return formatNumber(min) + ' ₴';
    return formatNumber(min) + '–' + formatNumber(max) + ' ₴';
  }

  function durationLabel(minutes) {
    var hours = Math.floor(minutes / 60);
    var rest = minutes % 60;
    if (hours && rest) return hours + ' год ' + rest + ' хв';
    if (hours) return hours + ' год';
    return rest + ' хв';
  }

  function formatDateShort(key) {
    var date = parseKey(key);
    return date.getDate() + ' ' + MONTH_SHORT[date.getMonth()] + ', ' + WEEKDAY_SHORT[date.getDay()].toLowerCase();
  }

  function formatDateFull(key) {
    var date = parseKey(key);
    return date.getDate() + ' ' + MONTH_FULL[date.getMonth()] + ', ' + WEEKDAY_FULL[date.getDay()];
  }

  function findService(id) {
    return SERVICES.filter(function (item) { return item.id === id; })[0] || null;
  }

  function findMaster(id) {
    return MASTERS.filter(function (item) { return item.id === id; })[0] || null;
  }

  function eligibleMasters() {
    var service = findService(state.serviceId);
    if (!service) return [];
    return MASTERS.filter(function (master) {
      return master.cats.indexOf(service.cat) !== -1;
    });
  }

  function hashString(value) {
    var hash = 2166136261;
    for (var i = 0; i < value.length; i += 1) {
      hash ^= value.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function isBusy(date, time, masterId) {
    var key = keyOf(date) + '|' + time + '|' + (masterId || 'any');
    return hashString(key) % 100 < 38;
  }

  function slotsFor(date, service, masterId) {
    var schedule = SCHEDULE[date.getDay()];
    if (!schedule || !service) return [];

    var start = toMinutes(schedule[0]);
    var end = toMinutes(schedule[1]) - service.duration;
    if (end < start) return [];

    var now = new Date();
    var isToday = keyOf(now) === keyOf(date);
    var minStart = isToday ? now.getHours() * 60 + now.getMinutes() + 120 : -1;
    var result = [];

    for (var minutes = start; minutes <= end; minutes += 30) {
      if (minutes < minStart) continue;
      var time = fromMinutes(minutes);
      result.push({ time: time, busy: isBusy(date, time, masterId) });
    }

    return result;
  }

  function upcomingDates() {
    var dates = [];
    var cursor = new Date();
    cursor.setHours(0, 0, 0, 0);
    for (var i = 0; i < 21 && dates.length < 14; i += 1) {
      var date = new Date(cursor);
      date.setDate(cursor.getDate() + i);
      if (date.getDay() === 0) continue;
      dates.push(date);
    }
    return dates;
  }

  function setStepState() {
    document.querySelectorAll('.step').forEach(function (step) {
      var number = Number(step.getAttribute('data-step'));
      step.classList.toggle('is-active', number === state.step);
      step.classList.toggle('is-done', number < state.step);
    });
  }

  function goTo(step) {
    state.step = step;
    document.querySelectorAll('.panel').forEach(function (panel) {
      panel.hidden = true;
    });
    successPanel.hidden = true;

    var id = {
      1: 'panel-service',
      2: 'panel-master',
      3: 'panel-time',
      4: 'panel-form',
      5: 'panel-success'
    }[step];

    var panel = document.getElementById(id);
    if (panel) panel.hidden = false;
    if (step === 3) renderTimeStep();

    setStepState();

    if (panel) {
      var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      panel.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  }

  function updateButtons() {
    serviceNext.disabled = !state.serviceId;
    masterNext.disabled = !state.masterId;
    timeNext.disabled = !state.time;
  }

  function updateSummary() {
    var service = findService(state.serviceId);
    var master = state.masterId === 'any' ? null : findMaster(state.masterId);

    summary.service.textContent = service ? service.name : '—';
    summary.master.textContent = state.masterId === 'any' ? 'Будь-який майстер' : (master ? master.name : '—');
    summary.date.textContent = state.dateKey ? formatDateShort(state.dateKey) : '—';
    summary.time.textContent = state.time || '—';
    summary.duration.textContent = service ? durationLabel(service.duration) : '—';
    summary.total.textContent = service ? priceLabel(service) : '—';

    if (service) {
      success.service.textContent = service.name;
      success.master.textContent = state.masterId === 'any' ? 'Будь-який майстер' : (master ? master.name : '—');
      success.date.textContent = state.dateKey ? formatDateFull(state.dateKey) : '—';
      success.time.textContent = state.time || '—';
      success.total.textContent = priceLabel(service);
    }

    updateButtons();
  }

  function renderCatTabs() {
    catTabs.innerHTML = CATEGORIES.map(function (category) {
      var active = category.id === state.cat;
      return '<button class="cat-tab' + (active ? ' is-active' : '') + '" type="button" role="tab" aria-selected="' + active + '" data-cat="' + category.id + '">' + category.name + '</button>';
    }).join('');

    catTabs.querySelectorAll('.cat-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        selectCategory(tab.getAttribute('data-cat'));
      });
    });
  }

  function renderServiceOptions() {
    var items = SERVICES.filter(function (service) {
      return service.cat === state.cat;
    });

    serviceOptions.innerHTML = items.map(function (service) {
      var selected = service.id === state.serviceId;
      return '<button class="service-option' + (selected ? ' is-selected' : '') + '" type="button" data-service="' + service.id + '" aria-pressed="' + selected + '">' +
        '<span class="service-option-check">' + ICON_CHECK + '</span>' +
        '<span class="service-option-name">' + service.name + '</span>' +
        '<span class="service-option-meta">' + durationLabel(service.duration) + ' у салоні</span>' +
        '<span class="service-option-price">' + priceLabel(service) + '</span>' +
        '</button>';
    }).join('');

    serviceOptions.querySelectorAll('.service-option').forEach(function (option) {
      option.addEventListener('click', function () {
        selectService(option.getAttribute('data-service'));
      });
    });
  }

  function renderMasterOptions() {
    var service = findService(state.serviceId);
    var masters = service ? eligibleMasters() : MASTERS.filter(function (master) {
      return master.cats.indexOf(state.cat) !== -1;
    });
    var anySelected = state.masterId === 'any';
    var html = '<button class="master-option' + (anySelected ? ' is-selected' : '') + '" type="button" data-master="any" aria-pressed="' + anySelected + '">' +
      '<span class="master-option-photo master-option-photo--icon">' + ICON_USER + '</span>' +
      '<span class="master-option-info">' +
        '<span class="master-option-name">Будь-який</span>' +
        '<span class="master-option-role">вільний майстер</span>' +
        '<span class="master-option-note">Підберемо найближче вікно</span>' +
      '</span>' +
      '</button>';

    html += masters.map(function (master) {
      var selected = master.id === state.masterId;
      return '<button class="master-option' + (selected ? ' is-selected' : '') + '" type="button" data-master="' + master.id + '" aria-pressed="' + selected + '">' +
        '<span class="master-option-photo"><img src="' + master.photo + '" alt="' + master.name + '"></span>' +
        '<span class="master-option-info">' +
          '<span class="master-option-name">' + master.name + '</span>' +
          '<span class="master-option-role">' + master.role + '</span>' +
          '<span class="master-option-note">' + master.note + '</span>' +
        '</span>' +
        '</button>';
    }).join('');

    masterOptions.innerHTML = html;

    masterOptions.querySelectorAll('.master-option').forEach(function (option) {
      option.addEventListener('click', function () {
        selectMaster(option.getAttribute('data-master'));
      });
    });
  }

  function renderTimeStep() {
    var service = findService(state.serviceId);
    if (!service) return;

    var data = upcomingDates().map(function (date) {
      var list = slotsFor(date, service, state.masterId);
      var free = list.filter(function (slot) { return !slot.busy; }).length;
      return { date: date, key: keyOf(date), free: free };
    });

    var current = data.filter(function (item) {
      return item.key === state.dateKey && item.free > 0;
    })[0];

    if (!current) {
      current = data.filter(function (item) { return item.free > 0; })[0] || data[0];
    }

    if (current) {
      if (state.dateKey !== current.key) {
        state.dateKey = current.key;
        state.time = null;
      }
    } else {
      state.dateKey = null;
      state.time = null;
    }

    dateStrip.innerHTML = data.map(function (item) {
      var active = item.key === state.dateKey;
      var disabled = item.free === 0;
      return '<button class="date-chip' + (active ? ' is-active' : '') + '" type="button" data-date="' + item.key + '"' + (disabled ? ' disabled' : '') + ' aria-pressed="' + active + '">' +
        '<span class="date-chip-week">' + WEEKDAY_SHORT[item.date.getDay()] + '</span>' +
        '<span class="date-chip-day">' + item.date.getDate() + '</span>' +
        '<span class="date-chip-month">' + MONTH_SHORT[item.date.getMonth()] + '</span>' +
        '</button>';
    }).join('');

    dateStrip.querySelectorAll('.date-chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        state.dateKey = chip.getAttribute('data-date');
        state.time = null;
        renderTimeStep();
        updateSummary();
      });
    });

    renderSlots();
    updateSummary();
  }

  function renderSlots() {
    var service = findService(state.serviceId);
    if (!service || !state.dateKey) {
      slots.innerHTML = '<div class="slots-empty">Оберіть дату, щоб побачити вільні вікна.</div>';
      return;
    }

    var date = parseKey(state.dateKey);
    var list = slotsFor(date, service, state.masterId);

    if (!list.length) {
      state.time = null;
      slots.innerHTML = '<div class="slots-empty">На цей день вільних вікон уже немає. Оберіть іншу дату.</div>';
      updateButtons();
      return;
    }

    var free = list.filter(function (slot) { return !slot.busy; }).length;
    if (!free) {
      state.time = null;
      slots.innerHTML = '<div class="slots-empty">На цей день усе зайнято. Оберіть іншу дату.</div>';
      updateButtons();
      return;
    }

    if (state.time) {
      var stillFree = list.filter(function (slot) {
        return slot.time === state.time && !slot.busy;
      }).length;
      if (!stillFree) state.time = null;
    }

    slots.innerHTML = list.map(function (slot) {
      var active = slot.time === state.time;
      return '<button class="slot' + (active ? ' is-active' : '') + '" type="button" data-time="' + slot.time + '"' + (slot.busy ? ' disabled' : '') + ' aria-pressed="' + active + '">' + slot.time + '</button>';
    }).join('');

    slots.querySelectorAll('.slot').forEach(function (button) {
      button.addEventListener('click', function () {
        state.time = button.getAttribute('data-time');
        renderSlots();
        updateSummary();
      });
    });

    updateButtons();
  }

  function selectCategory(catId) {
    if (state.cat === catId) return;
    state.cat = catId;
    state.serviceId = null;
    state.masterId = null;
    state.dateKey = null;
    state.time = null;
    renderCatTabs();
    renderServiceOptions();
    renderMasterOptions();
    updateSummary();
  }

  function selectService(serviceId) {
    if (state.serviceId === serviceId) return;
    state.serviceId = serviceId;
    var service = findService(serviceId);
    var master = state.masterId && state.masterId !== 'any' ? findMaster(state.masterId) : null;

    if (master && master.cats.indexOf(service.cat) === -1) {
      state.masterId = null;
    }

    state.dateKey = null;
    state.time = null;
    renderServiceOptions();
    renderMasterOptions();
    updateSummary();
  }

  function selectMaster(masterId) {
    if (state.masterId === masterId) return;
    state.masterId = masterId;
    state.dateKey = null;
    state.time = null;
    renderMasterOptions();
    updateSummary();
  }

  function clearErrors() {
    nameError.textContent = '';
    phoneError.textContent = '';
    nameInput.removeAttribute('aria-invalid');
    phoneInput.removeAttribute('aria-invalid');
  }

  function normalizePhone(value) {
    var digits = value.replace(/\D/g, '');
    if (digits.length === 12 && digits.indexOf('380') === 0) return '+' + digits;
    if (digits.length === 10 && digits.charAt(0) === '0') return '+38' + digits;
    if (digits.length === 9) return '+380' + digits;
    return null;
  }

  function icsEscape(value) {
    return String(value)
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\n/g, '\\n');
  }

  function icsLocalStamp(date) {
    return date.getFullYear() + pad(date.getMonth() + 1) + pad(date.getDate()) + 'T' + pad(date.getHours()) + pad(date.getMinutes()) + '00';
  }

  function updateCalendarLink() {
    if (!calendarLink) return;
    var service = findService(state.serviceId);
    if (!service || !state.dateKey || !state.time) {
      calendarLink.hidden = true;
      return;
    }

    var start = parseKey(state.dateKey);
    var timeParts = state.time.split(':').map(Number);
    start.setHours(timeParts[0], timeParts[1], 0, 0);
    var end = new Date(start.getTime() + service.duration * 60000);
    var master = state.masterId === 'any' ? 'Будь-який майстер' : (findMaster(state.masterId) ? findMaster(state.masterId).name : '');
    var stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    var description = 'Послуга: ' + service.name + '\nМайстер: ' + master + '\nТелефон салону: +380 93 760 74 71';
    var lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Iren Salon//Booking//UK',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      'UID:' + Date.now() + '@iren-salon',
      'DTSTAMP:' + stamp,
      'DTSTART:' + icsLocalStamp(start),
      'DTEND:' + icsLocalStamp(end),
      'SUMMARY:' + icsEscape('Салон «Ірен» — ' + service.name),
      'LOCATION:' + icsEscape('вул. Київська, 1а, Рахів'),
      'DESCRIPTION:' + icsEscape(description),
      'END:VEVENT',
      'END:VCALENDAR'
    ];

    var blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    if (calendarLink.href.indexOf('blob:') === 0) {
      URL.revokeObjectURL(calendarLink.href);
    }
    calendarLink.href = URL.createObjectURL(blob);
    calendarLink.hidden = false;
  }

  function launchConfetti() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var colors = ['#c49a6c', '#7a2e3f', '#f8f2e9', '#211a1b'];
    for (var i = 0; i < 28; i += 1) {
      var piece = document.createElement('span');
      piece.className = 'confetti';
      piece.style.left = Math.random() * 100 + 'vw';
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = (Math.random() * 0.4).toFixed(2) + 's';
      piece.style.setProperty('--drift', (Math.random() * 120 - 60).toFixed(0) + 'px');
      piece.style.width = (5 + Math.random() * 5).toFixed(0) + 'px';
      piece.style.height = (9 + Math.random() * 6).toFixed(0) + 'px';
      document.body.appendChild(piece);
      window.setTimeout(function (node) {
        return function () { if (node.parentNode) node.parentNode.removeChild(node); };
      }(piece), 3200);
    }
  }

  function resetBooking() {
    state.cat = CATEGORIES[0].id;
    state.serviceId = null;
    state.masterId = null;
    state.dateKey = null;
    state.time = null;
    form.reset();
    clearErrors();
    if (calendarLink) {
      if (calendarLink.href.indexOf('blob:') === 0) URL.revokeObjectURL(calendarLink.href);
      calendarLink.hidden = true;
    }
    renderCatTabs();
    renderServiceOptions();
    renderMasterOptions();
    updateSummary();
    goTo(1);
  }

  serviceNext.addEventListener('click', function () {
    if (state.serviceId) goTo(2);
  });

  masterBack.addEventListener('click', function () {
    goTo(1);
  });

  masterNext.addEventListener('click', function () {
    if (state.masterId) goTo(3);
  });

  timeBack.addEventListener('click', function () {
    goTo(2);
  });

  timeNext.addEventListener('click', function () {
    if (state.time) goTo(4);
  });

  formBack.addEventListener('click', function () {
    goTo(3);
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    clearErrors();

    var name = nameInput.value.trim();
    var phone = normalizePhone(phoneInput.value);
    var valid = true;

    if (name.length < 2) {
      nameError.textContent = 'Вкажіть імʼя — хоча б дві літери.';
      nameInput.setAttribute('aria-invalid', 'true');
      valid = false;
    }

    if (!phone) {
      phoneError.textContent = 'Введіть номер у форматі +380 XX XXX XX XX.';
      phoneInput.setAttribute('aria-invalid', 'true');
      valid = false;
    }

    if (!valid) return;

    updateSummary();
    updateCalendarLink();
    goTo(5);
    launchConfetti();
  });

  nameInput.addEventListener('input', function () {
    if (nameError.textContent) {
      nameError.textContent = '';
      nameInput.removeAttribute('aria-invalid');
    }
  });

  phoneInput.addEventListener('input', function () {
    if (phoneError.textContent) {
      phoneError.textContent = '';
      phoneInput.removeAttribute('aria-invalid');
    }
  });

  if (commentInput) {
    commentInput.addEventListener('input', function () {});
  }

  resetButton.addEventListener('click', resetBooking);

  var params = new URLSearchParams(window.location.search);
  var initialCat = params.get('cat');
  var initialService = findService(params.get('service'));
  var initialMaster = findMaster(params.get('master'));
  var knownCat = CATEGORIES.filter(function (category) { return category.id === initialCat; })[0];

  if (initialService) {
    state.cat = initialService.cat;
  } else if (knownCat) {
    state.cat = knownCat.id;
  } else if (initialMaster) {
    state.cat = initialMaster.cats[0];
  } else {
    state.cat = CATEGORIES[0].id;
  }

  if (initialService && initialService.cat === state.cat) state.serviceId = initialService.id;
  if (initialMaster && initialMaster.cats.indexOf(state.cat) !== -1) state.masterId = initialMaster.id;

  renderCatTabs();
  renderServiceOptions();
  renderMasterOptions();
  updateSummary();
})();
