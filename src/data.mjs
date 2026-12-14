// Single source of truth for site content.
// All facts come from the original site savtoservice.kiev.ua (pages: home, /contacts/,
// /works/*, /dtp-avariya/, /gbo/, /himchustka/, /servis-*/ , /farbuvannya-*/).
// Prices are the "approximate" ranges published on the original /works/ pages (2024 price list).

export const SITE = {
  name: 'САВТОСЕРВІС',
  legalName: 'ТОВ «САВТОСЕРВІС»',
  url: 'https://savtoservice.kiev.ua',
  city: 'Київ',
  address: 'вул. Максима Залізняка, 2А',
  addressFull: 'Київ, вул. Максима Залізняка, 2А',
  landmark: 'біля тенісних кортів СК «Наука»',
  mapQuery: 'Київ, вулиця Максима Залізняка, 2А',
  legalEmail: 'legal@savtoservice.kiev.ua',
  // Kyiv opening hours: [dayOfWeek 0=Sun..6=Sat] => [open, close] (24h, minutes not needed)
  hours: { 1: [8, 19], 2: [8, 19], 3: [8, 19], 4: [8, 19], 5: [8, 19], 6: [8, 15] },
  hoursText: [
    ['Пн – Пт', '8:00 – 19:00'],
    ['Субота', '8:00 – 15:00'],
    ['Неділя', 'вихідний'],
  ],
  // Lead form endpoint (POST, JSON). Leave empty to use the Viber/phone fallback.
  formEndpoint: '',
};

const p = (display, e164, extra = {}) => ({ display, tel: e164, ...extra });

export const PHONES = {
  // Запис на ремонт, ТО, діагностику, шиномонтаж, хімчистку
  service: [
    p('044 469-01-33', '+380444690133', { main: true }),
    p('050 469-01-33', '+380504690133'),
    p('050 332-90-55', '+380503329055', { viber: true }),
    p('095 281-68-86', '+380952816886'),
    p('067 224-05-24', '+380672240524'),
  ],
  // Рихтування, фарбування, відновлення після ДТП
  body: [
    p('050 330-99-39', '+380503309939', { viber: true, person: 'Валерій, керуючий' }),
    p('050 383-19-27', '+380503831927', { viber: true }),
  ],
  // Установка ГБО (номер зі сторінки /gbo/)
  gbo: [p('050 311-96-61', '+380503119661')],
};

export const MAIN_PHONE = PHONES.service[0];
export const VIBER = PHONES.service[2];

export const viberHref = (tel) => `viber://chat?number=${encodeURIComponent(tel)}`;

// Top-level directions of the service
export const DIRECTIONS = [
  {
    id: 'remont',
    href: 'remont.html',
    title: 'Ремонт і ТО',
    lead: 'Планове ТО, комп’ютерна діагностика, двигун, ходова, гальма, трансмісія, електрика.',
  },
  {
    id: 'kuzov',
    href: 'kuzov.html',
    title: 'Кузов і ДТП',
    lead: 'Відновлення після ДТП, рихтування, зварювання, фарбування з підбором кольору, полірування.',
  },
  {
    id: 'gbo',
    href: 'gbo.html',
    title: 'Установка ГБО',
    lead: 'Польське обладнання, гарантія 5 років без обмеження пробігу.',
  },
  {
    id: 'himchistka',
    href: 'himchistka.html',
    title: 'Хімчистка і детейлінг',
    lead: 'Хімчистка салону, полірування кузова, віск, наноскло, захисні плівки.',
  },
  {
    id: 'kondytsioner',
    href: 'remont.html#kondytsioner',
    title: 'Кондиціонер',
    lead: 'Заправка фреоном R-134a та R-1234yf, антибактеріальна чистка.',
  },
  {
    id: 'shyny',
    href: 'remont.html#shyny',
    title: 'Шиномонтаж і розвал',
    lead: 'Шиномонтаж та регулювання розвалу-сходження.',
  },
];

// Catalog of works. price: array of [label, value]; null => "за запитом"
export const WORK_GROUPS = [
  {
    id: 'dvygun',
    title: 'Двигун і планове ТО',
    short: 'Двигун і ТО',
    works: [
      {
        id: 'zamina-olyvy',
        name: 'Заміна масла (оливи) в двигуні',
        price: [
          ['Робота', '200 – 500+ грн'],
          ['Разом з оливою та фільтром (4–5 л)', '1 700 – 3 500 грн'],
        ],
        popular: true,
        details: [
          'Прогріваємо двигун, щоб відпрацьована олива краще стекла',
          'Зливаємо оливу на підйомнику',
          'Міняємо масляний фільтр, змащуючи ущільнювач свіжою оливою',
          'Заливаємо нову оливу до рівня на щупі та контролюємо рівень після запуску',
        ],
      },
      { id: 'zamina-filtra-olyvy', name: 'Заміна масляного фільтра', price: null },
      { id: 'zamina-filtra-salonu', name: 'Заміна фільтра салону', price: null },
      { id: 'zamina-grm', name: 'Заміна ременя або ланцюга ГРМ, натягувачів і роликів', price: null },
      { id: 'zamina-svichok', name: 'Заміна свічок запалювання та розжарювання', price: null },
      { id: 'zamina-filtriv', name: 'Заміна повітряного та паливного фільтрів', price: null },
      { id: 'promyvannya-dvyguna', name: 'Промивання двигуна, регулювання клапанів', price: null },
      { id: 'diagnostyka', name: 'Комп’ютерна діагностика', price: null },
    ],
  },
  {
    id: 'oholodzhennya',
    title: 'Система охолодження',
    short: 'Охолодження',
    works: [
      {
        id: 'zamina-antyfryzu',
        name: 'Заміна антифризу (охолоджувальної рідини)',
        price: [
          ['Звичайна заміна', '400 – 800+ грн'],
          ['З промиванням системи', '700 – 1 500+ грн'],
        ],
        popular: true,
      },
      { id: 'zamina-termostata', name: 'Заміна термостата', price: null },
      {
        id: 'zamina-pompy',
        name: 'Заміна помпи (водяного насоса)',
        price: [['Volkswagen, Skoda — з запчастинами', '7 000 – 15 000 грн']],
      },
      { id: 'zamina-radiatora', name: 'Заміна радіатора', price: null },
      {
        id: 'zamina-radiatora-pichky',
        name: 'Заміна радіатора пічки',
        price: [['Робота', '3 500 – 10 000+ грн']],
      },
    ],
  },
  {
    id: 'kondytsioner',
    title: 'Кондиціонер',
    short: 'Кондиціонер',
    works: [
      {
        id: 'zamina-freonu',
        name: 'Заправка кондиціонера (заміна фреону)',
        price: [
          ['Фреон R-134a', '~1 500 – 2 500 грн'],
          ['Фреон R-1234yf', '~3 000 – 5 000+ грн'],
        ],
        popular: true,
      },
      {
        id: 'chystka-kondytsionera',
        name: 'Антибактеріальна чистка кондиціонера',
        price: [['Аерозольна, без розбирання (робота + балон)', '400 – 800+ грн']],
      },
    ],
  },
  {
    id: 'galma',
    title: 'Гальмівна система',
    short: 'Гальма',
    works: [
      { id: 'zamina-kolodok', name: 'Заміна гальмівних колодок', price: null, popular: true },
      {
        id: 'zamina-galmivnoyi-ridyny',
        name: 'Заміна гальмівної рідини',
        price: [
          ['Класичне прокачування', '400 – 800 грн'],
          ['Вакуумна заміна', '500 – 1 000 грн'],
          ['Разом з рідиною', '500 – 1 500 грн'],
        ],
      },
    ],
  },
  {
    id: 'hodova',
    title: 'Ходова та рульове керування',
    short: 'Ходова',
    works: [
      {
        id: 'zamina-amortyzatoriv',
        name: 'Заміна амортизаторів і стійок',
        price: [
          ['Пара передніх стійок, робота', '600 – 2 000+ грн'],
          ['Комплект із 4 шт., робота', '1 000 – 3 500+ грн'],
        ],
        popular: true,
      },
      {
        id: 'zamina-rulovoyi-tyagy',
        name: 'Заміна рульової тяги / наконечника',
        price: [['Один наконечник', '300 – 600 грн']],
      },
      { id: 'zamina-saylentblokiv', name: 'Заміна сайлентблоків важелів і балки', price: null },
      { id: 'zamina-sharovoyi', name: 'Заміна шарової опори', price: null },
      { id: 'zamina-shrusa', name: 'Заміна внутрішнього ШРУСа', price: null },
      { id: 'diagnostyka-hodovoyi', name: 'Діагностика ходової та підвіски', price: null },
      { id: 'vyhlop', name: 'Ремонт вихлопної системи', price: null },
    ],
  },
  {
    id: 'transmisiya',
    title: 'Трансмісія',
    short: 'Трансмісія',
    works: [
      {
        id: 'zamina-zcheplennya',
        name: 'Заміна зчеплення',
        price: [
          ['Робота, без запчастин', '3 500 – 6 000+ грн'],
          ['Разом із запчастинами', '20 000 – 40 000+ грн'],
        ],
        popular: true,
      },
      { id: 'zamina-vyzhymnogo', name: 'Заміна вижимного підшипника', price: null },
    ],
  },
  {
    id: 'elektryka',
    title: 'Автоелектрика',
    short: 'Електрика',
    works: [
      { id: 'diagnostyka-elektryky', name: 'Діагностика електрики, генератор, запалювання', price: null },
      { id: 'zamina-lamp', name: 'Заміна ламп: ближнє, дальнє світло, ДХО, стоп, поворот', price: null },
      { id: 'batareyka-klyuch', name: 'Заміна батарейки в ключі, брелоку сигналізації', price: null },
    ],
  },
  {
    id: 'shyny',
    title: 'Шиномонтаж і розвал-сходження',
    short: 'Шини',
    works: [
      { id: 'shynomontazh', name: 'Шиномонтаж', price: null },
      {
        id: 'rozval',
        name: 'Регулювання розвалу-сходження',
        price: [['Регулювання', '400 – 800 грн']],
        popular: true,
      },
    ],
  },
];

export const BODY_WORKS = [
  'Локальний ремонт кузова та окремих деталей',
  'Повна реставрація кузова та елементів',
  'Рихтування вм’ятин',
  'Зварювальні роботи',
  'Фарбування з підбором кольору',
  'Лакування та полірування',
];

export const BODY_BENEFITS = [
  { t: 'Працюємо зі страховими', d: 'Ремонт за страховим випадком — уточніть деталі у керуючого.' },
  { t: 'Гарантія якості та строків', d: 'Гарантуємо якість робіт і дотримання строків здачі авто.' },
  { t: 'Вибір запчастин', d: 'Оригінальні, неоригінальні або б/в — під ваш бюджет.' },
  { t: 'Будь-які авто', d: 'Легкові, позашляховики та вантажівки.' },
];

export const DETAILING = [
  {
    title: 'Хімчистка салону',
    items: [
      'Комплексна хімчистка салону',
      'Хімчистка стелі',
      'Хімчистка підлоги',
      'Хімчистка сидінь і дивана',
      'Хімчистка дверних карт',
      'Хімчистка багажника',
    ],
  },
  {
    title: 'Догляд за кузовом',
    items: ['Полірування кузова', 'Видалення бітуму та смоли', 'Твердий віск', 'Наноскло'],
  },
  {
    title: 'Захист',
    items: ['Захисні плівки', 'Антигравій', 'Бронювання', 'Антидощ'],
  },
];

export const GBO = {
  price: 'від 550–570 $',
  priceNote: 'з установкою та документами',
  warranty: '5 років',
  warrantyNote: 'без обмеження пробігу',
  equipment: ['Versus', 'Zenit PRO (AG Centrum)'],
  origin: 'Польща',
  limits: [
    'На двигуни TSI та FSI ГБО не встановлюємо',
    'Турбовані двигуни та двигуни з компресором — за домовленістю',
  ],
};

// Brand-specific service sections (as on the original /servis-<brand>/ pages)
export const BRAND_SERVICE_SECTIONS = [
  { t: 'Планове ТО', d: 'Заміна оливи, фільтрів, рідин за регламентом виробника.' },
  { t: 'Комп’ютерна діагностика', d: 'Пошук несправностей електронних систем.' },
  { t: 'Моторист', d: 'Діагностика і ремонт двигуна, ГРМ, свічки, промивання, клапани.' },
  { t: 'Ходова', d: 'Підвіска, амортизатори, стабілізатор, опори, сайлентблоки.' },
  { t: 'Автоелектрик', d: 'Електрика, генератор, система запалювання, світло.' },
  { t: 'Гальма', d: 'Колодки, диски, гальмівна рідина.' },
  { t: 'Кондиціонер', d: 'Заправка, діагностика, антибактеріальна чистка.' },
  { t: 'Трансмісія', d: 'Зчеплення, вижимний підшипник, ШРУСи.' },
  { t: 'Рульове та вихлоп', d: 'Рульові тяги й наконечники, вихлопна система.' },
  { t: 'Шиномонтаж', d: 'Шиномонтаж і розвал-сходження.' },
];

// Brands listed on the original site as "не офіціал" (unofficial service). IVECO — authorized.
const brand = (name, ua, slug) => ({ name, ua, slug });
export const BRANDS = [
  brand('Acura', 'Акура', 'acura'),
  brand('Alfa Romeo', 'Альфа Ромео', 'alfa-romeo'),
  brand('Aston Martin', 'Астон Мартін', 'aston-martin'),
  brand('Audi', 'Ауді', 'audi'),
  brand('Bentley', 'Бентлі', 'bentley'),
  brand('BMW', 'БМВ', 'bmw'),
  brand('Cadillac', 'Каділлак', 'cadillac'),
  brand('Chevrolet', 'Шевроле', 'chevrolet'),
  brand('Chrysler', 'Крайслер', 'chrysler'),
  brand('Citroen', 'Сітроен', 'citroen'),
  brand('Dacia', 'Дачія', 'dacia'),
  brand('Daihatsu', 'Дайхатсу', 'daihatsu'),
  brand('Dodge', 'Додж', 'dodge'),
  brand('Ferrari', 'Феррарі', 'ferrari'),
  brand('Fiat', 'Фіат', 'fiat'),
  brand('Ford', 'Форд', 'ford'),
  brand('GMC', 'ДжіЕмСі', 'gmc'),
  brand('Honda', 'Хонда', 'honda'),
  brand('Hummer', 'Хаммер', 'hummer'),
  brand('Hyundai', 'Хюндай', 'hyundai'),
  brand('Infiniti', 'Інфініті', 'infiniti'),
  brand('Isuzu', 'Ісузу', 'isuzu'),
  brand('Jaguar', 'Ягуар', 'jaguar'),
  brand('Jeep', 'Джип', 'jeep'),
  brand('KIA', 'Кіа', 'kia'),
  brand('Land Rover', 'Ленд Ровер', 'land-rover'),
  brand('Lexus', 'Лексус', 'lexus'),
  brand('Lincoln', 'Лінкольн', 'lincoln'),
  brand('Maserati', 'Мазераті', 'maserati'),
  brand('Mazda', 'Мазда', 'mazda'),
  brand('Mercedes-Benz', 'Мерседес', 'mercedes'),
  brand('Mini', 'Міні', 'mini'),
  brand('Mitsubishi', 'Мітсубісі', 'mitsubishi'),
  brand('Nissan', 'Ніссан', 'nissan'),
  brand('Opel', 'Опель', 'opel'),
  brand('Peugeot', 'Пежо', 'peugeot'),
  brand('Pontiac', 'Понтіак', 'pontiac'),
  brand('Porsche', 'Порше', 'porsche'),
  brand('Renault', 'Рено', 'renault'),
  brand('Saab', 'Сааб', 'saab'),
  brand('Scion', 'Сціон', 'scion'),
  brand('Skoda', 'Шкода', 'skoda'),
  brand('Smart', 'Смарт', 'smart'),
  brand('SsangYong', 'Ссангйонг', 'ssangyong'),
  brand('Subaru', 'Субару', 'subaru'),
  brand('Suzuki', 'Сузукі', 'suzuki'),
  brand('Toyota', 'Тойота', 'toyota'),
  brand('Volkswagen', 'Фольксваген', 'volkswagen'),
  brand('Volvo', 'Вольво', 'volvo'),
];

export const WARRANTY_NOTE =
  'Якщо ваше авто на гарантії виробника — звертайтесь до офіційного сервісного центру виробника в Україні. ' +
  'СТО САВТОСЕРВІС не несе відповідальності за втрату гарантії, якщо гарантійний автомобіль обслуговувався ' +
  'або відновлювався після ДТП на нашій станції.';

export const FAQ = [
  {
    q: 'Скільки коштує ремонт?',
    a: 'На сторінці «Ремонт і ТО» вказані орієнтовні ціни на популярні роботи. Точна вартість залежить від марки, моделі та стану авто — її назве майстер після огляду. Залиште заявку або зателефонуйте, і ми зорієнтуємо по ціні.',
  },
  {
    q: 'З якими марками ви працюєте?',
    a: 'Обслуговуємо 50+ марок — від Acura до Volvo, легкові авто, позашляховики та вантажівки. Не знайшли свою марку у списку — зателефонуйте, швидше за все, ми теж з нею працюємо. ТОВ «САВТОСЕРВІС» — офіційний (авторизований) сервісний центр IVECO. Для решти марок ми — незалежний (не офіційний) сервіс.',
  },
  {
    q: 'Чи збережеться гарантія виробника?',
    a: WARRANTY_NOTE,
  },
  {
    q: 'Чи працюєте ви зі страховими компаніями?',
    a: 'Так, з кузовного ремонту та відновлення після ДТП. Деталі уточнюйте у керуючого кузовним цехом за телефоном 050 330-99-39.',
  },
  {
    q: 'Де ви знаходитесь і коли працюєте?',
    a: 'Київ, вул. Максима Залізняка, 2А — біля тенісних кортів СК «Наука». Приймаємо авто Пн–Пт з 8:00 до 19:00, у суботу з 8:00 до 15:00. Неділя — вихідний.',
  },
  {
    q: 'Можна привезти свої запчастини?',
    a: 'Для кузовного ремонту ви можете обрати оригінальні, неоригінальні або б/в запчастини. По інших роботах — уточніть у менеджера під час запису.',
  },
];
