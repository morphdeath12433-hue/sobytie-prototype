/*
 * Отдельный модуль подсказок адреса.
 * Отключается флагом SOBYTIE_CONFIG.core.addressSuggestions = false.
 */
(function () {
  var PLACES = [
    { title: 'Кафе «Листья»', address: 'ул. Ленина, 14, Москва' },
    { title: 'Парк культуры и отдыха', address: 'ул. Крымский Вал, 9, Москва' },
    { title: 'Ресторан «Тёплый вечер»', address: 'Большая Никитская ул., 22, Москва' },
    { title: 'Лофт «Кирпич»', address: 'Нижняя Сыромятническая ул., 10, Москва' },
    { title: 'Банкетный зал «Олива»', address: 'Пятницкая ул., 25, Москва' },
    { title: 'Загородный дом', address: 'Сосновая аллея, 7, Московская область' },
    { title: 'Кафе «Полдень»', address: 'ул. Ленина, 42, Санкт-Петербург' }
  ];
  window.SobytieAddress = {
    places: PLACES,
    suggest: function (query) {
      var q = String(query || '').trim().toLowerCase();
      if (!q || q.length < 2) return [];
      return PLACES.filter(function (p) {
        return (p.title + ' ' + p.address).toLowerCase().indexOf(q) !== -1;
      }).slice(0, 5);
    }
  };
})();
