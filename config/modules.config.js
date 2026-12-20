/*
 * Состав прототипа «Событие».
 *
 * Модули приложения разбиты на независимые кусочки.
 * Чтобы отключить модуль в сборке — поставьте false в SOBYTIE_CONFIG.modules.
 * Отключённый модуль исчезает из интерфейса и приглашения, остальное продолжает работать.
 * В папке features/ лежат отдельные подключаемые куски: подсказки адреса и ссылки-приглашения.
 */
window.SOBYTIE_CONFIG = {
  appName: 'Событие',
  version: '0.2-prototype',
  shareBase: 'https://morphdeath12433-hue.github.io/sobytie-prototype/',
  core: {
    addressSuggestions: true,
    browserInvites: true
  },
  modules: {
    intro: true,
    sticker: true,
    pin: true,
    wax_seal: true,
    secret_guests: true,
    secret_address: true,
    personal_guests: true,
    poll: true,
    day_choice: true,
    place_choice: true,
    time_choice: true,
    food: true,
    wishlist: true,
    song_requests: true,
    guest_selfie: true,
    guest_wall: true,
    party_album: true,
    party_roles: true,
    push_notifications: true,
    invitation_style: true,
    custom_bg: true,
    weather: true,
    vip_fonts: true,
    emoji: true,
    custom_audio: true,
    voice_greeting: true,
    hide_wm: true,
    countdown: true,
    runaway_no: true,
    fireworks: true,
    fireworks_click: true,
    ribbons: true,
    fanfare: true,
    calendar: true,
    taxi: true
  }
};

window.SOBYTIE_GROUPS = {
  invite: 'Приглашение',
  guest: 'Гости',
  design: 'Оформление',
  fun: 'Развлечения',
  service: 'Сервисы'
};

window.SOBYTIE_MODULE_CATALOG = [
  { id: 'intro', group: 'invite', icon: 'envelope', price: 0, title: 'Формат открытия', desc: 'Конверт, пиньята, фонарик, занавес, подарок, стекло или скретч-карта — выберите, как гость откроет приглашение.' },
  { id: 'sticker', group: 'invite', icon: 'sparkle', price: 5, title: 'Наклейка на конверт', desc: 'Гость срывает наклейку, прежде чем увидеть приглашение.' },
  { id: 'pin', group: 'invite', icon: 'lock', price: 10, title: 'Защита PIN-кодом', desc: 'Приглашение откроется только после ввода кода.' },
  { id: 'wax_seal', group: 'invite', icon: 'envelope', price: 25, title: '3D-конверт с печатью', desc: 'Объёмный конверт с сургучной печатью — как настоящее письмо.' },
  { id: 'secret_guests', group: 'invite', icon: 'eye', price: 10, title: 'Скрытый список гостей', desc: 'Гости не видят, кто ещё приглашён, пока не ответят.' },
  { id: 'secret_address', group: 'invite', icon: 'pin', price: 10, title: 'Секретный адрес', desc: 'Место праздника откроется только после ответа «Приду».' },

  { id: 'personal_guests', group: 'guest', icon: 'send', price: 0, title: 'Личные приглашения', desc: 'У каждого гостя своя ссылка и обращение по имени.' },
  { id: 'poll', group: 'guest', icon: 'check', price: 0, title: 'Ответы гостей', desc: 'Гости отмечают «Приду» или «Не смогу», а вы видите список.' },
  { id: 'day_choice', group: 'guest', icon: 'calendar', price: 0, title: 'Выбор дня', desc: 'Гости выбирают: заранее, в сам день или в полночь.' },
  { id: 'place_choice', group: 'guest', icon: 'pin', price: 0, title: 'Выбор места', desc: 'Гости предлагают удобные места для праздника.' },
  { id: 'time_choice', group: 'guest', icon: 'clock', price: 0, title: 'Выбор времени', desc: 'Гости голосуют за удобное время начала.' },
  { id: 'food', group: 'guest', icon: 'gift', price: 0, title: 'Еда и напитки', desc: 'Гости заранее пишут пожелания по меню.' },
  { id: 'wishlist', group: 'guest', icon: 'gift', price: 15, title: 'Вишлист подарков', desc: 'Список желаемых подарков — гости бронируют, чтобы не повторяться.' },
  { id: 'song_requests', group: 'guest', icon: 'music', price: 10, title: 'Стол заказов музыки', desc: 'Гости предлагают треки для праздника.' },
  { id: 'guest_selfie', group: 'guest', icon: 'camera', price: 15, title: 'Фото-селфи гостя', desc: 'Гость добавляет селфи к своему ответу.' },
  { id: 'guest_wall', group: 'guest', icon: 'message', price: 10, title: 'Стена пожеланий', desc: 'Гости оставляют тёплые слова на общей стене.' },
  { id: 'party_album', group: 'guest', icon: 'camera', price: 40, title: 'Фотоальбом и комментарии', desc: 'Гости загружают фото и видео, оставляют комментарии.' },
  { id: 'party_roles', group: 'guest', icon: 'sparkle', price: 20, title: 'Секретные роли гостей', desc: 'Каждый гость получает тайную роль на празднике.' },
  { id: 'push_notifications', group: 'guest', icon: 'message', price: 0, title: 'Уведомления об ответах', desc: 'Приложение сообщает организатору, когда гость ответил.' },

  { id: 'invitation_style', group: 'design', icon: 'sun', price: 30, title: 'Особый стиль приглашения', desc: 'Тёплый или ночной вариант оформления вместо спокойного.' },
  { id: 'custom_bg', group: 'design', icon: 'eye', price: 15, title: 'Своё фото на фон', desc: 'Фон приглашения из вашей фотографии или одной из тем.' },
  { id: 'weather', group: 'design', icon: 'sun', price: 15, title: 'Живая сезонная погода', desc: 'Зимний снег, весенние лепестки, летний свет или осень.' },
  { id: 'vip_fonts', group: 'design', icon: 'pencil', price: 20, title: 'VIP-шрифт', desc: 'Выразительный шрифт для заголовка приглашения.' },
  { id: 'emoji', group: 'design', icon: 'sparkle', price: 10, title: 'Emoji-текст', desc: 'Добавляет эмодзи в подпись и пожелания.' },
  { id: 'custom_audio', group: 'design', icon: 'music', price: 20, title: 'Своя музыка', desc: 'Гости слышат вашу мелодию при открытии приглашения.' },
  { id: 'voice_greeting', group: 'design', icon: 'message', price: 20, title: 'Голосовое приветствие', desc: 'Короткое голосовое сообщение от организатора.' },
  { id: 'hide_wm', group: 'design', icon: 'eye', price: 50, title: 'Без водяного знака', desc: 'Приглашение и открытка — без подписи сервиса. VIP −50%.' },

  { id: 'countdown', group: 'fun', icon: 'clock', price: 15, title: 'Таймер до события', desc: 'Гости видят, сколько дней осталось до праздника.' },
  { id: 'runaway_no', group: 'fun', icon: 'sparkle', price: 10, title: 'Убегающая кнопка «Нет»', desc: 'Шутливая кнопка отказа, которую нельзя поймать.' },
  { id: 'fireworks', group: 'fun', icon: 'sparkle', price: 10, title: 'Фейерверки в финале', desc: 'После ответа «Приду» гостя ждёт праздничный салют.' },
  { id: 'fireworks_click', group: 'fun', icon: 'sparkle', price: 10, title: 'Ракета по клику', desc: 'Гость запускает ракету, нажав на экран.' },
  { id: 'ribbons', group: 'fun', icon: 'sparkle', price: 10, title: 'Серпантин', desc: 'Разноцветный серпантин взлетает при открытии.' },
  { id: 'fanfare', group: 'fun', icon: 'music', price: 5, title: 'Фанфары', desc: 'Торжественный звук в финале приглашения.' },

  { id: 'calendar', group: 'service', icon: 'calendar', price: 0, title: 'Добавить в календарь', desc: 'Гость сохраняет дату праздника в один клик.' },
  { id: 'taxi', group: 'service', icon: 'pin', price: 0, title: 'Такси после праздника', desc: 'Гость может заказать такси прямо из приглашения.' }
];
