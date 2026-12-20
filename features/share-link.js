/*
 * Отдельный модуль ссылок-приглашений.
 * Ссылка содержит само приглашение в закодированном виде (#invite=...),
 * поэтому открывается в браузере без установленного приложения и без базы данных.
 */
(function () {
  function b64e(str) {
    var bytes = new TextEncoder().encode(str);
    var bin = '';
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
  }
  function b64d(str) {
    var s = String(str || '').replace(/-/g, '+').replace(/_/g, '/');
    while (s.length % 4) s += '=';
    var bin = atob(s);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }
  function baseUrl() {
    var cfg = window.SOBYTIE_CONFIG || {};
    if (cfg.shareBase) return cfg.shareBase;
    try {
      if (location.protocol.indexOf('http') === 0 && location.hostname !== 'localhost') {
        return location.origin + location.pathname.replace(/[^/]*$/, '');
      }
    } catch (e) {}
    return '';
  }
  function miniEvent(ev, guestName) {
    var mods = {};
    Object.keys(ev.modules || {}).forEach(function (k) { mods[k] = !!ev.modules[k]; });
    return {
      id: ev.id || 'shared',
      title: ev.title || 'Приглашение',
      date: ev.date || '',
      time: ev.time || '',
      place: ev.place || '',
      note: ev.note || '',
      poll: !!ev.poll,
      style: ev.style || 'calm',
      introStyle: ev.introStyle || 'envelope',
      season: ev.season || 'winter',
      customBg: ev.customBg || 'paper',
      modules: mods,
      unlocked: (ev.unlocked || []).slice(),
      premium: !!ev.premium,
      guests: [guestName || (ev.guests || [])[0] || 'Гость'],
      responses: {}
    };
  }
  window.SobytieShare = {
    buildLink: function (ev, guestName) {
      var payload = b64e(JSON.stringify({ v: 1, e: miniEvent(ev, guestName), g: guestName || (ev.guests || [])[0] || 'Гость' }));
      return baseUrl() + '#invite=' + payload;
    },
    readInvite: function (loc, events, seedEvents) {
      var hash = String(loc.hash || '');
      var search = String(loc.search || '');
      var m = hash.match(/[#&]invite=([^&]+)/);
      if (!m) m = search.match(/[?&]data=([^&]+)/);
      if (m) {
        try {
          var obj = JSON.parse(b64d(decodeURIComponent(m[1])));
          if (obj && obj.e && obj.e.title) {
            var ev = obj.e;
            ev.modules = ev.modules || {};
            ev.unlocked = ev.unlocked || [];
            ev.responses = ev.responses || {};
            ev.guests = ev.guests && ev.guests.length ? ev.guests : ['Гость'];
            return { event: ev, guest: obj.g || ev.guests[0] };
          }
        } catch (e) {}
      }
      var q = new URLSearchParams(search);
      var id = q.get('invite');
      if (id) {
        var list = events && events.length ? events : (typeof seedEvents === 'function' ? seedEvents() : []);
        var found = list.filter(function (x) { return x.id === id; })[0] || list[0];
        if (found) return { event: found, guest: q.get('guest') || found.guests[0] || 'Гость' };
      }
      return null;
    }
  };
})();
