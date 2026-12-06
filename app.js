// =========================================================================
// xX_EMO_BANK_2007_Xx — Interactive Web App (All 12 Screens + Real Leaflet Maps)
// =========================================================================

const BELL_SVG = `
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" stroke="#FF1493" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M13.73 21a2 2 0 0 1-3.46 0" stroke="#FF1493" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
`;

const EMO_ICONS = {
  search: `<circle cx="10.5" cy="10.5" r="6" fill="#2d1838" stroke="#ff1493" stroke-width="2.2"/><path d="M15.2 15.2L20.5 20.5" stroke="#ff8bca" stroke-width="2.6" stroke-linecap="square"/>`,
  qr: `<rect x="3" y="3" width="7" height="7" fill="#ff1493" stroke="#fff" stroke-width="1.5"/><rect x="14" y="3" width="7" height="7" fill="#2d1838" stroke="#ff99d6" stroke-width="1.5"/><rect x="3" y="14" width="7" height="7" fill="#2d1838" stroke="#ff99d6" stroke-width="1.5"/><rect x="14" y="14" width="3" height="3" fill="#ff8bca"/><rect x="18" y="18" width="3" height="3" fill="#ff1493"/><rect x="18" y="14" width="3" height="2" fill="#fff"/>`,
  nav: `<polygon points="12,2 21,21 12,16.5 3,21" fill="#ff1493" stroke="#fff" stroke-width="1.6" stroke-linejoin="miter"/>`,
  bus: `<rect x="4" y="4" width="16" height="14" rx="2" fill="#2d1838" stroke="#ff1493" stroke-width="1.8"/><rect x="6.5" y="7" width="11" height="5" fill="#ff8bca"/><circle cx="8" cy="15.5" r="1.3" fill="#fff"/><circle cx="16" cy="15.5" r="1.3" fill="#fff"/><path d="M6 18v2M18 18v2" stroke="#c6bfd2" stroke-width="2"/>`,
  taxi: `<rect x="8" y="4" width="8" height="3" fill="#ff8bca" stroke="#000" stroke-width="1"/><path d="M4 11l2-4h12l2 4v6H4v-6z" fill="#ff1493" stroke="#fff" stroke-width="1.5"/><circle cx="7.5" cy="17.5" r="2" fill="#c6bfd2" stroke="#000" stroke-width="1.2"/><circle cx="16.5" cy="17.5" r="2" fill="#c6bfd2" stroke="#000" stroke-width="1.2"/>`,
  fuel: `<rect x="4" y="4" width="11" height="16" fill="#2d1838" stroke="#ff1493" stroke-width="1.8"/><rect x="6.5" y="7" width="6" height="4" fill="#ff8bca"/><path d="M15 8h2.5l1.5 2v7a1.5 1.5 0 0 1-3 0v-4H15" stroke="#c6bfd2" stroke-width="1.8" fill="none"/>`,
  grid: `<rect x="3" y="3" width="7.5" height="7.5" fill="#ff1493" stroke="#fff" stroke-width="1.4"/><rect x="13.5" y="3" width="7.5" height="7.5" fill="#2d1838" stroke="#ff99d6" stroke-width="1.4"/><rect x="3" y="13.5" width="7.5" height="7.5" fill="#2d1838" stroke="#ff99d6" stroke-width="1.4"/><rect x="13.5" y="13.5" width="7.5" height="7.5" fill="#ff8bca" stroke="#000" stroke-width="1.4"/>`,
  heart: `<path d="M12 20.5S4 15.2 4 9.2A4.5 4.5 0 0 1 12 6.4a4.5 4.5 0 0 1 8 2.8c0 6-8 11.3-8 11.3z" fill="#ff1493" stroke="#fff" stroke-width="1.6"/>`,
  cart: `<path d="M3 5h3l2.2 10h10.5l2-7H7.2" fill="#2d1838" stroke="#ff1493" stroke-width="1.8" stroke-linejoin="miter"/><circle cx="10" cy="19" r="1.8" fill="#ff8bca"/><circle cx="17.5" cy="19" r="1.8" fill="#ff8bca"/>`,
  box: `<polygon points="12,3 21,7.5 12,12 3,7.5" fill="#ff1493" stroke="#fff" stroke-width="1.4"/><polygon points="3,7.5 12,12 12,21 3,16.5" fill="#2d1838" stroke="#ff99d6" stroke-width="1.4"/><polygon points="21,7.5 12,12 12,21 21,16.5" fill="#1b0f24" stroke="#c6bfd2" stroke-width="1.4"/>`,
  user: `<circle cx="12" cy="8" r="4" fill="#ff1493" stroke="#fff" stroke-width="1.6"/><path d="M4.5 20c0-4 3.4-6.5 7.5-6.5s7.5 2.5 7.5 6.5" fill="#2d1838" stroke="#ff8bca" stroke-width="1.8"/>`,
  calendar: `<rect x="3" y="5" width="18" height="16" fill="#2d1838" stroke="#ff1493" stroke-width="1.8"/><rect x="3" y="5" width="18" height="4.5" fill="#ff1493"/><path d="M8 3v4M16 3v4" stroke="#fff" stroke-width="2"/><rect x="7" y="13" width="3" height="3" fill="#ff8bca"/><rect x="13" y="13" width="3" height="3" fill="#ff99d6"/>`,
  ticket: `<path d="M3 7h18v3.5a2 2 0 0 0 0 3V17H3v-3.5a2 2 0 0 0 0-3V7z" fill="#ff1493" stroke="#fff" stroke-width="1.5"/><path d="M10 8v8" stroke="#000" stroke-width="1.6" stroke-dasharray="2 2"/>`,
  plus: `<rect x="4" y="4" width="16" height="16" fill="#2d1838" stroke="#ff1493" stroke-width="1.8"/><path d="M12 7v10M7 12h10" stroke="#ff8bca" stroke-width="2.4"/>`,
  bolt: `<polygon points="13,2 4,13 11,13 10,22 20,10 13,10" fill="#ff8bca" stroke="#000" stroke-width="1.4"/>`,
  coin: `<circle cx="12" cy="12" r="8.5" fill="#ff1493" stroke="#fff" stroke-width="1.6"/><text x="12" y="16" text-anchor="middle" fill="#fff" font-size="11" font-weight="900" font-family="Tahoma">₽</text>`,
  support: `<path d="M4 5h16v11H9l-5 4V5z" fill="#ff1493" stroke="#fff" stroke-width="1.6" stroke-linejoin="miter"/><circle cx="9" cy="10.5" r="1.2" fill="#ff8bca"/><circle cx="12" cy="10.5" r="1.2" fill="#fff"/><circle cx="15" cy="10.5" r="1.2" fill="#ff8bca"/>`,
  wrench: `<path d="M14.5 5.5a4 4 0 0 0-4.9 5.5L4.5 16.1l3.4 3.4 5.1-5.1a4 4 0 0 0 5.5-4.9l-2.3 2.3-2.5-2.5 2.3-2.3z" fill="#c6bfd2" stroke="#ff1493" stroke-width="1.5"/>`,
  sparkle: `<polygon points="12,2 14.5,9.5 22,12 14.5,14.5 12,22 9.5,14.5 2,12 9.5,9.5" fill="#ff1493" stroke="#ff8bca" stroke-width="1.5"/>`,
  pencil: `<path d="M4 20l4.5-1.2L19 8.3 15.7 5 5.2 15.5 4 20z" fill="#ff1493" stroke="#fff" stroke-width="1.5"/><path d="M14 6.7l3.3 3.3" stroke="#ff8bca" stroke-width="1.8"/>`,
  scissors: `<circle cx="7" cy="17" r="3" fill="#ff1493" stroke="#fff" stroke-width="1.5"/><circle cx="17" cy="17" r="3" fill="#ff1493" stroke="#fff" stroke-width="1.5"/><path d="M9 14.5L16.5 4M15 14.5L7.5 4" stroke="#c6bfd2" stroke-width="2"/>`,
  car: `<path d="M3 13l2.5-5h13L21 13v5H3v-5z" fill="#2d1838" stroke="#ff1493" stroke-width="1.8"/><rect x="6.5" y="9.5" width="11" height="3" fill="#ff8bca"/><circle cx="7.5" cy="18" r="2" fill="#fff"/><circle cx="16.5" cy="18" r="2" fill="#fff"/>`,
  med: `<rect x="3" y="6" width="18" height="14" fill="#2d1838" stroke="#ff1493" stroke-width="1.8"/><path d="M9 6V4h6v2" stroke="#c6bfd2" stroke-width="1.8" fill="none"/><path d="M12 9.5v7M8.5 13h7" stroke="#ff8bca" stroke-width="2.4"/>`,
  tooth: `<path d="M7 4c-2.2 0-3.5 2-3 5 .5 3 2 11 4 11 1.2 0 1.8-3 4-3s2.8 3 4 3c2 0 3.5-8 4-11 .5-3-.8-5-3-5-1.8 0-3 1.2-5 1.2S8.8 4 7 4z" fill="#fff" stroke="#ff1493" stroke-width="1.8"/>`,
  flask: `<path d="M9 3h6M10 3v5l-5 11h14l-5-11V3" fill="#2d1838" stroke="#c6bfd2" stroke-width="1.7"/><path d="M7 15h10l1.5 3.5h-13L7 15z" fill="#ff8bca"/>`,
  scan: `<rect x="4" y="4" width="16" height="16" fill="#2d1838" stroke="#ff1493" stroke-width="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="#ff8bca" stroke-width="2"/><path d="M4 12h4M16 12h4" stroke="#fff" stroke-width="1.6"/>`,
  filter: `<path d="M3 5h18l-7 8v6l-4-2v-4L3 5z" fill="#ff1493" stroke="#fff" stroke-width="1.5"/>`,
};

function ico(name, cls = '') {
  const body = EMO_ICONS[name] || EMO_ICONS.sparkle;
  return `<svg class="emo-svg-ico ${cls}" viewBox="0 0 24 24" fill="none" aria-hidden="true">${body}</svg>`;
}

// Real Leaflet instances (standard OpenStreetMap tiles — NO API KEY required)
let mainMapInstance = null;
let mainMarkersLayer = null;
let taxiMapInstance = null;

// Transport vehicles around UrFU / Center (Yekaterinburg)
const TRANSPORT_UNITS = [
  { id: 'a12', code: 'А12', type: 'bus', mine: true, label: 'Автобус №12 → Вокзал · 3 мин', lat: 56.8452, lng: 60.6512 },
  { id: 'a28', code: 'А28', type: 'bus', mine: false, label: 'Автобус №28 → Центр · 5 мин', lat: 56.8421, lng: 60.6585 },
  { id: 't4',  code: 'Т4',  type: 'tram', mine: true, label: 'Трамвай №4 → Парк · 6 мин', lat: 56.8415, lng: 60.6525 },
  { id: 't18', code: 'Т18', type: 'tram', mine: false, label: 'Трамвай №18 → ВИЗ · 8 мин', lat: 56.8464, lng: 60.6572 },
  { id: 'tr7', code: 'Тр7', type: 'trolley', mine: false, label: 'Троллейбус №7 → Академический · 4 мин', lat: 56.8432, lng: 60.6480 },
  { id: 'm1',  code: 'М',   type: 'metro', mine: true, label: 'Метро «Площадь 1905 года» · 11 мин пешком', lat: 56.8388, lng: 60.6455 },
];

const FUEL_STATIONS = [
  { code: 'АЗС', label: 'Газпромнефть · АИ-95: 57,40 ₽ · 600 м', lat: 56.8460, lng: 60.6500 },
  { code: 'АЗС', label: 'Лукойл · АИ-95: 58,10 ₽ · 1.1 км', lat: 56.8405, lng: 60.6590 },
];

const state = {
  screen: 'home',
  history: [],
  balanceHidden: false,
  debitBalance: 64250,
  savingsBalance: 84200,
  savingsClosed: false,
  pinnedServices: (() => {
    try {
      const saved = JSON.parse(localStorage.getItem('ebank_pinned_services') || 'null');
      if (Array.isArray(saved) && saved.length) return saved;
    } catch (_) {}
    return ['maps', 'taxi', 'marketplace', 'medicine'];
  })(),
  historyFilter: 'all', // all | expense | income
  historyQuery: '',
  transactions: [
    { icon: 'С', title: 'Супермаркет «Перекрёсток»', cat: 'Продукты', time: 'Сегодня, 14:20', amount: -1480 },
    { icon: 'Т', title: 'Городской транспорт', cat: 'Транспорт', time: 'Сегодня, 09:15', amount: -62 },
    { icon: '+', title: 'Пополнение по СБП', cat: 'Пополнение', time: 'Вчера, 19:40', amount: 15000 },
    { icon: 'К', title: 'Кофейня Surf Coffee', cat: 'Кафе', time: 'Вчера, 13:10', amount: -420 },
    { icon: '★', title: 'Кэшбэк за ноябрь', cat: 'Кэшбэк', time: '22 ноя, 10:00', amount: 1420 },
    { icon: 'S', title: 'Smile Shop · Мир Кубиков', cat: 'Покупки', time: '20 ноя, 18:45', amount: -3990 },
    { icon: 'Д', title: 'Дом онлайн', cat: 'Связь', time: '18 ноя, 12:05', amount: -650 },
  ],
  // Payments
  payTab: 'phone',
  betweenDir: 'debit-to-savings',
  betweenAmount: '5000',
  bills: [
    { id: 'isp', title: 'Дом онлайн', sub: 'Оплата до 1 декабря · 650 ₽', amount: 650, paid: false },
    { id: 'gkh', title: 'ЖКХ (квартира)', sub: 'Начисление за ноябрь · 4 120 ₽', amount: 4120, paid: false },
  ],
  // Chats
  chatFilter: 'all',
  threads: [
    { id: 'support', cat: 'support', icon: 'assets/emo_assistant.jpg', title: 'Поддержка банка · MoLLy_2007', msg: 'Помогу с банком и сервисами или подключу оператора', date: 'Онлайн', unread: 1, go: 'assistant' },
    { id: 'market', cat: 'services', icon: 'assets/kawaii_marketplace.png', title: 'Smile Shop · Заказ #4821', msg: 'Курьер привезёт заказ завтра 10–14', date: 'Вчера', unread: 2, go: 'marketplace' },
    { id: 'profi', cat: 'services', icon: 'assets/profi_av_01.jpg', title: 'Ноготочки – молоточки · Алексей Смирнов', msg: 'Здравствуйте, могу приехать в четверг', date: 'Вчера', unread: 1 },
    { id: 'isp', cat: 'services', icon: 'assets/svc_internet.png', title: 'Дом онлайн', msg: 'Диагностика линии завершена', date: '20 ноя', unread: 0, go: 'internet' },
    { id: 'med', cat: 'services', icon: 'assets/kawaii_hospital.png', title: 'Здравница · Поликлиника №12', msg: 'Напоминание: терапевт 25 ноя, 14:30', date: '19 ноя', unread: 0, go: 'medicine' },
    { id: 'ops', cat: 'history', icon: 'assets/svc_gosuslugi.png', title: 'Уведомления по операциям', msg: 'Начислен кэшбэк 1 420 ₽ за ноябрь', date: '15 ноя', unread: 0, go: 'history' },
  ],
  // Services search
  serviceQuery: '',
  // Maps
  mapTab: 'transport', // nav | transport | fuel
  transportFilters: [], // multi-select array: [] = all; values: 'mine' | 'bus' | 'tram' | 'trolley' | 'metro'
  navStops: ['ул. Мира, 19 (УрФУ)', ''], // 2 to 4 points (Откуда -> ... -> Куда)
  navRouteBuilt: false,
  // Taxi
  taxiTo: '',
  taxiTariff: 'econ',
  taxiOrdered: false,
  taxiOptionsOpen: false,
  taxiComment: '',
  taxiOptions: [], // ['child', 'pet', 'ac', 'silent', 'luggage', 'non_smoking']
  // Fitness
  fitView: 'schedule', // schedule | bookings | favorites
  fitSelectedStudioId: null, // when set, opens studio detail page
  fitFavTab: 'workouts', // workouts | studios
  fitPoints: 24,
  fitWeekOffset: 0,
  fitDay: 2, // 0..6 (Пн..Вс)
  fitQuery: '',
  fitFiltersOpen: false,
  fitCat: 'Все',
  fitTimeFilter: 'Любое', // Любое | Утро | День | Вечер
  fitLevelFilter: 'Любой', // Любой | Новичок | Средний | Профи
  fitMaxPts: 0, // 0 = any
  fitOnlyFavs: false,
  fitFavWorkouts: ['w1'],
  fitFavStudios: ['s1'],
  fitSelectedSlots: {},
  fitBookings: [
    { id: 1, studioId: 's1', workoutId: 'w1', studio: 'Студия баланса «Воздух»', activity: 'Хатха-йога и растяжка', date: 'Чт, 26 ноя', time: '19:30', pts: 4 },
  ],
  fitPastBookings: [
    { id: 901, studioId: 's1', workoutId: 'w1', studio: 'Студия баланса «Воздух»', activity: 'Хатха-йога и растяжка', date: 'Пн, 23 ноя', time: '18:00', pts: 4, rating: 0, review: '' },
    { id: 902, studioId: 's2', workoutId: 'w4', studio: 'Фитнес-клуб «Атлет»', activity: 'Силовая тренировка + зал', date: 'Пт, 20 ноя', time: '16:30', pts: 5, rating: 0, review: '' },
    { id: 903, studioId: 's3', workoutId: 'w7', studio: 'Аква-центр «Волна»', activity: 'Свободное плавание 25м', date: 'Вт, 17 ноя', time: '19:00', pts: 6, rating: 5, review: 'Чистый бассейн 25 метров, удобные раздевалки и комфортная температура воды!' },
  ],
  // Internet
  ispTab: 'lk',
  ispBalance: 650,
  ispStatus: 'active',
  // Profi (Услуги и мастера)
  profiTab: 'specialists', // specialists | orders
  profiCat: 'Все',
  profiQuery: '',
  profiFiltersOpen: false,
  profiMinRating: 0,
  profiOrders: [
    {
      id: 101,
      category: 'Ремонт',
      title: 'Повесить полку и заменить розетку',
      budget: 2500,
      date: 'Завтра, 18:00',
      address: 'ул. Ленина, д. 12, кв. 45',
      status: '2 отклика от мастеров',
    },
  ],
  profiHistory: [
    {
      id: 91,
      category: 'Электрик',
      title: 'Установка люстры и проверка щитка',
      master: 'Алексей Смирнов',
      date: '14 ноября',
      price: 2200,
      rating: 0,
      review: '',
    },
    {
      id: 90,
      category: 'Уборка',
      title: 'Генеральная уборка 2-комнатной квартиры',
      master: 'Елена Морозова',
      date: '2 ноября',
      price: 3800,
      rating: 5,
      review: 'Всё блестит, приехала вовремя и привезла свои эко-средства!',
    },
  ],
  // Marketplace (real products with user's exact photos)
  mpTab: 'catalog',
  mpCat: 'Все', // selected store
  mpCategory: 'Все', // selected category
  mpBrand: 'Все', // selected brand / firm
  mpFiltersOpen: false,
  mpSubCat: '',
  mpCatalogMenuOpen: false,
  mpExpandedSection: 'Электроника и гаджеты',
  mpQuery: '',
  mpPurchasedQuery: '',
  selectedProductId: null,
  selectedVariant: null,
  mpPvz: 'ПВЗ ул. Ленина, 12',
  mpInstallments: true,
  mpNotifs: true,
  mpPromoApplied: false,
  products: [
    {
      id: 1,
      store: 're:Store',
      brand: 'Apple',
      category: 'Электроника и гаджеты',
      categories: ['Электроника и гаджеты', 'Подарки и сувениры'],
      title: 'Apple AirPods Max (USB-C)',
      cat: 're:Store',
      price: 47990,
      cash: '+4 799 ₽',
      rating: '4.9',
      reviews: 184,
      img: 'assets/prod_airpods_max.jpg',
      fav: true,
      variantsLabel: 'Цвет',
      variants: ['Розовый', 'Тёмная ночь', 'Звездный свет'],
      desc: 'Полноразмерные беспроводные наушники Apple с Hi-Fi звуком, активным шумоподавлением (ANC), режимом прозрачности и разъёмом USB-C.',
      specs: [
        ['Магазин', 're:Store (оригинал)'],
        ['Шумоподавление', 'Активное (ANC)'],
        ['Автономность', 'До 20 часов'],
        ['Разъём', 'USB-C'],
      ],
    },
    {
      id: 2,
      store: 're:Store',
      brand: 'Apple',
      category: 'Электроника и гаджеты',
      categories: ['Электроника и гаджеты'],
      title: 'Apple iPhone 16 Pro 256 ГБ',
      cat: 're:Store',
      price: 160990,
      cash: '+16 099 ₽',
      rating: '5.0',
      reviews: 312,
      img: 'assets/prod_iphone16pro.jpg',
      fav: false,
      variantsLabel: 'Память',
      variants: ['256 ГБ', '512 ГБ', '1 ТБ'],
      desc: 'Флагманский смартфон в титановом корпусе с дисплеем OLED Super Retina XDR 6,3″ 120 Гц, чипом Apple A18 Pro и камерой Fusion 48 Мп с 5× оптическим зумом.',
      specs: [
        ['Магазин', 're:Store (оригинал)'],
        ['Дисплей', '6.3″ OLED 120 Гц'],
        ['Процессор', 'Apple A18 Pro'],
        ['Камера', '48 Мп + 5× зум'],
      ],
    },
    {
      id: 3,
      store: 'Street Beat',
      brand: 'adidas',
      category: 'Одежда и обувь',
      categories: ['Одежда и обувь', 'Стритвир и лимитки'],
      title: 'adidas Originals Jeremy Scott JS Poodle',
      cat: 'Street Beat',
      price: 29990,
      cash: '+2 999 ₽',
      rating: '5.0',
      reviews: 64,
      img: 'assets/prod_jeremy_scott.jpg',
      fav: true,
      variantsLabel: 'Размер (EU)',
      variants: ['36', '37', '38', '39', '40'],
      desc: 'Культовая лимитированная коллаборация adidas Originals × Jeremy Scott в ярко-розовом плюше с фирменным пуделем в солнцезащитных очках.',
      specs: [
        ['Магазин', 'Street Beat'],
        ['Коллаборация', 'adidas × Jeremy Scott'],
        ['Материал верха', 'Плюш / текстиль'],
        ['Подошва', 'Резина (розовая)'],
      ],
    },
    {
      id: 4,
      store: 'Street Beat',
      brand: 'Onitsuka Tiger',
      category: 'Одежда и обувь',
      categories: ['Одежда и обувь', 'Стритвир и лимитки', 'Спорт и активный отдых'],
      title: 'Onitsuka Tiger Mexico 66',
      cat: 'Street Beat',
      price: 17990,
      cash: '+1 799 ₽',
      rating: '4.9',
      reviews: 215,
      img: 'assets/prod_onitsuka.jpg',
      fav: false,
      variantsLabel: 'Размер (EU)',
      variants: ['37', '38', '40', '42', '43'],
      desc: 'Легендарные низкопрофильные кроссовки Onitsuka Tiger Mexico 66 из мягкой натуральной кожи в культовой жёлто-чёрной расцветке.',
      specs: [
        ['Магазин', 'Street Beat'],
        ['Модель', 'Mexico 66'],
        ['Материал верха', 'Натуральная кожа'],
        ['Подошва', 'Резина с протектором'],
      ],
    },
    {
      id: 5,
      store: 'Мир Кубиков',
      brand: 'LEGO',
      category: 'Хобби и конструкторы',
      categories: ['Хобби и конструкторы', 'Подарки и сувениры'],
      title: 'Конструктор LEGO 76968 Мир Юрского периода Скелет Тираннозавра',
      cat: 'Мир Кубиков',
      price: 34990,
      cash: '+3 499 ₽',
      rating: '5.0',
      reviews: 89,
      img: 'assets/prod_lego_trex.jpg',
      fav: true,
      variantsLabel: 'Комплектация',
      variants: ['Оригинальная коробка', 'Подарочная упаковка'],
      desc: 'Масштабная коллекционная модель скелета Тираннозавра из серии Jurassic Park (3 145 деталей) с подвижными суставами, подставкой и минифигурками Алана Гранта и Элли Сэттлер.',
      specs: [
        ['Магазин', 'Мир Кубиков'],
        ['Артикул', 'LEGO 76968'],
        ['Деталей', '3 145 шт.'],
        ['Возраст', '18+'],
      ],
    },
    {
      id: 6,
      store: 'Мир Кубиков',
      brand: 'LEGO',
      category: 'Хобби и конструкторы',
      categories: ['Хобби и конструкторы', 'Подарки и сувениры'],
      title: 'Конструктор LEGO Icons McLaren MP4/4 & Ayrton Senna 10330',
      cat: 'Мир Кубиков',
      price: 11990,
      cash: '+1 199 ₽',
      rating: '4.9',
      reviews: 112,
      img: 'assets/prod_lego_mclaren.png',
      fav: false,
      variantsLabel: 'Комплектация',
      variants: ['Оригинальная коробка', 'Подарочная упаковка'],
      desc: 'Коллекционный болид Формулы-1 McLaren MP4/4 1988 года с рабочим рулевым управлением, двигателем V6 и минифигуркой Айртона Сенны на пьедестале.',
      specs: [
        ['Магазин', 'Мир Кубиков'],
        ['Артикул', 'LEGO 10330'],
        ['Деталей', '693 шт.'],
        ['Возраст', '18+'],
      ],
    },
    {
      id: 7,
      store: 'Винный бутик',
      brand: "Ballantine's",
      category: 'Подарки и сувениры',
      categories: ['Подарки и сувениры', 'Дом и лайфстайл'],
      title: "Ballantine's Finest Blended Scotch Whisky 1 л",
      cat: 'Винный бутик',
      price: 2890,
      cash: '+289 ₽',
      rating: '5.0',
      reviews: 47,
      img: 'assets/mp_bought_ballantines.jpg',
      fav: false,
      variantsLabel: 'Объём',
      variants: ['0.5 л', '0.7 л', '1 л'],
      desc: "Классический купажированный шотландский виски Ballantine's Finest в узнаваемой прямоугольной бутылке 1 л.",
      specs: [
        ['Магазин', 'Винный бутик'],
        ['Бренд', "Ballantine's"],
        ['Объём', '1 л'],
        ['Происхождение', 'Шотландия'],
      ],
      reviewList: [
        { author: 'Низов А.Н.', rating: 5, date: '11 ноя', text: 'Люблю носить в нем воду' },
        { author: 'Сергей Л.', rating: 5, date: '2 ноя', text: 'Отличная удобная бутылка, классика на все времена.' },
      ],
    },
  ],
  cart: [1, 3],
  mpOrders: [
    {
      id: 4821,
      productId: 1,
      store: 're:Store',
      title: 'Apple AirPods Max (USB-C)',
      info: 'Доставка завтра 10:00–14:00',
      status: 'В пути',
      delivered: false,
      rating: 0,
      review: '',
    },
    {
      id: 4705,
      productId: 3,
      store: 'Мир Кубиков',
      title: 'LEGO Botanicals «Мини-орхидея»',
      info: 'ПВЗ ул. Ленина, 12',
      status: 'Получен',
      delivered: true,
      rating: 0,
      review: '',
    },
  ],
  mpPurchased: [
    {
      id: 'bp_dunk',
      title: 'Nike Dunk Low «Furry Blue»',
      store: 'Street Beat',
      date: '19 ноября',
      price: 18990,
      img: 'assets/mp_bought_dunk.jpg',
      rating: 0,
      review: '',
      reviews: [
        { author: 'Кирилл М.', rating: 5, date: '15 ноя', text: 'Очень мягкие и необычные, на улице все оборачиваются!' },
        { author: 'Алина В.', rating: 5, date: '8 ноя', text: 'Оригинал, размер в размер, мех аккуратный и пушистый.' },
      ],
    },
    {
      id: 'bp_pryanik',
      title: 'Покровский пряник с варёной сгущёнкой и грецким орехом',
      store: 'Smile Fresh',
      date: '14 ноября',
      price: 189,
      img: 'assets/mp_bought_pryanik.jpg',
      rating: 0,
      review: '',
      reviews: [
        { author: 'Ольга С.', rating: 5, date: '12 ноя', text: 'Тот самый вкус! К чаю и к молоку вообще идеально заходит.' },
        { author: 'Дмитрий К.', rating: 5, date: '4 ноя', text: 'Свежий, мягкий, сгущёнки и орехов реально много.' },
      ],
    },
  ],
  // Courses
  courseView: 'catalog', // catalog | fav | my
  courseCat: 'Все',
  courseSubCat: '',
  courseMenuOpen: false,
  courseExpandedCat: 'IT и дизайн',
  courseQuery: '',
  courseFavs: ['data'],
  myCourses: [
    { id: 'uxui', title: 'UX/UI Дизайнер с нуля', cat: 'IT и дизайн', progress: 35, lesson: 12, totalLessons: 34 },
  ],
  completedCourses: [
    {
      id: 'fin',
      title: 'Финансовая грамотность и бюджет',
      cat: 'Бизнес',
      completedDate: '12 ноября',
      rating: 0,
      review: '',
    },
    {
      id: 'eng',
      title: 'Английский для работы (B1–B2)',
      cat: 'Языки',
      completedDate: '28 октября',
      rating: 5,
      review: 'Отличная разговорная практика, стало намного проще общаться на рабочих созвонах!',
    },
  ],
  // Medicine
  medTab: 'oms', // oms | private | ask | card
  medQuery: '',
  medAskSpec: 'Терапевт',
  medAskAnon: false,
  medSelectedSlots: {},
  medUpcoming: { doc: 'Терапевт · Иванова Е.А.', info: '25 ноября, 14:30 · Городская поликлиника №12, каб. 204' },
  medBookings: [
    { id: 1, doc: 'Терапевт · Иванова Е.А.', info: '25 ноября, 14:30 · Городская поликлиника №12, каб. 204' },
  ],
  medPastVisits: [
    {
      id: 501,
      docId: 'd1',
      doctor: 'Петров В.И.',
      role: 'Терапевт · Поликлиника №12',
      date: '14 ноября, 15:00',
      rating: 0,
      review: '',
    },
    {
      id: 502,
      docId: 'd2',
      doctor: 'Соколова О.Н.',
      role: 'Стоматолог · МедЦентр Плюс',
      date: '2 ноября, 14:30',
      rating: 5,
      review: 'Лечила кариес абсолютно без боли, супер аккуратная врач!',
    },
  ],
  medDoctors: [
    {
      id: 'd1', name: 'Петров В.И.', type: 'oms', role: 'Терапевт · Поликлиника №12',
      slots: ['15:00', '16:00', '17:15'], img: 'assets/av_emo_checker.png',
      reviews: [
        { author: 'Анна К.', rating: 5, date: '19 ноя', text: 'Очень внимательный терапевт, всё подробно объяснил и без лишних назначений.' },
        { author: 'Максим Р.', rating: 5, date: '11 ноя', text: 'Принял вовремя по ОМС, выписал рабочее лечение.' },
      ],
    },
    {
      id: 'd2', name: 'Соколова О.Н.', type: 'private', role: 'Стоматолог · МедЦентр Плюс',
      slots: ['14:30', '15:30', '18:00'], img: 'assets/av_emo_happy.png',
      reviews: [
        { author: 'Наталия', rating: 5, date: '15 ноя', text: 'Лечила кариес абсолютно без боли, супер аккуратная врач!' },
        { author: 'Дарья С.', rating: 4, date: '3 ноя', text: 'Хорошая клиника и вежливый врач, всё понравилось.' },
      ],
    },
    {
      id: 'd3', name: 'Волкова А.С.', type: 'oms', role: 'ЛОР · Городская больница №6',
      slots: ['14:00', '15:20', '16:30'], img: 'assets/av_emo_bangs.png',
      reviews: [
        { author: 'Игорь Т.', rating: 5, date: '20 ноя', text: 'Быстро помогла с гайморитом, очень грамотный специалист.' },
      ],
    },
  ],
  medQuestions: [
    {
      id: 1,
      spec: 'Терапевт',
      date: '22 ноября',
      question: 'После пробежки на холоде першит горло, температуры нет. Чем лучше полоскать?',
      doctor: 'Иванова Е.А., терапевт',
      answer: 'Подойдут тёплые полоскания солевым раствором или ромашкой 3–4 раза в день, обильное тёплое питьё и покой для голоса. Если появится температура – запишитесь на очный приём.',
      status: 'Ответ получен',
    },
    {
      id: 2,
      spec: 'Стоматолог',
      date: '18 ноября',
      question: 'Нужно ли делать профгигиену перед установкой брекетов?',
      doctor: 'Соколова О.Н., стоматолог',
      answer: 'Да, профессиональная чистка и полная санация полости рта обязательны за 3–7 дней до фиксации брекет-системы.',
      status: 'Ответ получен',
    },
  ],
  // Virtual Bank Assistant & Escalation
  assistantEscalated: false,
  assistantMessages: [
    {
      from: 'bot',
      text: 'Привет, Наталия! ★ Я MoLLy_2007 — виртуальный помощник поддержки. Помогу по банку, навигации и сервисам, а если вопрос сложный — сразу переведу на живого оператора!',
    },
  ],
};

const fmtRub = (n) => `${Math.abs(n).toLocaleString('ru-RU')} ₽`;
const fmtBal = (n) => `${n.toLocaleString('ru-RU')},00 ₽`;
function getPromoCode() {
  const t = document.body.dataset.theme;
  if (t === 'killbill') return 'КОЛОССАЛЬНЫЙ';
  if (t === 'classic') return 'CLASSIC';
  return 'EMO2007';
}
function getUserDisplayName() {
  return document.body.dataset.theme === 'emo' ? 'xX_Наталия_Xx ★' : 'Наталия';
}
function getAssistantName() {
  const t = document.body.dataset.theme;
  if (t === 'killbill') return 'Пэй Мэй';
  if (t === 'classic') return 'Марк';
  return 'MoLLy_2007';
}

let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function destroyMaps() {
  if (mainMapInstance) {
    mainMapInstance.remove();
    mainMapInstance = null;
    mainMarkersLayer = null;
  }
  if (taxiMapInstance) {
    taxiMapInstance.remove();
    taxiMapInstance = null;
  }
}

const MAIN_TABS = ['home', 'payments', 'chats', 'services'];

function go(screenName, pushHistory = true) {
  if (MAIN_TABS.includes(screenName)) {
    // Navigating to a top-level tab resets inner history
    state.history = [];
  } else if (pushHistory && state.screen !== screenName) {
    // Always remember the top-level tab we entered services from, not another service
    if (MAIN_TABS.includes(state.screen)) {
      state.history = [state.screen];
    } else if (!state.history.length) {
      state.history = ['services'];
    }
  }
  destroyMaps();
  if (screenName !== 'fitness') state.fitSelectedStudioId = null;
  state.screen = screenName;
  if (typeof triggerKbSlash === 'function' && document.body.dataset.theme === 'killbill') {
    triggerKbSlash();
  }
  render();
  document.getElementById('screenViewport').scrollTop = 0;
}

function goBack() {
  if (state.screen === 'marketplace' && state.selectedProductId !== null) {
    state.selectedProductId = null;
    render();
    document.getElementById('screenViewport').scrollTop = 0;
    return;
  }
  if (state.screen === 'fitness' && state.fitSelectedStudioId !== null) {
    state.fitSelectedStudioId = null;
    render();
    document.getElementById('screenViewport').scrollTop = 0;
    return;
  }
  destroyMaps();
  const origin = state.history.find(s => MAIN_TABS.includes(s)) || 'services';
  state.history = [];
  state.screen = origin;
  render();
  document.getElementById('screenViewport').scrollTop = 0;
}

window.openMarketplaceCatalog = (cat = 'Все') => {
  state.mpTab = 'catalog';
  state.mpCat = cat;
  state.mpCategory = 'Все';
  state.mpBrand = 'Все';
  state.mpSubCat = '';
  state.selectedProductId = null;
  go('marketplace');
};

window.openMarketplaceOrders = () => {
  state.mpTab = 'orders';
  state.selectedProductId = null;
  go('marketplace');
};

window.openProductDetail = (id) => {
  const p = state.products.find(x => x.id === id);
  if (!p) return;
  state.selectedProductId = id;
  state.selectedVariant = p.variants[0];
  render();
  document.getElementById('screenViewport').scrollTop = 0;
};

// Modals
function openModal(html) {
  const backdrop = document.getElementById('modalBackdrop');
  const sheet = document.getElementById('modalSheet');
  sheet.innerHTML = html;
  if (typeof applyKillBillAssets === 'function') applyKillBillAssets(sheet);
  if (typeof applyClassicAssets === 'function') applyClassicAssets(sheet);
  backdrop.classList.add('open');
}

function closeModal() {
  document.getElementById('modalBackdrop').classList.remove('open');
}

document.getElementById('modalBackdrop').addEventListener('click', (e) => {
  if (e.target.id === 'modalBackdrop') closeModal();
});

const ALL_HOME_SERVICES = [
  { id: 'maps', title: 'Мой город', short: 'Мой город', sub: 'Навигатор, маршруты и АЗС', img: 'assets/kawaii_maps_transport.png' },
  { id: 'taxi', title: 'Карета (подана)', short: 'Карета (подана)', sub: 'Подача 4 мин · от 240 ₽', img: 'assets/kawaii_taxi_new.jpg' },
  { id: 'marketplace', title: 'Smile Shop', short: 'Smile Shop', sub: 'Кэшбэк до 15% и доставка', img: 'assets/kawaii_marketplace.png' },
  { id: 'medicine', title: 'Здравница', short: 'Здравница', sub: 'Запись к врачам · ОМС и ДМС', img: 'assets/kawaii_hospital.png' },
  { id: 'internet', title: 'Дом онлайн', short: 'Дом онлайн', sub: 'Домашний 500 Мбит/с + ТВ', img: 'assets/svc_internet.png' },
  { id: 'fitness', title: 'Гантелька', short: 'Гантелька', sub: 'Йога, зал, бассейн и танцы', img: 'assets/kawaii_fitness_new.jpg' },
  { id: 'profi', title: 'Ноготочки – молоточки', short: 'Ноготочки – молоточки', sub: 'Ремонт, электрика и клининг', img: 'assets/kawaii_profi.jpg' },
  { id: 'courses', title: 'Ботаник', short: 'Ботаник', sub: 'IT, языки, финансы и дети', img: 'assets/kawaii_courses_new.jpg' },
];

const DEFAULT_PINNED_SERVICES = ['maps', 'taxi', 'marketplace', 'medicine'];

function savePinnedServices() {
  try {
    localStorage.setItem('ebank_pinned_services', JSON.stringify(state.pinnedServices));
  } catch (_) {}
}

function getPinnedHomeServices() {
  const map = Object.fromEntries(ALL_HOME_SERVICES.map(s => [s.id, s]));
  const list = (state.pinnedServices || DEFAULT_PINNED_SERVICES).map(id => map[id]).filter(Boolean);
  return list.length ? list : DEFAULT_PINNED_SERVICES.map(id => map[id]);
}

window.movePinnedService = (id, dir) => {
  const arr = [...state.pinnedServices];
  const idx = arr.indexOf(id);
  const next = idx + dir;
  if (idx < 0 || next < 0 || next >= arr.length) return;
  [arr[idx], arr[next]] = [arr[next], arr[idx]];
  state.pinnedServices = arr;
  savePinnedServices();
  render();
  openCustomizeServicesModal();
};

window.removePinnedService = (id) => {
  if (state.pinnedServices.length <= 1) {
    showToast('На главной должен остаться хотя бы 1 сервис');
    return;
  }
  state.pinnedServices = state.pinnedServices.filter(x => x !== id);
  savePinnedServices();
  render();
  openCustomizeServicesModal();
};

window.addPinnedService = (id) => {
  if (!state.pinnedServices.includes(id)) {
    state.pinnedServices = [...state.pinnedServices, id];
    savePinnedServices();
    render();
    openCustomizeServicesModal();
  }
};

window.resetPinnedServices = () => {
  state.pinnedServices = [...DEFAULT_PINNED_SERVICES];
  savePinnedServices();
  showToast('Набор сервисов сброшен по умолчанию');
  render();
  openCustomizeServicesModal();
};

window.openCustomizeServicesModal = () => {
  const pinned = getPinnedHomeServices();
  const pinnedIds = new Set(pinned.map(s => s.id));
  const available = ALL_HOME_SERVICES.filter(s => !pinnedIds.has(s.id));

  openModal(`
    <div class="sheet-handle"></div>
    <div class="row-between">
      <div class="section-heading">Настройка сервисов на главной</div>
      <span class="tag-pill">${pinned.length} из ${ALL_HOME_SERVICES.length}</span>
    </div>
    <div class="text-pink" style="font-size:12px;">Меняйте порядок кнопками ↑ ↓, убирайте лишнее или добавляйте нужные сервисы.</div>

    <div style="display:flex;flex-direction:column;gap:8px;max-height:240px;overflow-y:auto;padding-right:2px;">
      ${pinned.map((s, idx) => `
        <div class="card" style="flex-direction:row;align-items:center;justify-content:space-between;padding:8px 10px;gap:8px;">
          <div class="row-center" style="gap:10px;min-width:0;flex:1;">
            <img src="${s.img}" class="kawaii-icon" style="width:34px;height:34px;border-radius:8px;flex-shrink:0;" alt="${s.title}" />
            <div style="min-width:0;">
              <div style="font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${s.title}</div>
              <div class="text-pink" style="font-size:10px;">Позиция ${idx + 1}</div>
            </div>
          </div>
          <div class="row-center" style="gap:4px;flex-shrink:0;">
            <button type="button" class="pill-btn" style="padding:4px 8px;font-size:12px;${idx === 0 ? 'opacity:0.35;' : ''}" ${idx === 0 ? 'disabled' : `onclick="movePinnedService('${s.id}', -1)"`} title="Выше">↑</button>
            <button type="button" class="pill-btn" style="padding:4px 8px;font-size:12px;${idx === pinned.length - 1 ? 'opacity:0.35;' : ''}" ${idx === pinned.length - 1 ? 'disabled' : `onclick="movePinnedService('${s.id}', 1)"`} title="Ниже">↓</button>
            <button type="button" class="btn-danger" style="padding:4px 8px;font-size:11px;" onclick="removePinnedService('${s.id}')" title="Убрать с главной">✕</button>
          </div>
        </div>
      `).join('')}
    </div>

    ${available.length ? `
      <div style="display:flex;flex-direction:column;gap:8px;">
        <div style="font-size:12px;font-weight:700;">Добавить на главную</div>
        <div class="chips-row" style="flex-wrap:wrap;gap:6px;">
          ${available.map(s => `
            <button type="button" class="chip" style="display:inline-flex;align-items:center;gap:6px;padding:6px 10px;" onclick="addPinnedService('${s.id}')">
              <span>+ ${s.title}</span>
            </button>
          `).join('')}
        </div>
      </div>
    ` : `<div class="text-pink" style="font-size:12px;">Все сервисы уже добавлены на главную ✓</div>`}

    <div class="row-between" style="gap:8px;">
      <button type="button" class="btn-dark" onclick="resetPinnedServices()">Сбросить</button>
      <button type="button" class="btn-pink" style="flex:1;" onclick="closeModal()">Готово</button>
    </div>
  `);
};

function openTopUpModal() {
  openModal(`
    <div class="sheet-handle"></div>
    <div class="section-heading">Пополнить основную карту</div>
    <div class="grid-3">
      <button class="btn-dark" onclick="doTopUp(1000)">+1 000 ₽</button>
      <button class="btn-dark" onclick="doTopUp(5000)">+5 000 ₽</button>
      <button class="btn-dark" onclick="doTopUp(10000)">+10 000 ₽</button>
    </div>
    <button class="btn-pink btn-full" onclick="doTopUp(3000)">Пополнить на 3 000 ₽ (СБП)</button>
    <button class="btn-dark btn-full" onclick="closeModal()">Отмена</button>
  `);
}

function doTopUp(amount) {
  state.debitBalance += amount;
  state.transactions.unshift({ icon: '+', title: 'Пополнение по СБП', time: 'Только что', amount });
  closeModal();
  showToast(`Баланс пополнен на +${fmtRub(amount)} ★`);
  render();
}

function openTransferModal(recipient = '') {
  openModal(`
    <div class="sheet-handle"></div>
    <div class="section-heading">Перевод по СБП</div>
    <div class="search-box">
      <input id="trName" placeholder="Имя или номер телефона" value="${recipient}" />
    </div>
    <div class="search-box">
      <input id="trSum" type="number" placeholder="Сумма в ₽" value="500" />
    </div>
    <button class="btn-pink btn-full" onclick="doTransfer()">Перевести сейчас →</button>
    <button class="btn-dark btn-full" onclick="openBetweenAccountsModal('debit-to-savings')">⇄ Между картой и накопительным</button>
    <button class="btn-dark btn-full" onclick="closeModal()">Отмена</button>
  `);
}

function getBetweenAccountsMeta() {
  const toSavings = state.betweenDir !== 'savings-to-debit';
  return {
    toSavings,
    fromLabel: toSavings ? 'Дебетовая карта •• 4821' : 'Накопительный счёт (16%)',
    toLabel: toSavings ? 'Накопительный счёт (16%)' : 'Дебетовая карта •• 4821',
    fromBal: toSavings ? state.debitBalance : state.savingsBalance,
    toBal: toSavings ? state.savingsBalance : state.debitBalance,
  };
}

function swapBetweenDir(reopenModal = false) {
  state.betweenDir = state.betweenDir === 'savings-to-debit' ? 'debit-to-savings' : 'savings-to-debit';
  if (reopenModal) {
    openBetweenAccountsModal(state.betweenDir);
  } else {
    render();
  }
}

function openBetweenAccountsModal(dir) {
  if (state.savingsClosed) {
    openModal(`
      <div class="sheet-handle"></div>
      <div class="section-heading">Накопительный счёт закрыт</div>
      <div class="text-pink" style="font-size:13px;line-height:1.45;">
        Все средства были переведены на дебетовую карту •• 4821. Вы можете в любой момент открыть новый накопительный счёт под 16% годовых.
      </div>
      <button class="btn-pink btn-full" onclick="reopenSavingsAccount()">+ Открыть накопительный счёт (16%)</button>
      <button class="btn-dark btn-full" onclick="closeModal()">Закрыть</button>
    `);
    return;
  }
  if (dir === 'debit-to-savings' || dir === 'savings-to-debit') {
    state.betweenDir = dir;
  }
  const m = getBetweenAccountsMeta();
  openModal(`
    <div class="sheet-handle"></div>
    <div class="row-between">
      <div class="section-heading">Между своими счетами</div>
      <span class="tag-pill">0% · Мгновенно</span>
    </div>
    <div class="card" style="gap:10px;padding:12px;">
      <div class="row-between">
        <div>
          <div class="text-pink" style="font-size:11px;font-weight:600;">Откуда</div>
          <div style="font-size:13px;font-weight:700;">${m.fromLabel}</div>
        </div>
        <div style="font-size:13px;font-weight:800;">${fmtRub(m.fromBal)}</div>
      </div>
      <div style="display:flex;justify-content:center;">
        <button type="button" class="pill-btn" style="padding:4px 12px;font-size:12px;" onclick="swapBetweenDir(true)">⇄ Поменять направление</button>
      </div>
      <div class="row-between">
        <div>
          <div class="text-pink" style="font-size:11px;font-weight:600;">Куда</div>
          <div style="font-size:13px;font-weight:700;">${m.toLabel}</div>
        </div>
        <div style="font-size:13px;font-weight:800;">${fmtRub(m.toBal)}</div>
      </div>
    </div>
    <div class="search-box">
      <input id="betweenModalSum" type="number" placeholder="Сумма в ₽" value="${state.betweenAmount || 5000}" oninput="state.betweenAmount=this.value" />
    </div>
    <div class="chips-row" style="flex-wrap:wrap;">
      ${[1000, 5000, 10000].map(a => `<button type="button" class="chip" onclick="document.getElementById('betweenModalSum').value=${a};state.betweenAmount='${a}'">${a.toLocaleString('ru-RU')} ₽</button>`).join('')}
      <button type="button" class="chip" onclick="document.getElementById('betweenModalSum').value=${m.fromBal};state.betweenAmount='${m.fromBal}'">Всё (${fmtRub(m.fromBal)})</button>
    </div>
    <button class="btn-pink btn-full" onclick="doBetweenAccountsTransfer(document.getElementById('betweenModalSum').value)">Перевести сейчас →</button>
    <button class="btn-danger btn-full" onclick="openCloseSavingsModal()">Закрыть вклад и перевести всё на карту</button>
    <button class="btn-dark btn-full" onclick="closeModal()">Отмена</button>
  `);
}

function openCloseSavingsModal() {
  if (state.savingsClosed) return;
  const sum = state.savingsBalance;
  openModal(`
    <div class="sheet-handle"></div>
    <div class="section-heading">Закрыть накопительный счёт?</div>
    <div class="card" style="gap:8px;padding:14px;">
      <div class="row-between">
        <span class="text-pink" style="font-size:12px;">Накопительный счёт (16%)</span>
        <span style="font-size:15px;font-weight:800;">${fmtRub(sum)}</span>
      </div>
      <div class="row-between">
        <span class="text-pink" style="font-size:12px;">Будет зачислено на карту •• 4821</span>
        <span style="font-size:15px;font-weight:800;color:#2f9e5b;">+${fmtRub(sum)}</span>
      </div>
    </div>
    <div class="text-pink" style="font-size:12px;line-height:1.45;">
      Все средства с вклада будут мгновенно переведены на вашу дебетовую карту без комиссии, а счёт закроется.
    </div>
    <button class="btn-danger btn-full" onclick="confirmCloseSavings()">Закрыть вклад и перевести ${fmtRub(sum)}</button>
    <button class="btn-dark btn-full" onclick="openBetweenAccountsModal()">Назад</button>
  `);
}

function confirmCloseSavings() {
  if (state.savingsClosed) return;
  const sum = state.savingsBalance;
  state.debitBalance += sum;
  state.savingsBalance = 0;
  state.savingsClosed = true;
  if (sum > 0) {
    state.transactions.unshift({
      icon: '✓',
      title: 'Закрытие вклада · перевод на карту',
      cat: 'Вклады',
      time: 'Только что',
      amount: sum,
    });
  }
  closeModal();
  showToast(sum > 0 ? `Вклад закрыт · +${fmtRub(sum)} зачислено на карту` : 'Накопительный счёт закрыт');
  render();
}

function reopenSavingsAccount() {
  state.savingsClosed = false;
  closeModal();
  showToast('Накопительный счёт под 16% снова открыт');
  render();
}

function doBetweenAccountsTransfer(rawAmount) {
  if (state.savingsClosed) {
    showToast('Сначала откройте накопительный счёт');
    return;
  }
  const sum = parseInt(rawAmount, 10) || 0;
  if (sum <= 0) {
    showToast('Введите сумму перевода');
    return;
  }
  const toSavings = state.betweenDir !== 'savings-to-debit';
  if (toSavings) {
    if (sum > state.debitBalance) {
      showToast('Недостаточно средств на дебетовой карте');
      return;
    }
    state.debitBalance -= sum;
    state.savingsBalance += sum;
    state.transactions.unshift({
      icon: '⇄',
      title: 'На накопительный счёт',
      cat: 'Между счетами',
      time: 'Только что',
      amount: -sum,
    });
    closeModal();
    showToast(`Переведено ${fmtRub(sum)} на накопительный счёт`);
  } else {
    if (sum > state.savingsBalance) {
      showToast('Недостаточно средств на накопительном счёте');
      return;
    }
    state.savingsBalance -= sum;
    state.debitBalance += sum;
    state.transactions.unshift({
      icon: '⇄',
      title: 'С накопительного счёта',
      cat: 'Между счетами',
      time: 'Только что',
      amount: sum,
    });
    closeModal();
    showToast(`Переведено ${fmtRub(sum)} на дебетовую карту`);
  }
  render();
}

function renderBetweenAccountsInline(compact = false) {
  if (state.savingsClosed) {
    return `
      <div class="between-acc-box" style="padding:12px;border-radius:12px;border:1px solid var(--border-dark);background:var(--surface);display:flex;flex-direction:column;gap:8px;">
        <div style="font-size:12px;font-weight:700;">Накопительный счёт закрыт</div>
        <div class="text-pink" style="font-size:11px;">Откройте его снова, чтобы переводить между счетами под 16% годовых.</div>
        <button type="button" class="btn-dark btn-sm" onclick="reopenSavingsAccount()">+ Открыть счёт (16%)</button>
      </div>
    `;
  }
  const m = getBetweenAccountsMeta();
  return `
    <div style="display:flex;flex-direction:column;gap:${compact ? '8px' : '10px'};">
      <div class="row-between between-acc-box" style="padding:10px 12px;border-radius:12px;border:1px solid var(--border-dark);background:var(--surface);">
        <div style="min-width:0;">
          <div class="text-pink" style="font-size:10px;font-weight:600;text-transform:uppercase;">Откуда</div>
          <div style="font-size:12px;font-weight:700;">${m.fromLabel}</div>
        </div>
        <div style="font-size:12px;font-weight:800;white-space:nowrap;">${state.balanceHidden ? '•• ••• ₽' : fmtRub(m.fromBal)}</div>
      </div>
      <div style="display:flex;justify-content:center;">
        <button type="button" class="pill-btn" style="padding:4px 12px;font-size:11px;" onclick="swapBetweenDir(false)">⇄ Поменять местами</button>
      </div>
      <div class="row-between between-acc-box" style="padding:10px 12px;border-radius:12px;border:1px solid var(--border-dark);background:var(--surface);">
        <div style="min-width:0;">
          <div class="text-pink" style="font-size:10px;font-weight:600;text-transform:uppercase;">Куда</div>
          <div style="font-size:12px;font-weight:700;">${m.toLabel}</div>
        </div>
        <div style="font-size:12px;font-weight:800;white-space:nowrap;">${state.balanceHidden ? '•• ••• ₽' : fmtRub(m.toBal)}</div>
      </div>
    </div>
  `;
}

function doTransfer() {
  const name = document.getElementById('trName').value.trim() || 'Получатель';
  const sum = Math.max(1, parseInt(document.getElementById('trSum').value, 10) || 0);
  if (sum > state.debitBalance) {
    showToast('Недостаточно средств на карте');
    return;
  }
  state.debitBalance -= sum;
  state.transactions.unshift({ icon: '→', title: `Перевод: ${name}`, time: 'Только что', amount: -sum });
  closeModal();
  showToast(`Переведено ${fmtRub(sum)} → ${name}`);
  render();
}

function openQrModal() {
  openModal(`
    <div class="sheet-handle"></div>
    <div class="section-heading">Сканер QR-кода</div>
    <div class="card" style="align-items:center;padding:24px;border:2px dashed var(--hot-pink);">
      <div style="display:flex;justify-content:center;padding:8px 0;">${ico('qr', 'lg')}</div>
      <div class="text-pink" style="font-size:12px;text-align:center;">Наведите камеру на QR-код СБП для оплаты без комиссии</div>
    </div>
    <button class="btn-pink btn-full" onclick="doQrPay()">Симулировать оплату 390 ₽</button>
    <button class="btn-dark btn-full" onclick="closeModal()">Закрыть</button>
  `);
}

function doQrPay() {
  state.debitBalance -= 390;
  state.transactions.unshift({ icon: '⊞', title: 'Оплата по QR · Кофейня', time: 'Только что', amount: -390 });
  closeModal();
  showToast('Оплачено 390 ₽ по QR-коду ★');
  render();
}

function openLiveChat(title, firstMsg) {
  openModal(`
    <div class="sheet-handle"></div>
    <div class="row-between">
      <div class="section-heading">${title}</div>
      <button class="btn-dark btn-sm" onclick="closeModal()">✕</button>
    </div>
    <div class="chat-messages" id="liveChatBox">
      <div class="msg-bubble msg-in">${firstMsg}</div>
    </div>
    <div class="row-center">
      <div class="search-box" style="flex:1;padding:8px 10px;">
        <input id="chatMsgInput" placeholder="Написать сообщение..." />
      </div>
      <button class="btn-pink btn-sm" onclick="sendChatMsg()">→</button>
    </div>
  `);
}

function sendChatMsg() {
  const inp = document.getElementById('chatMsgInput');
  const box = document.getElementById('liveChatBox');
  const txt = inp.value.trim();
  if (!txt) return;
  box.innerHTML += `<div class="msg-bubble msg-out">${txt}</div>`;
  inp.value = '';
  box.scrollTop = box.scrollHeight;
  setTimeout(() => {
    box.innerHTML += `<div class="msg-bubble msg-in">Принято! 🖤 Уже проверяем и вернёмся с ответом через минуту.</div>`;
    box.scrollTop = box.scrollHeight;
  }, 450);
}

window.openCancelIspModal = () => {
  openModal(`
    <div class="sheet-handle"></div>
    <div class="section-heading">Отказаться от услуг</div>
    <div class="text-pink" style="font-size:12px;">
      Договор № 4920184 · ул. Ленина, д. 12, кв. 45. Вы можете временно заморозить тариф бесплатно или подать заявку на полное расторжение.
    </div>
    <button class="btn-dark btn-full" onclick="setIspStatus('paused')">Приостановить интернет на 30 дней</button>
    <button class="btn-danger btn-full" onclick="setIspStatus('cancelled')">Расторгнуть договор и отключить услуги</button>
    <button class="btn-pink btn-full" onclick="closeModal()">Остаться на тарифе</button>
  `);
};

window.setIspStatus = (st) => {
  state.ispStatus = st;
  closeModal();
  showToast(st === 'paused' ? 'Тариф приостановлен на 30 дней' : 'Заявка на отказ от услуг оформлена');
  render();
};

window.openPvzModal = () => {
  openModal(`
    <div class="sheet-handle"></div>
    <div class="section-heading">Выберите пункт выдачи (ПВЗ)</div>
    <button class="btn-dark btn-full" onclick="setPvz('ПВЗ ул. Ленина, 12')">ПВЗ ул. Ленина, 12 (рядом с домом)</button>
    <button class="btn-dark btn-full" onclick="setPvz('ПВЗ ул. Мира, 19 (УрФУ)')">ПВЗ ул. Мира, 19 (УрФУ)</button>
    <button class="btn-dark btn-full" onclick="setPvz('Курьером до двери')">Курьером до двери · 0 ₽</button>
    <button class="btn-pink btn-full" onclick="closeModal()">Закрыть</button>
  `);
};

window.setPvz = (addr) => {
  state.mpPvz = addr;
  closeModal();
  showToast(`Адрес доставки: ${addr}`);
  render();
};

// =========================================================================
// REAL LEAFLET MAPS INITIALIZATION (NO API KEY NEEDED)
// =========================================================================
function initMainLeafletMap() {
  const el = document.getElementById('leafletMap');
  if (!el || typeof L === 'undefined') return;

  mainMapInstance = L.map(el, {
    center: [56.8438, 60.6540],
    zoom: 15,
    zoomControl: false,
    attributionControl: true,
  });

  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap',
  }).addTo(mainMapInstance);

  const userIcon = L.divIcon({
    className: '',
    html: '<div class="emo-user-marker"></div>',
    iconSize: [20, 20],
    iconAnchor: [10, 10],
  });
  L.marker([56.8438, 60.6540], { icon: userIcon }).addTo(mainMapInstance)
    .on('click', () => showToast('Вы здесь: район УрФУ, ул. Мира, 19'));

  mainMarkersLayer = L.layerGroup().addTo(mainMapInstance);
  renderMapMarkers();
}

const NAV_KNOWN_PLACES = [
  { key: 'урфу', name: 'ул. Мира, 19 (УрФУ)', lat: 56.8438, lng: 60.6540 },
  { key: 'мира', name: 'ул. Мира, 19 (УрФУ)', lat: 56.8438, lng: 60.6540 },
  { key: 'дом', name: 'Дом · ул. Ленина, 12', lat: 56.8378, lng: 60.5972 },
  { key: 'ленина', name: 'ул. Ленина, 12', lat: 56.8378, lng: 60.5972 },
  { key: 'работа', name: 'Работа · БЦ «Высоцкий»', lat: 56.8361, lng: 60.6146 },
  { key: 'высоцкий', name: 'БЦ «Высоцкий»', lat: 56.8361, lng: 60.6146 },
  { key: 'гринвич', name: 'ТРЦ «Гринвич»', lat: 56.8295, lng: 60.6004 },
  { key: 'вокзал', name: 'Ж/д вокзал', lat: 56.8586, lng: 60.6064 },
  { key: 'парк', name: 'Парк Маяковского', lat: 56.8152, lng: 60.6426 },
  { key: 'аэропорт', name: 'Аэропорт Кольцово', lat: 56.7503, lng: 60.8043 },
  { key: 'площадь', name: 'Площадь 1905 года', lat: 56.8379, lng: 60.5970 },
  { key: 'ельцин', name: 'Ельцин Центр', lat: 56.8448, lng: 60.5914 },
];

function resolveNavStopCoords(text, idx) {
  const low = (text || '').trim().toLowerCase();
  const found = NAV_KNOWN_PLACES.find(p => low.includes(p.key));
  if (found) return [found.lat, found.lng];
  let hash = 0;
  for (let i = 0; i < low.length; i++) hash = (hash * 31 + low.charCodeAt(i)) % 997;
  const latOff = (((hash % 40) - 20) / 1000) + (idx * 0.004);
  const lngOff = ((((hash >> 3) % 50) - 25) / 1000) - (idx * 0.008);
  return [56.838 + latOff, 60.625 + lngOff];
}

const NAV_STOP_LETTERS = ['А', 'Б', 'В', 'Г', 'Д', 'Е', 'Ж', 'З', 'И', 'К', 'Л', 'М', 'Н', 'О', 'П', 'Р', 'С', 'Т', 'У', 'Ф', 'Х', 'Ц', 'Ч', 'Ш', 'Щ', 'Э', 'Ю', 'Я'];
function getNavStopLabel(idx) {
  return NAV_STOP_LETTERS[idx] || String(idx + 1);
}

function getNavRouteSummary() {
  const filled = state.navStops
    .map((txt, i) => ({ txt: (txt || '').trim(), idx: i }))
    .filter(s => s.txt.length > 0);
  if (filled.length < 2) return null;
  const pts = filled.map((s, order) => ({
    ...s,
    letter: getNavStopLabel(order),
    coords: resolveNavStopCoords(s.txt, order),
  }));
  let km = 0;
  for (let i = 1; i < pts.length; i++) {
    const [lat1, lng1] = pts[i - 1].coords;
    const [lat2, lng2] = pts[i].coords;
    const dLat = (lat2 - lat1) * 111;
    const dLng = (lng2 - lng1) * 61;
    km += Math.max(0.8, Math.hypot(dLat, dLng) * 1.28);
  }
  const mins = Math.max(5, Math.round(km * 2.4 + (pts.length - 2) * 3));
  return { pts, km: km.toFixed(1).replace('.', ','), mins };
}

function renderMapMarkers() {
  if (!mainMarkersLayer || typeof L === 'undefined') return;
  mainMarkersLayer.clearLayers();

  if (state.mapTab === 'fuel') {
    FUEL_STATIONS.forEach(st => {
      const icon = L.divIcon({
        className: '',
        html: `<div class="emo-map-marker metro">⛽</div>`,
        iconSize: [34, 34],
        iconAnchor: [17, 17],
      });
      L.marker([st.lat, st.lng], { icon })
        .addTo(mainMarkersLayer)
        .on('click', () => showToast(st.label));
    });
  } else if (state.mapTab === 'nav' && state.navRouteBuilt) {
    const summary = getNavRouteSummary();
    if (summary && summary.pts.length >= 2) {
      const theme = document.body.dataset.theme || 'emo';
      const lineColor = theme === 'killbill' ? '#c8100c' : (theme === 'classic' ? '#1a1a1a' : '#ff1493');
      const latlngs = summary.pts.map(p => p.coords);
      L.polyline(latlngs, {
        color: lineColor,
        weight: 4,
        opacity: 0.92,
        dashArray: theme === 'classic' ? '8, 6' : null,
      }).addTo(mainMarkersLayer);

      summary.pts.forEach((p, idx) => {
        const cls = idx === 0 ? 'mine' : (idx === summary.pts.length - 1 ? '' : 'metro');
        const icon = L.divIcon({
          className: '',
          html: `<div class="emo-map-marker ${cls}" style="width:28px;height:28px;font-size:12px;">${p.letter}</div>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14],
        });
        L.marker(p.coords, { icon })
          .addTo(mainMarkersLayer)
          .on('click', () => showToast(`Точка ${p.letter}: ${p.txt}`));
      });

      if (mainMapInstance) {
        try {
          mainMapInstance.fitBounds(L.latLngBounds(latlngs), { padding: [36, 36], maxZoom: 15 });
        } catch (_) {}
      }
    }
  }
}

function initTaxiLeafletMap() {
  const el = document.getElementById('taxiLeafletMap');
  if (!el || typeof L === 'undefined') return;

  taxiMapInstance = L.map(el, {
    center: [56.8438, 60.6540],
    zoom: 16,
    zoomControl: false,
    attributionControl: false,
  });

  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
  }).addTo(taxiMapInstance);

  const pickupIcon = L.divIcon({
    className: '',
    html: '<div class="emo-user-marker"></div>',
    iconSize: [20, 20],
    iconAnchor: [10, 10],
  });
  L.marker([56.8438, 60.6540], { icon: pickupIcon }).addTo(taxiMapInstance);
}

// =========================================================================
// SCREEN RENDERERS
// =========================================================================

function renderHome() {
  const total = state.debitBalance + state.savingsBalance;
  return `
    <div class="content-col">
      <div class="top-header">
        <div class="user-greet">
          <img src="assets/av_girl.jpg" alt="Наталия" class="avatar-ring" />
          <div>
            <div class="greet-sub">Добрый день,</div>
            <div class="greet-name">${getUserDisplayName()}</div>
          </div>
        </div>
        <button class="bell-btn" onclick="go('chats')" title="Уведомления">${BELL_SVG}</button>
      </div>

      <div class="web-home-grid">
      <div class="home-sec home-sec--hero">
      <div class="card card-hero">
        <div style="display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:6px;">
          <img src="assets/sticker_skull.jpg" alt="" class="sticker-img" style="width:32px;height:32px;border-radius:8px;justify-self:start;" />
          <span class="balance-label" style="white-space:nowrap;">Общий баланс</span>
          <button class="pill-btn" style="padding:4px 9px;font-size:11px;justify-self:end;white-space:nowrap;" onclick="toggleBalance()">
            ${state.balanceHidden ? 'Показать ◉' : 'Скрыть ◉'}
          </button>
        </div>
        <div class="balance-hero-center">
          <div class="balance-amount">${state.balanceHidden ? '••• ••• ₽' : fmtBal(total)}</div>
        </div>
        <div class="row-center" style="gap:8px;">
          <button class="btn-pink" style="flex:1;height:40px;padding:0 12px;gap:6px;" onclick="go('payments')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style="flex-shrink:0;" aria-hidden="true">
              <path d="M4 12h15M13 6l6 6-6 6" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>Перевести</span>
          </button>
          <button class="btn-dark" style="flex:1;height:40px;padding:0 12px;gap:6px;" onclick="openTopUpModal()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style="flex-shrink:0;" aria-hidden="true">
              <path d="M12 5v14M5 12h14" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round"/>
            </svg>
            <span>Пополнить</span>
          </button>
          <button class="btn-dark" style="height:40px;padding:0 12px;gap:6px;" onclick="openQrModal()">${ico('qr', 'sm')} <span>QR</span></button>
        </div>
      </div>
      </div>

      <div class="home-sec home-sec--accounts">
      <div class="row-between">
        <span class="section-heading">Мои счета и карты</span>
        <span class="section-sub clickable" onclick="showToast(document.body.dataset.theme==='emo' ? 'Заявка на новую эмо-карту отправлена ★' : 'Заявка на новую карту YeBank отправлена')">+ Открыть</span>
      </div>
      <div class="grid-2">
        <div class="card card-zebra clickable" onclick="openTopUpModal()">
          <div class="row-between">
            <span style="font-size:12px;font-weight:600;">Основная</span>
            <span class="text-pink" style="font-size:11px;">•• 4821</span>
          </div>
          <div style="font-size:18px;font-weight:800;">${state.balanceHidden ? '•• ••• ₽' : fmtRub(state.debitBalance)}</div>
          <div class="text-pink" style="font-size:11px;">Кэшбэк до 5%</div>
        </div>
        <div class="card clickable" onclick="openBetweenAccountsModal('savings-to-debit')">
          <div class="row-between">
            <span style="font-size:12px;font-weight:600;">Накопления</span>
            <span style="font-size:11px;font-weight:800;color:var(--hot-pink);">${state.savingsClosed ? 'Закрыт' : '16%'}</span>
          </div>
          <div style="font-size:18px;font-weight:800;">${state.savingsClosed ? '0 ₽' : (state.balanceHidden ? '•• ••• ₽' : fmtRub(state.savingsBalance))}</div>
          <div class="text-pink" style="font-size:11px;">${state.savingsClosed ? '+ Открыть заново' : '⇄ Перевести · закрыть'}</div>
        </div>
      </div>
      </div>

      <div class="home-sec home-sec--eco">
      <div class="row-between">
        <div class="section-heading">Быстрый доступ к сервисам</div>
        <span class="section-sub clickable" onclick="openCustomizeServicesModal()">⚙ Настроить</span>
      </div>
      <div class="grid-4">
        ${getPinnedHomeServices().map(s => `
          <div class="eco-tile clickable" onclick="${s.id === 'marketplace' ? "openMarketplaceCatalog('Все')" : `go('${s.id}')`}">
            <img src="${s.img}" class="kawaii-icon" alt="${s.short}" />
            <span style="text-align:center;line-height:1.2;">${s.short}</span>
          </div>
        `).join('')}
      </div>
      </div>

      <div class="home-sec home-sec--analytics">
      <div class="card">
        <div class="row-between">
          <span class="section-heading">Финансы за ноябрь</span>
          <img src="assets/sticker_heart.jpg" alt="" class="sticker-img" style="width:38px;height:26px;" />
          <span style="font-size:12px;font-weight:700;">Кэшбэк: +1 420 ₽</span>
        </div>
        <div class="text-pink" style="font-size:13px;">Расходы: 42 180 ₽</div>
        <div class="progress-segments">
          <span style="background:#ff1493;"></span>
          <span style="background:#ff2ea2;"></span>
          <span style="background:#6d2850;"></span>
          <span style="background:#381632;"></span>
        </div>
        <div class="chips-row">
          <span class="chip">Продукты 38%</span>
          <span class="chip">Транспорт 19%</span>
          <span class="chip">Сервисы 14%</span>
        </div>
      </div>
      </div>

      <div class="home-sec home-sec--tx">
      <div class="row-between">
        <span class="section-heading">Последние операции</span>
        <span class="section-sub clickable" onclick="go('history')">История ›</span>
      </div>
      <div class="card" style="gap:11px;">
        ${state.transactions.slice(0, 4).map(t => `
          <div class="row-between">
            <div class="row-center">
              <div style="width:34px;height:34px;border-radius:10px;background:var(--surface);display:flex;align-items:center;justify-content:center;font-weight:700;color:var(--baby-pink);">${t.icon}</div>
              <div>
                <div style="font-size:13px;font-weight:600;">${t.title}</div>
                <div class="text-muted" style="font-size:11px;">${t.time}</div>
              </div>
            </div>
            <div style="font-size:13px;font-weight:700;color:${t.amount > 0 ? 'var(--hot-pink)' : 'var(--white)'};">
              ${t.amount > 0 ? '+' : '−'}${fmtRub(t.amount)}
            </div>
          </div>
        `).join('')}
      </div>
      </div>
      </div>
    </div>
  `;
}

function renderHistory() {
  const q = state.historyQuery.toLowerCase();
  const filtered = state.transactions.filter(t => {
    if (state.historyFilter === 'expense' && t.amount >= 0) return false;
    if (state.historyFilter === 'income' && t.amount <= 0) return false;
    if (q && !t.title.toLowerCase().includes(q) && !(t.cat || '').toLowerCase().includes(q)) return false;
    return true;
  });

  const totalIn = state.transactions.filter(t => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  const totalOut = state.transactions.filter(t => t.amount < 0).reduce((s, t) => s + Math.abs(t.amount), 0);

  return `
    <div class="nav-header">
      <div class="nav-left">
        <button class="back-btn" onclick="goBack()">←</button>
        <span class="nav-title">История операций</span>
      </div>
      <span class="tag-pill">${state.transactions.length} шт.</span>
    </div>
    <div class="content-col">
      <div class="grid-2">
        <div class="card" style="padding:11px;gap:3px;">
          <span class="text-muted" style="font-size:11px;">Пополнения</span>
          <span style="font-size:16px;font-weight:800;color:var(--hot-pink);">+${fmtRub(totalIn)}</span>
        </div>
        <div class="card" style="padding:11px;gap:3px;">
          <span class="text-muted" style="font-size:11px;">Расходы</span>
          <span style="font-size:16px;font-weight:800;">−${fmtRub(totalOut)}</span>
        </div>
      </div>

      <div class="search-box">
        ${ico('search', 'sm')}
        <input id="historySearchInput" placeholder="Поиск по операциям..." value="${state.historyQuery}" oninput="setHistoryQuery(this.value)" />
      </div>

      <div class="chips-row">
        <button class="chip ${state.historyFilter === 'all' ? 'active' : ''}" onclick="setHistoryFilter('all')">Все</button>
        <button class="chip ${state.historyFilter === 'expense' ? 'active' : ''}" onclick="setHistoryFilter('expense')">Расходы</button>
        <button class="chip ${state.historyFilter === 'income' ? 'active' : ''}" onclick="setHistoryFilter('income')">Пополнения</button>
      </div>

      <div class="card" style="gap:12px;">
        ${filtered.length === 0 ? `<div class="text-pink" style="font-size:12px;">Операции не найдены</div>` : filtered.map(t => `
          <div class="row-between">
            <div class="row-center" style="min-width:0;">
              <div style="width:36px;height:36px;border-radius:10px;background:var(--surface);border:1px solid var(--border-dark);display:flex;align-items:center;justify-content:center;font-weight:700;color:var(--baby-pink);flex-shrink:0;">${t.icon}</div>
              <div style="min-width:0;">
                <div style="font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${t.title}</div>
                <div class="text-muted" style="font-size:11px;">${t.cat ? `${t.cat} · ` : ''}${t.time}</div>
              </div>
            </div>
            <div style="font-size:13px;font-weight:700;white-space:nowrap;color:${t.amount > 0 ? 'var(--hot-pink)' : 'var(--white)'};">
              ${t.amount > 0 ? '+' : '−'}${fmtRub(t.amount)}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderPayments() {
  const unpaidCount = state.bills.filter(b => !b.paid).length;
  const placeholders = {
    phone: '+7 (___) ___‑__‑__ или имя',
    card: 'Номер карты получателя',
    between: 'С основной на Накопления',
  };
  return `
    <div class="content-col">
      <div class="top-header">
        <div class="page-title">Платежи</div>
        <div class="header-right">
          <button class="bell-btn" onclick="go('chats')">${BELL_SVG}</button>
          <button class="btn-pink btn-sm" onclick="openQrModal()">${ico('qr', 'sm')} QR</button>
        </div>
      </div>

      <div class="web-two-col">
      <div class="web-col">
      <div class="card">
        <div class="segmented">
          <button class="seg-btn ${state.payTab === 'phone' ? 'active' : ''}" onclick="setPayTab('phone')">По телефону</button>
          <button class="seg-btn ${state.payTab === 'card' ? 'active' : ''}" onclick="setPayTab('card')">По карте</button>
          <button class="seg-btn ${state.payTab === 'between' ? 'active' : ''}" onclick="setPayTab('between')">Между счетами</button>
        </div>
        ${state.payTab === 'between' ? `
          ${renderBetweenAccountsInline(true)}
          <div class="search-box">
            <input id="mobBetweenSum" type="number" placeholder="Сумма в ₽" value="${state.betweenAmount || 5000}" oninput="state.betweenAmount=this.value" />
          </div>
          <button class="btn-pink btn-full" onclick="doBetweenAccountsTransfer(document.getElementById('mobBetweenSum').value)">Перевести между счетами →</button>
        ` : `
          <div class="search-box clickable" onclick="openTransferModal()">
            <span class="text-muted" style="font-size:13px;flex:1;">${placeholders[state.payTab]}</span>
            <span class="text-pink" style="font-size:11px;font-weight:700;">СБП</span>
          </div>
          <div class="grid-4">
            <div class="contact-item" onclick="openTransferModal('Анна')">
              <img src="assets/av_girl.jpg" class="contact-avatar" alt="Анна" />
              <span>Анна</span>
            </div>
            <div class="contact-item" onclick="openTransferModal('Дмитрий')">
              <img src="assets/av_boy.jpg" class="contact-avatar" alt="Дмитрий" />
              <span>Дмитрий</span>
            </div>
            <div class="contact-item" onclick="openTransferModal('Мама')">
              <img src="assets/av_mama_cat.jpg" class="contact-avatar" alt="Мама" />
              <span>Мама</span>
            </div>
            <div class="contact-item" onclick="openTransferModal('')">
              <div class="contact-plus">+</div>
              <span>Новый</span>
            </div>
          </div>
        `}
      </div>

      <div class="card">
        <div class="row-between">
          <span class="section-heading">Счета к оплате (${unpaidCount})</span>
          <span class="section-sub">Автоплатежи ›</span>
        </div>
        ${state.bills.map(b => `
          <div class="row-between">
            <div>
              <div style="font-size:13px;font-weight:600;">${b.title}</div>
              <div class="text-pink" style="font-size:11px;">${b.paid ? 'Оплачено ✓' : b.sub}</div>
            </div>
            <button class="btn-dark btn-sm" ${b.paid ? 'disabled style="opacity:0.5;"' : `onclick="payBill('${b.id}')"`}>
              ${b.paid ? 'Оплачен' : 'Оплатить'}
            </button>
          </div>
        `).join('')}
      </div>
      </div>

      <div class="web-col">
      <div class="row-between">
        <span class="section-heading">Шаблоны</span>
        <span class="section-sub clickable" onclick="showToast('Новый шаблон добавлен')">+ Добавить</span>
      </div>
      <div class="grid-3">
        <button class="chip" onclick="openTransferModal('Квартира')">Квартира</button>
        <button class="chip" onclick="openTransferModal('Мобильный')">Мобильный</button>
        <button class="chip" onclick="go('fitness')">Гантелька</button>
      </div>

      <div class="section-heading">Оплата услуг</div>
      <div class="grid-2">
        <div class="card clickable" style="flex-direction:row;align-items:center;padding:11px;" onclick="openTransferModal('Мобильная связь')">
          <img src="assets/svc_mobile.png" class="kawaii-icon" alt="" />
          <span style="font-size:12px;font-weight:600;">Мобильная связь</span>
        </div>
        <div class="card clickable" style="flex-direction:row;align-items:center;padding:11px;" onclick="openTransferModal('ЖКХ и дом')">
          <img src="assets/svc_gkh.png" class="kawaii-icon" alt="" />
          <span style="font-size:12px;font-weight:600;">ЖКХ и дом</span>
        </div>
        <div class="card clickable" style="flex-direction:row;align-items:center;padding:11px;" onclick="go('internet')">
          <img src="assets/svc_internet.png" class="kawaii-icon" alt="" />
          <span style="font-size:12px;font-weight:600;">Дом онлайн</span>
        </div>
        <div class="card clickable" style="flex-direction:row;align-items:center;padding:11px;" onclick="go('maps')">
          <img src="assets/svc_transport.png" class="kawaii-icon" alt="" />
          <span style="font-size:12px;font-weight:600;">Транспорт и штрафы</span>
        </div>
        <div class="card clickable" style="flex-direction:row;align-items:center;padding:11px;" onclick="openTransferModal('Госуслуги')">
          <img src="assets/svc_gosuslugi.png" class="kawaii-icon" alt="" />
          <span style="font-size:12px;font-weight:600;">Госуслуги и налоги</span>
        </div>
        <div class="card clickable" style="flex-direction:row;align-items:center;padding:11px;" onclick="go('courses')">
          <img src="assets/kawaii_courses_new.jpg" class="kawaii-icon" alt="" />
          <span style="font-size:12px;font-weight:600;">Ботаник</span>
        </div>
      </div>
      </div>
      </div>
    </div>
  `;
}

function renderChats() {
  const filtered = state.chatFilter === 'all'
    ? state.threads
    : state.threads.filter(t => t.cat === state.chatFilter);
  return `
    <div class="content-col">
      <div class="top-header">
        <div class="page-title" style="font-size:20px;">Чаты и уведомления</div>
        <button class="bell-btn" onclick="showToast('Все уведомления актуальны ★')">${BELL_SVG}</button>
      </div>

      <div class="segmented">
        <button class="seg-btn ${state.chatFilter === 'all' ? 'active' : ''}" onclick="setChatFilter('all')">Все</button>
        <button class="seg-btn ${state.chatFilter === 'support' ? 'active' : ''}" onclick="setChatFilter('support')">Поддержка</button>
        <button class="seg-btn ${state.chatFilter === 'services' ? 'active' : ''}" onclick="setChatFilter('services')">Сервисы</button>
        <button class="seg-btn ${state.chatFilter === 'history' ? 'active' : ''}" onclick="setChatFilter('history')">История</button>
      </div>

      <div class="card thread-list">
        ${filtered.map(t => `
          <div class="thread-row" onclick="${t.go ? (t.go === 'marketplace' ? "openMarketplaceCatalog('Все')" : `go('${t.go}')`) : `openLiveChat('${t.title}', '${t.msg}')`}">
            ${t.isTextIcon
              ? `<div style="width:42px;height:42px;border-radius:12px;background:var(--hot-pink);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:16px;flex-shrink:0;">${t.icon}</div>`
              : `<img src="${t.icon}" class="kawaii-icon" style="width:42px;height:42px;" alt="" />`
            }
            <div style="flex:1;min-width:0;">
              <div style="font-size:13px;font-weight:700;">${t.title.replace('MoLLy_2007', getAssistantName())}</div>
              <div class="text-pink" style="font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${t.msg}</div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:5px;">
              <span class="text-muted" style="font-size:10px;">${t.date}</span>
              ${t.unread ? `<span class="badge-count">${t.unread}</span>` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderServices() {
  const q = state.serviceQuery.toLowerCase();
  const match = (txt) => !q || txt.toLowerCase().includes(q);
  return `
    <div class="content-col">
      <div class="top-header">
        <div class="page-title">Сервисы</div>
        <div class="header-right">
          <button class="pill-btn" onclick="showToast('Город: Екатеринбург')">Екатеринбург ▾</button>
          <button class="bell-btn" onclick="go('chats')">${BELL_SVG}</button>
        </div>
      </div>

      <div class="search-box">
        ${ico('search', 'sm')}
        <input id="svcSearchInput" placeholder="Поиск сервисов..." value="${state.serviceQuery}" oninput="setServiceQuery(this.value)" />
      </div>

      ${match('smile shop маркетплейс товары каталог restore street beat мир кубиков') ? `
      <div class="card card-zebra clickable" onclick="openMarketplaceCatalog('Все')">
        <div class="row-between">
          <div class="row-center">
            <img src="assets/kawaii_marketplace.png" class="kawaii-icon" style="width:42px;height:42px;" alt="" />
            <div>
              <div style="font-size:17px;font-weight:800;">Smile Shop</div>
              <div class="text-pink" style="font-size:12px;">Товары с кэшбэком и доставкой</div>
            </div>
          </div>
          <img src="assets/sticker_heart.jpg" class="sticker-img" style="width:44px;height:30px;" alt="" />
        </div>
        <div class="chips-row">
          <button class="chip active" onclick="event.stopPropagation();openMarketplaceCatalog('Все')">Каталог</button>
          <button class="chip" onclick="event.stopPropagation();openMarketplaceOrders()">Заказы</button>
        </div>
      </div>` : ''}

      <div class="section-sub">Город и передвижение</div>
      <div class="grid-2">
        ${match('мой город карты транспорт навигатор заправки') ? `
        <div class="card svc-card clickable" onclick="go('maps')">
          <div class="row-between">
            <img src="assets/kawaii_maps_transport.png" class="kawaii-icon" alt="" />
            <span class="tag-pill">Карта</span>
          </div>
          <div class="svc-card-title">Мой город</div>
          <div class="svc-card-desc">Навигатор, отслеживание транспорта в реальном времени, карта заправок</div>
        </div>` : ''}
        ${match('карета подана такси машина заказ') ? `
        <div class="card svc-card clickable" onclick="go('taxi')">
          <div class="row-between">
            <img src="assets/kawaii_taxi_new.jpg" class="kawaii-icon" alt="" />
            <span class="tag-pill">от 240 ₽</span>
          </div>
          <div class="svc-card-title">Карета (подана)</div>
          <div class="svc-card-desc">Быстрый и удобный заказ такси</div>
        </div>` : ''}
      </div>

      <div class="section-sub">Дом и услуги</div>
      <div class="grid-2">
        ${match('дом онлайн интернет провайдер тариф') ? `
        <div class="card svc-card clickable" onclick="go('internet')">
          <div class="row-between">
            <img src="assets/svc_internet.png" class="kawaii-icon" alt="" />
            <span class="tag-pill">ЛК</span>
          </div>
          <div class="svc-card-title">Дом онлайн</div>
          <div class="svc-card-desc">Личный кабинет, тариф, баланс и заявка на установку</div>
        </div>` : ''}
        ${match('ноготочки молоточки услуги мастера специалисты') ? `
        <div class="card svc-card clickable" onclick="go('profi')">
          <div class="row-between">
            <img src="assets/av_emo_bangs.png" class="kawaii-icon" alt="" />
            <span class="tag-pill">Заказы</span>
          </div>
          <div class="svc-card-title">Ноготочки – молоточки</div>
          <div class="svc-card-desc">Подбор проверенных специалистов и мастеров для любых задач</div>
        </div>` : ''}
      </div>

      <div class="section-sub">Здоровье и спорт</div>
      <div class="grid-2">
        ${match('здравница медицина клиники врачи больницы') ? `
        <div class="card svc-card clickable" onclick="go('medicine')">
          <div class="row-between">
            <img src="assets/kawaii_hospital.png" class="kawaii-icon" alt="" />
            <span class="tag-pill">ОМС/ЧК</span>
          </div>
          <div class="svc-card-title">Здравница</div>
          <div class="svc-card-desc">Онлайн-запись в частные и государственные больницы</div>
        </div>` : ''}
        ${match('гантелька фитнес абонемент спорт йога') ? `
        <div class="card svc-card clickable" onclick="go('fitness')">
          <div class="row-between">
            <img src="assets/kawaii_fitness_new.jpg" class="kawaii-icon" alt="" />
            <span class="tag-pill">${state.fitPoints} б.</span>
          </div>
          <div class="svc-card-title">Гантелька</div>
          <div class="svc-card-desc">Единый абонемент и запись в студии и спортзалы</div>
        </div>` : ''}
      </div>

      <div class="section-sub">Развитие и обучение</div>
      ${match('ботаник допобразование курсы обучение') ? `
      <div class="card clickable" style="flex-direction:row;align-items:center;" onclick="go('courses')">
        <img src="assets/kawaii_courses_new.jpg" class="kawaii-icon" style="width:44px;height:44px;" alt="" />
        <div style="flex:1;">
          <div style="font-size:15px;font-weight:700;">Ботаник</div>
          <div class="text-pink" style="font-size:12px;">Освоение новых профессий, онлайн-курсы и сертификаты</div>
        </div>
        <span class="text-pink" style="font-size:18px;">›</span>
      </div>` : ''}

      <div class="section-sub">Активные записи и заказы</div>
      <div class="card thread-list">
        ${state.mpOrders.filter(o => !o.delivered).map(ord => `
          <div class="thread-row" onclick="openMarketplaceOrders()">
            <img src="assets/kawaii_marketplace.png" class="kawaii-icon" style="width:38px;height:38px;" alt="" />
            <div style="flex:1;min-width:0;">
              <div style="font-size:13px;font-weight:600;">Заказ #${ord.id} · Smile Shop</div>
              <div class="text-pink" style="font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${ord.info}</div>
            </div>
            <button class="btn-danger btn-sm" onclick="event.stopPropagation();cancelMpOrder(${ord.id})">Отменить</button>
          </div>
        `).join('')}
        ${state.medBookings.map(b => `
          <div class="thread-row" onclick="go('medicine')">
            <img src="assets/kawaii_hospital.png" class="kawaii-icon" style="width:38px;height:38px;" alt="" />
            <div style="flex:1;min-width:0;">
              <div style="font-size:13px;font-weight:600;">${b.doc}</div>
              <div class="text-pink" style="font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${b.info}</div>
            </div>
            <button class="btn-danger btn-sm" onclick="event.stopPropagation();cancelMedBooking(${b.id})">Отменить</button>
          </div>
        `).join('')}
        ${state.fitBookings.map(b => `
          <div class="thread-row" onclick="state.fitView='bookings';go('fitness')">
            <img src="assets/kawaii_fitness_new.jpg" class="kawaii-icon" style="width:38px;height:38px;" alt="" />
            <div style="flex:1;min-width:0;">
              <div style="font-size:13px;font-weight:600;">${b.activity}</div>
              <div class="text-pink" style="font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${b.date}, ${b.time} · ${b.studio}</div>
            </div>
            <button class="btn-danger btn-sm" onclick="event.stopPropagation();cancelFitnessBooking(${b.id})">Отменить</button>
          </div>
        `).join('')}
        <div class="thread-row" onclick="go('internet')">
          <img src="assets/svc_internet.png" class="kawaii-icon" style="width:38px;height:38px;" alt="" />
          <div style="flex:1;min-width:0;">
            <div style="font-size:13px;font-weight:600;">Дом онлайн · Договор №4920184</div>
            <div class="text-pink" style="font-size:12px;">Баланс ${state.ispBalance} ₽ · оплата до 01.12</div>
          </div>
          <span class="text-muted" style="font-size:16px;">›</span>
        </div>
      </div>
    </div>
  `;
}

const TRANSPORT_FILTER_ITEMS = [
  ['mine', '★ Мой транспорт'],
  ['bus', 'Автобусы'],
  ['tram', 'Трамваи'],
  ['trolley', 'Троллейбусы'],
  ['metro', 'Метро'],
];

function renderMapsPanelBody(isWeb = false) {
  if (state.mapTab === 'nav') {
    const summary = state.navRouteBuilt ? getNavRouteSummary() : null;
    const stopPlaceholder = (idx, len) => {
      if (idx === 0) return 'Откуда (адрес или место)';
      if (idx === len - 1) return 'Куда едем?';
      return `Промежуточная точка ${idx + 1}`;
    };

    return `
      <div class="card" style="padding:${isWeb ? '11px 12px' : '9px 11px'};gap:8px;max-height:${isWeb ? '240px' : '165px'};overflow-y:auto;">
        ${state.navStops.map((val, i) => `
          ${i > 0 ? `<div style="height:1px;background:var(--border-dark);flex-shrink:0;"></div>` : ''}
          <div class="row-center" style="gap:8px;flex-shrink:0;">
            <span style="width:20px;height:20px;border-radius:50%;background:${i === 0 ? 'var(--hot-pink)' : 'var(--surface-alt)'};color:${i === 0 ? '#ffffff' : 'var(--white)'};border:1px solid var(--border-dark);display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:800;flex-shrink:0;">
              ${getNavStopLabel(i)}
            </span>
            <input
              id="navStopInput_${i}"
              style="background:transparent;border:none;outline:none;color:var(--white);font-size:${isWeb ? '13px' : '12px'};font-weight:600;width:100%;min-width:0;"
              placeholder="${stopPlaceholder(i, state.navStops.length)}"
              value="${(val || '').replace(/"/g, '&quot;')}"
              oninput="updateNavStop(${i}, this.value)"
              onkeydown="if(event.key==='Enter')buildNavRoute()"
            />
            ${state.navStops.length > 2 && i > 0 ? `
              <button type="button" class="pill-btn" style="padding:2px 7px;font-size:11px;flex-shrink:0;" onclick="removeNavStop(${i})" title="Удалить точку">✕</button>
            ` : ''}
          </div>
        `).join('')}
      </div>

      <div class="row-between" style="gap:6px;flex-wrap:wrap;">
        <div class="row-center" style="gap:6px;">
          <button type="button" class="btn-dark btn-sm" onclick="addNavStop()">+ Добавить точку</button>
          <button type="button" class="pill-btn" style="padding:5px 9px;font-size:12px;" onclick="reverseNavStops()" title="Поменять порядок точек">⇅</button>
        </div>
        <button type="button" class="btn-pink btn-sm" onclick="buildNavRoute()">Построить →</button>
      </div>

      ${summary ? `
        <div class="row-between" style="padding:7px 10px;border-radius:10px;background:var(--surface);border:1px solid var(--border-dark);gap:8px;">
          <div style="font-size:12px;font-weight:700;">
            ${summary.mins} мин · ${summary.km} км <span class="text-pink" style="font-weight:600;">(${summary.pts.length} т.)</span>
          </div>
          <button type="button" class="text-pink clickable" style="background:none;border:none;font-size:11px;font-weight:700;cursor:pointer;padding:0;" onclick="clearNavRoute()">Сбросить</button>
        </div>
      ` : ''}

      <div class="chips-row" id="mapsSheetChips" style="${isWeb ? 'flex-wrap:wrap;' : ''}">
        ${renderMapsSheetChips()}
      </div>
    `;
  }

  return `
    <div class="row-center" style="gap:8px;">
      <div class="search-box" style="flex:1;${isWeb ? '' : 'padding:9px 12px;'}">
        ${ico('search', 'sm')}
        <input placeholder="${state.mapTab === 'fuel' ? (isWeb ? 'Поиск АЗС рядом...' : 'Поиск АЗС...') : 'Поиск остановок и маршрутов'}" />
      </div>
      ${state.mapTab === 'transport' ? `
        <button class="icon-filter-btn ${state.transportFilters.length ? 'active' : ''}" id="mapFilterBtn" onclick="openTransportFilterModal()" title="Фильтр транспорта">
          ${ico('filter', 'sm')}
          ${state.transportFilters.length ? `<span class="icon-filter-badge">${state.transportFilters.length}</span>` : ''}
        </button>
      ` : `<button class="btn-dark" style="padding:${isWeb ? '10px 12px' : '9px 11px'};" onclick="showToast('Сохранённые места')" title="Закладки">${ico('heart', 'sm')}</button>`}
    </div>

    <div class="chips-row" id="mapsSheetChips" style="${isWeb ? 'flex-wrap:wrap;' : ''}">
      ${renderMapsSheetChips()}
    </div>
  `;
}

function renderMapsSheetChips() {
  if (state.mapTab === 'transport') {
    const allActive = state.transportFilters.length === 0;
    const activeLabels = TRANSPORT_FILTER_ITEMS
      .filter(([id]) => state.transportFilters.includes(id))
      .map(([, lbl]) => lbl);
    return `
      <button class="chip ${allActive ? 'active' : ''}" onclick="clearTransportFilters()">Показать всё</button>
      <button class="chip ${!allActive ? 'active' : ''}" onclick="openTransportFilterModal()">
        ⊟ Фильтр${activeLabels.length ? `: ${activeLabels.join(', ')}` : ' транспорта'}
      </button>
    `;
  }
  if (state.mapTab === 'fuel') {
    return `
      <button class="chip active" onclick="showToast('Показаны АЗС с АИ-95')">АИ-95</button>
      <button class="chip" onclick="showToast('Показаны АЗС с АИ-92')">АИ-92</button>
      <button class="chip" onclick="showToast('Показаны АЗС с ДТ')">Дизель</button>
      <button class="chip" onclick="showToast('Показаны электрозарядки')">Электро</button>
    `;
  }
  // Navigator mode — quick destination chips fill the next stop
  return `
    <button class="chip" onclick="pickNavPreset('Дом · ул. Ленина, 12')">Дом</button>
    <button class="chip" onclick="pickNavPreset('Работа · БЦ «Высоцкий»')">Работа</button>
    <button class="chip" onclick="pickNavPreset('ТРЦ «Гринвич»')">Гринвич</button>
    <button class="chip" onclick="pickNavPreset('Парк Маяковского')">Парк</button>
    <button class="chip" onclick="pickNavPreset('Ж/д вокзал')">Вокзал</button>
  `;
}

function renderMaps() {
  return `
    <div class="map-screen-wrap" style="display:flex;flex-direction:column;flex:1;min-height:100%;">
      <div class="map-viewport">
        <div id="leafletMap" class="leaflet-host"></div>

        <button class="map-float-btn" style="left:14px;top:12px;" onclick="goBack()">←</button>
        <button class="map-float-btn" style="right:14px;top:12px;" onclick="showToast('Слои: Карта + Пробки')">▤</button>
        <button class="map-float-btn" style="right:14px;top:58px;" onclick="showToast('Пробки: 4 балла')">◉</button>
        <button class="map-float-btn" style="right:14px;top:104px;" onclick="showToast('Погода: +1°, облачно')">1°</button>
        <button class="map-float-btn" style="right:14px;top:190px;" onclick="mapZoomIn()">+</button>
        <button class="map-float-btn" style="right:14px;top:234px;" onclick="mapZoomOut()">−</button>
        <button class="map-float-btn" style="right:14px;top:284px;" onclick="mapCenterUser()">➤</button>

        <button class="map-float-btn" style="left:14px;bottom:14px;border-radius:12px;" onclick="setMapTab('nav')" title="Навигатор и маршрут">⇄</button>
        <button class="map-float-btn" style="left:60px;bottom:14px;border-radius:12px;" onclick="setMapTab('nav');pickNavPreset('Дом · ул. Ленина, 12')" title="Маршрут домой">⌂</button>
      </div>

      <div class="map-sheet">
        <div class="sheet-handle"></div>
        <div id="mapsPanelBody" style="display:flex;flex-direction:column;gap:10px;">
          ${renderMapsPanelBody(false)}
        </div>

        <div class="card clickable" style="flex-direction:row;align-items:center;justify-content:space-between;padding:10px 12px;" onclick="go('taxi')">
          <div>
            <div style="font-size:13px;font-weight:700;">Карета (подана)</div>
            <div class="text-pink" style="font-size:11px;">Эконом · 4 мин · от 240 ₽</div>
          </div>
          <span class="btn-pink btn-sm">Вызвать →</span>
        </div>
      </div>
    </div>
  `;
}

const TAXI_OPTIONS = [
  { id: 'child', label: 'Детское кресло', extra: 100 },
  { id: 'pet', label: 'С питомцем', extra: 120 },
  { id: 'ac', label: 'Кондиционер', extra: 0 },
  { id: 'silent', label: 'Молчаливый водитель', extra: 0 },
  { id: 'luggage', label: 'Крупный багаж', extra: 80 },
  { id: 'non_smoking', label: 'Некурящий салон', extra: 0 },
];

function renderTaxi() {
  const isKb = document.body.dataset.theme === 'killbill';
  const tariffs = [
    { id: 'econ', name: 'Эконом', price: 240, eta: '4 мин', img: 'assets/car_econ.jpg' },
    { id: 'comf', name: isKb ? 'Pussy Wagon' : 'Бизнес', price: 340, eta: '3 мин', img: 'assets/car_comf.jpg', pinkTitle: isKb },
    { id: 'deliv', name: 'Доставка', price: 290, eta: '6 мин', img: 'assets/car_deliv.jpg' },
  ];
  const cur = tariffs.find(t => t.id === state.taxiTariff);
  const extraPrice = TAXI_OPTIONS
    .filter(o => state.taxiOptions.includes(o.id))
    .reduce((sum, o) => sum + o.extra, 0);
  const totalPrice = cur.price + extraPrice;
  const optCount = state.taxiOptions.length + (state.taxiComment.trim() ? 1 : 0);

  return `
    <div class="map-screen-wrap" style="display:flex;flex-direction:column;flex:1;min-height:100%;">
      <div class="map-viewport" style="min-height:210px;">
        <div id="taxiLeafletMap" class="leaflet-host"></div>
        <button class="map-float-btn" style="left:14px;top:12px;" onclick="goBack()">←</button>
        <div style="position:absolute;left:50%;top:64px;transform:translateX(-50%);background:var(--hot-pink);padding:6px 12px;border-radius:14px;font-size:11px;font-weight:700;white-space:nowrap;z-index:500;box-shadow:0 4px 16px rgba(255,20,147,0.6);">
          ${state.taxiOrdered ? '★ Водитель уже едет (3 мин)' : `Подача: ${cur.eta} · ул. Мира, 19`}
        </div>
      </div>

      <div class="map-sheet" style="flex:1;">
        <div class="card" style="padding:10px 12px;gap:8px;">
          <div class="row-center" style="font-size:13px;">
            <span style="width:12px;height:12px;border-radius:50%;background:var(--hot-pink);display:inline-block;"></span>
            <span>Откуда: ул. Мира, 19 (УрФУ)</span>
          </div>
          <div style="height:1px;background:var(--border-dark);"></div>
          <div class="row-center">
            <span style="width:12px;height:12px;border-radius:50%;background:var(--surface-alt);display:inline-block;"></span>
            <input style="background:transparent;border:none;outline:none;color:var(--white);font-size:13px;font-weight:600;width:100%;" placeholder="Куда поедем?" value="${state.taxiTo}" oninput="state.taxiTo=this.value" />
          </div>
        </div>

        <div class="grid-3">
          <button class="chip" onclick="setTaxiTo('Дом · 15 мин')">Дом · 15 мин</button>
          <button class="chip" onclick="setTaxiTo('Работа · 22 мин')">Работа · 22 мин</button>
          <button class="chip" onclick="setTaxiTo('Аэропорт')">Аэропорт</button>
        </div>

        <div class="section-sub">Выберите тариф</div>
        <div class="grid-3">
          ${tariffs.map(t => `
            <div class="tariff-card ${state.taxiTariff === t.id ? 'active' : ''}" onclick="setTaxiTariff('${t.id}')">
              <img src="${t.img}" class="tariff-car" alt="${t.name}" />
              <div style="font-size:12px;font-weight:800;${t.pinkTitle ? 'color:#ff1493;' : ''}">${t.name}</div>
              <div style="font-size:14px;font-weight:800;">${t.price} ₽</div>
              <div class="text-pink" style="font-size:10px;">${t.eta}</div>
            </div>
          `).join('')}
        </div>

        <div class="row-between" style="font-size:12px;">
          <span>Оплата: Карта •• 4821 ▾</span>
          <button class="text-pink clickable" style="background:none;border:none;font-size:12px;font-weight:700;cursor:pointer;padding:0;" onclick="toggleTaxiOptions()">
            Комментарий / опции${optCount ? ` (${optCount})` : ''} ${state.taxiOptionsOpen ? '▾' : '›'}
          </button>
        </div>
        ${state.taxiTariff === 'comf' ? `<div style="font-size:12px;text-align:left;margin-top:-4px;">я в бизнесе под macanа</div>` : ''}

        ${state.taxiOptionsOpen ? `
          <div class="filter-panel">
            <div class="section-sub" style="margin:0;">Комментарий водителю</div>
            <input id="taxiCommentInput" class="form-field" style="padding:8px 10px;font-size:12px;" placeholder="Подъезд, домофон, код шлагбаума..." value="${state.taxiComment}" oninput="state.taxiComment=this.value" />
            <div class="section-sub" style="margin:2px 0 0;">Пожелания к поездке</div>
            <div class="chips-row" style="flex-wrap:wrap;">
              ${TAXI_OPTIONS.map(o => `
                <button class="chip ${state.taxiOptions.includes(o.id) ? 'active' : ''}" onclick="toggleTaxiOption('${o.id}')">
                  ${o.label}${o.extra ? ` +${o.extra} ₽` : ''}
                </button>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <button class="btn-pink btn-full" onclick="orderTaxi(${totalPrice}, '${cur.name}')">
          ${state.taxiOrdered ? 'Отменить заказ' : `Карета (подана) · ${totalPrice} ₽`}
        </button>
      </div>
    </div>
  `;
}

const FITNESS_STUDIOS = [
  {
    id: 's1',
    name: 'Студия баланса «Воздух»',
    address: 'ул. Малышева, 51 · 0.6 км',
    rating: '4.9',
    cat: 'Йога',
    img: 'assets/fit_studio_1.jpg',
    desc: 'Светлые залы с панорамными окнами, живыми растениями, гамаками для аэройоги и бесплатным травяным чаем после практики.',
    amenities: ['Коврики и блоки', 'Душевые', 'Чайная зона'],
  },
  {
    id: 's2',
    name: 'Фитнес-клуб «Атлет»',
    address: 'ул. Ленина, 38А · 1.1 км',
    rating: '4.8',
    cat: 'Зал',
    img: 'assets/fit_studio_2.jpg',
    desc: 'Просторный тренажёрный зал с новым оборудованием Technogym, зоной свободных весов, функциональным залом и финской сауной.',
    amenities: ['Тренажёрный зал', 'Сауна', 'Полотенца'],
  },
  {
    id: 's3',
    name: 'Аква-центр «Волна»',
    address: 'ул. Мира, 29 · 1.4 км',
    rating: '4.9',
    cat: 'Бассейн',
    img: 'assets/fit_studio_3.jpg',
    desc: 'Чистый 25-метровый бассейн с озоновой очисткой воды, комфортной температурой 28°C, дорожками для спокойного и спортивного плавания.',
    amenities: ['Бассейн 25 м', 'Озоновая очистка', 'Хаммам'],
  },
  {
    id: 's4',
    name: 'Пилатес-лофт «Грань»',
    address: 'ул. Хохрякова, 10 · 0.9 км',
    rating: '5.0',
    cat: 'Пилатес',
    img: 'assets/fit_studio_4.jpg',
    desc: 'Камерная студия пилатеса на оригинальных реформерах Balanced Body. Мини-группы до 6 человек и персональное внимание к технике.',
    amenities: ['Реформеры', 'Мини-группы до 6 чел.', 'Уютная раздевалка'],
  },
  {
    id: 's5',
    name: 'Dance Lab «Neon»',
    address: 'ул. 8 Марта, 46 · 1.2 км',
    rating: '4.9',
    cat: 'Танцы',
    img: 'assets/fit_studio_5.jpg',
    desc: 'Танцевальное пространство с профессиональным звуком, зеркальными стенами и топовыми хореографами города.',
    amenities: ['Проф. звук', 'Видеосъёмка связок', 'Лаунж-зона'],
  },
];

const FITNESS_WORKOUTS = [
  {
    id: 'w1', studioId: 's1', title: 'Хатха-йога и растяжка', cat: 'Йога', timeOfDay: 'Вечер', level: 'Новичок',
    pts: 4, duration: '60 мин', coach: 'Анна Соловьёва', slots: ['18:00', '19:30'],
    reviews: [
      { author: 'Мария Т.', rating: 5, date: '21 ноя', text: 'Идеально снимает напряжение после рабочего дня! Анна очень мягко поправляет асаны.' },
      { author: 'Екатерина Л.', rating: 5, date: '14 ноя', text: 'Спокойная атмосфера, чистые коврики, после занятия угостили мятным чаем.' },
    ],
  },
  {
    id: 'w2', studioId: 's1', title: 'Аэройога в гамаках', cat: 'Йога', timeOfDay: 'Утро', level: 'Средний',
    pts: 5, duration: '55 мин', coach: 'Дарья Кравцова', slots: ['09:00', '11:00'],
    reviews: [
      { author: 'Алина В.', rating: 5, date: '19 ноя', text: 'Восторг! Первый раз пробовала перевороты в гамаке – совсем не страшно и спина сказала спасибо.' },
      { author: 'Ольга С.', rating: 5, date: '10 ноя', text: 'Очень заряжает на весь день, в зале много света и воздуха.' },
    ],
  },
  {
    id: 'w3', studioId: 's1', title: 'Вечерняя растяжка и дыхание', cat: 'Йога', timeOfDay: 'Вечер', level: 'Новичок',
    pts: 4, duration: '50 мин', coach: 'Анна Соловьёва', slots: ['20:30'],
    reviews: [
      { author: 'Софья Р.', rating: 5, date: '17 ноя', text: 'После этой тренировки засыпаю за 5 минут, супер мягкая растяжка.' },
    ],
  },
  {
    id: 'w4', studioId: 's2', title: 'Силовая тренировка + зал', cat: 'Зал', timeOfDay: 'День', level: 'Средний',
    pts: 5, duration: '75 мин', coach: 'Максим Орлов', slots: ['13:00', '16:30', '20:00'],
    reviews: [
      { author: 'Иван П.', rating: 5, date: '20 ноя', text: 'Отличный зал, тренажёры не заняты, тренер следит за техникой приседа и тяги.' },
      { author: 'Дмитрий К.', rating: 4, date: '11 ноя', text: 'Хорошая нагрузка и сауна после зала – класс, вечером бывает людно.' },
    ],
  },
  {
    id: 'w5', studioId: 's2', title: 'Функциональный кросс-тренинг', cat: 'Зал', timeOfDay: 'Вечер', level: 'Профи',
    pts: 6, duration: '60 мин', coach: 'Артём Волков', slots: ['18:30', '19:45'],
    reviews: [
      { author: 'Никита Б.', rating: 5, date: '22 ноя', text: 'Мощная круговая тренировка! Выходишь выжатый, но с кучей эндорфинов.' },
    ],
  },
  {
    id: 'w6', studioId: 's2', title: 'Здоровая спина и кор', cat: 'Зал', timeOfDay: 'Утро', level: 'Новичок',
    pts: 4, duration: '50 мин', coach: 'Елена Громова', slots: ['08:30', '10:00'],
    reviews: [
      { author: 'Татьяна М.', rating: 5, date: '16 ноя', text: 'После месяца таких занятий перестала болеть поясница от сидячей работы.' },
    ],
  },
  {
    id: 'w7', studioId: 's3', title: 'Свободное плавание 25м', cat: 'Бассейн', timeOfDay: 'Вечер', level: 'Новичок',
    pts: 6, duration: '60 мин', coach: 'Дежурный инструктор', slots: ['19:00', '21:00'],
    reviews: [
      { author: 'Алексей Н.', rating: 5, date: '21 ноя', text: 'Вода кристально чистая, без запаха хлорки, на дорожке максимум 2–3 человека.' },
      { author: 'Наталия', rating: 5, date: '17 ноя', text: 'Очень понравился хаммам после плавания и удобные шкафчики.' },
    ],
  },
  {
    id: 'w8', studioId: 's3', title: 'Аквааэробика', cat: 'Бассейн', timeOfDay: 'День', level: 'Новичок',
    pts: 5, duration: '45 мин', coach: 'Оксана Белова', slots: ['12:30', '15:00'],
    reviews: [
      { author: 'Светлана Д.', rating: 5, date: '15 ноя', text: 'Весёлая музыка, ноль нагрузки на суставы, а мышцы чувствуются отлично!' },
    ],
  },
  {
    id: 'w9', studioId: 's4', title: 'Утренний пилатес на реформере', cat: 'Пилатес', timeOfDay: 'Утро', level: 'Средний',
    pts: 5, duration: '55 мин', coach: 'Ксения Ли', slots: ['08:30', '10:00'],
    reviews: [
      { author: 'Полина Г.', rating: 5, date: '22 ноя', text: 'Лучший пилатес в городе! Группа всего 5 человек, Ксения уделяет внимание каждому.' },
      { author: 'Валерия Ч.', rating: 5, date: '13 ноя', text: 'Очень эстетичная студия и невероятное ощущение лёгкости в теле после реформера.' },
    ],
  },
  {
    id: 'w10', studioId: 's4', title: 'Барре и мобильность', cat: 'Пилатес', timeOfDay: 'День', level: 'Новичок',
    pts: 4, duration: '50 мин', coach: 'Ксения Ли', slots: ['13:00', '17:30'],
    reviews: [
      { author: 'Юлия К.', rating: 5, date: '18 ноя', text: 'Кажется, что движения простые, но ноги горят уже через 10 минут – обожаю!' },
    ],
  },
  {
    id: 'w11', studioId: 's5', title: 'High Heels & Hip-Hop', cat: 'Танцы', timeOfDay: 'Вечер', level: 'Профи',
    pts: 4, duration: '60 мин', coach: 'Лиза Мороз', slots: ['18:30', '20:30'],
    reviews: [
      { author: 'Кристина А.', rating: 5, date: '23 ноя', text: 'Огненная хореография и супер поддерживающая атмосфера, в конце сняли классное видео!' },
      { author: 'Диана Ф.', rating: 5, date: '12 ноя', text: 'Лиза объясняет каждую связку так, что получается даже у тех, кто давно не танцевал.' },
    ],
  },
  {
    id: 'w12', studioId: 's5', title: 'Contemporary & Jazz-Funk', cat: 'Танцы', timeOfDay: 'День', level: 'Средний',
    pts: 4, duration: '60 мин', coach: 'Тимур Сафин', slots: ['15:00', '17:00'],
    reviews: [
      { author: 'Арина Ш.', rating: 5, date: '19 ноя', text: 'Очень музыкальные связки, классный зал и отличный звук.' },
    ],
  },
];

function getFitStudioById(id) {
  return FITNESS_STUDIOS.find(s => s.id === id) || FITNESS_STUDIOS[0];
}

function getFitTotalFavCount() {
  return state.fitFavWorkouts.length + state.fitFavStudios.length;
}

function getWorkoutAvgRating(w) {
  if (!w.reviews || !w.reviews.length) return '5.0';
  return (w.reviews.reduce((s, r) => s + r.rating, 0) / w.reviews.length).toFixed(1);
}

function getFitnessWeekDays(offset) {
  const base = new Date(2026, 10, 23); // Пн, 23 ноября 2026
  base.setDate(base.getDate() + offset * 7);
  const wds = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
  const days = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    days.push({
      wd: wds[i],
      dd: d.getDate(),
      month: months[d.getMonth()],
      full: `${wds[i]}, ${d.getDate()} ${months[d.getMonth()]}`,
    });
  }
  const rangeLabel = `${days[0].dd} ${days[0].month} – ${days[6].dd} ${days[6].month}`;
  return { days, rangeLabel };
}

function renderFitnessWorkoutCard(w, selectedDateLabel, opts = {}) {
  const st = getFitStudioById(w.studioId);
  const isFav = state.fitFavWorkouts.includes(w.id);
  const pickedSlot = state.fitSelectedSlots[w.id] || w.slots[0];
  const avgRating = getWorkoutAvgRating(w);
  const revCount = (w.reviews || []).length;

  return `
    <div class="card">
      <div class="row-between" style="align-items:flex-start;gap:8px;">
        <div class="row-center" style="flex:1;min-width:0;align-items:flex-start;">
          <img src="${st.img}" class="emo-thumb ${opts.hideStudioLink ? '' : 'clickable'}" style="background:#fff;padding:3px;object-fit:contain;flex-shrink:0;" alt="${st.name}" ${opts.hideStudioLink ? '' : `onclick="openFitnessStudio('${st.id}')"`} />
          <div style="min-width:0;flex:1;">
            <div style="font-size:14px;font-weight:700;line-height:1.25;">${w.title}</div>
            ${opts.hideStudioLink ? '' : `
              <button class="text-pink clickable" style="background:none;border:none;padding:2px 0 0;font-size:12px;font-weight:700;cursor:pointer;text-align:left;display:block;" onclick="openFitnessStudio('${st.id}')">
                ${st.name} ›
              </button>
            `}
            <div class="text-muted" style="font-size:11px;margin-top:2px;">${w.cat} · ${w.duration} · ${w.level} · ${w.coach}</div>
            <div class="row-center" style="gap:10px;margin-top:4px;flex-wrap:wrap;">
              <span style="font-size:12px;font-weight:700;">${w.pts} балла</span>
              <button class="text-pink clickable" style="background:none;border:none;padding:0;font-size:11px;font-weight:700;cursor:pointer;" onclick="openWorkoutReviewsModal('${w.id}')">
                ★ ${avgRating} · Отзывы (${revCount}) ›
              </button>
            </div>
          </div>
        </div>
        <button class="studio-fav-btn ${isFav ? 'active' : ''}" onclick="toggleFitWorkoutFav('${w.id}')" title="${isFav ? 'Убрать тренировку из избранного' : 'Добавить тренировку в избранное'}">
          ${isFav ? '♥' : '♡'}
        </button>
      </div>
      <div class="row-between" style="gap:8px;">
        <div class="row-center" style="gap:6px;flex-wrap:wrap;">
          ${w.slots.map(sl => `
            <button class="chip ${pickedSlot === sl ? 'active' : ''}" onclick="selectFitSlot('${w.id}', '${sl}')">${sl}</button>
          `).join('')}
        </div>
        <button class="btn-pink btn-sm" onclick="bookFitness('${w.id}', '${selectedDateLabel}')">Записаться</button>
      </div>
    </div>
  `;
}

function renderFitnessStudioSummaryCard(st) {
  const isFav = state.fitFavStudios.includes(st.id);
  const workoutCount = FITNESS_WORKOUTS.filter(w => w.studioId === st.id).length;
  return `
    <div class="card clickable" onclick="openFitnessStudio('${st.id}')">
      <div class="row-between" style="align-items:flex-start;gap:10px;">
        <div class="row-center" style="flex:1;min-width:0;">
          <img src="${st.img}" class="emo-thumb" style="background:#fff;padding:3px;object-fit:contain;flex-shrink:0;" alt="${st.name}" />
          <div style="min-width:0;">
            <div style="font-size:14px;font-weight:700;">${st.name}</div>
            <div class="text-pink" style="font-size:11px;margin-top:2px;">${st.address} · ★ ${st.rating}</div>
            <div class="text-muted" style="font-size:11px;margin-top:2px;">${st.cat} · тренировок: ${workoutCount}</div>
          </div>
        </div>
        <button class="studio-fav-btn ${isFav ? 'active' : ''}" onclick="event.stopPropagation();toggleFitStudioFav('${st.id}')" title="${isFav ? 'Убрать студию из избранного' : 'Добавить студию в избранное'}">
          ${isFav ? '♥' : '♡'}
        </button>
      </div>
      <div class="row-between" style="margin-top:2px;">
        <div class="chips-row" style="flex-wrap:wrap;gap:4px;">
          ${st.amenities.slice(0, 2).map(a => `<span class="tag-pill" style="font-size:10px;padding:2px 7px;">${a}</span>`).join('')}
        </div>
        <span class="text-pink" style="font-size:12px;font-weight:700;">Все тренировки ›</span>
      </div>
    </div>
  `;
}

function renderFitnessStudioPage(st, selectedDateLabel) {
  const isFav = state.fitFavStudios.includes(st.id);
  const workouts = FITNESS_WORKOUTS.filter(w => w.studioId === st.id);
  const totalReviews = workouts.reduce((s, w) => s + (w.reviews ? w.reviews.length : 0), 0);

  return `
    <div class="row-between" style="gap:8px;flex-wrap:wrap;">
      <button class="pill-btn" onclick="closeFitnessStudio()">← Назад</button>
      <span class="tag-pill">${state.fitPoints} балла</span>
    </div>

    <div class="card card-hero" style="gap:12px;">
      <div class="row-between" style="align-items:flex-start;gap:12px;">
        <div class="row-center" style="gap:12px;min-width:0;flex:1;">
          <img src="${st.img}" class="emo-thumb" style="width:56px;height:56px;background:#fff;padding:4px;object-fit:contain;flex-shrink:0;" alt="${st.name}" />
          <div style="min-width:0;">
            <div style="font-size:16px;font-weight:800;line-height:1.2;">${st.name}</div>
            <div class="text-pink" style="font-size:12px;margin-top:2px;">${st.address}</div>
            <div style="font-size:11px;font-weight:700;margin-top:3px;">★ ${st.rating} · ${workouts.length} тренировок · ${totalReviews} отзывов</div>
          </div>
        </div>
        <button class="studio-fav-btn ${isFav ? 'active' : ''}" onclick="toggleFitStudioFav('${st.id}')" title="${isFav ? 'Убрать студию из избранного' : 'Добавить студию в избранное'}">
          ${isFav ? '♥' : '♡'}
        </button>
      </div>
      <div style="font-size:12px;line-height:1.45;">${st.desc}</div>
      <div class="row-between" style="gap:8px;flex-wrap:wrap;">
        <div class="chips-row" style="flex-wrap:wrap;gap:6px;">
          ${st.amenities.map(a => `<span class="tag-pill">${a}</span>`).join('')}
        </div>
        <button class="${isFav ? 'btn-dark' : 'btn-pink'} btn-sm" onclick="toggleFitStudioFav('${st.id}')">
          ${isFav ? '♥ Студия в избранном' : '♡ Добавить студию в избранное'}
        </button>
      </div>
    </div>

    <div class="section-heading" style="font-size:15px;">Все тренировки студии (${workouts.length})</div>
    <div class="text-pink" style="font-size:12px;margin-top:-4px;">Расписание на ${selectedDateLabel} – нажмите ♡, чтобы сохранить конкретную тренировку</div>
    <div class="web-cards-grid">
      ${workouts.map(w => renderFitnessWorkoutCard(w, selectedDateLabel, { hideStudioLink: true })).join('')}
    </div>
  `;
}

function renderFitness() {
  const { days, rangeLabel } = getFitnessWeekDays(state.fitWeekOffset);
  const selectedDayObj = days[state.fitDay] || days[0];
  const cats = ['Все', 'Йога', 'Бассейн', 'Зал', 'Пилатес', 'Танцы'];
  const times = ['Любое', 'Утро', 'День', 'Вечер'];
  const levels = ['Любой', 'Новичок', 'Средний', 'Профи'];
  const activeFilterCount =
    (state.fitCat !== 'Все' ? 1 : 0) +
    (state.fitTimeFilter !== 'Любое' ? 1 : 0) +
    (state.fitLevelFilter !== 'Любой' ? 1 : 0) +
    (state.fitMaxPts > 0 ? 1 : 0) +
    (state.fitOnlyFavs ? 1 : 0);

  const q = state.fitQuery.toLowerCase();
  const filteredWorkouts = FITNESS_WORKOUTS.filter(w => {
    const st = getFitStudioById(w.studioId);
    if (state.fitCat !== 'Все' && w.cat !== state.fitCat) return false;
    if (state.fitTimeFilter !== 'Любое' && w.timeOfDay !== state.fitTimeFilter) return false;
    if (state.fitLevelFilter !== 'Любой' && w.level !== state.fitLevelFilter) return false;
    if (state.fitMaxPts > 0 && w.pts > state.fitMaxPts) return false;
    if (state.fitOnlyFavs && !state.fitFavWorkouts.includes(w.id) && !state.fitFavStudios.includes(w.studioId)) return false;
    if (q && !w.title.toLowerCase().includes(q) && !st.name.toLowerCase().includes(q) && !w.cat.toLowerCase().includes(q) && !w.coach.toLowerCase().includes(q)) return false;
    return true;
  });

  const selectedStudio = state.fitSelectedStudioId ? FITNESS_STUDIOS.find(s => s.id === state.fitSelectedStudioId) : null;
  const totalFavs = getFitTotalFavCount();

  let body = '';
  if (selectedStudio) {
    body = renderFitnessStudioPage(selectedStudio, selectedDayObj.full);
  } else if (state.fitView === 'bookings') {
    body = `
      <div class="row-between">
        <div class="section-heading">Мои записи (${state.fitBookings.length})</div>
        <span class="tag-pill">${state.fitPoints} балла</span>
      </div>
      ${state.fitBookings.length === 0 ? `
        <div class="card text-pink">У вас пока нет активных записей. Выберите занятие в расписании!</div>
        <button class="btn-pink btn-full" onclick="setFitView('schedule')">Перейти к расписанию</button>
      ` : state.fitBookings.map(b => `
        <div class="card">
          <div class="row-between">
            <span class="tag-pill">${b.date} · ${b.time}</span>
            <span class="text-pink" style="font-size:12px;font-weight:700;">${b.pts} б.</span>
          </div>
          <div style="font-size:14px;font-weight:700;">${b.activity}</div>
          <button class="text-pink clickable" style="background:none;border:none;padding:0;font-size:12px;font-weight:600;cursor:pointer;text-align:left;" onclick="${b.studioId ? `openFitnessStudio('${b.studioId}')` : ''}">${b.studio}${b.studioId ? ' ›' : ''}</button>
          <div class="row-between" style="margin-top:4px;">
            <span class="text-muted" style="font-size:11px;">Бесплатная отмена за 2 ч</span>
            <button class="btn-danger btn-sm" onclick="cancelFitnessBooking(${b.id})">Отменить запись</button>
          </div>
        </div>
      `).join('')}

      <div class="section-sub" style="margin-top:6px;">Прошедшие тренировки (${state.fitPastBookings.length})</div>
      ${state.fitPastBookings.map(p => `
        <div class="card">
          <div class="row-between">
            <span class="text-muted" style="font-size:11px;font-weight:600;">${p.date} · ${p.time}</span>
            <span class="tag-pill">✓ Посещено</span>
          </div>
          <div style="font-size:14px;font-weight:700;">${p.activity}</div>
          <button class="text-pink clickable" style="background:none;border:none;padding:0;font-size:12px;font-weight:600;cursor:pointer;text-align:left;" onclick="openFitnessStudio('${p.studioId}')">${p.studio} ›</button>
          ${p.rating > 0 ? `
            <div style="background:var(--surface);border:1px solid var(--border-dark);border-radius:10px;padding:8px 10px;font-size:12px;">
              <div style="color:var(--hot-pink);font-weight:700;margin-bottom:2px;">${'★'.repeat(p.rating)}${'☆'.repeat(5 - p.rating)} · Ваш отзыв</div>
              <div class="text-pink">${p.review}</div>
            </div>
          ` : ''}
          <div class="row-between" style="margin-top:2px;gap:6px;">
            <span class="text-muted" style="font-size:11px;">Списано ${p.pts} б.</span>
            <div class="row-center" style="gap:6px;">
              ${p.rating === 0 ? `<button class="btn-pink btn-sm" onclick="openPastWorkoutReviewModal(${p.id})">★ Оставить отзыв</button>` : ''}
              <button class="btn-dark btn-sm" onclick="bookFitness('${p.workoutId || 'w1'}', '${selectedDayObj.full}')">Повторить ↻</button>
            </div>
          </div>
        </div>
      `).join('')}
    `;
  } else if (state.fitView === 'favorites') {
    const favWorkoutsList = FITNESS_WORKOUTS.filter(w => state.fitFavWorkouts.includes(w.id));
    const favStudiosList = FITNESS_STUDIOS.filter(s => state.fitFavStudios.includes(s.id));
    body = `
      <div class="row-between">
        <div class="section-heading">Избранное (${totalFavs})</div>
        <span class="tag-pill">${state.fitPoints} балла</span>
      </div>

      <div class="segmented">
        <button class="seg-btn ${state.fitFavTab === 'workouts' ? 'active' : ''}" onclick="setFitFavTab('workouts')">Тренировки (${favWorkoutsList.length})</button>
        <button class="seg-btn ${state.fitFavTab === 'studios' ? 'active' : ''}" onclick="setFitFavTab('studios')">Студии (${favStudiosList.length})</button>
      </div>

      ${state.fitFavTab === 'workouts' ? `
        <div class="text-pink" style="font-size:12px;">Сохранённые тренировки на ${selectedDayObj.full} – нажмите ♡ на любой тренировке в расписании</div>
        ${favWorkoutsList.length === 0 ? `
          <div class="card text-pink">В избранных тренировках пока пусто – нажмите ♡ на карточке любой тренировки.</div>
          <button class="btn-pink btn-full" onclick="setFitView('schedule')">Перейти к расписанию</button>
        ` : `<div class="web-cards-grid">${favWorkoutsList.map(w => renderFitnessWorkoutCard(w, selectedDayObj.full)).join('')}</div>`}
      ` : `
        <div class="text-pink" style="font-size:12px;">Чтобы добавить студию в избранное, перейдите на её страницу из любой тренировки</div>
        ${favStudiosList.length === 0 ? `
          <div class="card text-pink">В избранных студиях пока пусто – откройте страницу любой студии и нажмите ♡.</div>
          <button class="btn-pink btn-full" onclick="setFitView('schedule')">Смотреть расписание</button>
        ` : `<div class="web-cards-grid">${favStudiosList.map(st => renderFitnessStudioSummaryCard(st)).join('')}</div>`}
      `}
    `;
  } else {
    body = `
      <div class="row-between">
        <span class="text-pink" style="font-size:12px;font-weight:600;">Абонемент активен</span>
        <span class="tag-pill">${state.fitPoints} балла</span>
      </div>

      <div class="row-center" style="gap:8px;">
        <div class="search-box" style="flex:1;">
          ${ico('search', 'sm')}
          <input id="fitSearchInput" placeholder="Поиск занятий, тренера или студии..." value="${state.fitQuery}" oninput="setFitQuery(this.value)" />
        </div>
        <button class="icon-filter-btn ${state.fitFiltersOpen || activeFilterCount ? 'active' : ''}" onclick="toggleFitFilters()" title="Расширенный фильтр">
          ${ico('filter', 'sm')}
          ${activeFilterCount ? `<span class="icon-filter-badge">${activeFilterCount}</span>` : ''}
        </button>
      </div>

      ${state.fitFiltersOpen ? `
        <div class="filter-panel">
          <div class="row-between">
            <span style="font-size:13px;font-weight:700;">Расширенный фильтр</span>
            <button class="btn-dark btn-sm" onclick="resetFitFilters()">Сбросить</button>
          </div>
          <div class="section-sub" style="margin:0;">Направление</div>
          <div class="chips-row" style="flex-wrap:wrap;">
            ${cats.map(c => `<button class="chip ${state.fitCat === c ? 'active' : ''}" onclick="setFitCat('${c}')">${c}</button>`).join('')}
          </div>
          <div class="section-sub" style="margin:0;">Время суток</div>
          <div class="chips-row" style="flex-wrap:wrap;">
            ${times.map(t => `<button class="chip ${state.fitTimeFilter === t ? 'active' : ''}" onclick="setFitTimeFilter('${t}')">${t}</button>`).join('')}
          </div>
          <div class="section-sub" style="margin:0;">Уровень подготовки</div>
          <div class="chips-row" style="flex-wrap:wrap;">
            ${levels.map(l => `<button class="chip ${state.fitLevelFilter === l ? 'active' : ''}" onclick="setFitLevelFilter('${l}')">${l}</button>`).join('')}
          </div>
          <div class="section-sub" style="margin:0;">Стоимость в баллах</div>
          <div class="chips-row">
            ${[[0,'Любые'],[4,'до 4 б.'],[5,'до 5 б.'],[6,'до 6 б.']].map(([v, lbl]) => `
              <button class="chip ${state.fitMaxPts === v ? 'active' : ''}" onclick="setFitMaxPts(${v})">${lbl}</button>
            `).join('')}
          </div>
          <div class="check-row ${state.fitOnlyFavs ? 'active' : ''}" onclick="toggleFitOnlyFavs()">
            <span>♥ Только из избранного</span>
            <span class="check-box">${state.fitOnlyFavs ? '✓' : ''}</span>
          </div>
        </div>
      ` : ''}

      <div class="week-bar">
        <button class="week-nav-btn" onclick="shiftFitWeek(-1)" title="Предыдущая неделя">←</button>
        <span style="font-size:12px;font-weight:700;color:var(--baby-pink);">${rangeLabel}</span>
        <button class="week-nav-btn" onclick="shiftFitWeek(1)" title="Следующая неделя">→</button>
      </div>

      <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:4px;">
        ${days.map((d, i) => `
          <button class="day-pill ${state.fitDay === i ? 'active' : ''}" style="padding:6px 2px;" onclick="setFitDay(${i})">
            <span class="day-wd" style="font-size:10px;">${d.wd}</span>
            <span class="day-num" style="font-size:12px;">${d.dd}</span>
          </button>
        `).join('')}
      </div>

      <div class="chips-row">
        ${cats.map(c => `<button class="chip ${state.fitCat === c ? 'active' : ''}" onclick="setFitCat('${c}')">${c}</button>`).join('')}
      </div>

      ${filteredWorkouts.length === 0 ? `
        <div class="card text-pink">По выбранным фильтрам занятий не найдено. Попробуйте сбросить фильтр.</div>
      ` : `<div class="web-cards-grid">${filteredWorkouts.map(w => renderFitnessWorkoutCard(w, selectedDayObj.full)).join('')}</div>`}
    `;
  }

  return `
    <div class="nav-header">
      <div class="nav-left">
        <button class="back-btn" onclick="${selectedStudio ? 'closeFitnessStudio()' : (state.fitView !== 'schedule' ? "setFitView('schedule')" : 'goBack()')}">←</button>
        <span class="nav-title">${selectedStudio ? selectedStudio.name : 'Гантелька'}</span>
      </div>
      <div class="nav-actions">
        <button class="pill-btn" style="${!selectedStudio && state.fitView === 'favorites' ? 'background:var(--hot-pink);color:#fff;' : ''}" onclick="setFitView(state.fitView === 'favorites' && !state.fitSelectedStudioId ? 'schedule' : 'favorites')" title="Избранное">
          ♥ ${totalFavs}
        </button>
        <button class="pill-btn" style="${!selectedStudio && state.fitView === 'bookings' ? 'background:var(--hot-pink);color:#fff;' : ''}" onclick="setFitView(state.fitView === 'bookings' && !state.fitSelectedStudioId ? 'schedule' : 'bookings')">
          Записи (${state.fitBookings.length})
        </button>
      </div>
    </div>
    <div class="content-col">${body}</div>
  `;
}

function renderInternet() {
  const statusMap = {
    active: '● Активен',
    paused: '⏸ Приостановлен (30 дн.)',
    cancelled: '✕ Заявка на отключение',
  };
  return `
    <div class="nav-header">
      <div class="nav-left">
        <button class="back-btn" onclick="goBack()">←</button>
        <span class="nav-title">Дом онлайн</span>
      </div>
      <span class="pill-btn">Договор</span>
    </div>
    <div class="content-col">
      <div class="segmented">
        <button class="seg-btn ${state.ispTab === 'lk' ? 'active' : ''}" onclick="setIspTab('lk')">Личный кабинет</button>
        <button class="seg-btn ${state.ispTab === 'new' ? 'active' : ''}" onclick="setIspTab('new')">Подключить адрес</button>
      </div>

      ${state.ispTab === 'lk' ? `
      <div class="card">
        <div class="row-between">
          <span class="text-pink" style="font-size:12px;font-weight:600;">Договор № 4920184</span>
          <span class="tag-pill">${statusMap[state.ispStatus]}</span>
        </div>
        <div class="text-pink" style="font-size:13px;">ул. Ленина, д. 12, кв. 45</div>
        <div class="row-between">
          <div>
            <div style="font-size:24px;font-weight:800;">${state.ispBalance},00 ₽</div>
            <div class="text-pink" style="font-size:11px;">Списание 1 декабря · 650 ₽</div>
          </div>
          <button class="btn-pink" onclick="topUpIsp()">Пополнить</button>
        </div>
      </div>

      <div class="card">
        <div class="row-between">
          <span class="text-pink" style="font-size:12px;font-weight:600;">Ваш тариф</span>
          <span style="font-size:12px;font-weight:700;">Сменить ›</span>
        </div>
        <div style="font-size:16px;font-weight:700;">Домашний 500 Мбит/с + ТВ</div>
        <div class="chips-row">
          <span class="chip">500 Мбит/с</span>
          <span class="chip">180 каналов</span>
          <span class="chip">Wi-Fi роутер</span>
        </div>
      </div>

      <div class="grid-2">
        <div class="card clickable" onclick="setIspTab('new')">
          <div class="tile-icon-badge">${ico('plus')}</div>
          <div style="font-size:13px;font-weight:700;">Заказать установку</div>
        </div>
        <div class="card clickable" onclick="showToast('Сеть стабильна: 492 Мбит/с, пинг 4 мс ★')">
          <div class="tile-icon-badge">${ico('bolt')}</div>
          <div style="font-size:13px;font-weight:700;">Диагностика сети</div>
        </div>
        <div class="card clickable" onclick="showToast('Обещанный платёж на 7 дней доступен')">
          <div class="tile-icon-badge">${ico('coin')}</div>
          <div style="font-size:13px;font-weight:700;">Обещанный платёж</div>
        </div>
        <div class="card clickable" onclick="openIspSupportModal()">
          <div class="tile-icon-badge">${ico('support')}</div>
          <div style="font-size:13px;font-weight:700;">Поддержка</div>
        </div>
      </div>

      <div class="card card-hero">
        <div style="font-size:14px;font-weight:700;">Подключить новый адрес или роутер</div>
        <div class="text-pink" style="font-size:12px;">Проверим доступность дома и назначим удобное время визита инженера</div>
        <button class="btn-pink btn-full" onclick="setIspTab('new')">Оставить заявку на установку</button>
      </div>

      <button class="btn-danger btn-full" onclick="openCancelIspModal()">
        ✕ Отказаться от услуг / Расторгнуть договор
      </button>
      ` : `
      <div class="card">
        <div class="section-heading">Заявка на подключение</div>
        <div class="search-box"><input placeholder="Город, улица, дом и квартира" /></div>
        <div class="search-box"><input placeholder="Контактный телефон" value="+7 (999) 123-45-67" /></div>
        <div class="chips-row">
          <span class="chip active">500 Мбит/с · 650 ₽</span>
          <span class="chip">1 Гбит/с · 950 ₽</span>
        </div>
        <button class="btn-pink btn-full" onclick="showToast('Заявка на подключение принята! ★');setIspTab('lk')">Отправить заявку</button>
      </div>
      `}
    </div>
  `;
}

function openCreateProfiOrderModal(preCat = 'Ремонт') {
  openModal(`
    <div class="sheet-handle"></div>
    <div class="row-between">
      <div class="section-heading">Новая заявка на услугу</div>
      <button class="btn-dark btn-sm" onclick="closeModal()">✕</button>
    </div>
    <select id="profiCat" class="form-field">
      ${['Ремонт', 'Уборка', 'Репетиторы', 'Электрик', 'Красота', 'Авто'].map(c =>
        `<option value="${c}" ${c === preCat ? 'selected' : ''}>${c}</option>`
      ).join('')}
    </select>
    <input id="profiTitle" class="form-field" placeholder="Что нужно сделать? (например, собрать шкаф)" />
    <textarea id="profiDesc" class="form-field" rows="3" placeholder="Опишите задачу подробнее..."></textarea>
    <div class="grid-2">
      <input id="profiBudget" type="number" class="form-field" placeholder="Бюджет, ₽" value="2000" />
      <input id="profiDate" class="form-field" placeholder="Когда?" value="Завтра, 18:00" />
    </div>
    <input id="profiAddr" class="form-field" placeholder="Адрес" value="ул. Ленина, д. 12" />
    <button class="btn-pink btn-full" onclick="submitProfiOrder()">Опубликовать заявку →</button>
  `);
}

window.submitProfiOrder = () => {
  const category = document.getElementById('profiCat').value;
  const title = document.getElementById('profiTitle').value.trim() || `Услуга: ${category}`;
  const budget = Math.max(300, parseInt(document.getElementById('profiBudget').value, 10) || 1500);
  const date = document.getElementById('profiDate').value.trim() || 'По договорённости';
  const address = document.getElementById('profiAddr').value.trim() || 'Екатеринбург';

  state.profiOrders.unshift({
    id: Date.now(),
    category,
    title,
    budget,
    date,
    address,
    status: 'Опубликована · ждём отклики',
  });
  state.profiTab = 'orders';
  closeModal();
  showToast('Заявка опубликована! Мастера скоро откликнутся ★');
  render();
};

window.cancelProfiOrder = (id) => {
  state.profiOrders = state.profiOrders.filter(o => o.id !== id);
  showToast('Заявка удалена');
  render();
};

window.setProfiTab = (t) => { state.profiTab = t; render(); };

const PROFI_ALL_CATEGORIES = [
  'Все', 'Ремонт', 'Уборка', 'Репетиторы', 'Электрик', 'Красота', 'Авто',
  'Сантехник', 'Сборка мебели', 'Переезд и грузчики', 'Компьютерная помощь',
  'Фото и видео', 'Ветеринар и груминг', 'Юрист и бухгалтер',
  'Дизайн интерьера', 'Праздники и ведущие', 'Няня и сиделка', 'Спорт и тренеры',
];

const PROFI_SPECIALISTS = [
  {
    id: 'p1', cat: 'Ремонт', tags: ['Ремонт', 'Сантехник', 'Сборка мебели'], name: 'Алексей Смирнов', role: 'Мастер на час · Сантехник · Сборка мебели', rating: '4.9', reviews: 112, price: 'от 1 500 ₽', img: 'assets/profi_av_01.jpg', greeting: 'Здравствуйте! Подскажите, какие работы планируются?',
    reviewList: [
      { author: 'Анна К.', rating: 5, date: '21 ноя', service: 'Сборка мебели', text: 'Собрал шкаф-купе и повесил полки за два часа, приехал со всем инструментом и убрал за собой упаковку.' },
      { author: 'Денис Р.', rating: 5, date: '15 ноя', service: 'Сантехник', text: 'Быстро заменил смеситель на кухне и проверил сифон – ничего не подтекает, цена как договаривались.' },
      { author: 'Ольга М.', rating: 4, date: '7 ноя', service: 'Ремонт', text: 'Аккуратная работа, чуть задержался на 15 минут из-за пробок, но заранее предупредил.' },
    ],
  },
  {
    id: 'p2', cat: 'Электрик', tags: ['Электрик', 'Ремонт'], name: 'Дмитрий Волков', role: 'Электрик · Замена проводки и розеток', rating: '4.9', reviews: 87, price: 'от 1 200 ₽', img: 'assets/profi_av_03.jpg', greeting: 'Добрый день! Выезжаю со своим инструментом сегодня.',
    reviewList: [
      { author: 'Сергей П.', rating: 5, date: '22 ноя', service: 'Электрик', text: 'Нашёл обрыв в щитке за 10 минут, заменил автомат и подписал все группы. Очень грамотный специалист.' },
      { author: 'Марина Л.', rating: 5, date: '12 ноя', service: 'Электрик', text: 'Перенёс три розетки и подключил варочную панель – всё чисто, без пыли и лишних доплат.' },
    ],
  },
  {
    id: 'p3', cat: 'Уборка', tags: ['Уборка', 'Няня и сиделка'], name: 'Елена Морозова', role: 'Клининг, генеральная уборка и помощь по дому', rating: '5.0', reviews: 95, price: 'от 2 400 ₽', img: 'assets/profi_av_02.jpg', greeting: 'Здравствуйте! Привожу гипоаллергенные эко-средства.',
    reviewList: [
      { author: 'Наталия', rating: 5, date: '2 ноя', service: 'Уборка', text: 'Всё блестит, приехала вовремя и привезла свои эко-средства! Духовка и окна как новые.' },
      { author: 'Ирина В.', rating: 5, date: '18 ноя', service: 'Уборка', text: 'Заказываю поддерживающую уборку уже третий раз – очень бережно относится к вещам и технике.' },
    ],
  },
  {
    id: 'p4', cat: 'Репетиторы', tags: ['Репетиторы', 'Няня и сиделка'], name: 'Марина Козлова', role: 'Репетитор по английскому (B1–C1)', rating: '5.0', reviews: 64, price: '1 800 ₽ / час', img: 'assets/profi_av_08.jpg', greeting: 'Привет! Готова провести пробное занятие в удобное время.',
    reviewList: [
      { author: 'Кирилл С.', rating: 5, date: '20 ноя', service: 'Английский B2', text: 'За 2 месяца подготовились к собеседованию на английском, пропал страх говорить. Рекомендую!' },
      { author: 'Татьяна Б.', rating: 5, date: '9 ноя', service: 'Репетиторы', text: 'Очень живые уроки без скучной зубрёжки, всегда даёт понятные конспекты после занятия.' },
    ],
  },
  {
    id: 'p5', cat: 'Красота', tags: ['Красота', 'Праздники и ведущие'], name: 'Алина Соколова', role: 'Стилист-колорист · Макияж и укладки', rating: '4.9', reviews: 141, price: 'от 2 200 ₽', img: 'assets/profi_av_05.jpg', greeting: 'Привет! Делаю яркое окрашивание и макияж с выездом ★',
    reviewList: [
      { author: 'Дарья Н.', rating: 5, date: '23 ноя', service: 'Окрашивание', text: 'Сделала идеальное яркое окрашивание без вреда для волос, цвет держится супер долго!' },
      { author: 'Кристина Е.', rating: 5, date: '14 ноя', service: 'Макияж и укладка', text: 'Собирала меня на фотосессию – макияж продержался до самой ночи, все спрашивали контакты мастера.' },
    ],
  },
  {
    id: 'p6', cat: 'Авто', tags: ['Авто', 'Переезд и грузчики'], name: 'Игорь Кравцов', role: 'Выездная диагностика авто · Переезды', rating: '4.8', reviews: 53, price: 'от 1 900 ₽', img: 'assets/profi_av_04.jpg', greeting: 'Добрый день! Подскажите марку авто или маршрут переезда.',
    reviewList: [
      { author: 'Павел Д.', rating: 5, date: '19 ноя', service: 'Диагностика авто', text: 'Проверил машину перед покупкой с толщиномером и сканером, нашёл скрытый окрас и сэкономил мне 90 тыс.' },
      { author: 'Максим Г.', rating: 5, date: '8 ноя', service: 'Переезд', text: 'Перевезли мебель аккуратно, ничего не поцарапали, управились быстрее заявленного времени.' },
    ],
  },
  {
    id: 'p7', cat: 'Компьютерная помощь', tags: ['Компьютерная помощь', 'Фото и видео'], name: 'Артём Белов', role: 'Ремонт ПК и Mac · Настройка Wi-Fi · Монтаж видео', rating: '4.9', reviews: 78, price: 'от 1 400 ₽', img: 'assets/profi_av_07.jpg', greeting: 'Привет! Помогу с ноутбуком, сетью или монтажом.',
    reviewList: [
      { author: 'Егор Т.', rating: 5, date: '20 ноя', service: 'Ремонт MacBook', text: 'Почистил ноутбук, поменял термопасту и настроил роутер – перестал шуметь и греться.' },
      { author: 'Алиса Ч.', rating: 5, date: '11 ноя', service: 'Монтаж видео', text: 'Сделал классный ролик за один вечер, все правки учёл с первого раза.' },
    ],
  },
  {
    id: 'p8', cat: 'Ветеринар и груминг', tags: ['Ветеринар и груминг'], name: 'Ксения Орлова', role: 'Выездной груминг и консультация ветеринара', rating: '5.0', reviews: 61, price: 'от 1 800 ₽', img: 'assets/profi_av_09.jpg', greeting: 'Здравствуйте! Стрижка и уход для котиков и собак на дому ♥',
    reviewList: [
      { author: 'Светлана К.', rating: 5, date: '22 ноя', service: 'Груминг', text: 'Наш шпиц обычно боится стрижек, а у Ксении сидел спокойно! Очень нежный и терпеливый мастер.' },
      { author: 'Роман А.', rating: 5, date: '13 ноя', service: 'Ветеринар', text: 'Приехала домой на осмотр кота, дала чёткие рекомендации по питанию без лишних процедур.' },
    ],
  },
  {
    id: 'p9', cat: 'Дизайн интерьера', tags: ['Дизайн интерьера', 'Фото и видео', 'Спорт и тренеры'], name: 'София Лебедева', role: 'Дизайнер интерьеров · Фотосъёмка', rating: '4.9', reviews: 44, price: 'от 3 000 ₽', img: 'assets/profi_av_06.jpg', greeting: 'Здравствуйте! Помогу с планировкой или фотосессией ★',
    reviewList: [
      { author: 'Юлия Ф.', rating: 5, date: '17 ноя', service: 'Дизайн интерьера', text: 'Сделала три варианта планировки студии с расстановкой мебели и сметой – очень стильно и практично.' },
      { author: 'Виктор М.', rating: 5, date: '5 ноя', service: 'Фотосъёмка', text: 'Отсняла квартиру для аренды, объявление закрылось за два дня!' },
    ],
  },
  {
    id: 'p10', cat: 'Юрист и бухгалтер', tags: ['Юрист и бухгалтер', 'Спорт и тренеры', 'Праздники и ведущие'], name: 'Олег Тихонов', role: 'Юрист · Договоры, налоги и консультации', rating: '4.8', reviews: 39, price: 'от 2 000 ₽', img: 'assets/profi_av_10.jpg', greeting: 'Добрый день! Опишите ваш вопрос, подскажу решение.',
    reviewList: [
      { author: 'Алексей З.', rating: 5, date: '16 ноя', service: 'Проверка договора', text: 'Разобрал договор аренды по пунктам и подсказал, какие формулировки поправить. Всё по делу.' },
      { author: 'Елена Ш.', rating: 5, date: '4 ноя', service: 'Налоги', text: 'Помог быстро оформить налоговый вычет, объяснил каждый шаг простым языком.' },
    ],
  },
];

window.setProfiCat = (c) => {
  state.profiCat = state.profiCat === c && c !== 'Все' ? 'Все' : c;
  render();
};
window.setProfiQuery = (v) => { state.profiQuery = v; renderKeepFocus('profiSearchInput'); };
window.toggleProfiFilters = () => { state.profiFiltersOpen = !state.profiFiltersOpen; render(); };
window.setProfiMinRating = (r) => { state.profiMinRating = r; render(); };
window.resetProfiFilters = () => {
  state.profiCat = 'Все';
  state.profiMinRating = 0;
  state.profiQuery = '';
  showToast('Фильтры услуг сброшены');
  render();
};

function renderProfi() {
  const pq = state.profiQuery.toLowerCase();
  const activeProfiFilters = (state.profiCat !== 'Все' ? 1 : 0) + (state.profiMinRating > 0 ? 1 : 0);
  const baseSpecs = document.body.dataset.theme === 'killbill'
    ? PROFI_SPECIALISTS.slice(0, 6)
    : PROFI_SPECIALISTS;
  const visibleSpecs = baseSpecs.filter(sp => {
    const catOk = state.profiCat === 'Все' || sp.cat === state.profiCat || (sp.tags && sp.tags.includes(state.profiCat));
    const ratingOk = parseFloat(sp.rating) >= state.profiMinRating;
    const qOk = !pq || sp.name.toLowerCase().includes(pq) || sp.role.toLowerCase().includes(pq) || sp.cat.toLowerCase().includes(pq);
    return catOk && ratingOk && qOk;
  });

  return `
    <div class="nav-header">
      <div class="nav-left">
        <button class="back-btn" onclick="goBack()">←</button>
        <span class="nav-title">Ноготочки – молоточки</span>
      </div>
      ${state.profiTab === 'specialists' ? `
        <button class="pill-btn" onclick="setProfiTab('orders')">Мои заявки (${state.profiOrders.length})</button>
      ` : ''}
    </div>
    <div class="content-col">
      <div class="segmented">
        <button class="seg-btn ${state.profiTab === 'specialists' ? 'active' : ''}" onclick="setProfiTab('specialists')">Специалисты</button>
        <button class="seg-btn ${state.profiTab === 'orders' ? 'active' : ''}" onclick="setProfiTab('orders')">Мои заявки (${state.profiOrders.length})</button>
      </div>

      <button class="btn-pink btn-full" onclick="openCreateProfiOrderModal(state.profiCat === 'Все' ? 'Ремонт' : state.profiCat)">+ Создать заявку и получить отклики</button>

      ${state.profiTab === 'specialists' ? `
        <div class="row-center" style="gap:8px;">
          <div class="search-box" style="flex:1;">
            ${ico('search', 'sm')}
            <input id="profiSearchInput" placeholder="Какая услуга нужна?" value="${state.profiQuery}" oninput="setProfiQuery(this.value)" />
          </div>
          <button class="icon-filter-btn ${state.profiFiltersOpen || activeProfiFilters ? 'active' : ''}" onclick="toggleProfiFilters()" title="Все категории и фильтр">
            ${ico('filter', 'sm')}
            ${activeProfiFilters ? `<span class="icon-filter-badge">${activeProfiFilters}</span>` : ''}
          </button>
        </div>

        ${state.profiFiltersOpen ? `
          <div class="filter-panel">
            <div class="row-between">
              <span style="font-size:13px;font-weight:700;">Все услуги (${PROFI_ALL_CATEGORIES.length - 1}) и фильтры</span>
              <button class="btn-dark btn-sm" onclick="resetProfiFilters()">Сбросить</button>
            </div>
            <div class="section-sub" style="margin:0;">Категория услуг</div>
            <div class="chips-row" style="flex-wrap:wrap;">
              ${PROFI_ALL_CATEGORIES.map(c => `
                <button class="chip ${state.profiCat === c ? 'active' : ''}" onclick="setProfiCat('${c}')">${c}</button>
              `).join('')}
            </div>
            <div class="section-sub" style="margin:2px 0 0;">Рейтинг мастера</div>
            <div class="chips-row">
              ${[[0,'Любой'],[4.8,'от 4.8 ★'],[4.9,'от 4.9 ★'],[5,'только 5.0 ★']].map(([val, lbl]) => `
                <button class="chip ${state.profiMinRating === val ? 'active' : ''}" onclick="setProfiMinRating(${val})">${lbl}</button>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <div class="row-between">
          <div class="section-sub">Популярные категории</div>
          ${state.profiCat !== 'Все' ? `<button class="btn-dark btn-sm" onclick="setProfiCat('Все')">Все категории ✕</button>` : ''}
        </div>
        <div class="grid-3">
          ${[['wrench','Ремонт'],['sparkle','Уборка'],['pencil','Репетиторы'],['bolt','Электрик'],['scissors','Красота'],['car','Авто']].map(([ic, lbl]) => `
            <div class="card clickable" style="align-items:center;padding:10px;gap:6px;${state.profiCat === lbl ? 'border-color:var(--hot-pink);background:rgba(255,20,147,0.16);' : ''}" onclick="setProfiCat('${lbl}')">
              <div class="tile-icon-badge">${ico(ic)}</div>
              <span style="font-size:11px;font-weight:700;">${lbl}</span>
            </div>
          `).join('')}
        </div>

        <div class="section-sub">${state.profiCat === 'Все' ? 'Проверенные мастера рядом' : `Специалисты: ${state.profiCat}`} (${visibleSpecs.length})</div>
        ${visibleSpecs.length === 0 ? `<div class="card text-pink">По запросу «${state.profiQuery}» мастера не найдены</div>` : `<div class="web-cards-grid">${visibleSpecs.map(sp => `
          <div class="card">
            <div class="row-center">
              <img src="${sp.img}" class="contact-avatar" style="width:48px;height:48px;background:#fff;object-fit:cover;" alt="" />
              <div>
                <div style="font-size:14px;font-weight:700;">${sp.name}</div>
                <div class="text-pink" style="font-size:12px;">${sp.role}</div>
                <button class="text-pink clickable" style="background:none;border:none;padding:2px 0 0;font-size:11px;font-weight:700;cursor:pointer;text-align:left;" onclick="openSpecialistReviewsModal('${sp.id}')">
                  ★ ${sp.rating} · Отзывы (${sp.reviews}) ›
                </button>
              </div>
            </div>
            <div class="row-between">
              <span style="font-size:14px;font-weight:800;">${sp.price}</span>
              <div class="row-center" style="gap:6px;">
                <button class="btn-dark btn-sm" onclick="openLiveChat('${sp.name}', '${sp.greeting}')">Чат</button>
                <button class="btn-pink btn-sm" onclick="showToast('Специалист ${sp.name} выбран ★')">Выбрать</button>
              </div>
            </div>
          </div>
        `).join('')}</div>`}
      ` : `
        <div class="section-sub">Активные заявки (${state.profiOrders.length})</div>
        ${state.profiOrders.length === 0 ? `<div class="card text-pink">У вас пока нет активных заявок – нажмите «+ Создать заявку» выше</div>` : state.profiOrders.map(o => `
          <div class="card">
            <div class="row-between">
              <span class="tag-pill">${o.category}</span>
              <span class="text-pink" style="font-size:11px;font-weight:600;">${o.status}</span>
            </div>
            <div style="font-size:14px;font-weight:700;">${o.title}</div>
            <div class="text-muted" style="font-size:11px;">${o.date} · ${o.address}</div>
            <div class="row-between">
              <span style="font-size:14px;font-weight:800;">до ${fmtRub(o.budget)}</span>
              <button class="btn-danger btn-sm" onclick="cancelProfiOrder(${o.id})">Отменить</button>
            </div>
          </div>
        `).join('')}

        <div class="section-sub" style="margin-top:6px;">История обращений (${state.profiHistory.length})</div>
        ${state.profiHistory.map(h => `
          <div class="card">
            <div class="row-between">
              <span class="tag-pill">${h.category}</span>
              <span class="text-muted" style="font-size:11px;">Завершено · ${h.date}</span>
            </div>
            <div style="font-size:14px;font-weight:700;">${h.title}</div>
            <div class="text-pink" style="font-size:12px;">Мастер: ${h.master} · ${fmtRub(h.price)}</div>
            ${h.rating > 0 ? `
              <div style="background:var(--surface);border:1px solid var(--border-dark);border-radius:10px;padding:8px 10px;font-size:12px;">
                <div style="color:var(--hot-pink);font-weight:700;margin-bottom:2px;">${'★'.repeat(h.rating)}${'☆'.repeat(5 - h.rating)} · Ваш отзыв</div>
                <div class="text-pink">${h.review}</div>
              </div>
            ` : `
              <div class="row-between" style="margin-top:2px;">
                <span class="text-muted" style="font-size:11px;">Оцените работу мастера</span>
                <button class="btn-pink btn-sm" onclick="openProfiReviewModal(${h.id})">★ Оставить отзыв</button>
              </div>
            `}
          </div>
        `).join('')}
      `}
    </div>
  `;
}

function getProductReviews(p) {
  if (p.reviewList && p.reviewList.length) return p.reviewList;
  return [
    { author: 'Анна К.', rating: 5, date: '18 ноя', text: `Отличный товар из ${p.store}, доставили быстро и в идеальной упаковке.` },
    { author: 'Дмитрий Р.', rating: 5, date: '9 ноя', text: 'Полностью соответствует описанию, оригинал, рекомендую!' },
  ];
}

function renderProductDetail(p) {
  const partPrice = Math.round(p.price / 4);
  const prodReviews = getProductReviews(p);
  return `
    <div class="nav-header">
      <div class="nav-left">
        <button class="back-btn" onclick="goBack()">←</button>
        <span class="nav-title">${p.store}</span>
      </div>
      <button class="pill-btn" onclick="toggleFav(${p.id})">${p.fav ? '♥ В избранном' : '♡ В избранное'}</button>
    </div>
    <div class="content-col">
      <div class="web-pd-grid">
      <div class="web-pd-left">
      <div class="pd-hero">
        <img src="${p.img}" alt="${p.title}" onerror="this.src='assets/prod_headphones.jpg'" />
        <span class="store-badge" style="position:absolute;left:10px;top:10px;">★ ${p.store}</span>
      </div>
      </div>

      <div class="web-pd-right">
      <div class="card">
        <div class="row-between">
          <span style="font-size:22px;font-weight:800;">${fmtRub(p.price)}</span>
          <span class="tag-pill">Кэшбэк ${p.cash}</span>
        </div>
        <div style="font-size:15px;font-weight:700;line-height:1.3;">${p.title}</div>
        <div class="row-between" style="font-size:12px;">
          <span class="text-pink">★ ${p.rating} · ${p.reviews} отзывов</span>
          <span class="text-muted">Частями: 4 × ${fmtRub(partPrice)}</span>
        </div>
      </div>

      <div class="card">
        <div class="section-sub">${p.variantsLabel}</div>
        <div class="chips-row">
          ${p.variants.map(v => `
            <button class="chip ${state.selectedVariant === v ? 'active' : ''}" onclick="setSelectedVariant('${v}')">${v}</button>
          `).join('')}
        </div>
      </div>

      <div class="card">
        <div class="section-heading" style="font-size:13px;">Описание</div>
        <div class="text-pink" style="font-size:12px;line-height:1.45;">${p.desc}</div>
      </div>

      <div class="card" style="gap:2px;">
        <div class="section-heading" style="font-size:13px;margin-bottom:4px;">Характеристики</div>
        ${p.specs.map(([k, v]) => `
          <div class="spec-row">
            <span class="text-muted">${k}</span>
            <span style="font-weight:600;text-align:right;">${v}</span>
          </div>
        `).join('')}
      </div>

      <div class="card" style="gap:8px;">
        <div class="row-between">
          <div class="section-heading" style="font-size:13px;">Отзывы покупателей (${p.reviews})</div>
          <span class="text-pink" style="font-size:11px;font-weight:700;">★ ${p.rating}</span>
        </div>
        ${prodReviews.map(r => `
          <div style="background:var(--surface);border:1px solid var(--border-dark);border-radius:10px;padding:8px 10px;display:flex;flex-direction:column;gap:3px;">
            <div class="row-between" style="font-size:11px;">
              <span style="font-weight:700;">${r.author}</span>
              <span class="text-pink">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)} · ${r.date}</span>
            </div>
            <div class="text-pink" style="font-size:12px;line-height:1.35;">${r.text}</div>
          </div>
        `).join('')}
        <div class="text-muted" style="font-size:11px;">Оставить отзыв можно после покупки в разделе «Заказы» или «Купленные товары».</div>
      </div>

      <div class="row-center" style="gap:8px;">
        ${(() => {
          const qty = state.cart.filter(x => x === p.id).length;
          return qty > 0 ? `
            <div class="qty-stepper lg" style="width:100%;">
              <button class="qty-btn" onclick="decCartProduct(${p.id})">−</button>
              <span class="qty-val">В корзине: ${qty} шт.</span>
              <button class="qty-btn" onclick="addToCart(${p.id})">+</button>
            </div>
          ` : `<button class="btn-pink btn-full" onclick="addToCart(${p.id})">В корзину · ${fmtRub(p.price)}</button>`;
        })()}
      </div>
      </div>
      </div>
    </div>
  `;
}

const MP_STORES = [
  'Все', 're:Store', 'Street Beat', 'Мир Кубиков', 'Винный бутик',
  'Supreme', 'SexySwag Shop', 'Uniqlo', 'Dr. Martens', 'Miniso',
  'Золотое Яблоко', 'Brandshop', 'Zara', 'IKEA Home', 'StockX',
];

const MP_CATEGORIES = [
  'Все',
  'Электроника и гаджеты',
  'Одежда и обувь',
  'Стритвир и лимитки',
  'Хобби и конструкторы',
  'Красота и уход',
  'Дом и лайфстайл',
  'Аксессуары и сумки',
  'Спорт и активный отдых',
  'Книги и винил',
  'Подарки и сувениры',
];

const MP_BRANDS = [
  'Все',
  'Apple', 'adidas', 'Onitsuka Tiger', 'LEGO', "Ballantine's",
  'Supreme', 'Uniqlo', 'Dr. Martens', 'Miniso',
  'Nike', 'New Balance', 'Sony', 'Dyson', 'Balenciaga', 'Carhartt',
];

function getMpActiveFilterCount() {
  return (state.mpCat !== 'Все' ? 1 : 0)
    + (state.mpCategory !== 'Все' ? 1 : 0)
    + (state.mpBrand !== 'Все' ? 1 : 0)
    + (state.mpSubCat ? 1 : 0);
}

function getFilteredMpProducts() {
  const q = state.mpQuery.toLowerCase().trim();
  return state.products.filter(p => {
    if (state.mpTab === 'fav') return p.fav;
    const storeOk = state.mpCat === 'Все' || p.store === state.mpCat || p.cat === state.mpCat;
    const categoryOk = state.mpCategory === 'Все'
      || p.category === state.mpCategory
      || (Array.isArray(p.categories) && p.categories.includes(state.mpCategory));
    const brandOk = state.mpBrand === 'Все' || p.brand === state.mpBrand;
    const qOk = !q
      || p.title.toLowerCase().includes(q)
      || p.store.toLowerCase().includes(q)
      || (p.brand || '').toLowerCase().includes(q)
      || (p.category || '').toLowerCase().includes(q);
    return storeOk && categoryOk && brandOk && qOk;
  });
}

function renderMpFilterPanel() {
  return `
    <div class="filter-panel">
      <div class="row-between">
        <span style="font-size:13px;font-weight:700;">Фильтры Smile Shop</span>
        <button class="btn-dark btn-sm" onclick="resetMpFilters()">Сбросить</button>
      </div>

      <div class="section-sub" style="margin:0;">Магазин</div>
      <div class="chips-row" style="flex-wrap:wrap;">
        ${MP_STORES.map(s => `
          <button class="chip ${state.mpCat === s ? 'active' : ''}" onclick="setMpCat('${s.replace(/'/g, "\\'")}')">${s}</button>
        `).join('')}
      </div>

      <div class="section-sub" style="margin:2px 0 0;">Категория</div>
      <div class="chips-row" style="flex-wrap:wrap;">
        ${MP_CATEGORIES.map(c => `
          <button class="chip ${state.mpCategory === c ? 'active' : ''}" onclick="setMpCategory('${c.replace(/'/g, "\\'")}')">${c}</button>
        `).join('')}
      </div>

      <div class="section-sub" style="margin:2px 0 0;">Фирма</div>
      <div class="chips-row" style="flex-wrap:wrap;">
        ${MP_BRANDS.map(b => `
          <button class="chip ${state.mpBrand === b ? 'active' : ''}" onclick="setMpBrand('${b.replace(/'/g, "\\'")}')">${b}</button>
        `).join('')}
      </div>
    </div>
  `;
}

function renderMpActiveFilterTags() {
  const tags = [];
  if (state.mpCat !== 'Все') tags.push({ label: `Магазин: ${state.mpCat}`, onClick: "setMpCat('Все')" });
  if (state.mpCategory !== 'Все') tags.push({ label: `Категория: ${state.mpCategory}`, onClick: "setMpCategory('Все')" });
  if (state.mpBrand !== 'Все') tags.push({ label: `Фирма: ${state.mpBrand}`, onClick: "setMpBrand('Все')" });
  if (state.mpSubCat) tags.push({ label: state.mpSubCat, onClick: 'clearMpSubCat()' });
  if (!tags.length) return '';
  return `
    <div class="chips-row" style="flex-wrap:wrap;">
      ${tags.map(t => `<button class="btn-dark btn-sm" onclick="${t.onClick}">✕ ${t.label}</button>`).join('')}
      ${tags.length > 1 ? `<button class="pill-btn" style="padding:4px 9px;font-size:11px;" onclick="resetMpFilters()">Сбросить всё</button>` : ''}
    </div>
  `;
}

const MP_CATALOG_SECTIONS = [
  {
    name: 'Электроника и гаджеты',
    store: 're:Store',
    icon: '🎧',
    subs: [
      { label: 'Наушники и аудио', kw: 'AirPods' },
      { label: 'Смартфоны Apple', kw: 'iPhone' },
      { label: 'Ноутбуки и планшеты', kw: '' },
      { label: 'Умные часы и аксессуары', kw: '' },
    ],
  },
  {
    name: 'Одежда и обувь',
    store: 'Street Beat',
    icon: '👟',
    subs: [
      { label: 'Кроссовки и кеды', kw: 'Onitsuka' },
      { label: 'Лимитированные коллаборации', kw: 'Jeremy Scott' },
      { label: 'Ботинки Dr. Martens', kw: '' },
      { label: 'Базовый гардероб Uniqlo', kw: '' },
    ],
  },
  {
    name: 'Стритвир и лимитки',
    store: 'Все',
    icon: '🔥',
    subs: [
      { label: 'Дропы Supreme', kw: '' },
      { label: 'SexySwag Shop эксклюзивы', kw: '' },
      { label: 'Коллекционные кроссовки', kw: 'adidas' },
      { label: 'Худи и оверсайз', kw: '' },
    ],
  },
  {
    name: 'Хобби и конструкторы',
    store: 'Мир Кубиков',
    icon: '🧱',
    subs: [
      { label: 'LEGO Jurassic World', kw: 'Тираннозавра' },
      { label: 'LEGO Icons & Формула-1', kw: 'McLaren' },
      { label: 'Коллекционные наборы 18+', kw: 'LEGO' },
      { label: 'Настольные игры', kw: '' },
    ],
  },
  {
    name: 'Красота и уход',
    store: 'Все',
    icon: '✦',
    subs: [
      { label: 'Парфюмерия', kw: '' },
      { label: 'Уход за кожей', kw: '' },
      { label: 'Стайлинг Dyson', kw: '' },
    ],
  },
  {
    name: 'Дом и лайфстайл',
    store: 'Все',
    icon: '⌂',
    subs: [
      { label: 'Милые мелочи Miniso', kw: '' },
      { label: 'Умный дом и свет', kw: '' },
      { label: 'Декор и посуда IKEA Home', kw: '' },
    ],
  },
  {
    name: 'Аксессуары и сумки',
    store: 'Все',
    icon: '🎒',
    subs: [
      { label: 'Рюкзаки и тоуты', kw: '' },
      { label: 'Очки и украшения', kw: '' },
      { label: 'Кошельки и картхолдеры', kw: '' },
    ],
  },
  {
    name: 'Спорт и активный отдых',
    store: 'Все',
    icon: '⚡',
    subs: [
      { label: 'Бег и фитнес', kw: '' },
      { label: 'Скейт и уличный спорт', kw: '' },
      { label: 'Бутылки и термосы', kw: '' },
    ],
  },
  {
    name: 'Книги и винил',
    store: 'Все',
    icon: '💿',
    subs: [
      { label: 'Виниловые пластинки', kw: '' },
      { label: 'Артбуки и комиксы', kw: '' },
      { label: 'Манга и новеллы', kw: '' },
    ],
  },
  {
    name: 'Подарки и сувениры',
    store: 'Все',
    icon: '🎁',
    subs: [
      { label: 'Подарочные боксы', kw: '' },
      { label: 'Коллекционные фигурки', kw: '' },
      { label: 'Сертификаты Smile Shop', kw: '' },
    ],
  },
];

function renderMarketplace() {
  if (state.selectedProductId !== null) {
    const p = state.products.find(x => x.id === state.selectedProductId);
    if (p) return renderProductDetail(p);
  }

  let body = '';

  if (state.mpTab === 'catalog' || state.mpTab === 'fav') {
    const list = getFilteredMpProducts();
    const activeMpFilters = getMpActiveFilterCount();
    body = `
      ${state.mpTab === 'catalog' ? `
        <div class="row-center" style="gap:8px;">
          <div class="search-box" style="flex:1;">
            ${ico('search', 'sm')}
            <input id="mpSearchInput" placeholder="Поиск среди множества товаров..." value="${state.mpQuery}" oninput="setMpQuery(this.value)" />
          </div>
          <button class="icon-filter-btn ${state.mpFiltersOpen || activeMpFilters ? 'active' : ''}" onclick="toggleMpFilters()" title="Фильтры: магазин, категория, фирма">
            ${ico('filter', 'sm')}
            ${activeMpFilters ? `<span class="icon-filter-badge">${activeMpFilters}</span>` : ''}
          </button>
        </div>

        ${state.mpFiltersOpen ? renderMpFilterPanel() : ''}

        ${renderMpActiveFilterTags()}

        <div class="row-between">
          <div class="text-pink clickable" style="font-size:12px;" onclick="openPvzModal()">Доставка: ${state.mpPvz} ▾</div>
        </div>

        <div class="card card-zebra" style="flex-direction:row;align-items:center;justify-content:space-between;">
          <div>
            <div style="font-size:14px;font-weight:700;">Кэшбэк до 15% + оплата частями</div>
            <div class="text-pink" style="font-size:11px;">Промокод ${getPromoCode()} даёт −10% в корзине</div>
          </div>
          <img src="assets/sticker_heart.jpg" class="sticker-img" style="width:48px;height:36px;" alt="" />
        </div>
      ` : `<div class="section-heading">Избранные товары (${list.length})</div>`}

      ${list.length === 0 ? `
        <div class="card" style="align-items:center;text-align:center;padding:24px 16px;gap:10px;">
          <div style="font-size:14px;font-weight:700;">По выбранным фильтрам товаров пока нет</div>
          <div class="text-pink" style="font-size:12px;">В витрине Smile Shop сейчас представлены избранные позиции – попробуйте сбросить фильтр</div>
          <button class="btn-pink btn-sm" onclick="resetMpFilters()">Сбросить фильтры</button>
        </div>
      ` : `
      <div class="grid-2">
        ${list.map(p => {
          const qty = state.cart.filter(x => x === p.id).length;
          return `
            <div class="product-card clickable" onclick="openProductDetail(${p.id})">
              <div>
                <div class="product-img-wrap">
                  <img src="${p.img}" alt="${p.title}" onerror="this.src='assets/prod_headphones.jpg'" />
                  <span class="store-badge" style="position:absolute;left:5px;bottom:5px;padding:2px 6px;font-size:9px;">${p.store}</span>
                  <button class="fav-heart-btn ${p.fav ? 'active' : ''}" onclick="event.stopPropagation();toggleFav(${p.id})">${p.fav ? '♥' : '♡'}</button>
                </div>
                <div class="row-center" style="margin-top:8px;gap:5px;flex-wrap:wrap;">
                  <span style="font-size:14px;font-weight:800;">${fmtRub(p.price)}</span>
                  <span class="tag-pill">${p.cash}</span>
                </div>
                <div class="text-pink" style="font-size:11px;margin-top:4px;line-height:1.3;">${p.title}</div>
              </div>
              ${qty > 0 ? `
                <div class="qty-stepper" onclick="event.stopPropagation()">
                  <button class="qty-btn" onclick="decCartProduct(${p.id})">−</button>
                  <span class="qty-val">${qty}</span>
                  <button class="qty-btn" onclick="addToCart(${p.id})">+</button>
                </div>
              ` : `<button class="btn-pink btn-sm btn-full" onclick="event.stopPropagation();addToCart(${p.id})">В корзину</button>`}
            </div>
          `;
        }).join('')}
      </div>
      `}
    `;
  } else if (state.mpTab === 'cart') {
    const groupedMap = new Map();
    state.cart.forEach(id => {
      const p = state.products.find(x => x.id === id);
      if (!p) return;
      if (groupedMap.has(id)) groupedMap.get(id).qty += 1;
      else groupedMap.set(id, { p, qty: 1 });
    });
    const grouped = Array.from(groupedMap.values());
    const totalCount = state.cart.length;
    const subtotal = grouped.reduce((s, item) => s + item.p.price * item.qty, 0);
    const total = state.mpPromoApplied ? Math.round(subtotal * 0.9) : subtotal;
    body = `
      <div class="section-heading">Корзина (${totalCount})</div>
      ${grouped.length === 0 ? `<div class="card text-pink">Корзина пуста — добавьте товары из каталога</div>` : `
        ${grouped.map(({ p, qty }) => `
          <div class="card clickable" style="gap:10px;" onclick="openProductDetail(${p.id})">
            <div class="row-center">
              <img src="${p.img}" class="emo-thumb" alt="" onerror="this.src='assets/prod_headphones.jpg'" />
              <div style="flex:1;min-width:0;">
                <div class="text-muted" style="font-size:10px;font-weight:700;">${p.store}</div>
                <div style="font-size:13px;font-weight:700;line-height:1.25;">${p.title}</div>
                <div class="text-pink" style="font-size:13px;font-weight:800;margin-top:3px;">
                  ${fmtRub(p.price * qty)}${qty > 1 ? ` <span class="text-muted" style="font-size:10px;font-weight:600;">(${fmtRub(p.price)} × ${qty})</span>` : ''}
                </div>
              </div>
            </div>
            <div class="row-between" style="gap:8px;" onclick="event.stopPropagation()">
              <div class="qty-stepper" style="width:128px;">
                <button class="qty-btn" onclick="decCartProduct(${p.id})">−</button>
                <span class="qty-val">${qty}</span>
                <button class="qty-btn" onclick="addToCart(${p.id})">+</button>
              </div>
              <button class="btn-dark btn-sm" onclick="removeProductFromCart(${p.id})">Удалить</button>
            </div>
          </div>
        `).join('')}
        <div class="card card-hero">
          ${state.mpPromoApplied ? `
            <div class="row-between" style="font-size:12px;">
              <span class="text-pink" style="font-weight:700;">✓ Промокод ${getPromoCode()} применён (−10%)</span>
            </div>
          ` : `
            <div style="font-size:12px;font-weight:700;">Промокод на скидку</div>
            <div class="row-center" style="gap:8px;">
              <div class="search-box" style="flex:1;padding:8px 10px;">
                <input id="promoInput" placeholder="Введите ${getPromoCode()}" value="" />
              </div>
              <button class="btn-dark btn-sm" onclick="applyPromo()">Применить</button>
            </div>
          `}
          <div class="row-between">
            <span>Итого к оплате</span>
            <span style="font-size:18px;font-weight:800;">${fmtRub(total)}</span>
          </div>
          <button class="btn-pink btn-full" onclick="checkoutCart(${total})">Оплатить картой •• 4821</button>
        </div>
      `}
    `;
  } else if (state.mpTab === 'orders') {
    body = `
      <div class="section-heading">Мои заказы (${state.mpOrders.length})</div>
      ${state.mpOrders.length === 0 ? `
        <div class="card text-pink">У вас пока нет активных заказов – выберите товары в каталоге Smile Shop.</div>
        <button class="btn-pink btn-full" onclick="setMpTab('catalog')">Перейти в каталог</button>
      ` : state.mpOrders.map(ord => `
        <div class="card">
          <div class="row-between">
            <span style="font-weight:700;">Заказ #${ord.id} · ${ord.store}</span>
            <span class="tag-pill">${ord.delivered ? '✓ Получен' : ord.status}</span>
          </div>
          <div class="text-pink" style="font-size:12px;">${ord.title} · ${ord.info}</div>
          ${ord.delivered ? (ord.rating > 0 ? `
            <div style="background:var(--surface);border:1px solid var(--border-dark);border-radius:10px;padding:8px 10px;font-size:12px;">
              <div style="color:var(--hot-pink);font-weight:700;margin-bottom:2px;">${'★'.repeat(ord.rating)}${'☆'.repeat(5 - ord.rating)} · Ваш отзыв</div>
              <div class="text-pink">${ord.review}</div>
            </div>
          ` : `
            <div class="row-between" style="margin-top:2px;gap:8px;">
              <span class="text-muted" style="font-size:11px;">Заказ получен – оцените товар</span>
              <button class="btn-pink btn-sm" onclick="openMpOrderReviewModal(${ord.id})">★ Оставить отзыв</button>
            </div>
          `) : `
            <div class="row-between" style="margin-top:2px;gap:8px;">
              <span class="text-muted" style="font-size:11px;">Бесплатная отмена до вручения</span>
              <button class="btn-danger btn-sm" onclick="cancelMpOrder(${ord.id})">Отменить заказ</button>
            </div>
          `}
        </div>
      `).join('')}
    `;
  } else {
    const myMpReviewsCount = 5 + state.mpPurchased.filter(x => x.rating > 0).length + state.mpOrders.filter(x => x.rating > 0).length;
    body = `
      <div class="card card-hero" style="flex-direction:row;align-items:center;justify-content:space-between;">
        <div class="row-center">
          <img src="assets/av_girl.jpg" class="avatar-ring" style="width:50px;height:50px;" alt="" />
          <div>
            <div style="font-size:15px;font-weight:800;">${getUserDisplayName()}</div>
            <div class="text-pink" style="font-size:11px;">${document.body.dataset.theme === 'killbill' ? 'Статус: Black Mamba · Кэшбэк 15%' : (document.body.dataset.theme === 'classic' ? 'Статус: Классический · Кэшбэк 15%' : 'Статус: Emo Prime · Кэшбэк 15%')}</div>
          </div>
        </div>
        <span class="tag-pill">PRO</span>
      </div>

      <div class="grid-3">
        <div class="card" style="padding:10px;align-items:center;gap:2px;">
          <span style="font-size:15px;font-weight:800;color:var(--hot-pink);">1 420 ₽</span>
          <span class="text-pink" style="font-size:10px;">Бонусы</span>
        </div>
        <div class="card clickable" style="padding:10px;align-items:center;gap:2px;" onclick="setMpTab('orders')">
          <span style="font-size:15px;font-weight:800;">8</span>
          <span class="text-pink" style="font-size:10px;">Заказов</span>
        </div>
        <div class="card clickable" style="padding:10px;align-items:center;gap:2px;" onclick="showToast('У вас ${myMpReviewsCount} опубликованных отзывов ★')">
          <span style="font-size:15px;font-weight:800;">${myMpReviewsCount}</span>
          <span class="text-pink" style="font-size:10px;">Отзывов</span>
        </div>
      </div>

      <div class="section-sub" style="margin-top:2px;">Купленные товары (${state.mpPurchased.length})</div>
      <div class="search-box">
        ${ico('search', 'sm')}
        <input id="mpPurchasedSearchInput" placeholder="Поиск по купленным товарам..." value="${state.mpPurchasedQuery}" oninput="setMpPurchasedQuery(this.value)" />
      </div>
      ${(() => {
        const pq = state.mpPurchasedQuery.trim().toLowerCase();
        const filteredPurchased = state.mpPurchased.filter(item =>
          !pq || item.title.toLowerCase().includes(pq) || item.store.toLowerCase().includes(pq)
        );
        if (!filteredPurchased.length) {
          return `<div class="card text-pink">По запросу «${state.mpPurchasedQuery}» купленных товаров не найдено</div>`;
        }
        return `
          <div class="grid-2">
            ${filteredPurchased.map(item => {
              const avg = item.reviews.length
                ? (item.reviews.reduce((s, r) => s + r.rating, 0) / item.reviews.length).toFixed(1)
                : '5.0';
              return `
                <div class="product-card clickable" onclick="openMpPurchasedReviewsModal('${item.id}')">
                  <div>
                    <div class="product-img-wrap">
                      <img src="${item.img}" alt="${item.title}" />
                      <span class="store-badge" style="position:absolute;left:5px;bottom:5px;padding:2px 6px;font-size:9px;">${item.store}</span>
                    </div>
                    <div class="row-between" style="margin-top:8px;gap:4px;">
                      <span style="font-size:14px;font-weight:800;">${fmtRub(item.price)}</span>
                      <span class="text-pink" style="font-size:10px;font-weight:700;">★ ${avg} (${item.reviews.length})</span>
                    </div>
                    <div class="text-pink" style="font-size:11px;margin-top:4px;line-height:1.3;">${item.title}</div>
                    <div class="text-muted" style="font-size:10px;margin-top:3px;">Куплено ${item.date}</div>
                  </div>
                  ${item.rating > 0
                    ? `<button class="btn-dark btn-sm btn-full" onclick="event.stopPropagation();openMpPurchasedReviewsModal('${item.id}')">${'★'.repeat(item.rating)} Ваш отзыв</button>`
                    : `<button class="btn-pink btn-sm btn-full" onclick="event.stopPropagation();openMpPurchasedReviewModal('${item.id}')">★ Оставить отзыв</button>`}
                </div>
              `;
            }).join('')}
          </div>
        `;
      })()}

      <div class="card thread-list">
        <div class="thread-row" onclick="openPvzModal()">
          <div style="flex:1;">
            <div style="font-size:13px;font-weight:700;">Пункт выдачи и адреса</div>
            <div class="text-pink" style="font-size:11px;">${state.mpPvz}</div>
          </div>
          <span class="text-pink">›</span>
        </div>
        <div class="thread-row" onclick="toggleMpInstallments()">
          <div style="flex:1;">
            <div style="font-size:13px;font-weight:700;">Оплата частями 0%</div>
            <div class="text-pink" style="font-size:11px;">Карта •• 4821 · ${state.mpInstallments ? 'Включено' : 'Выключено'}</div>
          </div>
          <span class="tag-pill">${state.mpInstallments ? 'ВКЛ' : 'ВЫКЛ'}</span>
        </div>
        <div class="thread-row" onclick="toggleMpNotifs()">
          <div style="flex:1;">
            <div style="font-size:13px;font-weight:700;">Уведомления о скидках</div>
            <div class="text-pink" style="font-size:11px;">Снижение цен на товары из Избранного</div>
          </div>
          <span class="tag-pill">${state.mpNotifs ? 'ВКЛ' : 'ВЫКЛ'}</span>
        </div>
        <div class="thread-row" onclick="showToast('Возвратов и споров нет ✓')">
          <div style="flex:1;">
            <div style="font-size:13px;font-weight:700;">Возвраты и поддержка заказов</div>
            <div class="text-pink" style="font-size:11px;">Бесплатный возврат в течение 14 дней</div>
          </div>
          <span class="text-pink">›</span>
        </div>
      </div>
    `;
  }

  return `
    <div class="nav-header">
      <div class="nav-left">
        <button class="back-btn" onclick="goBack()">←</button>
        <div>
          <div class="nav-title" style="line-height:1.15;">Smile Shop</div>
          <div class="text-pink" style="font-size:11px;font-weight:600;line-height:1.2;">есть любой бренд как витрина</div>
        </div>
      </div>
    </div>
    <div class="content-col">${body}</div>
  `;
}

const COURSE_MENU_SECTIONS = [
  { name: 'IT и дизайн', icon: '💻', subs: ['UX/UI Дизайн', 'Аналитика данных', 'Frontend-разработка', 'Python и ML'] },
  { name: 'Языки', icon: '🌍', subs: ['Английский для работы', 'Разговорный клуб', 'Японский с нуля'] },
  { name: 'Бизнес', icon: '📈', subs: ['Финансовая грамотность', 'Управление проектами', 'Маркетинг'] },
  { name: 'Дети', icon: '🎮', subs: ['Scratch и игры', 'Python для школьников', 'Цифровое рисование'] },
];

const COURSE_CATALOG = [
  {
    id: 'data',
    title: 'Аналитик данных (Python + SQL)',
    cat: 'IT и дизайн',
    sub: 'Аналитика данных',
    meta: '6 месяцев · Онлайн · Диплом',
    price: 'от 4 200 ₽/мес',
    lessons: 42,
    rating: '4.9',
    img: 'assets/course_data.jpg',
    desc: 'Практическая программа с нуля до уверенной работы с данными. Вы освоите SQL-запросы, анализ таблиц в Python (pandas, matplotlib), A/B-тестирование и соберёте 4 реальных кейса в портфолио.',
    syllabus: [
      'SQL и проектирование аналитических витрин',
      'Python, pandas и визуализация отчётов',
      'Продуктовые метрики и A/B-тестирование',
      'Финальный проект с разбором от наставника',
    ],
    reviews: [
      { author: 'Мария К.', rating: 5, date: '18 ноя', text: 'Очень понятная подача SQL и pandas. После четвёртого месяца уже прошла стажировку в финтехе!' },
      { author: 'Илья В.', rating: 5, date: '11 ноя', text: 'Нравится, что мало воды и много реальных датасетов. Наставники отвечают быстро и по делу.' },
      { author: 'Ольга С.', rating: 4, date: '2 ноя', text: 'Отличная база для старта. Модуль по статистике был сложным, но с поддержкой куратора разобралась.' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend-разработчик (JS + React)',
    cat: 'IT и дизайн',
    sub: 'Frontend-разработка',
    meta: '7 месяцев · Онлайн · Портфолио',
    price: 'от 4 800 ₽/мес',
    lessons: 48,
    rating: '4.9',
    img: 'assets/course_frontend.jpg',
    desc: 'Полный путь от вёрстки первых страниц до создания современных веб-приложений на React и TypeScript. Код-ревью от практикующих разработчиков и помощь с резюме.',
    syllabus: [
      'Семантическая вёрстка HTML5, адаптивный CSS и Grid',
      'Современный JavaScript (ES6+), работа с API и асинхронность',
      'React, хуки, роутинг и управление состоянием',
      'Сборка, Git и деплой собственного проекта',
    ],
    reviews: [
      { author: 'Артём Н.', rating: 5, date: '21 ноя', text: 'Сильное код-ревью! Каждый проект разбирали построчно, благодаря этому перестал бояться собеседований.' },
      { author: 'Ксения Д.', rating: 5, date: '9 ноя', text: 'Пришла с полным нулём в программировании, а сейчас уже сверстала свой первый интернет-магазин на React.' },
    ],
  },
  {
    id: 'eng',
    title: 'Английский для работы (B1–B2)',
    cat: 'Языки',
    sub: 'Английский для работы',
    meta: '3 месяца · Индивидуально',
    price: 'от 3 100 ₽/мес',
    lessons: 24,
    rating: '4.8',
    img: 'assets/course_eng.jpg',
    desc: 'Интенсивная разговорная практика для созвонов, деловой переписки и презентаций. 80% урока вы говорите с преподавателем, отрабатывая живые рабочие сценарии.',
    syllabus: [
      'Проведение встреч, презентаций и питчей на английском',
      'Деловая переписка и переговоры без шаблонных ошибок',
      'Прохождение интервью в международные компании',
      'Персональный словарь терминов под вашу профессию',
    ],
    reviews: [
      { author: 'Дмитрий Р.', rating: 5, date: '19 ноя', text: 'За два месяца пропал языковой барьер на созвонах с зарубежными заказчиками. Преподаватель супер!' },
      { author: 'Елена Т.', rating: 5, date: '6 ноя', text: 'Удобно, что можно переносить занятия, а темы подстраивают под реальные рабочие задачи.' },
    ],
  },
  {
    id: 'jp',
    title: 'Японский с нуля (JLPT N5)',
    cat: 'Языки',
    sub: 'Японский с нуля',
    meta: '4 месяца · Групповой',
    price: 'от 2 900 ₽/мес',
    lessons: 32,
    rating: '5.0',
    img: 'assets/course_jp.jpg',
    desc: 'Мягкое погружение в японский язык: хирагана, катакана, первые 120 кандзи, базовая грамматика и живые диалоги для путешествий, аниме и сдачи экзамена JLPT N5.',
    syllabus: [
      'Азбуки хирагана и катакана за первые 3 недели',
      'Базовые грамматические конструкции и вежливые формы',
      'Разговорная практика в мини-группе и аудирование',
      'Пробный тест в формате JLPT N5 с разбором ошибок',
    ],
    reviews: [
      { author: 'Алина М.', rating: 5, date: '23 ноя', text: 'Всегда думала, что иероглифы – это невозможно, но преподаватель объясняет через ассоциации, запоминается легко!' },
      { author: 'Никита П.', rating: 5, date: '14 ноя', text: 'Очень тёплая атмосфера в группе, уже читаю вывески и простые диалоги без словаря.' },
    ],
  },
  {
    id: 'fin',
    title: 'Финансовая грамотность и бюджет',
    cat: 'Бизнес',
    sub: 'Финансовая грамотность',
    meta: '4 недели · Мини-курс',
    price: 'Бесплатно',
    lessons: 12,
    rating: '4.9',
    img: 'assets/course_fin.jpg',
    desc: 'Короткий и практичный мини-курс о том, как навести порядок в личных финансах, собрать подушку безопасности, грамотно пользоваться вкладами и кэшбэком без жёстких ограничений.',
    syllabus: [
      'Учёт доходов и расходов за 5 минут в неделю',
      'Финансовая подушка и выбор накопительных инструментов',
      'Как избегать импульсивных трат и скрытых комиссий',
      'Пошаговый личный финансовый план на год',
    ],
    reviews: [
      { author: 'Светлана Г.', rating: 5, date: '20 ноя', text: 'Уроки по 10 минут, всё чётко и без заумных терминов. Сразу пересмотрела подписки и открыла накопительный счёт.' },
      { author: 'Павел Л.', rating: 5, date: '8 ноя', text: 'Отличный бесплатный курс! Таблица бюджета из третьего урока реально прижилась.' },
    ],
  },
  {
    id: 'scratch',
    title: 'Программирование на Scratch для детей',
    cat: 'Дети',
    sub: 'Scratch и игры',
    meta: '2 месяца · Игровой формат',
    price: 'от 2 500 ₽/мес',
    lessons: 16,
    rating: '5.0',
    img: 'assets/course_scratch.jpg',
    desc: 'Творческий курс для детей 7–12 лет: ребята развивают логику и алгоритмическое мышление, создавая собственные мультфильмы, аркады и мини-игры в визуальной среде Scratch.',
    syllabus: [
      'Знакомство со спрайтами, анимацией и звуками',
      'Циклы, условия и переменные в игровой форме',
      'Создание 3 собственных мини-игр с нуля',
      'Презентация финальной игры родителям и друзьям',
    ],
    reviews: [
      { author: 'Анна Б. (мама Егора, 9 лет)', rating: 5, date: '17 ноя', text: 'Сын сам ждёт каждый урок и теперь вместо бездумных игр делает свои уровни в Scratch!' },
      { author: 'Максим К.', rating: 5, date: '5 ноя', text: 'Преподаватель отлично держит внимание детей, всё объясняет терпеливо и с юмором.' },
    ],
  },
];

function renderCourseCard(cr) {
  const enrolled = state.myCourses.some(m => m.id === cr.id);
  const completed = state.completedCourses.some(c => c.id === cr.id);
  const isFav = state.courseFavs.includes(cr.id);
  return `
    <div class="card clickable" onclick="openCourseDetailModal('${cr.id}')">
      <div class="row-between" style="align-items:flex-start;gap:8px;">
        <div class="row-center" style="min-width:0;flex:1;">
          <img src="${cr.img}" class="emo-thumb" style="width:54px;height:54px;background:#fff;padding:3px;object-fit:contain;flex-shrink:0;" alt="${cr.title}" />
          <div style="min-width:0;flex:1;">
            <div style="font-size:14px;font-weight:700;">${cr.title}</div>
            <div class="text-pink" style="font-size:11px;">${cr.meta}</div>
            <div class="text-pink" style="font-size:11px;margin-top:2px;">★ ${cr.rating} · ${cr.reviews.length} отз. · Подробнее ›</div>
          </div>
        </div>
        <button class="studio-fav-btn ${isFav ? 'active' : ''}" onclick="event.stopPropagation();toggleCourseFav('${cr.id}')" title="${isFav ? 'Убрать из избранного' : 'В избранное'}">
          ${isFav ? '♥' : '♡'}
        </button>
      </div>
      <div class="row-between">
        <span style="font-size:13px;font-weight:800;">${cr.price}</span>
        ${completed
          ? `<button class="btn-dark btn-sm" onclick="event.stopPropagation();setCourseView('my')">✓ Пройден</button>`
          : (enrolled
            ? `<button class="btn-dark btn-sm" onclick="event.stopPropagation();setCourseView('my')">✓ Прохожу</button>`
            : `<button class="btn-pink btn-sm" onclick="event.stopPropagation();enrollCourse('${cr.id}')">Записаться</button>`)}
      </div>
    </div>
  `;
}

function renderCourses() {
  const cats = ['Все', 'IT и дизайн', 'Языки', 'Бизнес', 'Дети'];
  const q = state.courseQuery.toLowerCase();
  const list = COURSE_CATALOG.filter(c => {
    const catOk = state.courseCat === 'Все' || c.cat === state.courseCat;
    const subOk = !state.courseSubCat || c.sub === state.courseSubCat;
    const qOk = !q || c.title.toLowerCase().includes(q) || c.meta.toLowerCase().includes(q) || c.sub.toLowerCase().includes(q);
    return catOk && subOk && qOk;
  });
  const totalMy = state.myCourses.length + state.completedCourses.length;

  const navHeader = `
    <div class="nav-header">
      <div class="nav-left">
        <button class="back-btn" onclick="${state.courseView !== 'catalog' ? "setCourseView('catalog')" : 'goBack()'}">←</button>
        <span class="nav-title">${state.courseView === 'my' ? 'Мои курсы' : (state.courseView === 'fav' ? 'Избранные курсы' : 'Ботаник')}</span>
      </div>
      <div class="nav-actions">
        <button class="pill-btn" style="${state.courseView === 'fav' ? 'background:var(--hot-pink);color:#fff;' : ''}" onclick="setCourseView(state.courseView === 'fav' ? 'catalog' : 'fav')" title="Избранные курсы">
          ♥ ${state.courseFavs.length}
        </button>
        <button class="pill-btn" style="${state.courseView === 'my' ? 'background:var(--hot-pink);color:#fff;' : ''}" onclick="setCourseView(state.courseView === 'my' ? 'catalog' : 'my')">
          Мои (${totalMy})
        </button>
      </div>
    </div>
  `;

  if (state.courseView === 'fav') {
    const favCourses = COURSE_CATALOG.filter(c => state.courseFavs.includes(c.id));
    return `
      ${navHeader}
      <div class="content-col">
        <div class="row-between">
          <div class="section-heading">Избранные курсы (${favCourses.length})</div>
          <button class="pill-btn" onclick="setCourseView('catalog')">Каталог</button>
        </div>
        ${favCourses.length === 0 ? `
          <div class="card text-pink">В избранном пока нет курсов – нажмите ♡ на карточке любой программы в каталоге.</div>
          <button class="btn-pink btn-full" onclick="setCourseView('catalog')">Перейти в каталог</button>
        ` : `<div class="web-cards-grid">${favCourses.map(cr => renderCourseCard(cr)).join('')}</div>`}
      </div>
    `;
  }

  if (state.courseView === 'my') {
    return `
      ${navHeader}
      <div class="content-col">
        <div class="row-between">
          <div class="section-heading">Прохожу сейчас (${state.myCourses.length})</div>
          <button class="pill-btn" onclick="setCourseView('catalog')">Каталог</button>
        </div>
        ${state.myCourses.length === 0 ? `
          <div class="card text-pink">Нет активных курсов – выберите новую программу в каталоге!</div>
          <button class="btn-pink btn-full" onclick="setCourseView('catalog')">Перейти в каталог</button>
        ` : `<div class="web-cards-grid">${state.myCourses.map(mc => `
          <div class="card card-hero">
            <div class="row-between">
              <span class="tag-pill">${mc.cat}</span>
              <span style="font-size:12px;font-weight:800;">${mc.progress}%</span>
            </div>
            <div style="font-size:15px;font-weight:700;">${mc.title}</div>
            <div class="text-pink" style="font-size:11px;">Урок ${mc.lesson} из ${mc.totalLessons}</div>
            <div style="height:8px;border-radius:4px;background:var(--surface);overflow:hidden;">
              <div style="width:${mc.progress}%;height:100%;background:var(--hot-pink);"></div>
            </div>
            <div class="row-between" style="gap:8px;flex-wrap:wrap;">
              <button class="btn-pink" style="flex:1;" onclick="advanceCourse('${mc.id}')">Открыть урок №${mc.lesson}</button>
              <button class="btn-danger btn-sm" onclick="dropCourse('${mc.id}')">Покинуть курс</button>
            </div>
          </div>
        `).join('')}</div>`}

        <div class="section-heading" style="margin-top:8px;">Пройденные курсы (${state.completedCourses.length})</div>
        ${state.completedCourses.length === 0 ? `
          <div class="card text-pink">Здесь появятся курсы, которые вы полностью завершили – после прохождения можно оставить отзыв.</div>
        ` : `<div class="web-cards-grid">${state.completedCourses.map(cc => `
          <div class="card">
            <div class="row-between">
              <span class="tag-pill">${cc.cat}</span>
              <span class="text-muted" style="font-size:11px;">✓ Пройден · ${cc.completedDate}</span>
            </div>
            <div style="font-size:15px;font-weight:700;">${cc.title}</div>
            ${cc.rating > 0 ? `
              <div style="background:var(--surface);border:1px solid var(--border-dark);border-radius:10px;padding:8px 10px;font-size:12px;">
                <div style="color:var(--hot-pink);font-weight:700;margin-bottom:2px;">${'★'.repeat(cc.rating)}${'☆'.repeat(5 - cc.rating)} · Ваш отзыв</div>
                <div class="text-pink">${cc.review}</div>
              </div>
            ` : `
              <div class="row-between" style="margin-top:4px;gap:8px;">
                <span class="text-muted" style="font-size:11px;">Оцените пройденный курс</span>
                <button class="btn-pink btn-sm" onclick="openCompletedCourseReviewModal('${cc.id}')">★ Оставить отзыв</button>
              </div>
            `}
          </div>
        `).join('')}</div>`}
      </div>
    `;
  }

  const firstCourse = state.myCourses[0];

  return `
    ${navHeader}
    <div class="content-col">
      <div class="search-box">
        ${ico('search', 'sm')}
        <input id="courseSearchInput" placeholder="Поиск курса или профессии..." value="${state.courseQuery}" oninput="setCourseQuery(this.value)" />
      </div>

      <button class="btn-dark btn-full" style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-color:${state.courseMenuOpen ? 'var(--hot-pink)' : 'var(--border-dark)'};" onclick="toggleCourseMenu()">
        <span style="font-weight:700;">☰ Меню курсов и направлений</span>
        <span class="text-pink">${state.courseMenuOpen ? '▲ Свернуть' : '▼ Открыть'}</span>
      </button>

      ${state.courseMenuOpen ? `
        <div class="accordion-menu">
          ${COURSE_MENU_SECTIONS.map(sec => {
            const isOpen = state.courseExpandedCat === sec.name;
            return `
              <div class="acc-section">
                <button class="acc-header" onclick="toggleCourseSection('${sec.name}')">
                  <span>${sec.icon} ${sec.name}</span>
                  <span class="text-pink">${isOpen ? '▾' : '›'}</span>
                </button>
                ${isOpen ? `
                  <div class="acc-subs">
                    <button class="acc-sub-btn ${state.courseCat === sec.name && !state.courseSubCat ? 'active' : ''}" onclick="selectCourseSubCat('${sec.name}', '')">Все в разделе</button>
                    ${sec.subs.map(sub => `
                      <button class="acc-sub-btn ${state.courseSubCat === sub ? 'active' : ''}" onclick="selectCourseSubCat('${sec.name}', '${sub}')">${sub}</button>
                    `).join('')}
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      ` : ''}

      <div class="chips-row">
        ${cats.map(c => `<button class="chip ${state.courseCat === c && !state.courseSubCat ? 'active' : ''}" onclick="setCourseCat('${c}')">${c}</button>`).join('')}
      </div>

      ${state.courseSubCat ? `
        <div class="row-between">
          <span class="text-pink" style="font-size:12px;">Направление: <b>${state.courseSubCat}</b></span>
          <button class="btn-dark btn-sm" onclick="selectCourseSubCat('Все', '')">✕ Сбросить</button>
        </div>
      ` : ''}

      ${firstCourse ? `
        <div class="card card-hero">
          <div class="row-between">
            <span class="text-pink" style="font-size:11px;font-weight:600;">Продолжить обучение</span>
            <span style="font-size:12px;font-weight:800;">${firstCourse.progress}%</span>
          </div>
          <div style="font-size:15px;font-weight:700;">${firstCourse.title}</div>
          <div style="height:8px;border-radius:4px;background:var(--surface);overflow:hidden;">
            <div style="width:${firstCourse.progress}%;height:100%;background:var(--hot-pink);"></div>
          </div>
          <div class="row-between" style="gap:8px;flex-wrap:wrap;">
            <button class="btn-pink" style="flex:1;" onclick="advanceCourse('${firstCourse.id}')">Открыть урок №${firstCourse.lesson}</button>
            <button class="btn-danger btn-sm" onclick="dropCourse('${firstCourse.id}')">Покинуть курс</button>
          </div>
        </div>
      ` : ''}

      <div class="section-sub">Популярные программы (${list.length})</div>
      ${list.length === 0 ? `<div class="card text-pink">По выбранному фильтру курсов не найдено</div>` : `<div class="web-cards-grid">${list.map(cr => renderCourseCard(cr)).join('')}</div>`}
    </div>
  `;
}

function renderMedicine() {
  const q = state.medQuery.toLowerCase();
  const specialties = ['Терапевт','Стоматолог','Педиатр','ЛОР','Анализы','УЗИ / МРТ']
    .filter(sp => !q || sp.toLowerCase().includes(q));
  const docs = state.medDoctors.filter(d => (!q || d.name.toLowerCase().includes(q) || d.role.toLowerCase().includes(q)));

  const askSpecs = ['Терапевт', 'Стоматолог', 'Педиатр', 'ЛОР', 'Дерматолог', 'Кардиолог'];
  const askPrices = { 'Терапевт': 490, 'Стоматолог': 590, 'Педиатр': 590, 'ЛОР': 650, 'Дерматолог': 690, 'Кардиолог': 790 };
  const askPrice = askPrices[state.medAskSpec] || 490;

  return `
    <div class="nav-header">
      <div class="nav-left">
        <button class="back-btn" onclick="goBack()">←</button>
        <span class="nav-title">Здравница</span>
      </div>
      <button class="pill-btn" style="${state.medTab === 'card' ? 'background:var(--hot-pink);color:#fff;' : ''}" onclick="setMedTab(state.medTab === 'card' ? 'oms' : 'card')">Медкарта</button>
    </div>
    <div class="content-col">
      <div class="segmented">
        <button class="seg-btn ${state.medTab === 'oms' ? 'active' : ''}" style="font-size:11px;padding:7px 4px;" onclick="setMedTab('oms')">ОМС</button>
        <button class="seg-btn ${state.medTab === 'private' ? 'active' : ''}" style="font-size:11px;padding:7px 4px;" onclick="setMedTab('private')">Частные</button>
        <button class="seg-btn ${state.medTab === 'ask' ? 'active' : ''}" style="font-size:11px;padding:7px 4px;" onclick="setMedTab('ask')">Вопрос врачу</button>
        <button class="seg-btn ${state.medTab === 'card' ? 'active' : ''}" style="font-size:11px;padding:7px 4px;" onclick="setMedTab('card')">Приёмы</button>
      </div>

      ${state.medTab === 'card' ? `
        <div class="section-sub">Предстоящие приёмы (${state.medBookings.length})</div>
        ${state.medBookings.length === 0 ? `
          <div class="card text-pink">У вас нет предстоящих записей – выберите врача во вкладках ОМС или Частные.</div>
          <button class="btn-pink btn-full" onclick="setMedTab('oms')">Записаться к врачу</button>
        ` : `<div class="web-cards-grid">${state.medBookings.map(b => `
          <div class="card card-hero">
            <div class="row-between">
              <span class="text-pink" style="font-size:11px;font-weight:600;">Ближайшая запись</span>
              <span class="tag-pill">Активна</span>
            </div>
            <div style="font-size:15px;font-weight:700;">${b.doc}</div>
            <div class="text-pink" style="font-size:12px;">${b.info}</div>
            <div class="row-between" style="margin-top:4px;gap:8px;">
              <span class="text-muted" style="font-size:11px;">Можно отменить до начала приёма</span>
              <button class="btn-danger btn-sm" onclick="cancelMedBooking(${b.id})">Отменить запись</button>
            </div>
          </div>
        `).join('')}</div>`}

        <div class="section-sub" style="margin-top:4px;">Прошедшие приёмы (${state.medPastVisits.length})</div>
        <div class="web-cards-grid">
          ${state.medPastVisits.map(v => `
            <div class="card">
              <div class="row-between">
                <span class="text-muted" style="font-size:11px;">${v.date}</span>
                <span class="tag-pill">✓ Приём завершён</span>
              </div>
              <div style="font-size:14px;font-weight:700;">${v.doctor}</div>
              <div class="text-pink" style="font-size:12px;">${v.role}</div>
              ${v.rating > 0 ? `
                <div style="background:var(--surface);border:1px solid var(--border-dark);border-radius:10px;padding:8px 10px;font-size:12px;">
                  <div style="color:var(--hot-pink);font-weight:700;margin-bottom:2px;">${'★'.repeat(v.rating)}${'☆'.repeat(5 - v.rating)} · Ваш отзыв</div>
                  <div class="text-pink">${v.review}</div>
                </div>
              ` : `
                <div class="row-between" style="margin-top:2px;gap:8px;">
                  <span class="text-muted" style="font-size:11px;">Оцените прошедший приём</span>
                  <button class="btn-pink btn-sm" onclick="openMedVisitReviewModal(${v.id})">★ Оставить отзыв</button>
                </div>
              `}
            </div>
          `).join('')}
        </div>
      ` : state.medTab === 'ask' ? `
        <div class="card card-hero">
          <div class="row-between" style="gap:8px;">
            <div class="section-heading" style="font-size:14px;">Задать вопрос дежурному врачу</div>
            <span class="tag-pill">${askPrice} ₽</span>
          </div>
          <div class="text-pink" style="font-size:11px;">Платная онлайн-консультация сертифицированного врача · ответ за 15 минут</div>
          <select id="medAskSpecSelect" class="form-field" onchange="setMedAskSpec(this.value)">
            ${askSpecs.map(sp => `<option value="${sp}" ${state.medAskSpec === sp ? 'selected' : ''}>${sp} · ${askPrices[sp]} ₽</option>`).join('')}
          </select>
          <textarea id="medAskText" class="form-field" rows="3" placeholder="Опишите симптомы или задайте вопрос врачу..."></textarea>
          <div class="check-row ${state.medAskAnon ? 'active' : ''}" onclick="toggleMedAskAnon()">
            <span style="font-size:12px;">Отправить вопрос анонимно</span>
            <span class="check-box">${state.medAskAnon ? '✓' : ''}</span>
          </div>
          <div class="row-between" style="font-size:12px;">
            <span>Оплата: Карта •• 4821</span>
            <span style="font-weight:800;">${askPrice} ₽</span>
          </div>
          <button class="btn-pink btn-full" onclick="submitMedQuestion(${askPrice})">Оплатить и отправить · ${askPrice} ₽ →</button>
        </div>

        <div class="section-sub">Мои вопросы и ответы (${state.medQuestions.length})</div>
        ${state.medQuestions.map(mq => `
          <div class="card">
            <div class="row-between">
              <span class="tag-pill">${mq.spec}</span>
              <span class="text-muted" style="font-size:11px;">${mq.date} · ${mq.status}</span>
            </div>
            <div style="font-size:13px;font-weight:700;line-height:1.35;">${mq.question}</div>
            ${mq.answer ? `
              <div style="background:var(--surface);border-left:3px solid var(--hot-pink);border-radius:8px;padding:8px 10px;">
                <div style="font-size:11px;font-weight:700;color:var(--hot-pink);margin-bottom:3px;">${mq.doctor}</div>
                <div class="text-pink" style="font-size:12px;line-height:1.4;">${mq.answer}</div>
              </div>
            ` : `
              <div class="text-muted" style="font-size:11px;">⏳ Дежурный ${mq.spec.toLowerCase()} уже изучает ваш вопрос...</div>
            `}
          </div>
        `).join('')}
      ` : `
        <div class="search-box">
          ${ico('search', 'sm')}
          <input id="medSearchInput" placeholder="Врач, специальность или больница..." value="${state.medQuery}" oninput="setMedQuery(this.value)" />
        </div>

        ${state.medBookings.length > 0 ? `
          <div class="card card-hero">
            <div class="row-between">
              <span class="text-pink" style="font-size:11px;font-weight:600;">Ближайшая запись</span>
              <button class="btn-danger btn-sm" onclick="cancelMedBooking(${state.medBookings[0].id})">Отменить запись</button>
            </div>
            <div style="font-size:15px;font-weight:700;">${state.medBookings[0].doc}</div>
            <div class="text-pink" style="font-size:12px;">${state.medBookings[0].info}</div>
          </div>
        ` : `
          <div class="card text-pink" style="font-size:12px;">Нет предстоящих записей к врачу – выберите свободное время ниже.</div>
        `}

        ${specialties.length ? `
          <div class="section-sub">Выберите специалиста</div>
          <div class="grid-3">
            ${specialties.map(sp => {
              const medIconMap = { 'Терапевт': 'med', 'Стоматолог': 'tooth', 'Педиатр': 'heart', 'ЛОР': 'sparkle', 'Анализы': 'flask', 'УЗИ / МРТ': 'scan' };
              return `
                <div class="card clickable" style="align-items:center;padding:10px;gap:6px;" onclick="setMedQuery('${sp}')">
                  <div class="tile-icon-badge">${ico(medIconMap[sp] || 'med')}</div>
                  <span style="font-size:11px;font-weight:700;">${sp}</span>
                </div>
              `;
            }).join('')}
          </div>
        ` : ''}

        <div class="section-sub">Свободные врачи сегодня (${docs.length})</div>
        ${docs.length === 0 ? `<div class="card text-pink">Врачи по запросу «${state.medQuery}» не найдены</div>` : `<div class="web-cards-grid">${docs.map(d => {
          const pickedSlot = state.medSelectedSlots[d.id] || d.slots[0];
          const avgRating = d.reviews.length
            ? (d.reviews.reduce((s, r) => s + r.rating, 0) / d.reviews.length).toFixed(1)
            : '5.0';
          return `
            <div class="card">
              <div class="row-between" style="align-items:flex-start;">
                <div class="row-center">
                  <img src="${d.img}" class="kawaii-icon" style="border-radius:50%;" alt="" />
                  <div>
                    <div style="font-size:14px;font-weight:700;">${d.name}</div>
                    <div class="text-pink" style="font-size:11px;">${d.role}</div>
                    <button class="text-pink clickable" style="background:none;border:none;padding:2px 0 0;font-size:11px;font-weight:700;cursor:pointer;" onclick="openDoctorReviewsModal('${d.id}')">
                      ★ ${avgRating} · Отзывы (${d.reviews.length}) ›
                    </button>
                  </div>
                </div>
              </div>
              <div class="row-between">
                <div class="row-center" style="gap:6px;flex-wrap:wrap;">
                  ${d.slots.map(sl => `
                    <button class="chip ${pickedSlot === sl ? 'active' : ''}" onclick="selectMedSlot('${d.id}', '${sl}')">${sl}</button>
                  `).join('')}
                </div>
                <button class="btn-pink btn-sm" onclick="bookDoctor('${d.name}', '${d.role}', '${pickedSlot}')">Записаться</button>
              </div>
            </div>
          `;
        }).join('')}</div>`}
      `}
    </div>
  `;
}

// =========================================================================
// BOTTOM BARS
// =========================================================================
function renderBottomBar() {
  const slot = document.getElementById('bottomBarSlot');
  const mainTabs = ['home', 'payments', 'chats', 'services'];

  if (mainTabs.includes(state.screen)) {
    const unpaid = state.bills.filter(b => !b.paid).length;
    const unread = state.threads.reduce((s, t) => s + t.unread, 0);
    const items = [
      { id: 'home', img: 'assets/nav_home.jpg', label: 'Главная', badge: 0 },
      { id: 'payments', img: 'assets/nav_payments.jpg', label: 'Платежи', badge: unpaid },
      { id: 'chats', img: 'assets/nav_chats.jpg', label: 'Чаты', badge: unread },
      { id: 'services', img: 'assets/nav_services.jpg', label: 'Сервисы', badge: 0 },
    ];
    slot.innerHTML = `
      <nav class="bottom-bar bottom-bar--main">
        <div class="bottom-tabs">
          ${items.map(it => `
            <button class="tab-btn ${state.screen === it.id ? 'active' : ''}" onclick="go('${it.id}', false)">
              <div class="tab-icon-img-wrap">
                <img src="${it.img}" class="tab-icon-img" alt="${it.label}" />
                ${it.badge ? `<span class="tab-badge">${it.badge}</span>` : ''}
              </div>
              <span>${it.label}</span>
            </button>
          `).join('')}
        </div>
      </nav>
    `;
  } else if (state.screen === 'maps') {
    const items = [
      { id: 'nav', icon: ico('nav'), label: 'Навигатор' },
      { id: 'transport', icon: ico('bus'), label: 'Транспорт' },
      { id: 'taxi', icon: ico('taxi'), label: 'Карета (подана)' },
      { id: 'fuel', icon: ico('fuel'), label: 'Заправки' },
    ];
    slot.innerHTML = `
      <nav class="bottom-bar bottom-bar--sub">
        <div class="bottom-tabs">
          ${items.map(it => `
            <button class="tab-btn ${state.mapTab === it.id ? 'active' : ''}" onclick="${it.id === 'taxi' ? "go('taxi')" : `setMapTab('${it.id}')`}">
              <div class="tab-icon-box">${it.icon}</div>
              <span style="text-align:center;line-height:1.15;">${it.label}</span>
            </button>
          `).join('')}
        </div>
      </nav>
    `;
  } else if (state.screen === 'marketplace') {
    const favCount = state.products.filter(p => p.fav).length;
    const cartCount = state.cart.length;
    const items = [
      { id: 'catalog', icon: ico('grid'), label: 'Каталог', badge: 0 },
      { id: 'fav', icon: ico('heart'), label: 'Избранное', badge: favCount },
      { id: 'cart', icon: ico('cart'), label: 'Корзина', badge: cartCount },
      { id: 'orders', icon: ico('box'), label: 'Заказы', badge: 0 },
      { id: 'account', icon: ico('user'), label: 'Аккаунт', badge: 0 },
    ];
    slot.innerHTML = `
      <nav class="bottom-bar bottom-bar--sub">
        <div class="bottom-tabs">
          ${items.map(it => `
            <button class="tab-btn ${state.selectedProductId === null && state.mpTab === it.id ? 'active' : ''}" onclick="setMpTab('${it.id}')">
              <div class="tab-icon-box">
                ${it.icon}
                ${it.badge ? `<span class="tab-badge">${it.badge}</span>` : ''}
              </div>
              <span>${it.label}</span>
            </button>
          `).join('')}
        </div>
      </nav>
    `;
  } else if (state.screen === 'fitness') {
    const items = [
      { id: 'schedule', icon: ico('calendar'), label: 'Расписание', badge: 0 },
      { id: 'favorites', icon: ico('heart'), label: 'Избранное', badge: getFitTotalFavCount() },
      { id: 'bookings', icon: ico('ticket'), label: 'Мои записи', badge: state.fitBookings.length },
    ];
    slot.innerHTML = `
      <nav class="bottom-bar bottom-bar--sub">
        <div class="bottom-tabs">
          ${items.map(it => `
            <button class="tab-btn ${!state.fitSelectedStudioId && state.fitView === it.id ? 'active' : ''}" onclick="setFitView('${it.id}')">
              <div class="tab-icon-box">
                ${it.icon}
                ${it.badge ? `<span class="tab-badge">${it.badge}</span>` : ''}
              </div>
              <span>${it.label}</span>
            </button>
          `).join('')}
        </div>
      </nav>
    `;
  } else {
    slot.innerHTML = '';
  }
}

function renderKeepFocus(inputId) {
  render();
  const inp = document.getElementById(inputId);
  if (inp) {
    inp.focus();
    const len = inp.value.length;
    inp.setSelectionRange(len, len);
  }
}

// =========================================================================
// INTERACTIVE ACTIONS
// =========================================================================
window.toggleBalance = () => { state.balanceHidden = !state.balanceHidden; render(); };
window.setHistoryFilter = (f) => { state.historyFilter = f; render(); };
window.setHistoryQuery = (v) => { state.historyQuery = v; renderKeepFocus('historySearchInput'); };
window.setPayTab = (t) => { state.payTab = t; render(); };
window.payBill = (id) => {
  const b = state.bills.find(x => x.id === id);
  if (!b || b.paid) return;
  b.paid = true;
  state.debitBalance -= b.amount;
  state.transactions.unshift({ icon: '✓', title: b.title, time: 'Только что', amount: -b.amount });
  showToast(`Счёт «${b.title}» оплачен (${fmtRub(b.amount)}) ★`);
  render();
};
window.setChatFilter = (f) => { state.chatFilter = f; render(); };
window.setServiceQuery = (v) => { state.serviceQuery = v; renderKeepFocus('svcSearchInput'); };
window.mapZoomIn = () => { if (mainMapInstance) mainMapInstance.zoomIn(); };
window.mapZoomOut = () => { if (mainMapInstance) mainMapInstance.zoomOut(); };
window.mapCenterUser = () => {
  if (mainMapInstance) mainMapInstance.setView([56.8438, 60.6540], 15);
  showToast('Вы здесь: ул. Мира, 19 (УрФУ)');
};
function syncMapsPanelUI(focusInputId = null) {
  const isWeb = (document.body.dataset.mode === 'web');
  const bodyEl = document.getElementById('mapsPanelBody');
  if (bodyEl) {
    bodyEl.innerHTML = renderMapsPanelBody(isWeb);
  }
  document.querySelectorAll('#webMapModeTabs [data-map-tab]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mapTab === state.mapTab);
  });
  renderMapMarkers();
  if (!isWeb) renderBottomBar();
  requestAnimationFrame(() => {
    if (mainMapInstance) mainMapInstance.invalidateSize();
    if (focusInputId) {
      const inp = document.getElementById(focusInputId);
      if (inp) {
        inp.focus();
        const len = inp.value.length;
        inp.setSelectionRange(len, len);
      }
    }
  });
}

window.setMapTab = (t) => {
  state.mapTab = t;
  syncMapsPanelUI();
  const titles = { nav: 'Режим: Навигатор', transport: 'Режим: Транспорт онлайн', fuel: 'Режим: Карта заправок' };
  showToast(titles[t] || t);
};

window.updateNavStop = (idx, val) => {
  state.navStops[idx] = val;
};

window.addNavStop = () => {
  const newIdx = state.navStops.length;
  state.navStops.push('');
  syncMapsPanelUI(`navStopInput_${newIdx}`);
};

window.removeNavStop = (idx) => {
  if (state.navStops.length <= 2) return;
  state.navStops.splice(idx, 1);
  if (state.navRouteBuilt && !getNavRouteSummary()) {
    state.navRouteBuilt = false;
  }
  syncMapsPanelUI();
};

window.reverseNavStops = () => {
  state.navStops.reverse();
  syncMapsPanelUI();
  showToast('Порядок точек изменён ⇅');
};

window.pickNavPreset = (place) => {
  const emptyIdx = state.navStops.findIndex((s, i) => i > 0 && !(s || '').trim());
  if (emptyIdx >= 0) {
    state.navStops[emptyIdx] = place;
  } else if (!(state.navStops[0] || '').trim()) {
    state.navStops[0] = place;
  } else {
    state.navStops[state.navStops.length - 1] = place;
  }
  const summary = getNavRouteSummary();
  if (summary) {
    state.navRouteBuilt = true;
    showToast(`Маршрут (${summary.pts.length} т.): ~${summary.mins} мин · ${summary.km} км`);
  }
  syncMapsPanelUI();
};

window.buildNavRoute = () => {
  const summary = getNavRouteSummary();
  if (!summary) {
    showToast('Укажите хотя бы «Откуда» и «Куда»');
    return;
  }
  state.navRouteBuilt = true;
  syncMapsPanelUI();
  showToast(`Маршрут построен (${summary.pts.length} т.): ~${summary.mins} мин · ${summary.km} км`);
};

window.clearNavRoute = () => {
  state.navStops = ['ул. Мира, 19 (УрФУ)', ''];
  state.navRouteBuilt = false;
  syncMapsPanelUI();
  showToast('Маршрут сброшен');
};
function syncMapsFilterUI() {
  renderMapMarkers();
  const chipsEl = document.getElementById('mapsSheetChips');
  if (chipsEl) chipsEl.innerHTML = renderMapsSheetChips();
  const btn = document.getElementById('mapFilterBtn');
  if (btn) {
    btn.classList.toggle('active', state.transportFilters.length > 0);
    btn.innerHTML = `${ico('filter', 'sm')}${state.transportFilters.length ? `<span class="icon-filter-badge">${state.transportFilters.length}</span>` : ''}`;
  }
}

window.clearTransportFilters = () => {
  state.transportFilters = [];
  syncMapsFilterUI();
  showToast('Показан весь транспорт');
};

window.toggleTransportFilter = (f) => {
  const idx = state.transportFilters.indexOf(f);
  if (idx >= 0) state.transportFilters.splice(idx, 1);
  else state.transportFilters.push(f);
  syncMapsFilterUI();
};

window.openTransportFilterModal = () => {
  openModal(`
    <div class="sheet-handle"></div>
    <div class="row-between">
      <div class="section-heading">Фильтр транспорта</div>
      <button class="btn-dark btn-sm" onclick="closeModal()">✕</button>
    </div>
    <div class="text-pink" style="font-size:12px;">Выберите одну или несколько категорий:</div>
    <div id="transportFilterModalList" style="display:flex;flex-direction:column;gap:8px;">
      ${TRANSPORT_FILTER_ITEMS.map(([id, lbl]) => {
        const checked = state.transportFilters.includes(id);
        return `
          <div class="check-row ${checked ? 'active' : ''}" onclick="toggleModalTransportFilter('${id}')">
            <span>${lbl}</span>
            <span class="check-box">${checked ? '✓' : ''}</span>
          </div>
        `;
      }).join('')}
    </div>
    <div class="row-between" style="gap:8px;">
      <button class="btn-dark btn-full" onclick="clearTransportFilters();closeModal()">Показать всё</button>
      <button class="btn-pink btn-full" onclick="closeModal();showToast(state.transportFilters.length ? 'Применено категорий: ' + state.transportFilters.length : 'Показан весь транспорт')">Применить</button>
    </div>
  `);
};

window.toggleModalTransportFilter = (f) => {
  window.toggleTransportFilter(f);
  window.openTransportFilterModal();
};

window.setTaxiTo = (v) => { state.taxiTo = v; render(); };
window.setTaxiTariff = (id) => { state.taxiTariff = id; render(); };
window.toggleTaxiOptions = () => { state.taxiOptionsOpen = !state.taxiOptionsOpen; render(); };
window.toggleTaxiOption = (id) => {
  const idx = state.taxiOptions.indexOf(id);
  if (idx >= 0) state.taxiOptions.splice(idx, 1);
  else state.taxiOptions.push(id);
  render();
};
window.orderTaxi = (price, name) => {
  state.taxiOrdered = !state.taxiOrdered;
  const opts = state.taxiOptions.length ? ` · опций: ${state.taxiOptions.length}` : '';
  showToast(state.taxiOrdered ? `Карета (подана) · «${name}» (${price} ₽${opts}) уже в пути! 🖤` : 'Заказ отменён');
  render();
};

// Fitness actions
window.setFitView = (v) => {
  state.fitSelectedStudioId = null;
  state.fitView = v;
  render();
};
window.openFitnessStudio = (studioId) => {
  state.fitSelectedStudioId = studioId;
  render();
  const vp = document.getElementById('screenViewport');
  if (vp) vp.scrollTop = 0;
};
window.closeFitnessStudio = () => {
  state.fitSelectedStudioId = null;
  render();
};
window.setFitFavTab = (tab) => {
  state.fitFavTab = tab;
  render();
};
window.setFitDay = (i) => { state.fitDay = i; render(); };
window.shiftFitWeek = (delta) => { state.fitWeekOffset += delta; render(); };
window.setFitQuery = (v) => { state.fitQuery = v; renderKeepFocus('fitSearchInput'); };
window.toggleFitFilters = () => { state.fitFiltersOpen = !state.fitFiltersOpen; render(); };
window.setFitCat = (c) => { state.fitCat = c; render(); };
window.setFitTimeFilter = (t) => { state.fitTimeFilter = t; render(); };
window.setFitLevelFilter = (l) => { state.fitLevelFilter = l; render(); };
window.setFitMaxPts = (v) => { state.fitMaxPts = v; render(); };
window.toggleFitOnlyFavs = () => { state.fitOnlyFavs = !state.fitOnlyFavs; render(); };
window.resetFitFilters = () => {
  state.fitCat = 'Все';
  state.fitTimeFilter = 'Любое';
  state.fitLevelFilter = 'Любой';
  state.fitMaxPts = 0;
  state.fitOnlyFavs = false;
  state.fitQuery = '';
  showToast('Фильтры «Гантельки» сброшены');
  render();
};
window.toggleFitWorkoutFav = (workoutId) => {
  const idx = state.fitFavWorkouts.indexOf(workoutId);
  if (idx >= 0) {
    state.fitFavWorkouts.splice(idx, 1);
    showToast('Тренировка удалена из избранного');
  } else {
    state.fitFavWorkouts.push(workoutId);
    showToast('Тренировка добавлена в избранное ♥');
  }
  render();
};
window.toggleFitStudioFav = (studioId) => {
  const idx = state.fitFavStudios.indexOf(studioId);
  if (idx >= 0) {
    state.fitFavStudios.splice(idx, 1);
    showToast('Студия удалена из избранного');
  } else {
    state.fitFavStudios.push(studioId);
    showToast('Студия добавлена в избранное ♥');
  }
  render();
};
window.toggleFitFav = (id) => window.toggleFitStudioFav(id);

// Workout Reviews Modal (read-only when browsing)
window.openWorkoutReviewsModal = (workoutId) => {
  const w = FITNESS_WORKOUTS.find(x => x.id === workoutId);
  if (!w) return;
  const st = getFitStudioById(w.studioId);
  const reviews = w.reviews || [];
  const avg = getWorkoutAvgRating(w);

  openModal(`
    <div class="sheet-handle"></div>
    <div class="row-between">
      <div style="min-width:0;">
        <div class="section-heading" style="font-size:15px;">Отзывы · ${w.title}</div>
        <div class="text-pink" style="font-size:11px;">${st.name} · ${w.coach} · ★ ${avg}</div>
      </div>
      <button class="btn-dark btn-sm" onclick="closeModal()">✕</button>
    </div>

    <div style="display:flex;flex-direction:column;gap:8px;max-height:260px;overflow-y:auto;padding-right:2px;">
      ${reviews.length === 0 ? `<div class="card text-pink" style="font-size:12px;">Отзывов пока нет.</div>` : reviews.map(r => `
        <div class="card" style="padding:10px;gap:4px;">
          <div class="row-between" style="font-size:11px;gap:6px;">
            <span style="font-weight:700;">${r.author}</span>
            <span class="text-pink">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)} · ${r.date}</span>
          </div>
          <div class="text-pink" style="font-size:12px;line-height:1.4;">${r.text}</div>
        </div>
      `).join('')}
    </div>

    <div class="text-muted" style="font-size:11px;">Оставить отзыв можно после посещения тренировки в разделе «Мои записи».</div>
    <button class="btn-dark btn-full" onclick="closeModal();openFitnessStudio('${st.id}')">Перейти на страницу студии ›</button>
  `);
};

// Past Workout Review Modal (only for visited workouts in "Мои записи")
let _pastWorkoutReviewStars = 5;
window.openPastWorkoutReviewModal = (bookingId) => {
  const p = state.fitPastBookings.find(x => x.id === bookingId);
  if (!p) return;
  _pastWorkoutReviewStars = 5;
  openModal(`
    <div class="sheet-handle"></div>
    <div class="row-between">
      <div class="section-heading">Отзыв о тренировке</div>
      <button class="btn-dark btn-sm" onclick="closeModal()">✕</button>
    </div>
    <div class="text-pink" style="font-size:12px;">${p.activity} · ${p.studio} (${p.date})</div>
    <div class="star-picker" id="pastWorkoutStarPicker">
      ${[1,2,3,4,5].map(n => `<button class="star-btn ${n <= _pastWorkoutReviewStars ? 'active' : ''}" onclick="setPastWorkoutReviewStars(${n})">★</button>`).join('')}
    </div>
    <textarea id="pastWorkoutReviewText" class="form-field" rows="3" placeholder="Как прошла тренировка?"></textarea>
    <button class="btn-pink btn-full" onclick="submitPastWorkoutReview(${p.id})">Опубликовать отзыв ★</button>
  `);
};

window.setPastWorkoutReviewStars = (n) => {
  _pastWorkoutReviewStars = n;
  const picker = document.getElementById('pastWorkoutStarPicker');
  if (picker) {
    picker.innerHTML = [1,2,3,4,5].map(i => `<button class="star-btn ${i <= n ? 'active' : ''}" onclick="setPastWorkoutReviewStars(${i})">★</button>`).join('');
  }
};

window.submitPastWorkoutReview = (bookingId) => {
  const p = state.fitPastBookings.find(x => x.id === bookingId);
  if (!p) return;
  const txt = (document.getElementById('pastWorkoutReviewText')?.value || '').trim();
  if (!txt) return showToast('Напишите текст отзыва');
  p.rating = _pastWorkoutReviewStars;
  p.review = txt;
  const w = p.workoutId ? FITNESS_WORKOUTS.find(x => x.id === p.workoutId) : null;
  if (w) {
    if (!w.reviews) w.reviews = [];
    w.reviews.unshift({
      author: getUserDisplayName(),
      rating: _pastWorkoutReviewStars,
      date: 'Только что',
      text: txt,
    });
  }
  closeModal();
  showToast('Отзыв о посещённой тренировке опубликован ★');
  render();
};

window.selectFitSlot = (workoutId, slot) => {
  state.fitSelectedSlots[workoutId] = slot;
  render();
};
window.bookFitness = (workoutId, dateLabel) => {
  const w = FITNESS_WORKOUTS.find(x => x.id === workoutId) || FITNESS_WORKOUTS.find(x => x.studioId === workoutId);
  if (!w) return;
  const st = getFitStudioById(w.studioId);
  if (state.fitPoints < w.pts) return showToast('Недостаточно баллов абонемента');
  const time = state.fitSelectedSlots[w.id] || w.slots[0];
  state.fitPoints -= w.pts;
  state.fitBookings.unshift({
    id: Date.now(),
    studioId: st.id,
    workoutId: w.id,
    studio: st.name,
    activity: w.title,
    date: dateLabel,
    time,
    pts: w.pts,
  });
  showToast(`Вы записаны на «${w.title}» (${time}, −${w.pts} б.) ★`);
  render();
};
window.cancelFitnessBooking = (id) => {
  const idx = state.fitBookings.findIndex(b => b.id === id);
  if (idx < 0) return;
  const [removed] = state.fitBookings.splice(idx, 1);
  state.fitPoints += removed.pts;
  showToast(`Запись отменена · +${removed.pts} б. возвращено`);
  render();
};

// Internet Support Modal (Chat + Call Master + Diagnostics)
window.openIspSupportModal = () => {
  openModal(`
    <div class="sheet-handle"></div>
    <div class="row-between">
      <div class="section-heading">Поддержка «Дом онлайн»</div>
      <button class="btn-dark btn-sm" onclick="closeModal()">✕</button>
    </div>
    <div class="text-pink" style="font-size:12px;">Договор № 4920184 · ул. Ленина, д. 12, кв. 45</div>
    <div class="card clickable" style="flex-direction:row;align-items:center;justify-content:space-between;" onclick="closeModal();openLiveChat('Поддержка «Дом онлайн»', 'Здравствуйте! Чем можем помочь по договору № 4920184?')">
      <div class="row-center">
        <div class="tile-icon-badge">${ico('support')}</div>
        <div>
          <div style="font-size:13px;font-weight:700;">Чат с поддержкой</div>
          <div class="text-pink" style="font-size:11px;">Оператор отвечает за 1–2 минуты</div>
        </div>
      </div>
      <span class="text-pink">›</span>
    </div>
    <div class="card clickable" style="flex-direction:row;align-items:center;justify-content:space-between;" onclick="openIspMasterForm()">
      <div class="row-center">
        <div class="tile-icon-badge">${ico('wrench')}</div>
        <div>
          <div style="font-size:13px;font-weight:700;">Вызвать мастера на дом</div>
          <div class="text-pink" style="font-size:11px;">Настройка роутера, кабеля или ТВ-приставки</div>
        </div>
      </div>
      <span class="text-pink">›</span>
    </div>
    <div class="card clickable" style="flex-direction:row;align-items:center;justify-content:space-between;" onclick="closeModal();showToast('Порт перезагружен · Скорость 496 Мбит/с ★')">
      <div class="row-center">
        <div class="tile-icon-badge">${ico('bolt')}</div>
        <div>
          <div style="font-size:13px;font-weight:700;">Перезагрузить линию</div>
          <div class="text-pink" style="font-size:11px;">Быстрое обновление сессии без звонка</div>
        </div>
      </div>
      <span class="text-pink">›</span>
    </div>
  `);
};

window.openIspMasterForm = () => {
  openModal(`
    <div class="sheet-handle"></div>
    <div class="row-between">
      <div class="section-heading">Вызов мастера</div>
      <button class="btn-dark btn-sm" onclick="openIspSupportModal()">← Назад</button>
    </div>
    <select id="ispMasterReason" class="form-field">
      <option>Слабый сигнал Wi-Fi / настройка роутера</option>
      <option>Нет подключения к интернету</option>
      <option>Повреждён кабель в квартире</option>
      <option>Настройка ТВ-приставки</option>
    </select>
    <input id="ispMasterTime" class="form-field" placeholder="Удобное время" value="Завтра, 14:00 – 17:00" />
    <button class="btn-pink btn-full" onclick="submitIspMasterVisit()">Подтвердить визит мастера</button>
  `);
};

window.submitIspMasterVisit = () => {
  const time = document.getElementById('ispMasterTime')?.value.trim() || 'Завтра';
  closeModal();
  showToast(`Заявка на визит мастера (${time}) создана ★`);
};

// Specialist Reviews Modal (read-only when browsing masters)
window.openSpecialistReviewsModal = (specId) => {
  const sp = PROFI_SPECIALISTS.find(s => s.id === specId);
  if (!sp) return;
  const reviews = sp.reviewList || [];
  openModal(`
    <div class="sheet-handle"></div>
    <div class="row-between">
      <div class="row-center" style="gap:10px;min-width:0;">
        <img src="${sp.img}" class="contact-avatar" style="width:42px;height:42px;background:#fff;object-fit:cover;flex-shrink:0;" alt="" />
        <div style="min-width:0;">
          <div class="section-heading" style="font-size:15px;">Отзывы · ${sp.name}</div>
          <div class="text-pink" style="font-size:11px;">★ ${sp.rating} · ${sp.reviews} отзывов · ${sp.price}</div>
        </div>
      </div>
      <button class="btn-dark btn-sm" onclick="closeModal()">✕</button>
    </div>
    <div class="text-pink" style="font-size:12px;">${sp.role}</div>

    <div style="display:flex;flex-direction:column;gap:8px;max-height:260px;overflow-y:auto;padding-right:2px;">
      ${reviews.length === 0 ? `<div class="card text-pink" style="font-size:12px;">Отзывов пока нет.</div>` : reviews.map(r => `
        <div class="card" style="padding:10px;gap:4px;">
          <div class="row-between" style="font-size:11px;gap:6px;">
            <span style="font-weight:700;">${r.author}</span>
            <span class="text-pink">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)} · ${r.date}</span>
          </div>
          ${r.service ? `<div><span class="tag-pill" style="font-size:10px;padding:2px 7px;">${r.service}</span></div>` : ''}
          <div class="text-pink" style="font-size:12px;line-height:1.4;">${r.text}</div>
        </div>
      `).join('')}
    </div>

    <div class="text-muted" style="font-size:11px;">Оставить отзыв можно после оказания услуги в разделе «Мои заявки → История обращений».</div>
    <div class="row-between" style="gap:8px;">
      <button class="btn-dark btn-full" onclick="closeModal();openLiveChat('${sp.name}', '${sp.greeting}')">Чат с мастером</button>
      <button class="btn-pink btn-full" onclick="closeModal();showToast('Специалист ${sp.name} выбран ★')">Выбрать</button>
    </div>
  `);
};

// Profi Review Modal (for completed order history)
let _profiReviewStars = 5;
window.openProfiReviewModal = (id) => {
  const item = state.profiHistory.find(h => h.id === id);
  if (!item) return;
  _profiReviewStars = 5;
  openModal(`
    <div class="sheet-handle"></div>
    <div class="row-between">
      <div class="section-heading">Отзыв о мастере</div>
      <button class="btn-dark btn-sm" onclick="closeModal()">✕</button>
    </div>
    <div class="text-pink" style="font-size:12px;">${item.master} · ${item.title}</div>
    <div class="star-picker" id="profiStarPicker">
      ${[1,2,3,4,5].map(n => `<button class="star-btn ${n <= _profiReviewStars ? 'active' : ''}" onclick="setProfiReviewStars(${n})">★</button>`).join('')}
    </div>
    <textarea id="profiReviewText" class="form-field" rows="3" placeholder="Расскажите, как прошла работа..."></textarea>
    <button class="btn-pink btn-full" onclick="submitProfiReview(${id})">Опубликовать отзыв ★</button>
  `);
};

window.setProfiReviewStars = (n) => {
  _profiReviewStars = n;
  const picker = document.getElementById('profiStarPicker');
  if (picker) {
    picker.innerHTML = [1,2,3,4,5].map(i => `<button class="star-btn ${i <= n ? 'active' : ''}" onclick="setProfiReviewStars(${i})">★</button>`).join('');
  }
};

window.submitProfiReview = (id) => {
  const item = state.profiHistory.find(h => h.id === id);
  if (!item) return;
  const txt = document.getElementById('profiReviewText')?.value.trim() || 'Отличная работа, рекомендую!';
  item.rating = _profiReviewStars;
  item.review = txt;
  const sp = PROFI_SPECIALISTS.find(s => s.name === item.master);
  if (sp) {
    if (!sp.reviewList) sp.reviewList = [];
    sp.reviewList.unshift({
      author: getUserDisplayName(),
      rating: _profiReviewStars,
      date: 'Только что',
      service: item.category,
      text: txt,
    });
    sp.reviews += 1;
  }
  closeModal();
  showToast('Спасибо! Ваш отзыв опубликован ★');
  render();
};

window.setIspTab = (t) => { state.ispTab = t; render(); };
window.topUpIsp = () => {
  state.ispBalance += 650;
  state.debitBalance -= 650;
  showToast('Баланс «Дом онлайн» пополнен на 650 ₽ ★');
  render();
};
window.setMpTab = (t) => { state.mpTab = t; state.selectedProductId = null; render(); };
window.toggleMpFilters = () => { state.mpFiltersOpen = !state.mpFiltersOpen; render(); };
window.setMpCat = (c) => { state.mpCat = c; render(); };
window.setMpCategory = (c) => { state.mpCategory = c; state.mpSubCat = ''; render(); };
window.setMpBrand = (b) => { state.mpBrand = b; render(); };
window.resetMpFilters = () => {
  state.mpCat = 'Все';
  state.mpCategory = 'Все';
  state.mpBrand = 'Все';
  state.mpSubCat = '';
  state.mpQuery = '';
  showToast('Фильтры Smile Shop сброшены');
  render();
};
window.setMpQuery = (v) => { state.mpQuery = v; renderKeepFocus('mpSearchInput'); };
window.setMpPurchasedQuery = (v) => { state.mpPurchasedQuery = v; renderKeepFocus('mpPurchasedSearchInput'); };
window.toggleMpCatalogMenu = () => { state.mpCatalogMenuOpen = !state.mpCatalogMenuOpen; render(); };
window.toggleMpSection = (name) => { state.mpExpandedSection = state.mpExpandedSection === name ? '' : name; render(); };
window.selectMpSubCat = (categoryName, subLabel, kw) => {
  state.mpCategory = categoryName || 'Все';
  state.mpSubCat = subLabel || '';
  state.mpQuery = kw || '';
  state.mpCatalogMenuOpen = false;
  showToast(subLabel ? `Раздел: ${subLabel}` : `Категория: ${categoryName}`);
  render();
};
window.clearMpSubCat = () => {
  state.mpSubCat = '';
  state.mpQuery = '';
  render();
};
window.setSelectedVariant = (v) => { state.selectedVariant = v; render(); };
window.toggleFav = (id) => {
  const p = state.products.find(x => x.id === id);
  if (p) {
    p.fav = !p.fav;
    showToast(p.fav ? 'Добавлено в Избранное ♥' : 'Удалено из Избранного');
    render();
  }
};
window.addToCart = (id) => {
  state.cart.push(id);
  showToast('Товар добавлен в корзину ★');
  render();
};
window.decCartProduct = (id) => {
  const idx = state.cart.lastIndexOf(id);
  if (idx >= 0) {
    state.cart.splice(idx, 1);
    render();
  }
};
window.removeFromCart = (idx) => {
  state.cart.splice(idx, 1);
  render();
};
window.removeProductFromCart = (productId) => {
  state.cart = state.cart.filter(id => id !== productId);
  render();
};
window.applyPromo = () => {
  const val = (document.getElementById('promoInput')?.value || '').trim().toUpperCase();
  const code = getPromoCode();
  if (val === code) {
    state.mpPromoApplied = true;
    showToast(`Промокод ${code} активирован (−10% в корзине) ★`);
    render();
  } else {
    showToast(`Попробуйте промокод ${code}`);
  }
};
window.toggleMpInstallments = () => { state.mpInstallments = !state.mpInstallments; render(); };
window.toggleMpNotifs = () => { state.mpNotifs = !state.mpNotifs; render(); };
window.cancelMpOrder = (orderId) => {
  const idx = state.mpOrders.findIndex(o => o.id === orderId);
  if (idx < 0) return;
  const [removed] = state.mpOrders.splice(idx, 1);
  showToast(`Заказ #${removed.id} отменён`);
  render();
};

window.checkoutCart = (total) => {
  if (total > state.debitBalance) return showToast('Недостаточно средств на карте');
  const firstProd = state.products.find(p => p.id === state.cart[0]);
  state.debitBalance -= total;
  state.transactions.unshift({ icon: 'S', title: 'Smile Shop · Заказ', time: 'Только что', amount: -total });
  if (firstProd) {
    state.mpOrders.unshift({
      id: Math.floor(4900 + Math.random() * 900),
      productId: firstProd.id,
      store: firstProd.store,
      title: state.cart.length > 1 ? `${firstProd.title} и ещё ${state.cart.length - 1}` : firstProd.title,
      info: state.mpPvz,
      status: 'В пути',
      delivered: false,
      rating: 0,
      review: '',
    });
  }
  state.cart = [];
  state.mpTab = 'orders';
  showToast(`Заказ оплачен (${fmtRub(total)})! Кэшбэк начислен ★`);
  render();
};

let _mpOrderReviewStars = 5;
window.openMpOrderReviewModal = (orderId) => {
  const ord = state.mpOrders.find(o => o.id === orderId);
  if (!ord || !ord.delivered) return;
  _mpOrderReviewStars = 5;
  openModal(`
    <div class="sheet-handle"></div>
    <div class="row-between">
      <div class="section-heading">Отзыв о товаре</div>
      <button class="btn-dark btn-sm" onclick="closeModal()">✕</button>
    </div>
    <div class="text-pink" style="font-size:12px;">Заказ #${ord.id} · ${ord.title}</div>
    <div class="star-picker" id="mpOrderStarPicker">
      ${[1,2,3,4,5].map(n => `<button class="star-btn ${n <= _mpOrderReviewStars ? 'active' : ''}" onclick="setMpOrderReviewStars(${n})">★</button>`).join('')}
    </div>
    <textarea id="mpOrderReviewText" class="form-field" rows="3" placeholder="Поделитесь впечатлением о полученном товаре..."></textarea>
    <button class="btn-pink btn-full" onclick="submitMpOrderReview(${ord.id})">Опубликовать отзыв ★</button>
  `);
};

window.setMpOrderReviewStars = (n) => {
  _mpOrderReviewStars = n;
  const picker = document.getElementById('mpOrderStarPicker');
  if (picker) {
    picker.innerHTML = [1,2,3,4,5].map(i => `<button class="star-btn ${i <= n ? 'active' : ''}" onclick="setMpOrderReviewStars(${i})">★</button>`).join('');
  }
};

window.submitMpOrderReview = (orderId) => {
  const ord = state.mpOrders.find(o => o.id === orderId);
  if (!ord) return;
  const txt = (document.getElementById('mpOrderReviewText')?.value || '').trim();
  if (!txt) return showToast('Напишите текст отзыва');
  ord.rating = _mpOrderReviewStars;
  ord.review = txt;
  const prod = state.products.find(p => p.id === ord.productId);
  if (prod) prod.reviews += 1;
  closeModal();
  showToast('Спасибо! Отзыв о заказе опубликован ★');
  render();
};

// Purchased items reviews (read-only list modal + leave review modal in LK)
window.openMpPurchasedReviewsModal = (itemId) => {
  const item = state.mpPurchased.find(x => x.id === itemId);
  if (!item) return;
  const avg = item.reviews.length
    ? (item.reviews.reduce((s, r) => s + r.rating, 0) / item.reviews.length).toFixed(1)
    : '5.0';
  openModal(`
    <div class="sheet-handle"></div>
    <div class="row-between" style="align-items:flex-start;gap:10px;">
      <div class="row-center" style="gap:10px;min-width:0;flex:1;">
        <img src="${item.img}" style="width:48px;height:48px;border-radius:10px;background:#fff;padding:4px;object-fit:contain;flex-shrink:0;border:1px solid var(--border-dark);" alt="${item.title}" />
        <div style="min-width:0;">
          <div class="section-heading" style="font-size:15px;line-height:1.25;">Отзывы · ${item.title}</div>
          <div class="text-pink" style="font-size:11px;margin-top:2px;">★ ${avg} · ${item.reviews.length} отз. · ${item.store}</div>
        </div>
      </div>
      <button class="btn-dark btn-sm" onclick="closeModal()">✕</button>
    </div>

    <div style="display:flex;flex-direction:column;gap:8px;max-height:260px;overflow-y:auto;padding-right:2px;">
      ${item.reviews.map(r => `
        <div class="card" style="padding:10px;gap:4px;">
          <div class="row-between" style="font-size:11px;gap:6px;">
            <span style="font-weight:700;">${r.author}</span>
            <span class="text-pink">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)} · ${r.date}</span>
          </div>
          <div class="text-pink" style="font-size:12px;line-height:1.4;">${r.text}</div>
        </div>
      `).join('')}
    </div>

    <div class="row-between" style="gap:8px;">
      ${item.rating === 0
        ? `<button class="btn-pink btn-full" onclick="openMpPurchasedReviewModal('${item.id}')">★ Оставить свой отзыв</button>`
        : `<span class="text-muted" style="font-size:11px;">Вы уже оценили этот товар ✓</span>`}
      <button class="btn-dark" onclick="closeModal()">Закрыть</button>
    </div>
  `);
};

let _mpPurchasedReviewStars = 5;
window.openMpPurchasedReviewModal = (itemId) => {
  const item = state.mpPurchased.find(x => x.id === itemId);
  if (!item) return;
  _mpPurchasedReviewStars = 5;
  openModal(`
    <div class="sheet-handle"></div>
    <div class="row-between">
      <div class="section-heading">Отзыв о покупке</div>
      <button class="btn-dark btn-sm" onclick="closeModal()">✕</button>
    </div>
    <div class="row-center" style="gap:10px;">
      <img src="${item.img}" style="width:44px;height:44px;border-radius:10px;background:#fff;padding:3px;object-fit:contain;flex-shrink:0;border:1px solid var(--border-dark);" alt="${item.title}" />
      <div style="min-width:0;">
        <div style="font-size:13px;font-weight:700;line-height:1.25;">${item.title}</div>
        <div class="text-pink" style="font-size:11px;">${item.store} · Куплено ${item.date}</div>
      </div>
    </div>
    <div class="star-picker" id="mpPurchasedStarPicker">
      ${[1,2,3,4,5].map(n => `<button class="star-btn ${n <= _mpPurchasedReviewStars ? 'active' : ''}" onclick="setMpPurchasedReviewStars(${n})">★</button>`).join('')}
    </div>
    <textarea id="mpPurchasedReviewText" class="form-field" rows="3" placeholder="Поделитесь впечатлением о купленном товаре..."></textarea>
    <button class="btn-pink btn-full" onclick="submitMpPurchasedReview('${item.id}')">Опубликовать отзыв ★</button>
  `);
};

window.setMpPurchasedReviewStars = (n) => {
  _mpPurchasedReviewStars = n;
  const picker = document.getElementById('mpPurchasedStarPicker');
  if (picker) {
    picker.innerHTML = [1,2,3,4,5].map(i => `<button class="star-btn ${i <= n ? 'active' : ''}" onclick="setMpPurchasedReviewStars(${i})">★</button>`).join('');
  }
};

window.submitMpPurchasedReview = (itemId) => {
  const item = state.mpPurchased.find(x => x.id === itemId);
  if (!item) return;
  const txt = (document.getElementById('mpPurchasedReviewText')?.value || '').trim();
  if (!txt) return showToast('Напишите текст отзыва');
  item.rating = _mpPurchasedReviewStars;
  item.review = txt;
  item.reviews.unshift({
    author: getUserDisplayName(),
    rating: _mpPurchasedReviewStars,
    date: 'Только что',
    text: txt,
  });
  closeModal();
  showToast('Спасибо! Ваш отзыв о товаре опубликован ★');
  render();
};
window.setCourseView = (v) => { state.courseView = v; render(); };
window.toggleCourseMenu = () => { state.courseMenuOpen = !state.courseMenuOpen; render(); };
window.toggleCourseSection = (name) => { state.courseExpandedCat = state.courseExpandedCat === name ? '' : name; render(); };
window.selectCourseSubCat = (cat, sub) => {
  state.courseCat = cat;
  state.courseSubCat = sub;
  state.courseMenuOpen = false;
  showToast(sub ? `Направление: ${sub}` : `Категория: ${cat}`);
  render();
};
window.setCourseCat = (c) => { state.courseCat = c; state.courseSubCat = ''; render(); };
window.setCourseQuery = (v) => { state.courseQuery = v; renderKeepFocus('courseSearchInput'); };
window.toggleCourseFav = (id) => {
  const idx = state.courseFavs.indexOf(id);
  if (idx >= 0) {
    state.courseFavs.splice(idx, 1);
    showToast('Курс удалён из избранного');
  } else {
    state.courseFavs.push(id);
    showToast('Курс добавлен в избранное ♥');
  }
  render();
};

let _completedCourseReviewStars = 5;
window.openCompletedCourseReviewModal = (id) => {
  const cc = state.completedCourses.find(c => c.id === id);
  if (!cc) return;
  _completedCourseReviewStars = 5;
  openModal(`
    <div class="sheet-handle"></div>
    <div class="row-between">
      <div class="section-heading">Отзыв о курсе</div>
      <button class="btn-dark btn-sm" onclick="closeModal()">✕</button>
    </div>
    <div class="text-pink" style="font-size:12px;">${cc.title} · пройден ${cc.completedDate}</div>
    <div class="star-picker" id="completedCourseStarPicker">
      ${[1,2,3,4,5].map(n => `<button class="star-btn ${n <= _completedCourseReviewStars ? 'active' : ''}" onclick="setCompletedCourseReviewStars(${n})">★</button>`).join('')}
    </div>
    <textarea id="completedCourseReviewText" class="form-field" rows="3" placeholder="Поделитесь впечатлением о пройденном курсе..."></textarea>
    <button class="btn-pink btn-full" onclick="submitCompletedCourseReview('${cc.id}')">Опубликовать отзыв ★</button>
  `);
};

window.setCompletedCourseReviewStars = (n) => {
  _completedCourseReviewStars = n;
  const picker = document.getElementById('completedCourseStarPicker');
  if (picker) {
    picker.innerHTML = [1,2,3,4,5].map(i => `<button class="star-btn ${i <= n ? 'active' : ''}" onclick="setCompletedCourseReviewStars(${i})">★</button>`).join('');
  }
};

window.submitCompletedCourseReview = (id) => {
  const cc = state.completedCourses.find(c => c.id === id);
  if (!cc) return;
  const txt = (document.getElementById('completedCourseReviewText')?.value || '').trim();
  if (!txt) {
    showToast('Напишите текст отзыва');
    return;
  }
  cc.rating = _completedCourseReviewStars;
  cc.review = txt;
  const cr = COURSE_CATALOG.find(c => c.id === id);
  if (cr) {
    cr.reviews.unshift({
      author: getUserDisplayName(),
      rating: _completedCourseReviewStars,
      date: 'Только что',
      text: txt,
    });
    const avg = cr.reviews.reduce((s, r) => s + r.rating, 0) / cr.reviews.length;
    cr.rating = avg.toFixed(1);
  }
  closeModal();
  showToast('Спасибо! Ваш отзыв о курсе опубликован ✓');
  render();
};

window.openCourseDetailModal = (id) => {
  const cr = COURSE_CATALOG.find(c => c.id === id);
  if (!cr) return;
  const enrolled = state.myCourses.some(m => m.id === cr.id);
  const completed = state.completedCourses.some(c => c.id === cr.id);
  const isFav = state.courseFavs.includes(cr.id);
  openModal(`
    <div class="sheet-handle"></div>
    <div class="row-between" style="align-items:flex-start;gap:10px;">
      <div class="row-center" style="gap:12px;min-width:0;flex:1;">
        <img src="${cr.img}" class="emo-thumb" style="width:56px;height:56px;background:#fff;padding:4px;object-fit:contain;flex-shrink:0;" alt="${cr.title}" />
        <div style="min-width:0;">
          <div class="section-heading" style="font-size:16px;line-height:1.2;">${cr.title}</div>
          <div class="text-pink" style="font-size:11px;margin-top:3px;">${cr.meta} · ${cr.lessons} уроков</div>
        </div>
      </div>
      <div class="row-center" style="gap:6px;flex-shrink:0;">
        <button class="studio-fav-btn ${isFav ? 'active' : ''}" onclick="toggleCourseFav('${cr.id}');openCourseDetailModal('${cr.id}')" title="${isFav ? 'Убрать из избранного' : 'В избранное'}">${isFav ? '♥' : '♡'}</button>
        <span class="tag-pill">★ ${cr.rating}</span>
      </div>
    </div>

    <div style="font-size:13px;line-height:1.5;">${cr.desc}</div>

    <div class="card" style="padding:12px;gap:6px;">
      <div style="font-size:12px;font-weight:700;">Чему вы научитесь</div>
      ${cr.syllabus.map(item => `
        <div style="font-size:12px;line-height:1.4;display:flex;gap:6px;">
          <span class="text-pink" style="font-weight:700;">✓</span>
          <span>${item}</span>
        </div>
      `).join('')}
    </div>

    <div style="display:flex;flex-direction:column;gap:8px;">
      <div class="row-between">
        <span style="font-size:13px;font-weight:700;">Отзывы студентов (${cr.reviews.length})</span>
        <span class="text-pink" style="font-size:11px;">Средняя оценка: ★ ${cr.rating}</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;max-height:190px;overflow-y:auto;padding-right:2px;">
        ${cr.reviews.map(rv => `
          <div class="card" style="padding:10px 12px;gap:4px;">
            <div class="row-between">
              <span style="font-size:12px;font-weight:700;">${rv.author}</span>
              <span class="text-pink" style="font-size:11px;font-weight:700;">${'★'.repeat(rv.rating)}${'☆'.repeat(5 - rv.rating)} · ${rv.date}</span>
            </div>
            <div style="font-size:12px;line-height:1.4;">${rv.text}</div>
          </div>
        `).join('')}
      </div>
      <div class="text-muted" style="font-size:11px;">Оставить отзыв можно после прохождения курса в разделе «Мои курсы».</div>
    </div>

    <div class="row-between" style="gap:8px;flex-wrap:wrap;">
      <div>
        <div class="text-pink" style="font-size:10px;">Стоимость</div>
        <div style="font-size:15px;font-weight:800;">${cr.price}</div>
      </div>
      <div class="row-center" style="gap:8px;flex-wrap:wrap;">
        ${completed
          ? `<button class="btn-pink" onclick="closeModal();setCourseView('my')">В пройденных →</button>`
          : (enrolled
            ? `<button class="btn-pink" onclick="closeModal();setCourseView('my')">Перейти к урокам →</button><button class="btn-danger btn-sm" onclick="dropCourse('${cr.id}');closeModal()">Покинуть курс</button>`
            : `<button class="btn-pink" onclick="enrollCourse('${cr.id}');closeModal()">Записаться на курс</button>`)}
        <button class="btn-dark" onclick="closeModal()">Закрыть</button>
      </div>
    </div>
  `);
};

window.enrollCourse = (id) => {
  const cr = COURSE_CATALOG.find(c => c.id === id);
  if (!cr) return;
  if (!state.myCourses.some(m => m.id === id)) {
    state.myCourses.unshift({ id: cr.id, title: cr.title, cat: cr.cat, progress: 0, lesson: 1, totalLessons: cr.lessons });
  }
  showToast(`Вы записались на «${cr.title}» ★`);
  render();
};
window.advanceCourse = (id) => {
  const idx = state.myCourses.findIndex(m => m.id === id);
  const mc = idx >= 0 ? state.myCourses[idx] : state.myCourses[0];
  if (!mc) return;
  mc.lesson = Math.min(mc.totalLessons, mc.lesson + 1);
  mc.progress = Math.min(100, Math.round((mc.lesson / mc.totalLessons) * 100));
  if (mc.progress >= 100) {
    state.myCourses = state.myCourses.filter(m => m.id !== mc.id);
    if (!state.completedCourses.some(c => c.id === mc.id)) {
      state.completedCourses.unshift({
        id: mc.id,
        title: mc.title,
        cat: mc.cat,
        completedDate: 'Сегодня',
        rating: 0,
        review: '',
      });
    }
    showToast(`Курс «${mc.title}» завершён! Теперь можно оставить отзыв ★`);
  } else {
    showToast(`Урок пройден! Прогресс: ${mc.progress}% ★`);
  }
  render();
};
window.dropCourse = (id) => {
  const removed = state.myCourses.find(m => m.id === id);
  state.myCourses = state.myCourses.filter(m => m.id !== id);
  showToast(removed ? `Вы покинули курс «${removed.title}»` : 'Вы покинули курс');
  render();
};
window.setMedTab = (t) => { state.medTab = t; render(); };
window.setMedQuery = (v) => { state.medQuery = v; renderKeepFocus('medSearchInput'); };
window.setMedAskSpec = (sp) => { state.medAskSpec = sp; render(); };
window.toggleMedAskAnon = () => { state.medAskAnon = !state.medAskAnon; render(); };
window.submitMedQuestion = (price = 490) => {
  const text = (document.getElementById('medAskText')?.value || '').trim();
  if (!text) return showToast('Введите текст вопроса врачу');
  if (state.debitBalance < price) return showToast('Недостаточно средств на карте •• 4821');
  state.debitBalance -= price;
  state.transactions.unshift({
    icon: 'З',
    title: `Здравница · Вопрос врачу (${state.medAskSpec})`,
    cat: 'Медицина',
    time: 'Только что',
    amount: -price,
  });
  state.medQuestions.unshift({
    id: Date.now(),
    spec: state.medAskSpec,
    date: 'Только что',
    question: text,
    doctor: '',
    answer: '',
    status: state.medAskAnon ? `Оплачено ${price} ₽ · анонимно` : `Оплачено ${price} ₽ · отправлен`,
  });
  showToast(`Оплачено ${price} ₽ · вопрос отправлен (${state.medAskSpec}) ★`);
  render();
};
window.selectMedSlot = (docId, slot) => {
  state.medSelectedSlots[docId] = slot;
  render();
};

// Doctor Reviews Modal (read-only when browsing doctors)
window.openDoctorReviewsModal = (docId) => {
  const doc = state.medDoctors.find(d => d.id === docId);
  if (!doc) return;
  openModal(`
    <div class="sheet-handle"></div>
    <div class="row-between">
      <div class="section-heading">Отзывы · ${doc.name}</div>
      <button class="btn-dark btn-sm" onclick="closeModal()">✕</button>
    </div>
    <div class="text-pink" style="font-size:12px;">${doc.role}</div>
    <div style="display:flex;flex-direction:column;gap:8px;max-height:260px;overflow-y:auto;">
      ${doc.reviews.map(r => `
        <div class="card" style="padding:10px;gap:4px;">
          <div class="row-between" style="font-size:11px;">
            <span style="font-weight:700;">${r.author}</span>
            <span class="text-pink">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)} · ${r.date}</span>
          </div>
          <div class="text-pink" style="font-size:12px;line-height:1.35;">${r.text}</div>
        </div>
      `).join('')}
    </div>
    <div class="text-muted" style="font-size:11px;">Оставить отзыв можно после завершённого приёма в разделе «Приёмы».</div>
    <button class="btn-dark btn-full" onclick="closeModal()">Закрыть</button>
  `);
};

// Completed Medical Visit Review Modal (only in "Приёмы" / "Медкарта")
let _medVisitReviewStars = 5;
window.openMedVisitReviewModal = (visitId) => {
  const v = state.medPastVisits.find(x => x.id === visitId);
  if (!v) return;
  _medVisitReviewStars = 5;
  openModal(`
    <div class="sheet-handle"></div>
    <div class="row-between">
      <div class="section-heading">Отзыв о враче</div>
      <button class="btn-dark btn-sm" onclick="closeModal()">✕</button>
    </div>
    <div class="text-pink" style="font-size:12px;">${v.doctor} · ${v.role} (${v.date})</div>
    <div class="star-picker" id="medVisitStarPicker">
      ${[1,2,3,4,5].map(n => `<button class="star-btn ${n <= _medVisitReviewStars ? 'active' : ''}" onclick="setMedVisitReviewStars(${n})">★</button>`).join('')}
    </div>
    <textarea id="medVisitReviewText" class="form-field" rows="3" placeholder="Напишите впечатление о приёме..."></textarea>
    <button class="btn-pink btn-full" onclick="submitMedVisitReview(${v.id})">Опубликовать отзыв ★</button>
  `);
};

window.setMedVisitReviewStars = (n) => {
  _medVisitReviewStars = n;
  const picker = document.getElementById('medVisitStarPicker');
  if (picker) {
    picker.innerHTML = [1,2,3,4,5].map(i => `<button class="star-btn ${i <= n ? 'active' : ''}" onclick="setMedVisitReviewStars(${i})">★</button>`).join('');
  }
};

window.submitMedVisitReview = (visitId) => {
  const v = state.medPastVisits.find(x => x.id === visitId);
  if (!v) return;
  const txt = (document.getElementById('medVisitReviewText')?.value || '').trim();
  if (!txt) return showToast('Напишите текст отзыва');
  v.rating = _medVisitReviewStars;
  v.review = txt;
  const doc = state.medDoctors.find(d => d.id === v.docId);
  if (doc) {
    doc.reviews.unshift({
      author: getUserDisplayName(),
      rating: _medVisitReviewStars,
      date: 'Только что',
      text: txt,
    });
  }
  closeModal();
  showToast('Отзыв о приёме опубликован ★');
  render();
};

window.bookDoctor = (name, role, slot) => {
  const item = {
    id: Date.now(),
    doc: `${role.split(' · ')[0]} · ${name}`,
    info: `Сегодня, ${slot} · ${role.split(' · ')[1] || 'Клиника'}`,
  };
  state.medBookings.unshift(item);
  state.medUpcoming = item;
  showToast(`Вы записаны к ${name} на ${slot} ★`);
  render();
};

window.cancelMedBooking = (bookingId) => {
  const idx = state.medBookings.findIndex(b => b.id === bookingId);
  if (idx < 0) return;
  const [removed] = state.medBookings.splice(idx, 1);
  state.medUpcoming = state.medBookings[0] || null;
  showToast(`Запись «${removed.doc}» отменена`);
  render();
};

// =========================================================================
// VIRTUAL BANK & ECOSYSTEM ASSISTANT (Full-screen chat)
// =========================================================================
const BANK_SCREENS = ['home', 'payments', 'chats', 'services', 'history'];

function getAssistantReply(text) {
  const q = text.toLowerCase();
  const total = state.debitBalance + state.savingsBalance;
  const unpaid = state.bills.filter(b => !b.paid);

  if (q.includes('оператор') || q.includes('человек') || q.includes('жив') || q.includes('не помог') || q.includes('эскалац') || q.includes('жалоб') || q.includes('поддержк')) {
    return {
      escalate: true,
      text: 'Поняла, вопрос требует участия специалиста! Передаю историю нашего диалога живому оператору поддержки — секунду ★',
    };
  }
  if (q.includes('баланс') || q.includes('денег') || q.includes('сколько') || q.includes('накоплен')) {
    return {
      text: `Общий баланс: ${fmtBal(total)}. На основной карте •• 4821 — ${fmtRub(state.debitBalance)}, на накопительном счёте (16%) — ${fmtRub(state.savingsBalance)} ★`,
      actionLabel: 'История операций →',
      actionScreen: 'history',
    };
  }
  if (q.includes('счета') || q.includes('жкх') || q.includes('неоплач')) {
    if (!unpaid.length) return { text: 'Все счета уже оплачены — задолженностей нет! ♥' };
    const list = unpaid.map(b => `«${b.title}» (${fmtRub(b.amount)})`).join(', ');
    return {
      text: `У тебя ${unpaid.length} неоплаченных счёта: ${list}. Оплатить можно в 1 клик во вкладке «Платежи».`,
      actionLabel: 'Перейти в Платежи →',
      actionScreen: 'payments',
    };
  }
  if (q.includes('перевод') || q.includes('перевест') || q.includes('сбп') || q.includes('qr')) {
    return {
      text: 'Переводы по СБП без комиссии до 100 000 ₽/мес! В разделе «Платежи» можно перевести по номеру телефона, карте, между своими счетами или оплатить по QR.',
      actionLabel: 'Открыть Платежи →',
      actionScreen: 'payments',
    };
  }
  if (q.includes('кэшбэк') || q.includes('кешбэк') || q.includes('промокод') || q.includes('бонус')) {
    return {
      text: `За ноябрь уже начислено +1 420 ₽ кэшбэка! А в «Smile Shop» действует промокод ${getPromoCode()} – даёт −10% в корзине ★`,
      actionLabel: 'Открыть Smile Shop →',
      actionScreen: 'marketplace',
    };
  }
  if (q.includes('истори') || q.includes('операц') || q.includes('расход') || q.includes('трат')) {
    return {
      text: `В истории сейчас ${state.transactions.length} операций, расходы за ноябрь – 42 180 ₽. Там есть поиск и фильтры по расходам/пополнениям.`,
      actionLabel: 'Открыть Историю →',
      actionScreen: 'history',
    };
  }
  if (q.includes('карт') && (q.includes('блок') || q.includes('потеря') || q.includes('безопас'))) {
    return { text: 'Если карта •• 4821 потерялась, её можно временно заморозить – деньги останутся в безопасности, а разморозить карту можно в любой момент.' };
  }
  if (q.includes('такси') || q.includes('карет') || q.includes('доехат') || q.includes('машин')) {
    return {
      text: 'В сервисе «Карета (подана)» можно выбрать тариф (Эконом, Бизнес, Доставка), указать комментарий водителю и опции (детское кресло, питомец, кондиционер и др.).',
      actionLabel: 'Открыть Карета (подана) →',
      actionScreen: 'taxi',
    };
  }
  if (q.includes('карт') || q.includes('мой город') || q.includes('транспорт') || q.includes('навигатор') || q.includes('заправ')) {
    return {
      text: 'В сервисе «Мой город» работает живая карта с навигатором, заправками и мульти-фильтром транспорта.',
      actionLabel: 'Открыть Мой город →',
      actionScreen: 'maps',
    };
  }
  if (q.includes('фитнес') || q.includes('гантельк') || q.includes('трениров') || q.includes('зал') || q.includes('йог') || q.includes('балл')) {
    return {
      text: `У тебя сейчас ${state.fitPoints} балла абонемента и ${state.fitBookings.length} активных записей. В «Гантельке» можно листать недели, фильтровать занятия, добавлять студии в избранное и отменять записи с возвратом баллов.`,
      actionLabel: 'Открыть Гантельку →',
      actionScreen: 'fitness',
    };
  }
  if (q.includes('интернет') || q.includes('провайдер') || q.includes('дом онлайн') || q.includes('роутер') || q.includes('договор')) {
    return {
      text: `Договор № 4920184 активен, баланс «Дом онлайн» – ${state.ispBalance} ₽. Внутри раздела есть кнопка «Поддержка» с чатом, вызовом мастера и перезагрузкой линии.`,
      actionLabel: 'Открыть Дом онлайн →',
      actionScreen: 'internet',
    };
  }
  if (q.includes('мастер') || q.includes('услуг') || q.includes('ноготоч') || q.includes('молоточ') || q.includes('ремонт') || q.includes('уборк') || q.includes('заявк')) {
    return {
      text: `В «Ноготочки – молоточки» можно выбрать категорию специалистов, написать мастеру в чат, создать заявку или оставить отзыв в «Истории обращений». Активных заявок: ${state.profiOrders.length}.`,
      actionLabel: 'Открыть Ноготочки – молоточки →',
      actionScreen: 'profi',
    };
  }
  if (q.includes('маркет') || q.includes('smile') || q.includes('товар') || q.includes('корзин') || q.includes('купит') || q.includes('магаз')) {
    return {
      text: `В «Smile Shop» открыт «Каталог товаров» – есть любой бренд как витрина. Сейчас в корзине товаров: ${state.cart.length} шт. Не забудь промокод ${getPromoCode()} на −10%!`,
      actionLabel: 'Открыть Smile Shop →',
      actionScreen: 'marketplace',
    };
  }
  if (q.includes('курс') || q.includes('ботаник') || q.includes('обучен') || q.includes('учеб') || q.includes('образован')) {
    return {
      text: `В «Ботанике» есть меню по направлениям и раздел «Мои курсы» (сейчас ты записана на ${state.myCourses.length} курс(а)).`,
      actionLabel: 'Открыть Ботаник →',
      actionScreen: 'courses',
    };
  }
  if (q.includes('врач') || q.includes('медицин') || q.includes('здравниц') || q.includes('поликлиник') || q.includes('запис') || q.includes('больниц')) {
    const medStatus = state.medUpcoming
      ? `Ближайшая запись: ${state.medUpcoming.doc} (${state.medUpcoming.info}).`
      : 'Сейчас предстоящих записей к врачу нет.';
    return {
      text: `${medStatus} В «Здравнице» можно выбрать время приёма, отменить запись, почитать отзывы о врачах или задать вопрос дежурному врачу онлайн.`,
      actionLabel: 'Открыть Здравницу →',
      actionScreen: 'medicine',
    };
  }
  if (q.includes('сервис') || q.includes('экосистем') || q.includes('навигац') || q.includes('где найти') || q.includes('что умеешь')) {
    return {
      text: 'В хабе «Сервисы» собрано всё: Мой город, Карета (подана), Гантелька, Дом онлайн, Ноготочки – молоточки, Smile Shop, Ботаник и Здравница. Напиши название любого сервиса – сразу открою!',
      actionLabel: 'Открыть все Сервисы →',
      actionScreen: 'services',
    };
  }
  if (q.includes('привет') || q.includes('здравств') || q.includes('хай')) {
    return { text: 'Привет! 🖤 Спрашивай про банк, переводы, навигацию или любой из 8 сервисов экосистемы – помогу и сразу перекину куда нужно!' };
  }
  if (q.includes('спасибо') || q.includes('пасиб')) {
    return { text: 'Всегда рада помочь! Если понадобится что-то ещё – я в правом нижнем углу на всех страницах банка ♥' };
  }
  return {
    text: 'Я могу подсказать по балансу, переводам, кэшбэку и счетам, а также помочь с любым сервисом: Мой город, Карета (подана), Гантелька, Дом онлайн, Ноготочки – молоточки, Smile Shop, Ботаник и Здравница. Выбери подсказку ниже или напиши, что ищешь ★',
  };
}

function renderAssistant() {
  const theme = document.body.dataset.theme;
  const isKb = theme === 'killbill';
  const isClassic = theme === 'classic';
  const botName = getAssistantName();
  const quickPrompts = state.assistantEscalated
    ? ['Проверить перевод', 'Оспорить списание', isKb ? 'Вернуть Пэй Мэя' : (isClassic ? 'Вернуть Марка' : 'Вернуть MoLLy_2007')]
    : [
        'Позвать оператора',
        'Мой баланс',
        'Неоплаченные счета',
        'Что есть в сервисах?',
        'Гантелька и мои баллы',
        'Smile Shop и промокод',
        'Запись к врачу',
      ];
  return `
    <div class="assistant-screen">
      <div class="nav-header">
        <div class="nav-left">
          <button class="back-btn" onclick="goBack()">←</button>
          <img src="${state.assistantEscalated ? 'assets/profi_av_02.jpg' : 'assets/emo_assistant.jpg'}" class="assistant-avatar-lg" alt="Поддержка" />
          <div>
            <div class="nav-title" style="font-size:15px;">${state.assistantEscalated ? 'Оператор Анна · 24/7' : (isKb ? 'Пэй Мэй' : (isClassic ? 'Марк' : 'MoLLy_2007 ★'))}</div>
            <div class="text-pink" style="font-size:11px;">${state.assistantEscalated ? '● Живой оператор поддержки' : (isKb ? '● Мастер-наставник · Поддержка и сервисы' : '● Онлайн · Поддержка и сервисы')}</div>
          </div>
        </div>
        ${state.assistantEscalated
          ? `<button class="pill-btn" style="font-size:10px;padding:4px 8px;" onclick="returnToMolly()">${botName}</button>`
          : `<button class="pill-btn" style="font-size:10px;padding:4px 8px;" onclick="escalateToOperator()">Оператор</button>`}
      </div>

      <div class="assistant-messages" id="assistantChatBody">
        ${state.assistantMessages.map(m => m.from === 'user' ? `
          <div class="assistant-row user">
            <div class="msg-bubble msg-out">${m.text}</div>
          </div>
        ` : m.from === 'system' ? `
          <div style="text-align:center;font-size:11px;color:var(--muted-pink);padding:4px 8px;">${m.text.replace(/MoLLy_2007/g, botName)}</div>
        ` : `
          <div class="assistant-row">
            <img src="${m.from === 'operator' ? 'assets/profi_av_02.jpg' : 'assets/emo_assistant.jpg'}" class="assistant-avatar-sm" alt="" />
            <div class="msg-bubble msg-in" style="display:flex;flex-direction:column;gap:8px;">
              ${m.from === 'operator' ? `<div style="font-size:10px;font-weight:700;color:var(--hot-pink);">Оператор Анна</div>` : ''}
              <div>${isKb
                ? m.text.replace(/MoLLy_2007/g, 'Пэй Мэй').replace(/Привет, Наталия! ★ Я Пэй Мэй/g, 'Приветствую, Наталия. Я Пэй Мэй')
                : (isClassic
                  ? m.text.replace(/MoLLy_2007/g, 'Марк').replace(/ ★/g, '').replace(/ ♥/g, '').replace(/Всегда рада помочь/g, 'Всегда рад помочь')
                  : m.text)}</div>
              ${m.actionScreen ? `
                <button class="btn-pink btn-sm" style="align-self:flex-start;" onclick="go('${m.actionScreen}')">${m.actionLabel}</button>
              ` : ''}
            </div>
          </div>
        `).join('')}
      </div>

      <div class="assistant-composer">
        <div class="chips-row">
          ${quickPrompts.map(q => `
            <button class="chip" onclick="sendAssistantMessage('${q}')">${q}</button>
          `).join('')}
        </div>
        <div class="row-center" style="gap:8px;">
          <input id="assistantInput" class="form-field" style="flex:1;" placeholder="${state.assistantEscalated ? 'Напишите оператору Анне...' : (isKb ? 'Напиши Пэй Мэю...' : (isClassic ? 'Напишите Марку...' : 'Напиши MoLLy_2007...'))}" onkeydown="if(event.key==='Enter')sendAssistantMessage()" />
          <button class="btn-pink" onclick="sendAssistantMessage()">→</button>
        </div>
      </div>
    </div>
  `;
}

window.escalateToOperator = () => {
  if (state.assistantEscalated) return;
  state.assistantEscalated = true;
  state.assistantMessages.push({
    from: 'bot',
    text: 'Передаю диалог живому специалисту поддержки — вся переписка сохранится ★',
  });
  state.assistantMessages.push({
    from: 'system',
    text: '— К чату подключилась оператор Анна (Поддержка 24/7) —',
  });
  state.assistantMessages.push({
    from: 'operator',
    text: 'Здравствуйте, Наталия! Я оператор Анна, уже вижу ваш вопрос. Подскажите детали — решу всё вручную прямо сейчас 🖤',
  });
  render();
  requestAnimationFrame(() => {
    const body = document.getElementById('assistantChatBody');
    if (body) body.scrollTop = body.scrollHeight;
  });
};

window.returnToMolly = () => {
  state.assistantEscalated = false;
  state.assistantMessages.push({
    from: 'system',
    text: '— Диалог снова ведёт MoLLy_2007 ★ —',
  });
  state.assistantMessages.push({
    from: 'bot',
    text: 'Я снова на связи! Если понадобится оператор — просто нажми «Оператор» сверху ★',
  });
  render();
  requestAnimationFrame(() => {
    const body = document.getElementById('assistantChatBody');
    if (body) body.scrollTop = body.scrollHeight;
  });
};

window.sendAssistantMessage = (customText) => {
  const inp = document.getElementById('assistantInput');
  const txt = (typeof customText === 'string' ? customText : (inp?.value || '')).trim();
  if (!txt) return;

  if (txt === 'Вернуть MoLLy_2007' || txt === 'Вернуть Пэй Мэя' || txt === 'Вернуть Марка') {
    window.returnToMolly();
    return;
  }

  state.assistantMessages.push({ from: 'user', text: txt });

  if (state.assistantEscalated) {
    state.assistantMessages.push({
      from: 'operator',
      text: 'Приняла в работу! Уже проверяю данные по вашей карте •• 4821 — вернусь с точным ответом в течение минуты ★',
    });
  } else {
    const reply = getAssistantReply(txt);
    if (reply.escalate) {
      state.assistantEscalated = true;
      state.assistantMessages.push({ from: 'bot', text: reply.text });
      state.assistantMessages.push({ from: 'system', text: '— К чату подключилась оператор Анна (Поддержка 24/7) —' });
      state.assistantMessages.push({
        from: 'operator',
        text: 'Здравствуйте, Наталия! Я оператор Анна, уже изучила вашу переписку с MoLLy_2007. Чем именно помочь?',
      });
    } else {
      state.assistantMessages.push({
        from: 'bot',
        text: reply.text,
        actionLabel: reply.actionLabel || '',
        actionScreen: reply.actionScreen || '',
      });
    }
  }

  render();
  requestAnimationFrame(() => {
    const body = document.getElementById('assistantChatBody');
    if (body) body.scrollTop = body.scrollHeight;
    const nextInp = document.getElementById('assistantInput');
    if (nextInp && typeof customText !== 'string') nextInp.focus();
  });
};

// =========================================================================
// MAIN RENDER LOOP
// =========================================================================
const renderers = {
  home: renderHome,
  history: renderHistory,
  assistant: renderAssistant,
  payments: renderPayments,
  chats: renderChats,
  services: renderServices,
  maps: renderMaps,
  taxi: renderTaxi,
  fitness: renderFitness,
  internet: renderInternet,
  profi: renderProfi,
  marketplace: renderMarketplace,
  courses: renderCourses,
  medicine: renderMedicine,
};

function triggerKbSlash() {
  if (document.body.dataset.theme !== 'killbill') return;
  const fx = document.getElementById('kbSlashFx');
  if (!fx) return;
  fx.classList.remove('active');
  void fx.offsetWidth;
  fx.classList.add('active');
  setTimeout(() => fx.classList.remove('active'), 450);
}

window.selectLauncherTheme = (theme) => {
  const t = ['emo', 'killbill', 'classic'].includes(theme) ? theme : 'emo';
  document.body.dataset.theme = t;
  const emoCard = document.getElementById('themeCardEmo');
  const kbCard = document.getElementById('themeCardKb');
  const clCard = document.getElementById('themeCardClassic');
  const emoBadge = document.getElementById('themeBadgeEmo');
  const kbBadge = document.getElementById('themeBadgeKb');
  const clBadge = document.getElementById('themeBadgeClassic');
  if (emoCard) emoCard.classList.toggle('active', t === 'emo');
  if (kbCard) kbCard.classList.toggle('active', t === 'killbill');
  if (clCard) clCard.classList.toggle('active', t === 'classic');
  if (emoBadge) emoBadge.textContent = t === 'emo' ? 'Выбрано ✓' : '2007';
  if (kbBadge) kbBadge.textContent = t === 'killbill' ? 'Выбрано ✓' : 'Vol. 1';
  if (clBadge) clBadge.textContent = t === 'classic' ? 'Выбрано ✓' : 'Classic';
  const mobBtn = document.getElementById('mobileThemeToggleBtn');
  if (mobBtn) {
    const lbl = mobBtn.querySelector('.theme-trigger-label');
    const txt = t === 'killbill'
      ? 'Тема: Kill Bill'
      : (t === 'classic' ? 'Тема: Классика' : 'Тема: EMO 2007');
    if (lbl) lbl.textContent = txt;
    else mobBtn.textContent = txt;
  }
  document.querySelectorAll('#mobileThemeDropdown .theme-dropdown-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.themeOpt === t);
  });
  const fabEl = document.getElementById('assistantFab');
  if (fabEl) {
    const label = t === 'killbill'
      ? 'Пэй Мэй – виртуальный помощник'
      : (t === 'classic' ? 'Марк – виртуальный помощник' : 'MoLLy_2007 – виртуальный помощник');
    fabEl.setAttribute('title', label);
    fabEl.setAttribute('aria-label', label);
  }
  if (t === 'killbill') triggerKbSlash();
};

window.chooseAppTheme = (theme) => {
  document.querySelectorAll('.theme-dropdown.open').forEach(el => el.classList.remove('open'));
  window.selectLauncherTheme(theme);
  const next = document.body.dataset.theme || 'emo';
  const mode = document.body.dataset.mode || 'choose';
  if (mode === 'web') {
    document.title = next === 'killbill'
      ? 'YeBank · KILL BILL VOL. 1 – Онлайн-банк'
      : (next === 'classic' ? 'YeBank · Классика – Онлайн-банк' : 'YeBank – Онлайн-банк');
  } else if (mode === 'mobile') {
    document.title = next === 'killbill'
      ? 'YeBank · KILL BILL VOL. 1 – Мобильный банк'
      : (next === 'classic' ? 'YeBank · Классика – Мобильный банк' : 'YeBank – Мобильный банк');
  }
  render();
};

window.toggleThemeDropdown = (e, trigger) => {
  if (e) e.stopPropagation();
  const wrap = trigger && trigger.closest('.theme-dropdown');
  if (!wrap) return;
  const wasOpen = wrap.classList.contains('open');
  document.querySelectorAll('.theme-dropdown.open').forEach(el => el.classList.remove('open'));
  if (!wasOpen) wrap.classList.add('open');
};

document.addEventListener('click', (e) => {
  if (!e.target.closest('.theme-dropdown')) {
    document.querySelectorAll('.theme-dropdown.open').forEach(el => el.classList.remove('open'));
  }
});

window.toggleAppTheme = () => {
  const cur = document.body.dataset.theme || 'emo';
  const order = ['emo', 'killbill', 'classic'];
  const next = order[(order.indexOf(cur) + 1) % order.length];
  window.chooseAppTheme(next);
};

window.setAppMode = (mode) => {
  const valid = ['choose', 'web', 'mobile'].includes(mode) ? mode : 'choose';
  document.body.dataset.mode = valid;
  const t = document.body.dataset.theme || 'emo';
  if (valid === 'web') {
    document.title = t === 'killbill'
      ? 'YeBank · KILL BILL VOL. 1 – Онлайн-банк'
      : (t === 'classic' ? 'YeBank · Классика – Онлайн-банк' : 'YeBank – Онлайн-банк');
  } else if (valid === 'mobile') {
    document.title = t === 'killbill'
      ? 'YeBank · KILL BILL VOL. 1 – Мобильный банк'
      : (t === 'classic' ? 'YeBank · Классика – Мобильный банк' : 'YeBank – Мобильный банк');
  } else {
    document.title = 'YeBank – Выбор темы и версии';
  }
  closeModal();
  if (t === 'killbill') triggerKbSlash();
  render();
};

const KB_ASSET_MAP = {
  'assets/av_boy.jpg': 'assets/kb/kb_av_budd.jpg',
  'assets/av_mama_cat.jpg': 'assets/kb/kb_av_elle.jpg',
  'assets/emo_assistant.jpg': 'assets/kb/kb_av_paimei.jpg',
  'assets/av_emo_bangs.png': 'assets/kb/kb_av_hanzo.jpg',
  'assets/av_emo_checker.png': 'assets/kb/kb_av_bill.jpg',
  'assets/av_emo_happy.png': 'assets/kb/kb_av_oren.jpg',
  'assets/av_emo_headphones.png': 'assets/kb/kb_av_elle.jpg',
  'assets/profi_av_01.jpg': 'assets/kb/kb_av_hanzo.jpg',
  'assets/profi_av_02.jpg': 'assets/kb/kb_av_elle.jpg',
  'assets/profi_av_03.jpg': 'assets/kb/kb_av_budd.jpg',
  'assets/profi_av_04.jpg': 'assets/kb/kb_av_bill.jpg',
  'assets/profi_av_05.jpg': 'assets/kb/kb_av_gogo.jpg',
  'assets/profi_av_08.jpg': 'assets/kb/kb_av_oren.jpg',
  'assets/kawaii_maps_transport.png': 'assets/kb/kb_svc_maps.jpg',
  'assets/svc_transport.png': 'assets/kb/kb_svc_maps.jpg',
  'assets/kawaii_taxi_new.jpg': 'assets/kb/kb_svc_taxi.jpg',
  'assets/kawaii_marketplace.png': 'assets/kb/kb_svc_marketplace.jpg',
  'assets/kawaii_fitness_new.jpg': 'assets/kb/kb_svc_fitness.jpg',
  'assets/svc_internet.png': 'assets/kb/kb_svc_internet.jpg',
  'assets/kawaii_profi.jpg': 'assets/kb/kb_svc_profi.jpg',
  'assets/kawaii_courses_new.jpg': 'assets/kb/kb_svc_courses.jpg',
  'assets/svc_courses.png': 'assets/kb/kb_svc_courses.jpg',
  'assets/kawaii_hospital.png': 'assets/kb/kb_svc_medicine.jpg',
  'assets/car_econ.jpg': 'assets/kb/kb_car_econ.jpg',
  'assets/car_comf.jpg': 'assets/kb/kb_car_comf.jpg',
  'assets/car_deliv.jpg': 'assets/kb/kb_car_deliv.jpg',
  'assets/fit_studio_1.jpg': 'assets/kb/kb_fit_1.jpg',
  'assets/fit_studio_2.jpg': 'assets/kb/kb_fit_2.jpg',
  'assets/fit_studio_3.jpg': 'assets/kb/kb_fit_3.jpg',
  'assets/fit_studio_4.jpg': 'assets/kb/kb_fit_4.jpg',
  'assets/fit_studio_5.jpg': 'assets/kb/kb_fit_5.jpg',
  'assets/course_data.jpg': 'assets/kb/kb_course_data.jpg',
  'assets/course_frontend.jpg': 'assets/kb/kb_course_frontend.jpg',
  'assets/course_eng.jpg': 'assets/kb/kb_course_eng.jpg',
  'assets/course_jp.jpg': 'assets/kb/kb_course_jp.jpg',
  'assets/course_fin.jpg': 'assets/kb/kb_course_fin.jpg',
  'assets/course_scratch.jpg': 'assets/kb/kb_course_scratch.jpg',
  'assets/nav_home.jpg': 'assets/kb/kb_nav_home.jpg',
  'assets/nav_payments.jpg': 'assets/kb/kb_nav_payments.jpg',
  'assets/nav_chats.jpg': 'assets/kb/kb_nav_chats.jpg',
  'assets/nav_services.jpg': 'assets/kb/kb_nav_services.jpg',
  'assets/svc_gosuslugi.png': 'assets/kb/kb_notif_bank.jpg',
  'assets/svc_mobile.png': 'assets/kb/kb_svc_mobile.jpg',
  'assets/svc_gkh.png': 'assets/kb/kb_svc_gkh.jpg',
  'assets/sticker_skull.jpg': 'assets/kb/kb_logo_emblem.svg',
  'assets/sticker_heart.jpg': 'assets/kb/kb_logo_emblem.svg',
};

function applyKillBillAssets(root = document) {
  if (document.body.dataset.theme !== 'killbill') return;
  root.querySelectorAll('img').forEach(img => {
    const raw = img.getAttribute('src') || '';
    if (raw === 'assets/av_girl.jpg') {
      img.src = (img.getAttribute('alt') === 'Анна')
        ? 'assets/kb/kb_av_oren.jpg'
        : 'assets/kb/kb_av_bride.jpg';
    } else if (raw === 'assets/av_emo_bangs.png' && img.closest('.svc-card')) {
      img.src = 'assets/kb/kb_svc_profi.jpg';
    } else if (KB_ASSET_MAP[raw]) {
      img.src = KB_ASSET_MAP[raw];
    }
  });
}

const CLASSIC_ASSET_MAP = {
  'assets/emo_assistant.jpg': 'assets/classic/av_mark.jpg',
  'assets/av_boy.jpg': 'assets/classic/cl_av_dmitry.png',
  'assets/av_mama_cat.jpg': 'assets/classic/cl_av_mama.png',
  'assets/av_emo_bangs.png': 'assets/classic/cl_av_profi_1.png',
  'assets/av_emo_checker.png': 'assets/classic/cl_av_dmitry.png',
  'assets/av_emo_happy.png': 'assets/classic/cl_av_profi_2.png',
  'assets/av_emo_headphones.png': 'assets/classic/cl_av_anna.png',
  'assets/profi_av_01.jpg': 'assets/classic/cl_av_profi_1.png',
  'assets/profi_av_02.jpg': 'assets/classic/cl_av_profi_2.png',
  'assets/profi_av_03.jpg': 'assets/classic/cl_av_profi_3.png',
  'assets/profi_av_04.jpg': 'assets/classic/cl_av_profi_4.png',
  'assets/profi_av_05.jpg': 'assets/classic/cl_av_profi_5.png',
  'assets/profi_av_06.jpg': 'assets/classic/cl_av_dmitry.png',
  'assets/profi_av_07.jpg': 'assets/classic/cl_av_anna.png',
  'assets/profi_av_08.jpg': 'assets/classic/cl_av_profi_5.png',
  'assets/profi_av_09.jpg': 'assets/classic/cl_av_profi_4.png',
  'assets/profi_av_10.jpg': 'assets/classic/cl_av_mama.png',
  'assets/kawaii_maps_transport.png': 'assets/classic/cl_svc_maps.png',
  'assets/svc_transport.png': 'assets/classic/cl_svc_maps.png',
  'assets/kawaii_taxi_new.jpg': 'assets/classic/cl_svc_taxi.png',
  'assets/kawaii_fitness_new.jpg': 'assets/classic/cl_svc_fitness.png',
  'assets/svc_internet.png': 'assets/classic/cl_svc_internet.png',
  'assets/kawaii_profi.jpg': 'assets/classic/cl_svc_profi.png',
  'assets/kawaii_marketplace.png': 'assets/classic/cl_svc_marketplace.png',
  'assets/kawaii_courses_new.jpg': 'assets/classic/cl_svc_courses.png',
  'assets/svc_courses.png': 'assets/classic/cl_svc_courses.png',
  'assets/kawaii_hospital.png': 'assets/classic/cl_svc_medicine.png',
  'assets/svc_mobile.png': 'assets/classic/cl_svc_mobile.png',
  'assets/svc_gkh.png': 'assets/classic/cl_svc_gkh.png',
  'assets/svc_gosuslugi.png': 'assets/classic/cl_svc_gosuslugi.png',
  'assets/car_econ.jpg': 'assets/classic/cl_car_econ.jpg',
  'assets/car_comf.jpg': 'assets/classic/cl_car_comf.jpg',
  'assets/car_deliv.jpg': 'assets/classic/cl_car_deliv.jpg',
  'assets/fit_studio_1.jpg': 'assets/classic/cl_fit_1.png',
  'assets/fit_studio_2.jpg': 'assets/classic/cl_fit_2.png',
  'assets/fit_studio_3.jpg': 'assets/classic/cl_fit_3.png',
  'assets/fit_studio_4.jpg': 'assets/classic/cl_fit_4.png',
  'assets/fit_studio_5.jpg': 'assets/classic/cl_fit_5.png',
  'assets/fit_yoga.jpg': 'assets/classic/cl_fit_pass.png',
  'assets/course_data.jpg': 'assets/classic/cl_course_data.png',
  'assets/course_frontend.jpg': 'assets/classic/cl_course_frontend.png',
  'assets/course_eng.jpg': 'assets/classic/cl_course_eng.png',
  'assets/course_jp.jpg': 'assets/classic/cl_course_jp.png',
  'assets/course_fin.jpg': 'assets/classic/cl_course_fin.png',
  'assets/course_scratch.jpg': 'assets/classic/cl_course_scratch.png',
  'assets/nav_home.jpg': 'assets/classic/cl_nav_home.png',
  'assets/nav_payments.jpg': 'assets/classic/cl_nav_payments.png',
  'assets/nav_chats.jpg': 'assets/classic/cl_nav_chats.png',
  'assets/nav_services.jpg': 'assets/classic/cl_nav_services.png',
  'assets/sticker_skull.jpg': 'assets/classic/cl_logo.svg',
};

function applyClassicAssets(root = document) {
  if (document.body.dataset.theme !== 'classic') return;
  root.querySelectorAll('img').forEach(img => {
    const raw = img.getAttribute('src') || '';
    if (raw === 'assets/av_girl.jpg') {
      img.src = (img.getAttribute('alt') === 'Анна')
        ? 'assets/classic/cl_av_anna.png'
        : 'assets/classic/cl_av_natalia.png';
    } else if (raw === 'assets/av_emo_bangs.png' && img.closest('.svc-card')) {
      img.src = 'assets/classic/cl_svc_profi.png';
    } else if (CLASSIC_ASSET_MAP[raw]) {
      img.src = CLASSIC_ASSET_MAP[raw];
    }
  });
}

function render() {
  destroyMaps();
  const mode = document.body.dataset.mode || 'choose';
  document.body.dataset.screen = state.screen || 'home';
  const viewport = document.getElementById('screenViewport');
  const slot = document.getElementById('bottomBarSlot');
  const webRoot = document.getElementById('webApp');

  if (mode === 'choose') {
    if (viewport) viewport.innerHTML = '';
    if (slot) slot.innerHTML = '';
    if (webRoot) webRoot.innerHTML = '';
    return;
  }

  if (mode === 'web' && typeof renderWebApp === 'function') {
    if (viewport) viewport.innerHTML = '';
    if (slot) slot.innerHTML = '';
    renderWebApp();
    applyKillBillAssets(webRoot);
    applyClassicAssets(webRoot);
  } else {
    if (webRoot) webRoot.innerHTML = '';
    viewport.innerHTML = (renderers[state.screen] || renderHome)();
    renderBottomBar();
    applyKillBillAssets(viewport);
    applyKillBillAssets(slot);
    applyClassicAssets(viewport);
    applyClassicAssets(slot);
    const fab = document.getElementById('assistantFab');
    if (fab) {
      const showFab = BANK_SCREENS.includes(state.screen);
      fab.classList.toggle('hidden', !showFab);
      fab.classList.toggle('low', state.screen === 'history');
    }
  }

  if (state.screen === 'maps') {
    requestAnimationFrame(() => {
      initMainLeafletMap();
      setTimeout(() => { if (mainMapInstance) mainMapInstance.invalidateSize(); }, 180);
    });
  } else if (state.screen === 'taxi') {
    requestAnimationFrame(() => {
      initTaxiLeafletMap();
      setTimeout(() => { if (taxiMapInstance) taxiMapInstance.invalidateSize(); }, 180);
    });
  }
}

window.addEventListener('resize', () => {
  if (mainMapInstance) mainMapInstance.invalidateSize();
  if (taxiMapInstance) taxiMapInstance.invalidateSize();
});

document.querySelectorAll('.side-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.go;
    if (MAIN_TABS.includes(target)) {
      go(target, false);
    } else {
      // Preserve the actual main tab we came from (or default to 'services')
      if (MAIN_TABS.includes(state.screen)) {
        state.history = [state.screen];
      } else if (!state.history.length) {
        state.history = ['services'];
      }
      if (target === 'marketplace') {
        state.mpTab = 'catalog';
        state.mpCat = 'Все';
        state.selectedProductId = null;
      }
      go(target, false);
    }
  });
});

render();
