export const CATEGORIES = [
  { id: 'rifles', label: 'Винтовки' },
  { id: 'snipers', label: 'Снайперские винтовки' },
  { id: 'pistols', label: 'Пистолеты' },
  { id: 'knives', label: 'Ножи' },
]

export const RARITIES = [
  { id: 'restricted', label: 'Запрещённое', english: 'Restricted', next: 'classified' },
  { id: 'classified', label: 'Засекреченное', english: 'Classified', next: 'covert' },
  { id: 'covert', label: 'Тайное', english: 'Covert', next: 'contraband' },
  { id: 'contraband', label: 'Контрабанда', english: 'Contraband', next: null },
]

export const WEARS = [
  { id: 'fn', label: 'Прямо с завода', english: 'Factory New', short: 'FN', min: 0, max: 0.07 },
  { id: 'mw', label: 'Немного поношенное', english: 'Minimal Wear', short: 'MW', min: 0.07, max: 0.15 },
  { id: 'ft', label: 'После полевых испытаний', english: 'Field-Tested', short: 'FT', min: 0.15, max: 0.38 },
  { id: 'ww', label: 'Поношенное', english: 'Well-Worn', short: 'WW', min: 0.38, max: 0.45 },
  { id: 'bs', label: 'Закалённое в боях', english: 'Battle-Scarred', short: 'BS', min: 0.45, max: 1 },
]

export const PRODUCTS = [
  {
    id: 'ak-47-redline',
    name: 'AK-47 | Redline',
    weapon: 'AK-47',
    category: 'rifles',
    rarity: 'classified',
    collection: 'Phoenix Collection',
    caseName: 'Operation Phoenix Weapon Case',
    floatMin: 0.1,
    floatMax: 0.7,
    statTrak: true,
    year: 2014,
    image: 'ak-47-redline',
    description:
      'Красные полосы на чёрном полимерном корпусе. Один из самых узнаваемых скинов для AK-47 из коллекции Phoenix.',
    badge: 'Хит',
    badgeType: 'hit',
    featured: true,
    defaultWear: 'ft',
    wears: [
      { wear: 'mw', price: 2290, floatMin: 0.1, floatMax: 0.15 },
      { wear: 'ft', price: 1490, floatMin: 0.15, floatMax: 0.38 },
      { wear: 'ww', price: 1190, floatMin: 0.38, floatMax: 0.45 },
      { wear: 'bs', price: 990, floatMin: 0.45, floatMax: 0.7 },
    ],
  },
  {
    id: 'awp-asiimov',
    name: 'AWP | Asiimov',
    weapon: 'AWP',
    category: 'snipers',
    rarity: 'covert',
    collection: 'Phoenix Collection',
    caseName: 'Operation Phoenix Weapon Case',
    floatMin: 0.18,
    floatMax: 1,
    statTrak: true,
    year: 2014,
    image: 'awp-asiimov',
    description:
      'Футуристичный бело-оранжевый дизайн с чёрными вставками. Вместе с AK-47 | Redline входит в коллекцию Phoenix.',
    badge: '−21%',
    badgeType: 'sale',
    oldPrice: 2390,
    featured: true,
    defaultWear: 'ft',
    wears: [
      { wear: 'ft', price: 1890, floatMin: 0.18, floatMax: 0.38 },
      { wear: 'ww', price: 1590, floatMin: 0.38, floatMax: 0.45 },
      { wear: 'bs', price: 1290, floatMin: 0.45, floatMax: 1 },
    ],
  },
  {
    id: 'm4a4-howl',
    name: 'M4A4 | Howl',
    weapon: 'M4A4',
    category: 'rifles',
    rarity: 'contraband',
    collection: 'The Huntsman Collection',
    caseName: 'Huntsman Weapon Case (больше не выпадает)',
    floatMin: 0,
    floatMax: 0.4,
    statTrak: true,
    year: 2014,
    image: 'm4a4-howl',
    description:
      'Пылающая волчья голова на корпусе винтовки. Скин убран из выпадения и получил редкость «Контрабанда».',
    badge: 'Хит',
    badgeType: 'hit',
    featured: true,
    defaultWear: 'ft',
    wears: [
      { wear: 'fn', price: 29990, floatMin: 0, floatMax: 0.07 },
      { wear: 'mw', price: 21990, floatMin: 0.07, floatMax: 0.15 },
      { wear: 'ft', price: 14990, floatMin: 0.15, floatMax: 0.38 },
      { wear: 'ww', price: 12990, floatMin: 0.38, floatMax: 0.4 },
    ],
  },
  {
    id: 'usp-s-kill-confirmed',
    name: 'USP-S | Kill Confirmed',
    weapon: 'USP-S',
    category: 'pistols',
    rarity: 'covert',
    collection: 'Shadow Collection',
    caseName: 'Shadow Case',
    floatMin: 0,
    floatMax: 1,
    statTrak: true,
    year: 2015,
    image: 'usp-s-kill-confirmed',
    description:
      'Тёмный скин с черепом и золотыми деталями для USP-S. Доступен во всех пяти степенях износа.',
    defaultWear: 'ft',
    wears: [
      { wear: 'fn', price: 3490, floatMin: 0, floatMax: 0.07 },
      { wear: 'mw', price: 2790, floatMin: 0.07, floatMax: 0.15 },
      { wear: 'ft', price: 1990, floatMin: 0.15, floatMax: 0.38 },
      { wear: 'ww', price: 1590, floatMin: 0.38, floatMax: 0.45 },
      { wear: 'bs', price: 1290, floatMin: 0.45, floatMax: 1 },
    ],
  },
  {
    id: 'desert-eagle-blaze',
    name: 'Desert Eagle | Blaze',
    weapon: 'Desert Eagle',
    category: 'pistols',
    rarity: 'restricted',
    collection: 'Dust Collection',
    caseName: 'Из контейнеров не выпадает (только коллекция Dust)',
    floatMin: 0,
    floatMax: 0.08,
    statTrak: false,
    year: 2013,
    image: 'desert-eagle-blaze',
    description:
      'Градиент от жёлтого к красному: «пламя» на корпусе пистолета. Существует только в двух износах.',
    defaultWear: 'fn',
    wears: [
      { wear: 'fn', price: 3490, floatMin: 0, floatMax: 0.07 },
      { wear: 'mw', price: 2790, floatMin: 0.07, floatMax: 0.08 },
    ],
  },
  {
    id: 'glock-18-fade',
    name: 'Glock-18 | Fade',
    weapon: 'Glock-18',
    category: 'pistols',
    rarity: 'restricted',
    collection: 'The Assault Collection',
    caseName: 'Из контейнеров не выпадает (только коллекция Assault)',
    floatMin: 0,
    floatMax: 0.08,
    statTrak: false,
    year: 2013,
    image: 'glock-18-fade',
    description:
      'Радужный градиент от жёлтого к розовому и фиолетовому. Узор у каждого экземпляра немного отличается.',
    badge: 'Новинка',
    badgeType: 'new',
    defaultWear: 'fn',
    wears: [
      { wear: 'fn', price: 4990, floatMin: 0, floatMax: 0.07 },
      { wear: 'mw', price: 4190, floatMin: 0.07, floatMax: 0.08 },
    ],
  },
  {
    id: 'karambit-doppler',
    name: '★ Karambit | Doppler',
    weapon: 'Karambit',
    category: 'knives',
    rarity: 'covert',
    collection: 'Нож не входит в коллекцию',
    caseName: 'Chroma Case, Chroma 2 Case, Chroma 3 Case',
    floatMin: 0,
    floatMax: 0.08,
    statTrak: true,
    year: 2015,
    image: 'karambit-doppler',
    description:
      'Керамбит с переливающимся узором. Фазы скина: Phase 1–4, а также редкие Ruby, Sapphire и Black Pearl.',
    defaultWear: 'fn',
    wears: [
      { wear: 'fn', price: 24990, floatMin: 0, floatMax: 0.07 },
      { wear: 'mw', price: 22490, floatMin: 0.07, floatMax: 0.08 },
    ],
  },
  {
    id: 'awp-dragon-lore',
    name: 'AWP | Dragon Lore',
    weapon: 'AWP',
    category: 'snipers',
    rarity: 'covert',
    collection: 'Cobblestone Collection',
    caseName: 'Сувенирные наборы Cobblestone',
    floatMin: 0,
    floatMax: 0.7,
    statTrak: false,
    year: 2014,
    image: 'awp-dragon-lore',
    description:
      'Золотой дракон, обвивающий ствол снайперской винтовки. Один из самых известных скинов CS.',
    defaultWear: 'ft',
    wears: [
      { wear: 'fn', price: 69990, floatMin: 0, floatMax: 0.07 },
      { wear: 'mw', price: 54990, floatMin: 0.07, floatMax: 0.15 },
      { wear: 'ft', price: 39990, floatMin: 0.15, floatMax: 0.38 },
      { wear: 'ww', price: 33990, floatMin: 0.38, floatMax: 0.45 },
      { wear: 'bs', price: 29990, floatMin: 0.45, floatMax: 0.7 },
    ],
  },
]

export const getProductById = (id) => PRODUCTS.find((product) => product.id === id)

export const getWearMeta = (id) => WEARS.find((wear) => wear.id === id)

export const getWearOption = (product, wearId) =>
  product?.wears.find((option) => option.wear === wearId)

export const getDefaultWear = (product) =>
  getWearOption(product, product.defaultWear) ?? product.wears[0]

export const getMinWear = (product) =>
  product.wears.reduce((min, option) => (option.price < min.price ? option : min), product.wears[0])

export const getMinPrice = (product) => getMinWear(product).price

export const getCategory = (id) => CATEGORIES.find((category) => category.id === id)

export const getRarity = (id) => RARITIES.find((rarity) => rarity.id === id)

export const getNextRarity = (id) => {
  const rarity = getRarity(id)
  return rarity?.next ? getRarity(rarity.next) : null
}

export const getImageSrc = (image, size = 640) => `images/${image}-${size}.jpg`
