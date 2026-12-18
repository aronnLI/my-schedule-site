(function () {
  'use strict';

  document.documentElement.classList.add('js');

  /* ---------- Демонстрация расписания в телефоне ---------- */
  var dayNames = ['', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'];
  var dayShort = ['', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

  var schedule = {
    1: [
      { subject: 'Алгебра', teacher: 'Сергей Анатольевич', room: '6', start: '11:00', end: '11:40', color: '#6f86ff' },
      { subject: 'Геометрия', teacher: 'Сергей Анатольевич', room: '6', start: '11:50', end: '12:30', color: '#6f86ff' },
      { subject: 'История России', teacher: 'Роман Камилевич', room: '1', start: '12:35', end: '13:15', color: '#f6a35c' },
      { subject: 'Информатика', teacher: 'Анастасия Владимировна', room: '3', start: '13:20', end: '14:00', color: '#57c9e8' },
      { subject: 'Русский язык', teacher: 'Кристина Вадимовна', room: '3', start: '14:10', end: '14:50', color: '#f07b93' },
      { subject: 'Перекус', teacher: '', room: 'Фудзона', start: '15:05', end: '15:45', color: '#c9987a', isBreak: true }
    ],
    2: [
      { subject: 'Обществознание', teacher: 'Роман Камилевич', room: '5', start: '09:20', end: '10:00', color: '#f6a35c' },
      { subject: 'Английский язык', teacher: 'Эльвира Рустамовна', room: '6', start: '10:10', end: '10:50', color: '#f07b93' },
      { subject: 'География', teacher: 'Роман Камилевич', room: '5', start: '11:00', end: '11:40', color: '#f6a35c' },
      { subject: 'Русский язык', teacher: 'Кристина Вадимовна', room: '3', start: '11:50', end: '12:30', color: '#f07b93' },
      { subject: 'Обед', teacher: '', room: 'Фудзона', start: '12:35', end: '13:15', color: '#c9987a', isBreak: true },
      { subject: 'Биология', teacher: 'Анастасия Валерьевна', room: '3', start: '13:20', end: '14:00', color: '#5fd08b' },
      { subject: 'Час самоподготовки', teacher: '', room: '1', start: '14:10', end: '14:50', color: '#a48bff', isBreak: true }
    ],
    3: [
      { subject: 'Всеобщая история', teacher: 'Роман Камилевич', room: '1', start: '09:20', end: '10:00', color: '#f6a35c' },
      { subject: 'Английский язык', teacher: 'Эльвира Рустамовна', room: '6', start: '10:10', end: '10:50', color: '#f07b93' },
      { subject: 'Литература', teacher: 'Кристина Вадимовна', room: '3', start: '11:00', end: '11:40', color: '#f07b93' },
      { subject: 'География', teacher: 'Роман Камилевич', room: '5', start: '11:50', end: '12:30', color: '#f6a35c' },
      { subject: 'Русский язык', teacher: 'Кристина Вадимовна', room: '3', start: '12:35', end: '13:15', color: '#f07b93' },
      { subject: 'Обед', teacher: '', room: 'Фудзона', start: '13:20', end: '14:00', color: '#c9987a', isBreak: true },
      { subject: 'Профориентация / тьюторский час', teacher: 'Юлия Борисовна', room: '1', start: '14:10', end: '14:50', color: '#5fd3c4' },
      { subject: 'Час самоподготовки', teacher: '', room: '6', start: '15:00', end: '15:40', color: '#a48bff', isBreak: true }
    ],
    4: [
      { subject: 'Английский язык', teacher: 'Эльвира Рустамовна', room: '6', start: '10:10', end: '10:50', color: '#f07b93' },
      { subject: 'Алгебра', teacher: 'Сергей Анатольевич', room: '1', start: '11:00', end: '11:40', color: '#6f86ff' },
      { subject: 'Физика', teacher: 'Сергей Анатольевич', room: '1', start: '11:50', end: '12:30', color: '#6f86ff' },
      { subject: 'Литература', teacher: 'Кристина Вадимовна', room: '3', start: '12:35', end: '13:15', color: '#f07b93' },
      { subject: 'Русский язык', teacher: 'Кристина Вадимовна', room: '3', start: '13:20', end: '14:00', color: '#f07b93' },
      { subject: 'Перекус', teacher: '', room: 'Фудзона', start: '14:10', end: '14:50', color: '#c9987a', isBreak: true },
      { subject: 'Час самоподготовки', teacher: '', room: '3', start: '15:00', end: '15:40', color: '#a48bff', isBreak: true }
    ],
    5: [
      { subject: 'Геометрия', teacher: 'Сергей Анатольевич', room: '3', start: '09:20', end: '10:00', color: '#6f86ff' },
      { subject: 'Английский язык', teacher: 'Эльвира Рустамовна', room: '6', start: '10:10', end: '10:50', color: '#f07b93' },
      { subject: 'Биология', teacher: 'Анастасия Валерьевна', room: '5', start: '11:00', end: '11:40', color: '#5fd08b' },
      { subject: 'Русский язык', teacher: 'Кристина Вадимовна', room: '3', start: '11:50', end: '12:30', color: '#f07b93' },
      { subject: 'Химия', teacher: 'Анастасия Валерьевна', room: '5', start: '12:35', end: '13:15', color: '#57c9e8' },
      { subject: 'Обед', teacher: '', room: 'Фудзона', start: '13:20', end: '14:00', color: '#c9987a', isBreak: true },
      { subject: 'Физика', teacher: 'Сергей Анатольевич', room: '1', start: '14:10', end: '14:50', color: '#6f86ff' },
      { subject: 'Час самоподготовки', teacher: '', room: '1', start: '15:00', end: '15:40', color: '#a48bff', isBreak: true }
    ],
    6: [],
    7: []
  };

  var selectedDay = 5;
  var mockDays = document.getElementById('mockDays');
  var mockLessons = document.getElementById('mockLessons');
  var mockDayTitle = document.getElementById('mockDayTitle');
  var mockDayLabel = document.getElementById('mockDayLabel');
  var mockDayCount = document.getElementById('mockDayCount');
  var mockClubsCount = document.getElementById('mockClubsCount');
  var mockClubs = document.getElementById('mockClubs');
  var clubCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 };

  function formatMeta(item) {
    var parts = [];
    if (item.teacher) parts.push(item.teacher);
    if (item.room) parts.push(item.room === 'Фудзона' ? item.room : 'каб. ' + item.room);
    return parts.join(' · ');
  }

  function renderDayButtons() {
    if (!mockDays) return;
    mockDays.innerHTML = '';
    for (var day = 1; day <= 7; day++) {
      var count = (schedule[day] || []).length + (clubCounts[day] || 0);
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'mock-day' + (day === selectedDay ? ' active' : '');
      button.setAttribute('role', 'tab');
      button.setAttribute('aria-selected', day === selectedDay ? 'true' : 'false');
      button.setAttribute('aria-label', dayNames[day] + ': ' + count + ' событий');
      button.innerHTML = '<span>' + dayShort[day] + '</span><small>' + (count > 0 ? count : '—') + '</small>';
      button.addEventListener('click', (function (d) {
        return function () { selectDay(d); };
      })(day));
      mockDays.appendChild(button);
    }
  }

  function renderDayContent() {
    if (!mockLessons) return;
    var lessons = schedule[selectedDay] || [];
    var clubs = clubCounts[selectedDay] || 0;
    if (mockDayTitle) mockDayTitle.textContent = dayNames[selectedDay];
    if (mockDayLabel) mockDayLabel.textContent = dayNames[selectedDay];
    if (mockDayCount) {
      mockDayCount.textContent = lessons.length > 0
        ? lessons.length + ' записей · уроков: ' + lessons.length
        : 'свободный день';
    }
    if (mockClubsCount) mockClubsCount.textContent = String(clubs);
    if (mockClubs) {
      mockClubs.textContent = clubs > 0
        ? 'Секций: ' + clubs
        : (lessons.length > 0 ? 'На этот день секций пока нет' : 'Выходной — можно добавить секцию или урок');
    }

    mockLessons.innerHTML = '';
    if (lessons.length === 0) {
      var empty = document.createElement('div');
      empty.className = 'mock-empty';
      empty.textContent = selectedDay >= 6 ? 'Выходной: уроков и секций нет' : 'Уроков пока нет';
      mockLessons.appendChild(empty);
      return;
    }
    lessons.forEach(function (item) {
      var row = document.createElement('div');
      row.className = 'mock-lesson' + (item.isBreak ? ' is-break' : '');
      var bar = document.createElement('span');
      bar.className = 'mock-lesson-bar';
      bar.style.background = item.color;
      var body = document.createElement('div');
      body.className = 'mock-lesson-body';
      var subject = document.createElement('div');
      subject.className = 'mock-lesson-subject';
      subject.textContent = item.subject;
      var meta = document.createElement('div');
      meta.className = 'mock-lesson-meta';
      meta.textContent = item.start + '–' + item.end + (formatMeta(item) ? ' · ' + formatMeta(item) : '');
      body.appendChild(subject);
      body.appendChild(meta);
      var time = document.createElement('div');
      time.className = 'mock-lesson-time';
      time.textContent = item.start;
      row.appendChild(bar);
      row.appendChild(body);
      row.appendChild(time);
      mockLessons.appendChild(row);
    });
  }

  function selectDay(day) {
    if (day === selectedDay) return;
    selectedDay = day;
    renderDayButtons();
    if (mockLessons) mockLessons.classList.add('switching');
    window.setTimeout(function () {
      renderDayContent();
      if (mockLessons) mockLessons.classList.remove('switching');
    }, 140);
  }

  renderDayButtons();
  renderDayContent();

  /* ---------- Мобильное меню ---------- */
  var header = document.getElementById('siteHeader');
  var navLinks = document.getElementById('navLinks');
  var navToggle = document.getElementById('navToggle');

  function closeMenu() {
    if (!navLinks || !navToggle) return;
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Открыть меню');
    document.body.classList.remove('nav-open');
  }

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      var isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      navToggle.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
      document.body.classList.toggle('nav-open', isOpen);
    });
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeMenu();
    });
  }

  /* ---------- Шапка при скролле ---------- */
  function onScroll() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 18);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Плавное появление блоков ---------- */
  var revealElements = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  var revealAll = function () {
    revealElements.forEach(function (el) { el.classList.add('is-visible'); });
  };
  var revealInView = function () {
    var trigger = window.innerHeight * 0.92;
    revealElements.forEach(function (el) {
      if (el.classList.contains('is-visible')) return;
      var rect = el.getBoundingClientRect();
      if (rect.top < trigger && rect.bottom > -40) el.classList.add('is-visible');
    });
  };
  window.addEventListener('scroll', revealInView, { passive: true });
  window.addEventListener('resize', revealInView);
  revealInView();
  window.setTimeout(revealInView, 250);
  /* Страховка: если браузер не прислал событие прокрутки, контент всё равно не останется скрытым. */
  window.setTimeout(function () {
    if (document.querySelectorAll('.reveal.is-visible').length < revealElements.length) revealAll();
  }, 2200);

  /* ---------- Сценарии «Для кого» ---------- */
  var audienceTabs = Array.prototype.slice.call(document.querySelectorAll('.audience-tab'));
  var audiencePanels = Array.prototype.slice.call(document.querySelectorAll('.audience-panel'));
  audienceTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var target = tab.getAttribute('data-audience');
      audienceTabs.forEach(function (item) {
        var active = item === tab;
        item.classList.toggle('active', active);
        item.setAttribute('aria-selected', active ? 'true' : 'false');
        item.tabIndex = active ? 0 : -1;
      });
      audiencePanels.forEach(function (panel) {
        panel.classList.toggle('active', panel.getAttribute('data-panel') === target);
      });
    });
  });

  /* ---------- Конфигуратор «Собери свой набор» ---------- */
  var needData = {
    lessons: {
      label: 'Уроки и пары',
      text: 'Предметы, педагоги, кабинеты, время и цвет; повторение по чётным и нечётным неделям.'
    },
    clubs: {
      label: 'Секции и кружки',
      text: 'Несколько дней недели для одной секции, место, время и напоминание за 10 минут до начала.'
    },
    theme: {
      label: 'Тёмная и светлая тема',
      text: 'Тёмная графитовая, светлая или системная тема — интерфейс подстраивается под ваши предпочтения.'
    },
    widgets: {
      label: 'Виджеты 4×2 и 4×1',
      text: 'Стеклянные виджеты на домашний экран: ближайший урок или секция, обновление раз в минуту.'
    },
    reminders: {
      label: 'Напоминания',
      text: 'Уведомления за 10 минут до урока или секции.'
    },
    backup: {
      label: 'Экспорт и резервные копии',
      text: 'Экспорт и импорт JSON, локальные резервные копии и восстановление без облака и регистрации.'
    }
  };
  var needChips = document.getElementById('needChips');
  var needResult = document.getElementById('needResult');
  var needTitle = document.getElementById('needTitle');
  var needBadge = document.getElementById('needBadge');

  function updateNeedResult() {
    if (!needChips || !needResult) return;
    var inputs = Array.prototype.slice.call(needChips.querySelectorAll('input[type="checkbox"]'));
    var selected = inputs.filter(function (input) { return input.checked; }).map(function (input) { return input.value; });
    if (needTitle) {
      if (selected.length === 0) needTitle.textContent = 'Выберите, что важно';
      else if (selected.length === inputs.length) needTitle.textContent = 'Полный набор для учёбы';
      else needTitle.textContent = 'Набор под ваши задачи (' + selected.length + ' из ' + inputs.length + ')';
    }
    if (needBadge) {
      if (selected.length === 0) needBadge.textContent = 'Ничего не выбрано';
      else if (selected.length === inputs.length) needBadge.textContent = 'Полный набор';
      else needBadge.textContent = 'Выбрано: ' + selected.length;
    }
    needResult.innerHTML = '';
    if (selected.length === 0) {
      var prompt = document.createElement('li');
      prompt.textContent = 'Отметьте хотя бы один пункт — например, «Уроки и пары».';
      needResult.appendChild(prompt);
      return;
    }
    selected.forEach(function (key) {
      var item = needData[key];
      if (!item) return;
      var li = document.createElement('li');
      li.innerHTML = '<svg class="icon"><use href="#i-check"/></svg><span>' + item.text + '</span>';
      needResult.appendChild(li);
    });
  }
  if (needChips) {
    needChips.addEventListener('change', updateNeedResult);
    updateNeedResult();
  }

  /* ---------- Копирование SHA-256 ---------- */
  var copyHash = document.getElementById('copyHash');
  var shaHash = document.getElementById('shaHash');
  if (copyHash && shaHash) {
    copyHash.addEventListener('click', function () {
      var text = shaHash.textContent.trim();
      var markCopied = function () {
        var label = copyHash.querySelector('span');
        if (label) label.textContent = 'Скопировано';
        copyHash.classList.add('copied');
        window.setTimeout(function () {
          if (label) label.textContent = 'Копировать';
          copyHash.classList.remove('copied');
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(markCopied).catch(function () { fallbackCopy(text, markCopied); });
      } else {
        fallbackCopy(text, markCopied);
      }
    });
  }

  function fallbackCopy(text, onDone) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try { document.execCommand('copy'); onDone(); } catch (err) { /* noop */ }
    document.body.removeChild(area);
  }
}());
