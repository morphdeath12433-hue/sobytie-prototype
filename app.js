(function () {
  'use strict';

  var ICON = {
    back: '<path d="M15 5l-7 7 7 7"/>',
    home: '<path d="M4 10.5L12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    people: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.2 2.7-5 6-5s6 1.8 6 5"/><path d="M16 5.5a3 3 0 0 1 0 5.6M17.5 15.2c2 .6 3.5 2.2 3.5 4.8"/>',
    user: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20.5c0-3.8 3.1-6 7-6s7 2.2 7 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    chevron: '<path d="M9 5l7 7-7 7"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    pin: '<path d="M12 21s6.5-5.6 6.5-10.5a6.5 6.5 0 0 0-13 0C5.5 15.4 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.2"/>',
    help: '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.7 2.2c-.8.4-1.3 1-1.3 1.9"/><circle cx="12" cy="16.8" r="0.9" fill="currentColor" stroke="none"/>',
    copy: '<rect x="8" y="8" width="11" height="11" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H5.5A2.5 2.5 0 0 0 3 6.5V15a2 2 0 0 0 2 2h3"/>',
    share: '<path d="M12 4v11M8 8l4-4 4 4M5 14v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5"/>',
    send: '<path d="M21 3L10 14M21 3l-6.5 18-4.5-7-7-4.5z"/>',
    pencil: '<path d="M4 20l1-4.5L16.5 4 20 7.5 8.5 19z"/>',
    trash: '<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"/>',
    envelope: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3.5 7l8.5 6.5L20.5 7"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 12l9 5 9-5M3 16l9 5 9-5"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
    wallet: '<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18a1 1 0 0 1 1 1v2"/><rect x="3.5" y="7.5" width="17" height="12" rx="2.5"/><circle cx="16.5" cy="13.5" r="1.2" fill="currentColor" stroke="none"/>',
    gift: '<rect x="4" y="9" width="16" height="11" rx="2"/><path d="M3 9h18M12 9v11M12 9c-2.5 0-4.5-1.2-4.5-2.8C7.5 4.8 9 4 10.2 4 12 4 12 6.5 12 9zm0 0c2.5 0 4.5-1.2 4.5-2.8C16.5 4.8 15 4 13.8 4 12 4 12 6.5 12 9z"/>',
    music: '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
    camera: '<path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
    message: '<path d="M4 5.5h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H9l-5 4V6.5a1 1 0 0 1 1-1z"/>',
    cog: '<circle cx="12" cy="12" r="3"/><path d="M12 2.8l1.6 2.9 3.2-.2.8 3.1 2.9 1.4-1.3 3 1.3 3-2.9 1.4-.8 3.1-3.2-.2L12 21.2l-1.6-2.9-3.2.2-.8-3.1-2.9-1.4 1.3-3-1.3-3 2.9-1.4.8-3.1 3.2.2z"/>'
  };

  function ic(name, size, cls) {
    var s = size || 22;
    return '<svg class="' + (cls || '') + '" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[name] + '</svg>';
  }

  var MONTHS_GEN = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  var MONTHS_SHORT = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
  var WD_SHORT = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];

  var CFG = window.SOBYTIE_CONFIG || { modules: {}, core: {} };
  var PLACES = (window.SobytieAddress && CFG.core.addressSuggestions !== false) ? window.SobytieAddress.places : [];
  var GROUPS = window.SOBYTIE_GROUPS || { invite: 'Приглашение', guest: 'Гости', design: 'Оформление', fun: 'Развлечения', service: 'Сервисы' };
  var ALL_MODULES = window.SOBYTIE_MODULE_CATALOG || [];
  var GROUPS_ORDER = ['invite', 'guest', 'design', 'fun', 'service'];
  function isBuildEnabled(id) {
    var cfg = window.SOBYTIE_CONFIG || { modules: {} };
    if (cfg.modules && cfg.modules[id] === false) return false;
    if (typeof state !== 'undefined' && state && state.buildOff && state.buildOff.indexOf(id) !== -1) return false;
    return true;
  }
  function activeModules() {
    return ALL_MODULES.filter(function (m) { return isBuildEnabled(m.id); });
  }
  function moduleDef(id) { return ALL_MODULES.filter(function (m) { return m.id === id; })[0] || null; }
  var MODULE_ALIASES = { personal: 'personal_guests', dayChoice: 'day_choice', album: 'party_album', songReq: 'song_requests', wall: 'guest_wall', runaway: 'runaway_no', hideWm: 'hide_wm', theme: 'invitation_style' };
  function ensureModules(ev) {
    if (!ev) return;
    if (!ev.modules || typeof ev.modules !== 'object') ev.modules = {};
    Object.keys(MODULE_ALIASES).forEach(function (oldId) {
      if (typeof ev.modules[oldId] !== 'undefined' && typeof ev.modules[MODULE_ALIASES[oldId]] === 'undefined') ev.modules[MODULE_ALIASES[oldId]] = ev.modules[oldId];
    });
    if (!Array.isArray(ev.unlocked)) ev.unlocked = [];
    if (typeof ev.premium === 'undefined') ev.premium = false;
    if (!ev.style) ev.style = 'calm';
    if (!ev.introStyle) ev.introStyle = 'envelope';
    if (!ev.season) ev.season = 'winter';
    if (!ev.customBg) ev.customBg = 'paper';
    if (typeof ev.modules.personal_guests === 'undefined') ev.modules.personal_guests = true;
    if (typeof ev.modules.poll === 'undefined') ev.modules.poll = !!ev.poll;
  }
  function isUnlocked(ev, id) {
    if (!isBuildEnabled(id)) return false;
    var d = moduleDef(id);
    if (!d || !d.price) return true;
    return !!(ev.premium || (ev.unlocked || []).indexOf(id) !== -1);
  }
  function modOn(ev, id) { return isBuildEnabled(id) && !!(ev && ev.modules && ev.modules[id]); }

  function parseISO(d) {
    var p = String(d || '').split('-');
    if (p.length !== 3) return null;
    var dt = new Date(+p[0], +p[1] - 1, +p[2]);
    return isNaN(dt.getTime()) ? null : dt;
  }
  function isoOf(dt) {
    return dt.getFullYear() + '-' + ('0' + (dt.getMonth() + 1)).slice(-2) + '-' + ('0' + dt.getDate()).slice(-2);
  }
  function fmtLong(d) {
    var dt = parseISO(d);
    if (!dt) return d || '';
    return dt.getDate() + ' ' + MONTHS_GEN[dt.getMonth()] + (dt.getFullYear() !== new Date().getFullYear() ? ' ' + dt.getFullYear() : '');
  }
  function fmtLongFull(d) {
    var dt = parseISO(d);
    if (!dt) return d || '';
    return dt.getDate() + ' ' + MONTHS_GEN[dt.getMonth()] + ' ' + dt.getFullYear();
  }
  function fmtShort(d) {
    var dt = parseISO(d);
    if (!dt) return { d: '--', m: '' };
    return { d: dt.getDate(), m: MONTHS_SHORT[dt.getMonth()] };
  }
  function fmtWeekday(d) {
    var dt = parseISO(d);
    if (!dt) return '';
    return WD_SHORT[dt.getDay()];
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function plural(n, one, few, many) {
    var a = Math.abs(n) % 100, b = a % 10;
    if (a > 10 && a < 20) return many;
    if (b > 1 && b < 5) return few;
    if (b === 1) return one;
    return many;
  }

  var STORE_KEY = 'event_proto_v1';

  function defaultState() {
    var d = new Date();
    d.setDate(d.getDate() + 10);
    return {
      screen: 'home',
      onboarded: false,
      userName: 'Анна Петрова',
      theme: 'light',
      hints: true,
      eventId: null,
      balance: 220,
      buildOff: [],
      modulesFilter: 'all',
      modal: null,
      sharedInvite: false,
      sharedEvent: null,
      wiz: { editId: null, step: 0, values: null, suggestOpen: false },
      newName: '',
      preview: { response: null, reasonOpen: false, guest: '', food: '', song: '', dayPick: '', introOpened: false },
      profileTab: 'org',
      seq: 4
    };
  }

  function blankWizard() {
    var d = new Date();
    d.setDate(d.getDate() + 10);
    return {
      editId: null,
      step: 0,
      values: {
        title: '',
        date: isoOf(d),
        time: '18:00',
        place: '',
        note: '',
        guests: [],
        poll: true
      }
    };
  }

  function load() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return defaultState();
      var s = JSON.parse(raw);
      var base = defaultState();
      Object.keys(base).forEach(function (k) { if (typeof s[k] === 'undefined') s[k] = base[k]; });
      if (!s.wiz || !s.wiz.values) s.wiz = blankWizard();
      return s;
    } catch (e) {
      return defaultState();
    }
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  var state = load();

  function seedDemo() {
    var d = new Date();
    d.setDate(d.getDate() + 12);
    var n = new Date();
    n.setDate(n.getDate() + 4);
    return [
      {
        id: 'ev-demo-1',
        title: 'Ужин в честь дня рождения Полины',
        date: isoOf(d),
        time: '19:00',
        place: 'Кафе «Листья», ул. Ленина, 14',
        note: 'Будем рады видеть вас — просто, уютно и без формальностей.',
        poll: true,
        style: 'calm',
        introStyle: 'envelope',
        season: 'winter',
        customBg: 'paper',
        premium: false,
        unlocked: ['countdown'],
        modules: { intro: true, personal_guests: true, poll: true, day_choice: true, food: true, countdown: true },
        guests: ['Анна Петрова', 'Игорь Лебедев', 'Мария Соколова', 'Олег Смирнов'],
        responses: {
          'Анна Петрова': { answer: 'yes', updated: 'Вчера, 20:15', dayChoice: 'В сам день' },
          'Игорь Лебедев': { answer: 'yes', updated: 'Сегодня, 09:40', dayChoice: 'Заранее', food: 'Без мяса, чай с бергамотом' },
          'Мария Соколова': { answer: 'no', reason: 'Буду в отъезде', updated: 'Вчера, 18:02' },
          'Олег Смирнов': null
        }
      },
      {
        id: 'ev-demo-2',
        title: 'Пикник в парке',
        date: isoOf(n),
        time: '13:00',
        place: 'Парк культуры, главная аллея',
        note: 'Возьмите с собой что-нибудь к чаю.',
        poll: false,
        style: 'calm',
        introStyle: 'none',
        season: 'summer',
        customBg: 'paper',
        premium: false,
        unlocked: [],
        modules: { intro: false, personal_guests: true, poll: false, day_choice: false, food: false },
        guests: ['Анна Петрова', 'Мария Соколова'],
        responses: { 'Анна Петрова': null, 'Мария Соколова': null }
      }
    ];
  }

  function allEvents() {
    var stored = [];
    try { stored = JSON.parse(localStorage.getItem('event_proto_events') || '[]'); } catch (e) {}
    return stored;
  }
  function saveEvents(list) {
    try { localStorage.setItem('event_proto_events', JSON.stringify(list)); } catch (e) {}
  }
  var events = allEvents();
  if (!events.length && !localStorage.getItem('event_proto_seeded')) {
    events = seedDemo();
    saveEvents(events);
    localStorage.setItem('event_proto_seeded', '1');
  }
  function getEvent(id) {
    return events.filter(function (e) { return e.id === id; })[0] || null;
  }
  events.forEach(ensureModules);
  function currentEvent() {
    if (state.sharedInvite && state.sharedEvent) return state.sharedEvent;
    return state.eventId ? getEvent(state.eventId) : null;
  }

  var toastTimer = null;
  function toast(msg) {
    var el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2600);
  }

  function applyTheme() {
    document.body.classList.toggle('dark', state.theme === 'dark');
    document.body.classList.toggle('hide-hints', !state.hints);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', state.theme === 'dark' ? '#1c1e1b' : '#f6f3ed');
  }

  function setScreen(name) {
    state.screen = name;
    state.modal = null;
    save();
    render();
    try { window.scrollTo(0, 0); document.getElementById('view').scrollTop = 0; } catch (e) {}
  }

  function renderTopbar() {
    var tb = document.getElementById('topbar');
    var hidden = { onboarding: true }[state.screen];
    if (hidden) { tb.innerHTML = ''; tb.style.display = 'none'; return; }
    tb.style.display = '';
    var html = '';
    if (state.screen === 'home') {
      html = '<div class="topbar-left"><span class="brand">' + ic('envelope', 28, 'brand-mark') + 'Событие</span><span class="proto-tag">Прототип</span></div>';
      html += '<div class="topbar-right"><button type="button" class="icon-btn" data-act="toggle-theme" aria-label="' + (state.theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему') + '">' + ic(state.theme === 'dark' ? 'sun' : 'moon', 22) + '</button></div>';
    } else if (state.screen === 'guest' && state.sharedInvite) {
      html = '<div class="topbar-left"><span class="brand">' + ic('envelope', 28, 'brand-mark') + 'Событие</span><span class="proto-tag">Приглашение</span></div>';
      html += '<div class="topbar-right"></div>';
    } else if (state.screen === 'create' || state.screen === 'guest' || state.screen === 'build') {
      var title = state.screen === 'create' ? (state.wiz.editId ? 'Редактирование' : 'Новое событие') : (state.screen === 'build' ? 'Состав сборки' : 'Приглашение');
      html = '<div class="topbar-left"><button type="button" class="icon-btn" data-act="back" aria-label="Назад">' + ic('back', 24) + '</button></div>';
      html += '<div class="topbar-right"><h2 class="page-title">' + title + '</h2></div>';
    } else if (state.screen === 'responses' || state.screen === 'profile' || state.screen === 'modules') {
      html = '<div class="topbar-left"><button type="button" class="icon-btn" data-act="go-home" aria-label="На главную">' + ic('home', 22) + '</button></div>';
      var ptitle = state.screen === 'responses' ? 'Ответы гостей' : (state.screen === 'modules' ? 'Модули' : 'Профиль');
      html += '<div class="topbar-right"><h2 class="page-title">' + ptitle + '</h2></div>';
    }
    tb.innerHTML = html;
  }

  function renderNav() {
    var nav = document.getElementById('bottomNav');
    var hidden = state.screen === 'onboarding' || state.screen === 'create' || state.screen === 'guest' || state.screen === 'build' || state.sharedInvite;
    nav.classList.toggle('hidden', hidden);
    document.body.classList.toggle('no-nav', hidden);
    if (hidden) { nav.innerHTML = ''; return; }
    var active = state.screen === 'home' ? 'home' : state.screen;
    function item(key, icon, label) {
      return '<button type="button" class="nav-item' + (active === key ? ' active' : '') + '" data-act="nav" data-nav="' + key + '"' + (active === key ? ' aria-current="page"' : '') + '><span class="nav-icon">' + ic(icon, 22) + '</span>' + label + '</button>';
    }
    nav.innerHTML =
      item('home', 'home', 'Главная') +
      item('create', 'plus', 'Создать') +
      item('modules', 'layers', 'Модули') +
      item('responses', 'people', 'Ответы') +
      item('profile', 'user', 'Профиль');
  }

  function renderHome() {
    var html = '';
    if (state.sharedInvite) return renderBrandedHome();
    if (!state.onboarded) {
      html += '<section class="card soft" style="margin-top:6px;">' +
        '<div class="section-head"><span class="section-label">С чего начать</span></div>' +
        '<div class="guide">' +
        '<div class="guide-step"><span class="guide-num">1</span><div><b>Нажмите «Создать»</b><span>Нижняя кнопка с плюсом — она открывает новое событие. Ответьте на три простых вопроса.</span></div></div>' +
        '<div class="guide-step"><span class="guide-num">2</span><div><b>Отправьте гостям ссылку-приглашение</b><span>Ссылка откроется в браузере без установки приложения и без регистрации — гость сможет ответить.</span></div></div>' +
        '<div class="guide-step"><span class="guide-num">3</span><div><b>Добавьте модули под событие</b><span>В разделе «Модули» — ' + ALL_MODULES.length + ' независимых модулей: открытие, гости, оформление, развлечения и сервисы. Их можно отключать даже в сборке.</span></div></div>' +
        '<div class="guide-step"><span class="guide-num">4</span><div><b>Смотрите ответы в разделе «Ответы»</b><span>Там будет видно, кто идёт, кто отказался и кто ещё думает.</span></div></div>' +
        '</div>' +
        '<button type="button" class="guide-dismiss" data-act="onboard-done">Понятно, скрыть подсказку</button>' +
        '</section>';
    }
    var ev = currentEvent() || events[0] || null;
    if (ev) {
      ensureModules(ev);
      var sp = fmtShort(ev.date);
      var yes = 0, no = 0, wait = 0;
      ev.guests.forEach(function (g) { var r = ev.responses[g]; if (r && r.answer === 'yes') yes++; else if (r && r.answer === 'no') no++; else wait++; });
      var modCount = Object.keys(ev.modules || {}).filter(function (k) { return ev.modules[k]; }).length;
      html += (state.onboarded ? '' : '<section class="section">') +
        (state.onboarded ? '' : '<div class="section-label" style="margin-bottom:12px;">Ближайшее событие</div>') +
        '<article class="card hero-card">' +
        '<div class="hero-top"><span class="pill success">' + (ev.poll ? 'Сбор ответов' : 'Отправлено') + '</span><span class="pill neutral">' + (ev.poll ? yes + ' из ' + ev.guests.length + ' ' + plural(ev.guests.length, 'ответил', 'ответили', 'ответили') : ev.guests.length + ' ' + plural(ev.guests.length, 'гость', 'гостя', 'гостей')) + '</span></div>' +
        '<div class="hero-title">' + esc(ev.title || 'Без названия') + '</div>' +
        '<div class="meta-row">' + ic('calendar', 19) + '<span><strong>' + fmtLong(ev.date) + ', ' + fmtWeekday(ev.date) + '</strong>' + (ev.time ? ' · ' + ev.time : '') + '</span></div>' +
        '<div class="meta-row">' + ic('pin', 19) + '<span>' + esc(ev.place || 'Место пока не указано') + '</span></div>' +
        '<div class="mini-stats"><span><b>' + yes + '</b> ' + plural(yes, 'идёт', 'идут', 'идут') + '</span><span><b>' + wait + '</b> ' + plural(wait, 'думает', 'думают', 'думают') + '</span><span><b>' + no + '</b> не ' + plural(no, 'сможет', 'смогут', 'смогут') + '</span><span><b>' + modCount + '</b> ' + plural(modCount, 'модуль', 'модуля', 'модулей') + '</span></div>' +
        '<div class="btn-row"><button type="button" class="btn btn-primary" data-act="home-responses">' + ic('people', 20) + 'Посмотреть ответы гостей</button><button type="button" class="btn btn-secondary" data-act="open-modules">' + ic('layers', 20) + 'Модули и оформление</button></div>' +
        '</article>' +
        (state.onboarded ? '' : '</section>');
    } else {
      html += '<section class="section"><div class="card center"><h2>Пока нет событий</h2><p class="lead">Создайте первое приглашение — это займёт не больше минуты.</p><div class="btn-row"><button type="button" class="btn btn-primary" data-act="new-event">' + ic('plus', 20) + 'Создать событие</button></div></div></section>';
    }

    var others = events.filter(function (e) { return !ev || e.id !== ev.id; });
    if (others.length) {
      html += '<section class="section"><div class="section-head"><span class="section-label">Все события</span><span class="small muted">' + events.length + '</span></div>';
      others.forEach(function (e) {
        var t = fmtShort(e.date);
        var ans = e.guests.filter(function (g) { return e.responses[g] && e.responses[g].answer; }).length;
        html += '<button type="button" class="event-row" data-act="open-event" data-id="' + e.id + '"><span class="date-tile"><b>' + t.d + '</b><span>' + t.m + '</span></span><span class="row-main"><span class="row-title" style="display:block">' + esc(e.title || 'Без названия') + '</span><span class="row-sub" style="display:block">' + (e.time || '') + (e.place ? ' · ' + esc(e.place) : '') + '</span></span>' + ic('chevron', 18, 'muted') + '</button>';
      });
      html += '</section>';
    }

    html += '<section class="section"><div class="card">' +
      '<h3>Почему так просто?</h3>' +
      '<p class="helper">На каждом экране одна главная кнопка. Названия говорят, что произойдёт: «Скопировать текст», «Отправить приглашение», «Гости ответят».</p>' +
      '<div class="btn-row"><button type="button" class="btn btn-quiet" data-act="restart">Сбросить прототип</button></div>' +
      '</div></section>';
    return html;
  }

  function renderBrandedHome() {
    var cfg = CFG || {};
    var name = (cfg.appName || 'Событие');
    return '<section style="padding-top:18vh;text-align:center;">' +
      '<div class="success-mark">' + ic('envelope', 38) + '</div>' +
      '<h1 class="display">' + esc(name) + '</h1>' +
      '<p class="lead">Откройте это приглашение в браузере — без установки приложения.<br>Нажмите кнопку, чтобы посмотреть приглашение.</p>' +
      '<div class="btn-row" style="margin-top:28px;"><button type="button" class="btn btn-primary" data-act="brand-open">Открыть приглашение</button></div>' +
      '<p class="helper" style="margin-top:18px;">Это демонстрация веб-ссылки. В настоящем приложении теперь всё работает так же.</p>' +
      '</section>';
  }

  function renderCreate() {
    var w = state.wiz, v = w.values, step = w.step;
    var html = '<div class="progress">' + [0, 1, 2].map(function (i) { return '<span class="' + (i < step ? 'done' : i === step ? 'active' : '') + '"></span>'; }).join('') + '</div>';
    if (step === 0) {
      html += '<div class="step-meta">Шаг 1 из 3</div><h1 class="display">Назовите событие</h1><p class="lead">Так гости сразу поймут, куда их приглашают.</p>';
      html += '<div class="field"><label for="fTitle">Название события</label><input class="input' + (v.title && !v.title.trim() ? ' error' : '') + '" id="fTitle" type="text" maxlength="60" placeholder="Например: День рождения Полины" value="' + esc(v.title) + '" autocomplete="off">';
      html += '<div class="chips">' + ['День рождения', 'Свадьба', 'Корпоратив', 'Встреча друзей'].map(function (t) { return '<button type="button" class="chip" data-act="chip-title" data-val="' + t + '">' + t + '</button>'; }).join('') + '</div>';
      html += '<p class="helper">Это название увидят гости в приглашении и вы — в списке событий.</p></div>';
      html += '<div class="btn-row"><button type="button" class="btn btn-primary" data-act="wiz-next">Далее</button></div>';
    } else if (step === 1) {
      html += '<div class="step-meta">Шаг 2 из 3</div><h1 class="display">Когда и где?</h1><p class="lead">Можно уточнить время и место позже — гости увидят то, что вы укажете.</p>';
      html += '<div class="field"><label for="fDate">Дата события</label><input class="input" id="fDate" type="date" value="' + esc(v.date) + '"></div>';
      html += '<div class="field"><label for="fTime">Во сколько начало?</label><input class="input" id="fTime" type="time" value="' + esc(v.time) + '"><p class="helper">Ориентировочно. Если ещё не решили — оставьте как есть.</p></div>';
      html += '<div class="field"><label for="fPlace">Место</label><div class="suggest-wrap"><input class="input" id="fPlace" type="text" maxlength="90" placeholder="Например: Ленина, 14 или кафе «Листья»" value="' + esc(v.place) + '" autocomplete="off" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="placeSuggestions"><div id="placeSuggestions" class="suggestions" role="listbox"></div></div><p class="helper">Начните вводить улицу или название места — появятся подсказки адреса. Можно ввести свой вариант.</p></div>';
      html += '<div class="field"><label for="fNote">Необязательно: пара слов для гостей</label><textarea class="textarea" id="fNote" maxlength="300" placeholder="Например: Будем рады видеть вас!">' + esc(v.note) + '</textarea></div>';
      html += '<div class="btn-row"><button type="button" class="btn btn-primary" data-act="wiz-next">Далее</button><button type="button" class="btn btn-quiet" data-act="wiz-back">Назад</button></div>';
    } else {
      html += '<div class="step-meta">Шаг 3 из 3 · Кому отправить</div><h1 class="display">Кого пригласим?</h1><p class="lead">Впишите имена тех, кому хотите отправить приглашение. Можно и не всех — добавите позже.</p>';
      html += '<div class="field"><label for="fGuest">Имя гостя</label><div style="display:flex;gap:8px;"><input class="input" id="fGuest" type="text" maxlength="30" placeholder="Например: Игорь" autocomplete="off" style="flex:1;"><button type="button" class="btn btn-secondary" style="width:auto;flex:none;padding:12px 16px;" data-act="guest-add" aria-label="Добавить гостя">' + ic('plus', 22) + '</button></div>';
      html += '<p class="helper">Имя нужно, чтобы гость получил персональный текст и вам было видно, кто ответил.</p>';
      if (v.guests.length) {
        html += '<div class="guest-chips">' + v.guests.map(function (g, i) { return '<span class="guest-chip">' + esc(g) + '<button type="button" data-act="guest-remove" data-i="' + i + '" aria-label="Убрать гостя ' + esc(g) + '">' + ic('close', 14) + '</button></span>'; }).join('') + '</div>';
        html += '<p class="helper">Гостей в списке: ' + v.guests.length + '. Нажмите на крестик, чтобы убрать.</p>';
      }
      html += '</div>';
      html += '<div class="field"><label>Как собирать ответы</label>';
      html += '<button type="button" class="choice-card' + (v.poll ? ' selected' : '') + '" data-act="wiz-poll" data-val="1"><span class="choice-radio">' + (v.poll ? ic('check', 14) : '') + '</span><span class="choice-body"><span class="choice-title">Гости увидят приглашение и ответят сами</span><span class="choice-desc">Вы получите список: кто идёт, кто не сможет и кто ещё думает.</span></span></button>';
      html += '<button type="button" class="choice-card' + (!v.poll ? ' selected' : '') + '" data-act="wiz-poll" data-val="0"><span class="choice-radio">' + (!v.poll ? ic('check', 14) : '') + '</span><span class="choice-body"><span class="choice-title">Только текстовый текст, без сбора ответов</span><span class="choice-desc">Скопируете текст и отправите сами.</span></span></button>';
      html += '</div>';
      html += '<div class="btn-row"><button type="button" class="btn btn-primary" data-act="wiz-finish">' + ic('check', 20) + (w.editId ? 'Сохранить изменения' : 'Сохранить и создать') + '</button><button type="button" class="btn btn-quiet" data-act="wiz-back">Назад</button></div>';
    }
    return html;
  }

  function ensureResponses(ev) {
    ev.responses = ev.responses || {};
    ev.guests.forEach(function (g) { if (typeof ev.responses[g] === 'undefined') ev.responses[g] = null; });
  }

  function saveWizardEvent() {
    var v = state.wiz.values;
    var ev;
    if (state.wiz.editId) {
      ev = getEvent(state.wiz.editId);
      if (ev) {
        ensureModules(ev);
        ev.title = v.title.trim(); ev.date = v.date; ev.time = v.time; ev.place = v.place.trim(); ev.note = v.note.trim(); ev.poll = !!v.poll; ev.modules.poll = !!v.poll; ev.guests = v.guests.slice();
        ensureResponses(ev);
      }
    } else {
      ev = { id: 'ev-' + Date.now(), title: v.title.trim(), date: v.date, time: v.time, place: v.place.trim(), note: v.note.trim(), poll: !!v.poll, style: 'calm', introStyle: 'envelope', season: 'winter', customBg: 'paper', premium: false, unlocked: [], modules: { personal_guests: true, poll: !!v.poll, day_choice: !!v.poll, food: !!v.poll }, guests: v.guests.slice(), responses: {} };
      ensureResponses(ev);
      events.unshift(ev);
    }
    saveEvents(events);
    state.eventId = ev.id;
    state.wiz = blankWizard();
    return ev;
  }

  function renderGuest() {
    var ev = currentEvent();
    if (!ev) return '<div class="card center"><h2>Событие не найдено</h2><div class="btn-row"><button type="button" class="btn btn-primary" data-act="go-home">На главную</button></div></div>';
    var guestName = state.preview.guest || (state.sharedInvite ? state.sharedGuest : '') || ev.guests[0] || 'Гость';
    ensureResponses(ev);
    var existing = ev.responses[guestName] ? ev.responses[guestName].answer : null;
    var resp = state.preview.response || existing;
    ensureModules(ev);
    var introLabels = { envelope: 'Классический конверт', pinata: 'Пиньята', flashlight: 'Фонарик', curtains: 'Театральный занавес', giftbox: 'Подарочная коробка', fogglass: 'Запотевшее стекло', scratch: 'Скретч-карта' };
    if (modOn(ev, 'intro') && (ev.introStyle || 'envelope') !== 'none' && !state.preview.introOpened) {
      return '<div class="intro-gate"><article class="gate-card">' +
        '<div class="gate-icon">' + ic('envelope', 54) + '</div>' +
        '<div class="eyebrow">Приглашение для гостя</div>' +
        '<h1>' + esc(ev.title || 'Без названия') + '</h1>' +
        '<p class="lead">Формат открытия: ' + esc(introLabels[ev.introStyle] || ev.introStyle || 'Классический конверт') + '</p>' +
        (modOn(ev, 'wax_seal') ? '<div class="seal">' + ic('sparkle', 16) + 'Сургучная печать</div>' : '') +
        (modOn(ev, 'sticker') ? '<div class="seal">' + ic('sparkle', 16) + 'Наклейка на конверте</div>' : '') +
        (modOn(ev, 'pin') ? '<p class="helper">Для открытия понадобится PIN-код из личного сообщения.</p>' : '') +
        '<div class="btn-row"><button type="button" class="btn btn-primary" data-act="preview-open">' + ic('sparkle', 20) + 'Открыть приглашение</button></div>' +
        '</article></div>';
    }
    var classes = 'invitation';
    if (modOn(ev, 'invitation_style')) { if (ev.style === 'night') classes += ' inv-night'; else if (ev.style === 'warm') classes += ' inv-warm'; }
    if (modOn(ev, 'custom_bg')) classes += ' inv-bg-' + (ev.customBg || 'paper');
    if (modOn(ev, 'vip_fonts')) classes += ' inv-vip';
    var showPlace = ev.place && (!modOn(ev, 'secret_address') || resp === 'yes');
    var placeHtml = showPlace ? '<span>' + esc(ev.place) + '</span>' : (ev.place && modOn(ev, 'secret_address') && resp !== 'yes' ? '<span class="muted">Адрес откроется после ответа «Приду»</span>' : '');
    var html = '<div class="invitation-wrap"><article class="' + classes + '">' +
      '<div class="env-mark">' + ic('envelope', 46) + '</div>' +
      '<div class="eyebrow">Приглашение · Так видит ' + esc(guestName) + '</div>' +
      '<h1>' + esc(ev.title || 'Без названия') + (modOn(ev, 'emoji') ? ' ✨' : '') + '</h1>' +
      '<div class="inv-meta"><span>' + fmtLongFull(ev.date) + ', ' + fmtWeekday(ev.date) + (ev.time ? ' · ' + ev.time : '') + '</span>' + placeHtml + '</div>' +
      (modOn(ev, 'weather') ? '<div class="inv-note">' + ic('sun', 15) + (ev.season === 'winter' ? 'Зимняя погода · снег' : ev.season === 'spring' ? 'Весенняя погода · лепестки' : ev.season === 'summer' ? 'Летняя погода · тёплый свет' : 'Осенняя погода · листья') + '</div>' : '') +
      (modOn(ev, 'secret_guests') && !resp ? '<div class="inv-note">' + ic('eye', 15) + 'Список гостей скрыт до вашего ответа</div>' : '') +
      '<div class="divider"></div>' +
      '<div class="inv-text">' + esc(ev.note || 'Будем рады видеть вас на нашем празднике!') + (modOn(ev, 'emoji') ? ' 🎉' : '') + '</div>';
    if (modOn(ev, 'custom_audio') || modOn(ev, 'voice_greeting')) {
      html += '<div class="audio-row">' + (modOn(ev, 'custom_audio') ? '<button type="button" class="chip" data-act="preview-audio">' + ic('music', 16) + 'Послушать музыку</button>' : '') + (modOn(ev, 'voice_greeting') ? '<button type="button" class="chip" data-act="preview-voice">' + ic('message', 16) + 'Голосовое приветствие</button>' : '') + '</div>';
    }
    if (modOn(ev, 'countdown')) {
      var days = Math.max(0, Math.ceil((parseISO(ev.date) - new Date()) / 86400000));
      html += '<div class="countdown"><span class="countdown-num">' + days + '</span><span class="countdown-lbl">' + plural(days, 'день', 'дня', 'дней') + ' до праздника</span></div>';
    }
    if (modOn(ev, 'poll') && !resp) {
      html += '<div class="rsvp-box"><div class="rsvp-q">Вы придёте?</div>' +
        '<button type="button" class="btn btn-primary" data-act="preview-yes">' + ic('check', 20) + 'Да, приду</button>' +
        '<button type="button" class="btn btn-secondary' + (modOn(ev, 'runaway_no') ? ' runaway' : '') + '" data-act="preview-no">' + ic('close', 18) + 'Нет, не смогу</button></div>';
    } else if (resp === 'yes') {
      html += '<div class="answer-box"><div class="answer-icon">' + ic('check', 24) + '</div><b>Спасибо, ответ получен!</b><p>Вы придёте. Мы отметили это в списке гостей.</p></div>';
      if (modOn(ev, 'fireworks')) html += '<div class="fx-block">' + ic('sparkle', 26) + '<b>Фейерверк в вашу честь!</b><span>Модуль «Фейерверки в финале» включён — в реальном приложении здесь салют.</span></div>';
      if (modOn(ev, 'party_roles')) html += '<div class="inv-extra"><b>Ваша секретная роль</b><p class="helper">Тайный диджей — помогите выбрать главный трек вечера.</p></div>';
    } else if (resp === 'no') {
      html += '<div class="answer-box no"><div class="answer-icon">' + ic('close', 20) + '</div><b>Жаль, что не получится</b><p>Спасибо, что сообщили организатору.</p></div>';
    }
    html += '</article>';
    if (modOn(ev, 'poll')) {
      var extra = '';
      if (resp === 'yes') {
        if (modOn(ev, 'day_choice')) {
          var dayOpts = [['Заранее', -1], ['В сам день', 0], ['В полночь', 1]];
          var db = parseISO(ev.date);
          var picked = state.preview.dayPick;
          extra += '<div class="inv-extra"><b>Когда вам удобнее?</b><div class="chips">' + dayOpts.map(function (o) { var dt = new Date(db.getFullYear(), db.getMonth(), db.getDate() + o[1]); return '<button type="button" class="chip' + (picked === o[0] ? ' selected' : '') + '" data-act="preview-day" data-val="' + o[0] + '">' + o[0] + ' · ' + fmtLong(isoOf(dt)) + '</button>'; }).join('') + '</div></div>';
        }
        if (modOn(ev, 'time_choice')) extra += '<div class="inv-extra"><b>Удобное время</b><div class="chips">' + ['18:00', '19:00', '20:00'].map(function (t) { return '<button type="button" class="chip" data-act="preview-time" data-val="' + t + '">' + t + '</button>'; }).join('') + '</div></div>';
        if (modOn(ev, 'place_choice')) extra += '<div class="inv-extra"><b>Предложить место</b><button type="button" class="btn btn-secondary btn-mini" data-act="preview-place">' + ic('pin', 18) + 'Предложить свой вариант</button></div>';
        if (modOn(ev, 'food')) extra += '<div class="inv-extra"><b>Пожелания по еде и напиткам</b><input class="input" id="pvFood" type="text" maxlength="80" placeholder="Например: не ем мясо, люблю чай" value="' + esc(state.preview.food || '') + '"><button type="button" class="btn btn-soft btn-mini" data-act="preview-save-food">Сохранить пожелание</button></div>';
        if (modOn(ev, 'song_requests')) extra += '<div class="inv-extra"><b>Какой трек поставить?</b><input class="input" id="pvSong" type="text" maxlength="60" placeholder="Название песни или исполнитель" value="' + esc(state.preview.song || '') + '"><button type="button" class="btn btn-soft btn-mini" data-act="preview-save-song">Предложить трек</button></div>';
        if (modOn(ev, 'guest_selfie')) extra += '<div class="inv-extra"><b>Фото-селфи гостя</b><button type="button" class="btn btn-secondary btn-mini" data-act="preview-selfie">' + ic('camera', 18) + 'Добавить селфи</button></div>';
        if (modOn(ev, 'calendar')) extra += '<div class="inv-extra"><b>Не потерять дату</b><button type="button" class="btn btn-secondary btn-mini" data-act="preview-calendar">' + ic('calendar', 18) + 'Добавить в календарь</button></div>';
        if (modOn(ev, 'taxi')) extra += '<div class="inv-extra"><b>Дорога после праздника</b><button type="button" class="btn btn-secondary btn-mini" data-act="preview-taxi">' + ic('pin', 18) + 'Заказать такси</button></div>';
      }
      if (modOn(ev, 'wishlist')) extra += '<div class="inv-extra"><b>Вишлист подарков</b><button type="button" class="btn btn-secondary btn-mini" data-act="preview-wishlist">' + ic('gift', 18) + 'Посмотреть список подарков</button></div>';
      if (modOn(ev, 'party_album')) extra += '<div class="inv-extra"><b>Общий фотоальбом</b><button type="button" class="btn btn-secondary btn-mini" data-act="preview-album">' + ic('camera', 18) + 'Добавить фото в альбом</button></div>';
      if (modOn(ev, 'guest_wall')) extra += '<div class="inv-extra"><b>Стена пожеланий</b><button type="button" class="btn btn-secondary btn-mini" data-act="preview-wall">' + ic('message', 18) + 'Оставить пожелание</button></div>';
      if (modOn(ev, 'fireworks_click')) extra += '<div class="inv-extra"><b>Ракета по клику</b><button type="button" class="btn btn-secondary btn-mini" data-act="preview-rocket">' + ic('sparkle', 18) + 'Запустить ракету</button></div>';
      if (modOn(ev, 'ribbons') || modOn(ev, 'fanfare')) extra += '<div class="inv-extra"><b>Эффекты при открытии</b><div class="chips">' + (modOn(ev, 'ribbons') ? '<span class="chip">Серпантин</span>' : '') + (modOn(ev, 'fanfare') ? '<span class="chip">Фанфары</span>' : '') + '</div></div>';
      html += extra;
      html += '<div class="btn-row">';
      if (resp) html += '<button type="button" class="btn btn-quiet" data-act="preview-reset">Ответить заново (для теста)</button>';
      else html += '<button type="button" class="btn btn-quiet" data-act="preview-skip">Напомню позже — это ответ «Подумаю»</button>';
      html += '</div>';
    }
    if (!modOn(ev, 'hide_wm')) html += '<div class="inv-wm">' + ic('envelope', 16) + 'Сделано в сервисе «Событие»</div>';
    html += '</div>';
    return html;
  }

  function renderResponses() {
    var ev = currentEvent();
    if (!ev) {
      return '<section class="card center" style="margin-top:8px;"><h2>Нет выбранного события</h2><p class="lead">Выберите событие на главной, чтобы увидеть ответы гостей.</p><div class="btn-row"><button type="button" class="btn btn-primary" data-act="go-home">' + ic('home', 20) + 'На главную</button></div></section>';
    }
    ensureResponses(ev);
    var yes = 0, no = 0, wait = 0;
    var rows = ev.guests.map(function (g) {
      var r = ev.responses[g];
      if (r && r.answer === 'yes') yes++; else if (r && r.answer === 'no') no++; else wait++;
      return { g: g, r: r };
    });
    var html = '<div class="section" style="margin-top:8px;"><h1 class="display">' + esc(ev.title || 'Без названия') + '</h1><p class="lead">' + fmtLong(ev.date) + (ev.time ? ' · ' + ev.time : '') + '</p></div>';
    html += '<div class="stats-grid section"><div class="stat-card success"><span class="num">' + yes + '</span><span class="lbl">' + plural(yes, 'идёт', 'идут', 'идут') + '</span></div><div class="stat-card wait"><span class="num">' + wait + '</span><span class="lbl">' + plural(wait, 'думает', 'думают', 'думают') + '</span></div><div class="stat-card danger"><span class="num">' + no + '</span><span class="lbl">не ' + plural(no, 'сможет', 'смогут', 'смогут') + '</span></div></div>';
    html += '<section class="card" style="margin-top:16px;"><h3>Список гостей</h3><p class="helper">Вы видите ответ каждого гостя. Нажмите на гостя, чтобы посмотреть приглашение.</p><div class="guest-list">' + rows.map(function (x) {
      var st; if (x.r && x.r.answer === 'yes') st = '<span class="pill success">Идёт</span>'; else if (x.r && x.r.answer === 'no') st = '<span class="pill danger">Не сможет</span>'; else st = '<span class="pill wait">Думает</span>';
      var sub = x.r && x.r.answer === 'no' && x.r.reason ? 'Причина: ' + esc(x.r.reason) : (x.r && x.r.updated ? 'Ответил(а) ' + x.r.updated : 'Пока не ответил(а)');
      return '<button type="button" class="guest-row" data-act="guest-open" data-guest="' + esc(x.g) + '" style="width:100%;text-align:left;background:none;"><span class="avatar ' + (x.r && x.r.answer === 'yes' ? '' : x.r && x.r.answer === 'no' ? 'danger' : 'neutral') + '">' + esc((x.g || '?').charAt(0).toUpperCase()) + '</span><span class="row-main"><span class="row-title" style="display:block">' + esc(x.g) + '</span><span class="row-sub" style="display:block">' + sub + '</span></span>' + st + '</button>';
    }).join('') + '</div></section>';
    if (modOn(ev, 'push_notifications')) html += '<div class="notice-row">' + ic('message', 18) + '<span>Уведомления об ответах включены: приложение сообщит, когда придёт новый ответ.</span></div>';
    var tags = activeModules().filter(function (m) { return modOn(ev, m.id); }).map(function (m) { return '<span class="mod-tag">' + ic(m.icon, 15) + esc(m.title) + '</span>'; }).join('');
    html += '<section class="card" style="margin-top:14px;"><h3>Что включено у гостей</h3><p class="helper">Модули, которые видит гость в приглашении.</p><div class="mod-tags">' + (tags || '<span class="small muted">Пока нет включённых модулей</span>') + '</div><div class="btn-row"><button type="button" class="btn btn-secondary" data-act="open-guest">' + ic('eye', 19) + 'Открыть приглашение глазами гостя</button></div></section>';
    if (CFG.core.browserInvites !== false && window.SobytieShare) {
      var shareLink = window.SobytieShare.buildLink(ev, (ev.guests || [])[0] || 'Гость');
      var shortLink = shareLink.length > 68 ? shareLink.slice(0, 66) + '…' : shareLink;
      html += '<section class="card share-card"><h3>Ссылка-приглашение</h3><p class="helper">Отправьте ссылку — человек без приложения откроет приглашение в браузере и сможет ответить.</p><div class="share-url" title="' + esc(shareLink) + '">' + esc(shortLink) + '</div><div class="btn-row horizontal"><button type="button" class="btn btn-primary btn-mini" data-act="copy-link">' + ic('copy', 17) + 'Скопировать</button><button type="button" class="btn btn-secondary btn-mini" data-act="open-link">' + ic('share', 17) + 'Открыть</button></div></section>';
    }
    html += '<div class="btn-row"><button type="button" class="btn btn-secondary" data-act="edit-event">' + ic('pencil', 19) + 'Редактировать событие</button><button type="button" class="btn btn-secondary" data-act="open-modules">' + ic('layers', 20) + 'Модули и оформление</button><button type="button" class="btn btn-secondary" data-act="open-build">' + ic('cog', 19) + 'Состав сборки</button><button type="button" class="btn btn-quiet" data-act="create-event">' + ic('plus', 20) + 'Создать ещё одно событие</button></div>';
    return html;
  }

  function renderProfile() {
    var tab = state.profileTab;
    var html = '<section class="profile-head" style="margin:14px 0 22px;"><span class="avatar">А</span><div><div class="profile-name">' + esc(state.userName) + '</div><div class="small muted">Организатор · прототип</div></div></section>';
    html += '<section class="card wallet-card"><div class="wallet-left"><span class="wallet-ico">' + ic('sparkle', 22) + '</span><div><div class="section-label">Баланс искр</div><div class="wallet-sum">' + (state.balance || 0) + ' ✨</div></div></div><button type="button" class="btn btn-soft btn-mini" data-act="open-topup">Пополнить</button></section><p class="helper" style="margin:8px 4px 0;">Искры нужны для платных модулей и Премиума. В прототипе пополнение демонстрационное.</p>';
    html += '<div class="segment" role="tablist"><button type="button" role="tab" class="' + (tab === 'org' ? 'active' : '') + '" data-act="profile-tab" data-tab="org" aria-selected="' + (tab === 'org') + '">' + ic('calendar', 18) + 'Я организую</button><button type="button" role="tab" class="' + (tab === 'guest' ? 'active' : '') + '" data-act="profile-tab" data-tab="guest" aria-selected="' + (tab === 'guest') + '">' + ic('envelope', 18) + 'Меня позвали</button></div>';
    if (tab === 'org') {
      html += '<section class="card" style="margin-top:16px;"><h3>Мои события</h3><p class="helper">События, которые вы создали. Нажмите на название, чтобы открыть.</p><div style="margin-top:12px;">' + (events.length ? events.map(function (e) {
        var t = fmtShort(e.date);
        return '<button type="button" class="event-row" data-act="open-event" data-id="' + e.id + '" style="margin-top:8px;"><span class="date-tile"><b>' + t.d + '</b><span>' + t.m + '</span></span><span class="row-main"><span class="row-title" style="display:block">' + esc(e.title || 'Без названия') + '</span><span class="row-sub" style="display:block">' + e.guests.length + ' ' + plural(e.guests.length, 'гость', 'гостя', 'гостей') + '</span></span>' + ic('chevron', 18, 'muted') + '</button>';
      }).join('') : '<p class="small muted">Пока пусто.</p>') + '</div></section>';
    } else {
      html += '<section class="card" style="margin-top:16px;"><h3>Приглашения для меня</h3><p class="lead">Пока никто не позвал. Когда вас пригласят — приглашение появится здесь.</p></section>';
    }
    html += '<section class="card" style="margin-top:16px;"><h3>Состав сборки</h3><p class="helper">Приложение собрано из независимых модулей. Отключите любой в config/modules.config.js — он исчезнет из интерфейса и приглашения, остальное продолжит работать.</p><div class="btn-row"><button type="button" class="btn btn-secondary" data-act="open-build">' + ic('cog', 19) + 'Состав сборки · ' + activeModules().length + ' из ' + ALL_MODULES.length + '</button></div></section>';
    html += '<section class="card" style="margin-top:16px;"><h3>Настройки</h3>' +
      '<div class="setting-row"><span class="row-main"><span class="row-title" style="display:block">Тёмная тема</span><span class="row-sub" style="display:block">Бережнее для глаз вечером</span></span><button type="button" class="switch' + (state.theme === 'dark' ? ' on' : '') + '" data-act="toggle-theme" role="switch" aria-checked="' + (state.theme === 'dark') + '" aria-label="Тёмная тема"></button></div>' +
      '<div class="setting-row"><span class="row-main"><span class="row-title" style="display:block">Подсказки</span><span class="row-sub" style="display:block">Короткие пояснения под кнопками</span></span><button type="button" class="switch' + (state.hints ? ' on' : '') + '" data-act="toggle-hints" role="switch" aria-checked="' + state.hints + '" aria-label="Подсказки"></button></div>' +
      '</section>';
    html += '<div class="btn-row"><button type="button" class="btn btn-secondary" data-act="new-event">' + ic('plus', 20) + 'Создать событие</button></div>';
    return html;
  }

  function renderOnboarding() {
    return '<section style="padding-top:22vh;text-align:center;">' +
      '<div class="success-mark">' + ic('envelope', 38) + '</div>' +
      '<h1 class="display">Событие</h1>' +
      '<p class="lead">Создайте приглашение за минуту.<br>Гости ответят, а вы увидите, кто придёт.</p>' +
      '<div class="btn-row" style="margin-top:28px;"><button type="button" class="btn btn-primary" data-act="onboard-start">Начать</button></div>' +
      '<p class="helper" style="margin-top:18px;">Это прототип оформления. Внутри всё работает по-настоящему.</p>' +
      '</section>';
  }

  function renderModules() {
    var ev = currentEvent() || events[0];
    if (!ev) {
      return '<section class="card center" style="margin-top:8px;"><h2>Пока нет события</h2><p class="lead">Создайте событие — после этого можно включать модули.</p><div class="btn-row"><button type="button" class="btn btn-primary" data-act="new-event">' + ic('plus', 20) + 'Создать событие</button></div></section>';
    }
    if (!state.eventId) { state.eventId = ev.id; save(); }
    ensureModules(ev);
    var filter = state.modulesFilter || 'all';
    var mods = activeModules().filter(function (m) {
      if (filter === 'all') return true;
      if (filter === 'paid') return m.price > 0;
      return m.group === filter;
    });
    var enabledCount = activeModules().filter(function (m) { return modOn(ev, m.id); }).length;
    var html = '<div class="section" style="margin-top:8px;"><h1 class="display">' + esc(ev.title || 'Без названия') + '</h1><p class="lead">Модули меняют приглашение под ваше событие. Включайте нужное — остальное можно не трогать.</p></div>';
    html += '<div class="modules-top"><span class="pill neutral">' + ic('layers', 15) + 'Подключено: ' + enabledCount + '</span><button type="button" class="balance-pill" data-act="open-topup">' + ic('sparkle', 15) + '<span>' + (state.balance || 0) + ' ✨</span><small>Пополнить</small></button></div>';

    if (ev.premium) {
      html += '<section class="card premium-card active"><span class="promo-ico">' + ic('sparkle', 24) + '</span><div class="row-main"><h3>Премиум активен</h3><p class="helper">Все платные модули для этого события открыты на 30 дней (демо).</p></div></section>';
    } else {
      html += '<section class="card premium-card"><span class="promo-ico">' + ic('sparkle', 24) + '</span><div class="row-main"><h3>Премиум на 30 дней</h3><p class="helper">Открывает все платные модули для этого события — выгоднее, чем по одному.</p><div class="promo-foot"><span class="price-pill">199 ✨</span><button type="button" class="btn btn-soft btn-mini" data-act="buy-premium">Открыть</button></div></div></section>';
    }

    var filterList = [['all', 'Все']].concat(GROUPS_ORDER.map(function (g) { return [g, GROUPS[g] || g]; })).concat([['paid', 'Платные']]);
    html += '<div class="chips filter-chips" role="tablist">' + filterList.map(function (f) {
      return '<button type="button" class="chip' + (filter === f[0] ? ' selected' : '') + '" data-act="mod-filter" data-filter="' + f[0] + '" role="tab" aria-selected="' + (filter === f[0]) + '">' + f[1] + '</button>';
    }).join('') + '</div>';

    html += '<div class="modules-list">' + mods.map(function (m) {
      var on = modOn(ev, m.id);
      var unlocked = isUnlocked(ev, m.id);
      var paid = m.price > 0;
      var priceLabel = !paid ? 'Бесплатно' : (unlocked ? 'Открыт' : m.price + ' ✨');
      return '<button type="button" class="module-card' + (on ? ' on' : '') + (paid && !unlocked ? ' locked' : '') + '" data-act="module-toggle" data-mod="' + m.id + '" aria-pressed="' + on + '">' +
        '<span class="module-ico">' + ic(m.icon, 21) + '</span>' +
        '<span class="module-body"><span class="module-title">' + esc(m.title) + '</span><span class="module-desc">' + esc(m.desc) + '</span>' +
        '<span class="module-foot"><span class="' + (paid ? ('price-pill' + (unlocked ? ' unlocked' : '')) : 'module-free') + '">' + (paid && !unlocked ? ic('lock', 12) : '') + priceLabel + '</span><span class="module-group">' + (GROUPS[m.group] || '') + '</span></span></span>' +
        '<span class="switch' + (on ? ' on' : '') + '" aria-hidden="true"></span></button>';
    }).join('') + '</div>';

    if (modOn(ev, 'intro')) {
      html += '<section class="card" style="margin-top:16px;"><h3>Формат открытия</h3><p class="helper">Как гость увидит приглашение в первый момент.</p><div class="chips style-chips">' + [['envelope', 'Конверт'], ['pinata', 'Пиньята'], ['flashlight', 'Фонарик'], ['curtains', 'Занавес'], ['giftbox', 'Подарок'], ['fogglass', 'Стекло'], ['scratch', 'Скретч'], ['none', 'Без открытия']].map(function (s) { return '<button type="button" class="chip' + ((ev.introStyle || 'envelope') === s[0] ? ' selected' : '') + '" data-act="event-intro" data-val="' + s[0] + '">' + s[1] + '</button>'; }).join('') + '</div></section>';
    }
    if (modOn(ev, 'invitation_style')) {
      html += '<section class="card" style="margin-top:16px;"><h3>Стиль приглашения</h3><p class="helper">Выберите настроение — оно сразу применится к приглашению гостя.</p><div class="chips style-chips">' + [['calm', 'Спокойный'], ['warm', 'Тёплый'], ['night', 'Ночной']].map(function (s) { return '<button type="button" class="chip' + ((ev.style || 'calm') === s[0] ? ' selected' : '') + '" data-act="event-style" data-style="' + s[0] + '">' + s[1] + '</button>'; }).join('') + '</div></section>';
    }
    if (modOn(ev, 'custom_bg')) {
      html += '<section class="card" style="margin-top:16px;"><h3>Фон приглашения</h3><p class="helper">Можно выбрать один из фонов или загрузить своё фото.</p><div class="chips style-chips">' + [['paper', 'Бумага'], ['sunset', 'Закат'], ['forest', 'Лес']].map(function (s) { return '<button type="button" class="chip' + ((ev.customBg || 'paper') === s[0] ? ' selected' : '') + '" data-act="event-bg" data-val="' + s[0] + '">' + s[1] + '</button>'; }).join('') + '</div></section>';
    }
    if (modOn(ev, 'weather')) {
      html += '<section class="card" style="margin-top:16px;"><h3>Сезонная погода</h3><p class="helper">Атмосфера на приглашении и в уведомлениях.</p><div class="chips style-chips">' + [['winter', 'Зима'], ['spring', 'Весна'], ['summer', 'Лето'], ['autumn', 'Осень']].map(function (s) { return '<button type="button" class="chip' + ((ev.season || 'winter') === s[0] ? ' selected' : '') + '" data-act="event-season" data-val="' + s[0] + '">' + s[1] + '</button>'; }).join('') + '</div></section>';
    }

    html += '<div class="btn-row"><button type="button" class="btn btn-secondary" data-act="open-guest">' + ic('eye', 20) + 'Как это выглядит у гостя</button><button type="button" class="btn btn-secondary" data-act="open-build">' + ic('cog', 19) + 'Состав сборки</button><button type="button" class="btn btn-quiet" data-act="edit-event">' + ic('pencil', 18) + 'Редактировать событие</button></div>';
    return html;
  }

  function renderBuild() {
    var active = activeModules().length;
    var html = '<div class="section" style="margin-top:8px;"><h1 class="display">Состав сборки</h1><p class="lead">Каждый модуль — отдельный кусок приложения. Отключите его здесь или в config/modules.config.js: он исчезнет из интерфейса и приглашения, а остальное продолжит работать.</p></div>';
    html += '<div class="build-summary"><span class="pill success">В сборке: ' + active + '</span><span class="pill neutral">Отключено: ' + (ALL_MODULES.length - active) + '</span></div>';
    GROUPS_ORDER.forEach(function (g) {
      var list = ALL_MODULES.filter(function (m) { return m.group === g; });
      if (!list.length) return;
      html += '<section class="card" style="margin-top:14px;"><h3>' + (GROUPS[g] || g) + '</h3><div class="build-list">' + list.map(function (m) {
        var on = isBuildEnabled(m.id);
        return '<button type="button" class="build-row" data-act="build-toggle" data-mod="' + m.id + '" aria-pressed="' + on + '"><span class="row-main"><span class="row-title" style="display:block">' + esc(m.title) + '</span><span class="row-sub" style="display:block">' + esc(m.desc) + '</span></span><span class="switch' + (on ? ' on' : '') + '" aria-hidden="true"></span></button>';
      }).join('') + '</div></section>';
    });
    html += '<p class="helper" style="margin:14px 4px 0;">Данные событий и ответы гостей не теряются при отключении модуля. Так новые модули можно добавлять и выпускать обновлениями.</p>';
    return html;
  }

  function renderModal() {
    var root = document.getElementById('modalRoot');
    if (!root) return;
    var m = state.modal;
    if (!m) { root.innerHTML = ''; return; }
    var html = '<div class="sheet-backdrop" id="sheetBackdrop"><section class="sheet" role="dialog" aria-modal="true" aria-label="Подтверждение">';
    if (m.type === 'buy') {
      var def = moduleDef(m.moduleId);
      if (!def) { root.innerHTML = ''; return; }
      var bal = state.balance || 0;
      var enough = bal >= def.price;
      html += '<h2>Открыть модуль?</h2><p class="sheet-lead">«' + esc(def.title) + '»</p><p class="sheet-desc">' + esc(def.desc) + ' Модуль останется открытым для этого события.</p>' +
        '<div class="sheet-line"><span>Стоимость</span><b>' + def.price + ' ✨</b></div><div class="sheet-line"><span>Ваш баланс</span><b>' + bal + ' ✨</b></div>' +
        '<div class="btn-row"><button type="button" class="btn btn-primary" data-act="modal-buy" data-mod="' + def.id + '">' + (enough ? 'Открыть за ' + def.price + ' ✨' : 'Не хватает ' + (def.price - bal) + ' ✨ — пополнить') + '</button><button type="button" class="btn btn-quiet" data-act="modal-close">Отмена</button></div>';
    } else if (m.type === 'premium') {
      var bal2 = state.balance || 0;
      var can2 = bal2 >= 199;
      html += '<h2>Премиум на 30 дней</h2><p class="sheet-lead">Все платные модули для этого события</p><p class="sheet-desc">Открывает фотоальбом, вишлист, заказ музыки, стену пожеланий, фейерверк, убегающую кнопку, таймер, особый стиль и скрытие водяного знака.</p>' +
        '<div class="sheet-line"><span>Стоимость</span><b>199 ✨</b></div><div class="sheet-line"><span>Ваш баланс</span><b>' + bal2 + ' ✨</b></div>' +
        '<div class="btn-row"><button type="button" class="btn btn-primary" data-act="modal-premium">' + (can2 ? 'Открыть Премиум за 199 ✨' : 'Не хватает ' + (199 - bal2) + ' ✨ — пополнить') + '</button><button type="button" class="btn btn-quiet" data-act="modal-close">Отмена</button></div>';
    } else if (m.type === 'topup') {
      html += '<h2>Пополнить баланс?</h2><p class="sheet-desc">Добавим 150 ✨ на баланс прототипа. Этого хватит на выбранный модуль или останется запас.</p>' +
        '<div class="sheet-line"><span>Сейчас</span><b>' + (state.balance || 0) + ' ✨</b></div><div class="sheet-line"><span>Станет</span><b>' + ((state.balance || 0) + 150) + ' ✨</b></div>' +
        '<div class="btn-row"><button type="button" class="btn btn-primary" data-act="modal-topup">Пополнить на 150 ✨</button><button type="button" class="btn btn-quiet" data-act="modal-close">Отмена</button></div>';
    }
    html += '</section></div>';
    root.innerHTML = html;
  }

  function render() {
    applyTheme();
    renderTopbar();
    renderNav();
    var view = document.getElementById('view');
    var html = '';
    switch (state.screen) {
      case 'onboarding': html = renderOnboarding(); break;
      case 'create': html = renderCreate(); break;
      case 'modules': html = renderModules(); break;
      case 'build': html = renderBuild(); break;
      case 'guest': html = renderGuest(); break;
      case 'responses': html = renderResponses(); break;
      case 'profile': html = renderProfile(); break;
      default: html = renderHome();
    }
    view.innerHTML = '<div class="view' + (state.screen === 'onboarding' ? ' no-nav' : '') + '">' + html + '</div>';
    renderModal();
  }

  function goBack() {
    if (state.screen === 'create') {
      if (state.wiz.step > 0) { state.wiz.step--; save(); render(); return; }
      if (state.wiz.editId) { state.wiz = blankWizard(); setScreen('home'); return; }
      if (state.wiz.values.title || state.wiz.values.place || state.wiz.values.guests.length) {
        if (confirm('Закрыть и не сохранять черновик?')) { state.wiz = blankWizard(); setScreen('home'); }
        return;
      }
      setScreen('home'); return;
    }
    if (state.screen === 'guest') { state.preview.response = null; setScreen(state.sharedInvite ? 'home' : 'responses'); return; }
    if (state.screen === 'build') { setScreen('profile'); return; }
    if (state.screen === 'responses' || state.screen === 'profile') { setScreen('home'); return; }
  }
  function resetPreview() {
    state.preview = { response: null, reasonOpen: false, guest: '', food: '', song: '', dayPick: '', introOpened: false };
  }

  document.addEventListener('click', function (e) {
    if (e.target && e.target.id === 'sheetBackdrop') { state.modal = null; save(); render(); return; }
    var el = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!el) return;
    var act = el.getAttribute('data-act');
    if (act === 'toggle-theme') { state.theme = state.theme === 'dark' ? 'light' : 'dark'; save(); render(); return; }
    if (act === 'toggle-hints') { state.hints = !state.hints; save(); render(); return; }
    if (act === 'onboard-start') { state.onboarded = true; setScreen('home'); return; }
    if (act === 'onboard-done') { state.onboarded = true; save(); render(); return; }
    if (act === 'back') { goBack(); return; }
    if (act === 'go-home') { setScreen('home'); return; }
    if (act === 'nav') {
      var nav = el.getAttribute('data-nav');
      if (nav === 'create') { state.wiz = blankWizard(); setScreen('create'); return; }
      if (nav === 'home') { state.sharedInvite = false; setScreen('home'); return; }
      if (nav === 'modules') {
        if (!state.eventId && events[0]) state.eventId = events[0].id;
        save(); setScreen('modules'); return;
      }
      if (nav === 'responses') {
        if (!state.eventId && events[0]) state.eventId = events[0].id;
        resetPreview();
        setScreen('responses'); return;
      }
      if (nav === 'profile') { setScreen('profile'); return; }
    }
    if (act === 'open-build') { setScreen('build'); return; }
    if (act === 'build-toggle') {
      var bid = el.getAttribute('data-mod');
      var bdef2 = moduleDef(bid);
      if (!bdef2) return;
      if (!Array.isArray(state.buildOff)) state.buildOff = [];
      var bi = state.buildOff.indexOf(bid);
      if (bi === -1) state.buildOff.push(bid); else state.buildOff.splice(bi, 1);
      if (typeof state.buildOff === 'undefined') state.buildOff = [];
      save(); render();
      toast((bi === -1 ? 'Модуль отключён в сборке: ' : 'Модуль включён в сборке: ') + bdef2.title);
      return;
    }
    if (act === 'copy-link') {
      var cev = currentEvent() || events[0];
      if (!cev || !window.SobytieShare) return;
      var clink = window.SobytieShare.buildLink(cev, (cev.guests || [])[0] || 'Гость');
      try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(clink); } catch (e) {}
      toast('Ссылка-приглашение скопирована');
      return;
    }
    if (act === 'open-link') {
      var lev = currentEvent() || events[0];
      if (!lev || !window.SobytieShare) return;
      var llink = window.SobytieShare.buildLink(lev, (lev.guests || [])[0] || 'Гость');
      try { window.open(llink, '_blank'); } catch (e) {}
      toast('Открываем в браузере — приложение установлено не обязательно');
      return;
    }
    if (act === 'preview-open') {
      state.preview.introOpened = true;
      save(); render();
      var oev = currentEvent();
      if (oev && (modOn(oev, 'ribbons') || modOn(oev, 'fanfare'))) toast('Открытие: ' + (modOn(oev, 'ribbons') ? 'серпантин ' : '') + (modOn(oev, 'fanfare') ? 'фанфары' : '') + ' ✨');
      return;
    }
    if (act === 'preview-audio') { toast('Играет музыка праздника 🎵'); return; }
    if (act === 'preview-voice') { toast('Голосовое приветствие играет 🎙'); return; }
    if (act === 'preview-time') { toast('Удобное время отмечено: ' + el.getAttribute('data-val')); return; }
    if (act === 'preview-place') { toast('Гость может предложить своё место — в реальном приложении здесь подбор адреса'); return; }
    if (act === 'preview-selfie') { toast('Гость добавит селфи из галереи или камеры'); return; }
    if (act === 'preview-calendar') { toast('Событие добавлено в календарь'); return; }
    if (act === 'preview-taxi') { toast('Открываем заказ такси'); return; }
    if (act === 'preview-wishlist') { toast('Вишлист: 5 подарков, 2 уже забронированы'); return; }
    if (act === 'preview-rocket') { toast('Ракета запущена 🚀'); return; }
    if (act === 'event-intro') {
      var ie = currentEvent() || events[0];
      if (ie) { ie.introStyle = el.getAttribute('data-val') || 'envelope'; saveEvents(events); save(); render(); toast('Формат открытия изменён'); }
      return;
    }
    if (act === 'event-bg') {
      var be = currentEvent() || events[0];
      if (be) { be.customBg = el.getAttribute('data-val') || 'paper'; saveEvents(events); save(); render(); toast('Фон приглашения изменён'); }
      return;
    }
    if (act === 'event-season') {
      var we = currentEvent() || events[0];
      if (we) { we.season = el.getAttribute('data-val') || 'winter'; saveEvents(events); save(); render(); toast('Сезонная погода изменена'); }
      return;
    }
    if (act === 'open-modules') {
      var mev = currentEvent() || events[0];
      if (mev) state.eventId = mev.id;
      save(); setScreen('modules'); return;
    }
    if (act === 'edit-event') {
      var eev = currentEvent();
      if (!eev) { toast('Сначала выберите событие'); return; }
      ensureModules(eev);
      state.wiz = { editId: eev.id, step: 0, suggestOpen: false, values: { title: eev.title, date: eev.date, time: eev.time, place: eev.place, note: eev.note, guests: eev.guests.slice(), poll: !!eev.modules.poll } };
      save(); setScreen('create'); return;
    }
    if (act === 'mod-filter') { state.modulesFilter = el.getAttribute('data-filter'); save(); render(); return; }
    if (act === 'module-toggle') {
      var mev2 = currentEvent() || events[0];
      if (!mev2) return;
      ensureModules(mev2);
      var mid = el.getAttribute('data-mod');
      var md = moduleDef(mid);
      var willOn = !modOn(mev2, mid);
      if (willOn && !isUnlocked(mev2, mid)) {
        state.modal = { type: 'buy', moduleId: mid }; save(); render(); return;
      }
      if (mid === 'personal_guests') { toast('Модуль «Личные приглашения» — базовый, всегда включён'); return; }
      mev2.modules[mid] = willOn;
      if (mid === 'poll') { mev2.poll = willOn; }
      if ((mid === 'day_choice' || mid === 'food' || mid === 'place_choice' || mid === 'time_choice' || mid === 'guest_selfie' || mid === 'guest_wall' || mid === 'party_album') && willOn && activeModules().some(function (x) { return x.id === 'poll'; })) { mev2.modules.poll = true; mev2.poll = true; }
      saveEvents(events); save(); render();
      toast((willOn ? 'Модуль включён: ' : 'Модуль выключен: ') + (md ? md.title : mid));
      return;
    }
    if (act === 'buy-premium') { state.modal = { type: 'premium' }; save(); render(); return; }
    if (act === 'open-topup') { state.modal = { type: 'topup' }; save(); render(); return; }
    if (act === 'modal-close') { state.modal = null; save(); render(); return; }
    if (act === 'modal-topup') {
      state.balance = (state.balance || 0) + 150;
      state.modal = null; save(); render(); toast('Баланс пополнен на 150 ✨'); return;
    }
    if (act === 'modal-buy') {
      var bmid = el.getAttribute('data-mod');
      var bdef = moduleDef(bmid);
      var bev = currentEvent() || events[0];
      if (!bdef || !bev) return;
      ensureModules(bev);
      if ((state.balance || 0) < bdef.price) { state.modal = { type: 'topup' }; save(); render(); toast('Не хватает искр — пополните баланс'); return; }
      state.balance = (state.balance || 0) - bdef.price;
      if (bev.unlocked.indexOf(bmid) === -1) bev.unlocked.push(bmid);
      bev.modules[bmid] = true;
      if ((bmid === 'day_choice' || bmid === 'food' || bmid === 'place_choice' || bmid === 'time_choice' || bmid === 'guest_selfie' || bmid === 'guest_wall' || bmid === 'party_album') && !bev.modules.poll) { bev.modules.poll = true; bev.poll = true; }
      if (bmid === 'invitation_style' && bev.style === 'calm') bev.style = 'warm';
      state.modal = null; saveEvents(events); save(); render();
      toast('Модуль «' + bdef.title + '» открыт');
      return;
    }
    if (act === 'modal-premium') {
      var pev = currentEvent() || events[0];
      if (!pev) return;
      if ((state.balance || 0) < 199) { state.modal = { type: 'topup' }; save(); render(); toast('Не хватает искр — пополните баланс'); return; }
      ensureModules(pev);
      state.balance = (state.balance || 0) - 199;
      pev.premium = true;
      state.modal = null; saveEvents(events); save(); render();
      toast('Премиум открыт — платные модули доступны');
      return;
    }
    if (act === 'event-style') {
      var sev = currentEvent() || events[0];
      if (sev) { sev.style = el.getAttribute('data-style') || 'calm'; saveEvents(events); save(); render(); toast('Стиль приглашения изменён'); }
      return;
    }
    if (act === 'open-guest') {
      var gev = currentEvent() || events[0];
      if (gev) { state.eventId = gev.id; ensureModules(gev); resetPreview(); state.preview.guest = (gev.guests || [])[0] || 'Гость'; save(); setScreen('guest'); }
      return;
    }
    if (act === 'place-pick') {
      var pval = el.getAttribute('data-place') || '';
      state.wiz.values.place = pval; closePlaceSuggestions();
      var pinp = document.getElementById('fPlace'); if (pinp) pinp.value = pval;
      save(); toast('Адрес выбран'); return;
    }
    if (act === 'brand-open') {
      if (state.sharedEvent && state.sharedEvent.modules && state.sharedEvent.modules.intro) state.preview.introOpened = false;
      save(); render(); return;
    }
    if (act === 'new-event' || act === 'create-event') { state.wiz = blankWizard(); setScreen('create'); return; }
    if (act === 'home-responses') {
      var homeEv = currentEvent() || events[0];
      if (homeEv) state.eventId = homeEv.id;
      resetPreview();
      setScreen('responses'); return;
    }
    if (act === 'open-event') {
      state.eventId = el.getAttribute('data-id');
      resetPreview();
      save(); setScreen('responses'); return;
    }
    if (act === 'restart') {
      if (!confirm('Сбросить прототип к начальному состоянию?')) return;
      try { localStorage.removeItem(STORE_KEY); localStorage.removeItem('event_proto_events'); localStorage.removeItem('event_proto_seeded'); } catch (err) {}
      events = seedDemo(); saveEvents(events); localStorage.setItem('event_proto_seeded', '1');
      state = defaultState(); state.onboarded = true; state.screen = 'home'; save(); render(); return;
    }
    if (act === 'chip-title') { state.wiz.values.title = el.getAttribute('data-val'); save(); render(); return; }
    if (act === 'wiz-next') {
      if (state.wiz.step === 0) {
        if (!state.wiz.values.title.trim()) { toast('Впишите название события'); return; }
        state.wiz.step = 1; save(); render(); return;
      }
      if (state.wiz.step === 1) { state.wiz.step = 2; save(); render(); return; }
    }
    if (act === 'wiz-back') { goBack(); return; }
    if (act === 'wiz-poll') { state.wiz.values.poll = el.getAttribute('data-val') === '1'; save(); render(); return; }
    if (act === 'guest-add') {
      var inp = document.getElementById('fGuest');
      var nm = inp ? inp.value.trim() : '';
      if (!nm) { toast('Напишите имя гостя'); return; }
      if (state.wiz.values.guests.indexOf(nm) !== -1) { toast('Такой гость уже в списке'); return; }
      state.wiz.values.guests.push(nm); save(); render();
      var again = document.getElementById('fGuest'); if (again) again.focus();
      return;
    }
    if (act === 'guest-remove') { state.wiz.values.guests.splice(+el.getAttribute('data-i'), 1); save(); render(); return; }
    if (act === 'wiz-finish') {
      if (state.wiz.step === 2 && !state.wiz.values.title.trim()) { state.wiz.step = 0; save(); render(); toast('Впишите название события'); return; }
      var wasEdit = !!state.wiz.editId;
      saveWizardEvent();
      toast(wasEdit ? 'Событие обновлено' : 'Событие создано');
      state.preview.response = null;
      setScreen('responses');
      return;
    }
    if (act === 'guest-open') { resetPreview(); state.preview.guest = el.getAttribute('data-guest') || ''; save(); setScreen('guest'); return; }
    if (act === 'preview-yes') {
      state.preview.response = 'yes';
      var ev1 = currentEvent(); if (ev1) { var g1 = state.preview.guest || (ev1.guests || [])[0]; if (g1) { ev1.responses[g1] = { answer: 'yes', updated: 'Только что' }; saveEvents(events); } }
      save(); render(); toast('Гость ответил: придёт'); return;
    }
    if (act === 'preview-no') {
      state.preview.response = 'no';
      var ev2 = currentEvent(); if (ev2) { var g2 = state.preview.guest || (ev2.guests || [])[0]; if (g2) { ev2.responses[g2] = { answer: 'no', reason: 'Не получится', updated: 'Только что' }; saveEvents(events); } }
      save(); render(); toast('Гость ответил: не сможет'); return;
    }
    if (act === 'preview-skip') {
      var ev3 = currentEvent(); if (ev3) { var g3 = state.preview.guest || (ev3.guests || [])[0]; if (g3) { ev3.responses[g3] = null; saveEvents(events); } }
      save(); render(); toast('Гость пока думает — ответ не отправлен'); return;
    }
    if (act === 'preview-reset') {
      state.preview.response = null; state.preview.food = ''; state.preview.song = ''; state.preview.dayPick = '';
      var ev4 = currentEvent(); if (ev4) { var g4 = state.preview.guest || (ev4.guests || [])[0]; if (g4) { ev4.responses[g4] = null; saveEvents(events); } }
      save(); render(); return;
    }
    if (act === 'preview-day') {
      state.preview.dayPick = el.getAttribute('data-val') || '';
      var ev5 = currentEvent(); if (ev5) { var g5 = state.preview.guest || (ev5.guests || [])[0]; if (g5 && ev5.responses[g5]) { ev5.responses[g5].dayChoice = state.preview.dayPick; saveEvents(events); } }
      save(); render(); toast('Выбран день: ' + state.preview.dayPick); return;
    }
    if (act === 'preview-save-food') {
      var finp = document.getElementById('pvFood');
      state.preview.food = finp ? finp.value.trim() : '';
      var ev6 = currentEvent(); if (ev6) { var g6 = state.preview.guest || (ev6.guests || [])[0]; if (g6 && ev6.responses[g6]) { ev6.responses[g6].food = state.preview.food; saveEvents(events); } }
      save(); toast(state.preview.food ? 'Пожелание сохранено' : 'Поле пустое — пожелание не сохранено'); return;
    }
    if (act === 'preview-save-song') {
      var sinp = document.getElementById('pvSong');
      state.preview.song = sinp ? sinp.value.trim() : '';
      var ev7 = currentEvent(); if (ev7) { var g7 = state.preview.guest || (ev7.guests || [])[0]; if (g7 && ev7.responses[g7]) { ev7.responses[g7].song = state.preview.song; saveEvents(events); } }
      save(); toast(state.preview.song ? 'Трек предложен' : 'Поле пустое — трек не добавлен'); return;
    }
    if (act === 'preview-album') { toast('Модуль «Фотоальбом» работает — в реальном приложении здесь выбор фото'); return; }
    if (act === 'preview-wall') { toast('Модуль «Стена пожеланий» работает — в реальном приложении здесь ввод пожелания'); return; }
  });

  document.addEventListener('input', function (e) {
    var t = e.target;
    if (!t || !t.id) return;
    var v = state.wiz.values;
    if (t.id === 'fTitle') v.title = t.value;
    else if (t.id === 'fDate') v.date = t.value;
    else if (t.id === 'fTime') v.time = t.value;
    else if (t.id === 'fPlace') { v.place = t.value; renderPlaceSuggestions(); }
    else if (t.id === 'fNote') v.note = t.value;
    else if (t.id === 'pvFood') state.preview.food = t.value;
    else if (t.id === 'pvSong') state.preview.song = t.value;
    else return;
    save();
  });
  document.addEventListener('focusin', function (e) {
    if (e.target && e.target.id === 'fPlace') renderPlaceSuggestions();
  });
  document.addEventListener('focusout', function (e) {
    if (e.target && e.target.id === 'fPlace') setTimeout(closePlaceSuggestions, 180);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      var t = e.target;
      if (t && t.id === 'fGuest') { e.preventDefault(); var add = document.querySelector('[data-act="guest-add"]'); if (add) add.click(); }
      if (t && t.id === 'fPlace') {
        var first = document.querySelector('#placeSuggestions .suggestion');
        if (first) { e.preventDefault(); first.click(); }
      }
    }
  });

  window.__hdHandleBack = function () {
    if (state.modal) { state.modal = null; save(); render(); return 'true'; }
    if (state.screen === 'home') return '0';
    if (state.screen === 'create') {
      if (state.wiz.step > 0) { state.wiz.step--; save(); render(); return 'true'; }
      state.wiz = blankWizard();
      state.screen = 'home';
      save(); render(); return 'true';
    }
    if (state.screen === 'guest') {
      if (state.sharedInvite) return '0';
      state.preview.response = null; state.screen = 'responses'; save(); render(); return 'true';
    }
    if (state.screen === 'build') { state.screen = 'profile'; save(); render(); return 'true'; }
    if (state.screen === 'responses' || state.screen === 'profile' || state.screen === 'modules') { state.screen = 'home'; save(); render(); return 'true'; }
    return '0';
  };

  function placeSuggestions(query) {
    var q = String(query || '').trim().toLowerCase();
    if (q.length < 2) return [];
    return PLACES.filter(function (p) {
      return (p.title + ' ' + p.address).toLowerCase().indexOf(q) !== -1;
    }).slice(0, 5);
  }
  function renderPlaceSuggestions() {
    var box = document.getElementById('placeSuggestions');
    var inp = document.getElementById('fPlace');
    if (!box || !inp) return;
    var list = placeSuggestions(inp.value);
    var show = list.length > 0 && document.activeElement === inp;
    box.classList.toggle('open', show);
    inp.setAttribute('aria-expanded', show ? 'true' : 'false');
    if (!show) { box.innerHTML = ''; return; }
    box.innerHTML = list.map(function (p) {
      return '<button type="button" class="suggestion" role="option" data-act="place-pick" data-place="' + esc(p.title + ', ' + p.address) + '"><span class="suggestion-icon">' + ic('pin', 18) + '</span><span class="suggestion-body"><span class="suggestion-title">' + esc(p.title) + '</span><span class="suggestion-addr">' + esc(p.address) + '</span></span></button>';
    }).join('');
  }
  function closePlaceSuggestions() {
    var box = document.getElementById('placeSuggestions');
    var inp = document.getElementById('fPlace');
    if (box) { box.classList.remove('open'); box.innerHTML = ''; }
    if (inp) inp.setAttribute('aria-expanded', 'false');
  }

  (function () {
    if (CFG.core && CFG.core.browserInvites !== false && window.SobytieShare) {
      try {
        var inv = window.SobytieShare.readInvite(location, events, seedDemo);
        if (inv && inv.event) {
          state.sharedInvite = true;
          state.sharedEvent = inv.event;
          state.sharedGuest = inv.guest || (inv.event.guests && inv.event.guests[0]) || 'Гость';
          state.eventId = inv.event.id || 'shared';
          ensureModules(inv.event);
          state.preview = { response: null, reasonOpen: false, guest: state.sharedGuest, food: '', song: '', dayPick: '', introOpened: !(inv.event.modules && inv.event.modules.intro && inv.event.introStyle !== 'none') };
          state.screen = 'guest';
        }
      } catch (e) {}
    }
    var store = document.createElement('div');
    store.id = 'hdProtoState';
    store.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none;';
    document.body.appendChild(store);
    function write() { try { store.textContent = JSON.stringify(state); } catch (e) {} }
    var origSave = save;
    save = function () { origSave(); write(); };
    window.reloadProtoFromStore = function () {
      try { var s = JSON.parse(store.textContent || 'null'); if (s) state = s; } catch (e) {}
    };
    write();
    render();
  })();
})();
