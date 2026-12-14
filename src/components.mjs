import {
  SITE, PHONES, MAIN_PHONE, VIBER, viberHref, DIRECTIONS, WORK_GROUPS, BRANDS,
} from './data.mjs';

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const svg = (inner, cls = '') =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${inner}</svg>`;

export const I = {
  phone: (c) => svg('<path d="M5 4h3.5l1.6 4.2-2.2 1.4a11 11 0 0 0 6.5 6.5l1.4-2.2L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5C10.6 20 4 13.4 3.5 5.6A1.5 1.5 0 0 1 5 4Z"/>', c),
  viber: (c) => svg('<path d="M12 3c5 0 8.5 2.6 8.5 7.6S17 18 12 18c-.9 0-1.8-.1-2.6-.3L6 20.5v-3.6C4.2 15.6 3.5 13.4 3.5 10.6 3.5 5.6 7 3 12 3Z"/><path d="M9.3 7.8c.3-.3.8-.3 1 .1l.7 1.2c.2.4.1.8-.2 1l-.4.3a5 5 0 0 0 2.2 2.2l.3-.4c.2-.3.7-.4 1-.2l1.2.7c.4.2.5.7.1 1-.6.7-1.5 1-2.4.6a8 8 0 0 1-4.1-4.1c-.4-.9-.1-1.8.6-2.4Z" stroke-width="1.4"/>', c),
  arrow: (c = 'i-arrow') => svg('<path d="M4 12h15M13 6l6 6-6 6"/>', c),
  check: (c) => svg('<path d="m4.5 12.5 4.5 4.5L19.5 6.5"/>', c),
  plus: (c) => svg('<path d="M12 5v14M5 12h14"/>', c),
  menu: (c) => svg('<path d="M4 7h16M4 12h16M4 17h10"/>', c),
  close: (c) => svg('<path d="M6 6l12 12M18 6 6 18"/>', c),
  pin: (c) => svg('<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>', c),
  clock: (c) => svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', c),
  search: (c) => svg('<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>', c),
  alert: (c) => svg('<path d="M12 4 2.8 19.5h18.4L12 4Z"/><path d="M12 10v4.2M12 17.2v.1"/>', c),
  // direction icons (48px, thinner)
  wrench: (c) => svg('<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>', c),
  body: (c) => svg('<path d="M3 15.5v-3l2-1.2L7.4 7.5A2 2 0 0 1 9.1 6.5h5.6a2 2 0 0 1 1.6.8l2.9 4 1.8.6c.6.2 1 .8 1 1.4v2.2H3Z"/><circle cx="7.5" cy="16" r="2"/><circle cx="16.5" cy="16" r="2"/><path d="M12 3v2M7.5 4l1 1.6M16.5 4l-1 1.6"/>', c),
  fuel: (c) => svg('<path d="M5 20V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v14M3.5 20h13"/><path d="M5 10h10M15 8h1.5a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0V9l-2.5-3"/>', c),
  spark: (c) => svg('<path d="M12 3.5 13.8 9l5.7 1.8-5.7 1.8L12 18.5l-1.8-5.9L4.5 10.8 10.2 9 12 3.5Z"/><path d="M19 16.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z" stroke-width="1.4"/>', c),
  snow: (c) => svg('<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="m9.5 4.5 2.5 2 2.5-2M9.5 19.5l2.5-2 2.5 2"/>', c),
  tire: (c) => svg('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/><path d="M12 3.5v5M12 15.5v5M3.5 12h5M15.5 12h5"/>', c),
};

const DIR_ICON = { remont: 'wrench', kuzov: 'body', gbo: 'fuel', himchistka: 'spark', kondytsioner: 'snow', shyny: 'tire' };
export const dirIcon = (id) => I[DIR_ICON[id]]('dir__icon');

export const telHref = (p) => `tel:${p.tel}`;

export const NAV = [
  { href: 'remont.html', label: 'Ремонт і ТО', id: 'remont' },
  { href: 'kuzov.html', label: 'Кузов і ДТП', id: 'kuzov' },
  { href: 'gbo.html', label: 'ГБО', id: 'gbo' },
  { href: 'himchistka.html', label: 'Хімчистка', id: 'himchistka' },
  { href: 'marky.html', label: 'Марки', id: 'marky' },
  { href: 'kontakty.html', label: 'Контакти', id: 'kontakty' },
];

export const SERVICE_OPTIONS = [
  'Діагностика — не знаю, що зламалось',
  'Планове ТО, заміна оливи',
  'Ремонт двигуна',
  'Ходова, підвіска, рульове',
  'Гальмівна система',
  'Кондиціонер',
  'Зчеплення, трансмісія',
  'Система охолодження',
  'Автоелектрика',
  'Шиномонтаж, розвал-сходження',
  'Кузовний ремонт, ДТП, фарбування',
  'Установка ГБО',
  'Хімчистка, детейлінг',
  'Інше',
];

export const statusEl = (extra = '') =>
  `<span class="status ${extra}" data-status><span class="status__dot"></span><span class="status__text">Пн–Пт 8:00–19:00</span></span>`;

export function header(active, base) {
  const nav = NAV.map(
    (n) => `<a href="${base}${n.href}"${n.id === active ? ' aria-current="page"' : ''}>${n.label}</a>`
  ).join('');
  return `
<a class="skip-link" href="#main">Перейти до змісту</a>
<header class="header">
  <div class="container header__inner">
    <a class="logo" href="${base}index.html" aria-label="САВТОСЕРВІС — на головну">
      <span class="logo__word">САВТО<span>СЕРВІС</span></span>
      <span class="logo__sub">СТО · Київ</span>
    </a>
    <nav class="nav" aria-label="Основна навігація">${nav}</nav>
    <div class="header__right">
      <a class="header__phone" href="${telHref(MAIN_PHONE)}">
        <strong>${MAIN_PHONE.display}</strong>
        ${statusEl()}
      </a>
      <button class="btn btn--sm" type="button" data-book>Записатися</button>
      <a class="header__call" href="${telHref(MAIN_PHONE)}" aria-label="Подзвонити ${MAIN_PHONE.display}">${I.phone()}</a>
      <button class="burger" type="button" aria-expanded="false" aria-controls="mmenu" aria-label="Відкрити меню">${I.menu('i-menu')}${I.close('i-close').replace('<svg', '<svg style="display:none"')}</button>
    </div>
  </div>
</header>
<div class="mmenu" id="mmenu" inert>
  <nav class="mmenu__nav" aria-label="Мобільна навігація">
    <a href="${base}index.html"${active === 'home' ? ' aria-current="page"' : ''}>Головна ${I.arrow()}</a>
    ${NAV.map((n) => `<a href="${base}${n.href}"${n.id === active ? ' aria-current="page"' : ''}>${n.label} ${I.arrow()}</a>`).join('')}
  </nav>
  <div class="mmenu__block">
    <button class="btn btn--lg btn--block" type="button" data-book>Записатися на сервіс</button>
    <a class="btn btn--lg btn--block btn--viber" href="${viberHref(VIBER.tel)}">${I.viber()} Написати у Viber</a>
  </div>
  <div class="mmenu__block mmenu__phones">
    ${PHONES.service.map((p) => `<a href="${telHref(p)}">${p.display}</a>`).join('')}
  </div>
  <div class="mmenu__block mmenu__meta">
    <p>${SITE.addressFull}</p>
    <p>Пн–Пт 8:00–19:00 · Сб 8:00–15:00 · Нд — вихідний</p>
    ${statusEl()}
  </div>
</div>`;
}

export function footer(base) {
  const brands = BRANDS.map((b) => `<a href="${base}marky/${b.slug}.html">${b.name}</a>`).join(' ');
  return `
<footer class="footer">
  <div class="container">
    <div class="footer__grid">
      <div>
        <a class="logo" href="${base}index.html" aria-label="САВТОСЕРВІС — на головну">
          <span class="logo__word">САВТО<span>СЕРВІС</span></span>
          <span class="logo__sub">СТО · Київ</span>
        </a>
        <p class="footer__about">Незалежна СТО на Залізняка, 2А. Офіційний (авторизований) сервісний центр IVECO.</p>
      </div>
      <div>
        <h3>Послуги</h3>
        <ul>
          ${DIRECTIONS.map((d) => `<li><a href="${base}${d.href}">${d.title}</a></li>`).join('')}
        </ul>
      </div>
      <div>
        <h3>Сервіс</h3>
        <ul>
          <li><a href="${base}remont.html">Ціни на роботи</a></li>
          <li><a href="${base}marky.html">Марки авто</a></li>
          <li><a href="${base}marky/iveco.html">Сервіс IVECO</a></li>
          <li><a href="${base}kontakty.html">Контакти</a></li>
        </ul>
      </div>
      <div>
        <h3>Контакти</h3>
        <ul>
          <li><a class="footer__phone" href="${telHref(MAIN_PHONE)}">${MAIN_PHONE.display}</a></li>
          <li><a href="${viberHref(VIBER.tel)}">Viber ${VIBER.display}</a></li>
          <li>${SITE.addressFull}</li>
          <li>Пн–Пт 8:00–19:00, Сб 8:00–15:00</li>
        </ul>
      </div>
    </div>
    <div class="footer__brands" aria-label="Сервіс за марками">${brands}</div>
    <div class="footer__bottom">
      <span>© <span data-year>2026</span> ${SITE.legalName}. Ціни на сайті орієнтовні — точну вартість уточнюйте у менеджера.</span>
      <span>Юридичні питання: <a href="mailto:${SITE.legalEmail}">${SITE.legalEmail}</a></span>
    </div>
  </div>
</footer>
<nav class="mbar" aria-label="Швидкий зв’язок">
  <a class="mbar__call" href="${telHref(MAIN_PHONE)}">${I.phone()} Дзвінок</a>
  <a class="mbar__viber" href="${viberHref(VIBER.tel)}">${I.viber()} Viber</a>
  <button class="mbar__book" type="button" data-book>Записатися</button>
</nav>`;
}

export function leadForm(id, { service = '', compact = false, submit = 'Записатися' } = {}) {
  const opts = SERVICE_OPTIONS.map(
    (o) => `<option value="${esc(o)}"${o === service ? ' selected' : ''}>${o}</option>`
  ).join('');
  const extra = !SERVICE_OPTIONS.includes(service) && service
    ? `<option value="${esc(service)}" selected>${esc(service)}</option>` : '';
  return `
<form class="form" data-lead-form="${id}" novalidate>
  <div class="form__row">
    <div class="field">
      <label for="${id}-name">Ваше ім’я</label>
      <input class="input" id="${id}-name" name="name" type="text" autocomplete="given-name" placeholder="Олександр" required>
      <span class="field__err">Вкажіть, будь ласка, ім’я</span>
    </div>
    <div class="field">
      <label for="${id}-phone">Телефон</label>
      <input class="input" id="${id}-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+380 __ ___-__-__" required>
      <span class="field__err">Перевірте номер: +380 XX XXX-XX-XX</span>
    </div>
  </div>
  <div class="field">
    <label for="${id}-service">Що потрібно зробити</label>
    <select class="select" id="${id}-service" name="service">
      <option value="">Оберіть послугу</option>${extra}${opts}
    </select>
  </div>
  ${compact ? '' : `<div class="field">
    <label for="${id}-car">Марка і модель авто <span class="opt">— необов’язково</span></label>
    <input class="input" id="${id}-car" name="car" type="text" autocomplete="off" placeholder="Наприклад, Skoda Octavia 2017">
  </div>`}
  <div class="visually-hidden" aria-hidden="true"><label>Website <input name="website" tabindex="-1" autocomplete="off"></label></div>
  <button class="btn btn--lg btn--block" type="submit">${submit} ${I.arrow()}</button>
  <p class="form__note">Менеджер зв’яжеться з вами, щоб підтвердити зручний час візиту.</p>
</form>
${formDone()}`;
}

export function formDone() {
  return `
<div class="form-done" aria-live="polite">
  <div class="form-done__icon">${I.check()}</div>
  <div class="form-done__sent">
    <h3>Дякуємо! Заявку отримано</h3>
    <p>Менеджер зателефонує, щоб підтвердити час візиту. Приймаємо авто Пн–Пт 8:00–19:00, Сб 8:00–15:00.</p>
  </div>
  <div class="form-done__manual" hidden>
    <h3>Залишився один крок</h3>
    <p>Надішліть заявку нам у Viber одним натиском — або просто зателефонуйте, і ми запишемо вас.</p>
    <div class="form-done__msg"></div>
    <div class="form-done__actions">
      <a class="btn btn--viber js-viber-send" href="${viberHref(VIBER.tel)}">${I.viber()} Надіслати у Viber</a>
      <a class="btn btn--dark" href="${telHref(MAIN_PHONE)}">${I.phone()} ${MAIN_PHONE.display}</a>
      <button class="btn btn--outline js-copy" type="button">Скопіювати текст заявки</button>
    </div>
  </div>
</div>`;
}

export function bookDialog() {
  return `
<dialog class="dialog" id="book" aria-labelledby="book-title">
  <div class="dialog__inner">
    <button class="dialog__close" type="button" aria-label="Закрити">${I.close()}</button>
    <h2 id="book-title">Запис на сервіс</h2>
    <p class="muted small" style="margin-top:8px">Залиште номер — ми передзвонимо й підберемо час. Або телефонуйте: <a class="nowrap" href="${telHref(MAIN_PHONE)}"><b>${MAIN_PHONE.display}</b></a></p>
    ${leadForm('dlg')}
  </div>
</dialog>`;
}

export function leadCard(id, { title = 'Запис на сервіс', sub = 'Займе 30 секунд. Передзвонимо й підберемо зручний час.', service = '' } = {}) {
  return `
<div class="lead-card" id="zapys">
  <h2 class="lead-card__title">${title}</h2>
  <p class="lead-card__sub">${sub}</p>
  ${leadForm(id, { service })}
  <div class="lead-card__alt">
    <span class="muted">Швидше зателефонувати?</span>
    <a href="${telHref(MAIN_PHONE)}">${MAIN_PHONE.display}</a>
  </div>
</div>`;
}

export function crumbs(items, base) {
  return `<nav aria-label="Хлібні крихти"><ol class="crumbs">${items
    .map((it, i) =>
      i === items.length - 1
        ? `<li aria-current="page">${it.label}</li>`
        : `<li><a href="${base}${it.href}">${it.label}</a></li>`
    )
    .join('')}</ol></nav>`;
}

export function priceLines(w) {
  if (!w.price) {
    return `<p class="prow__ask">Вартість залежить від марки та моделі — уточнимо за телефоном</p>`;
  }
  return `<div class="prow__lines">${w.price
    .map(([l, v]) => `<div class="prow__line"><span>${l}</span><i></i><b>${v}</b></div>`)
    .join('')}</div>`;
}

export function priceRow(w) {
  return `
<div class="prow">
  <div>
    <div class="prow__name">${w.name}</div>
    ${priceLines(w)}
  </div>
  <div class="prow__cta"><button class="btn btn--outline btn--sm" type="button" data-book="${esc(w.name)}" data-book-title="${esc(w.name)}">Записатися</button></div>
</div>`;
}

export function ctaBand({ title = 'Потрібен ремонт або ТО?', text = 'Залиште заявку — менеджер передзвонить і підбере зручний час. Або телефонуйте напряму.', service = '' } = {}) {
  return `
<section class="ctaband" aria-label="Запис на сервіс">
  <div class="container ctaband__inner">
    <div class="reveal">
      <h2>${title}</h2>
      <p>${text}</p>
    </div>
    <div class="ctaband__btns">
      <button class="btn btn--lg btn--white" type="button" data-book="${esc(service)}">Записатися ${I.arrow()}</button>
      <a class="btn btn--lg btn--dark" href="${telHref(MAIN_PHONE)}">${I.phone()} ${MAIN_PHONE.display}</a>
    </div>
  </div>
</section>`;
}

export function warrantyNotice(text) {
  return `
<div class="notice reveal">
  ${I.alert()}
  <div>
    <b>Авто на гарантії виробника?</b>
    <p>${text}</p>
  </div>
</div>`;
}

export function phonesList(list) {
  return `<div class="phones">${list
    .map(
      (p) =>
        `<div><a href="${telHref(p)}">${p.display}${p.viber ? ' <span class="tag">Viber</span>' : ''}</a>${p.person ? ` <span class="who">— ${p.person}</span>` : ''}</div>`
    )
    .join('')}</div>`;
}

export function hoursTable() {
  return `<div class="hours">
    <div data-day="1,2,3,4,5"><span>Пн – Пт</span><span>8:00 – 19:00</span></div>
    <div data-day="6"><span>Субота</span><span>8:00 – 15:00</span></div>
    <div data-day="0"><span>Неділя</span><span>вихідний</span></div>
  </div>`;
}

export const mapSrc = () => `https://maps.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&z=16&hl=uk&output=embed`;
export const routeHref = () => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SITE.mapQuery)}`;

export function mapBox() {
  return `
<div class="map" data-map="${esc(mapSrc())}">
  <div class="map__ph">
    <div>
      <div class="map__pin">${I.pin()}</div>
      <strong>${SITE.addressFull}</strong>
      <p>${SITE.landmark}</p>
      <button class="btn btn--ghost-light btn--sm" type="button" data-map-load>Показати карту</button>
    </div>
  </div>
</div>`;
}

export function contactsBlock() {
  return `
<div class="contacts">
  <div>
    <div class="cgroup">
      <h3>Адреса</h3>
      <p class="cgroup__addr">${SITE.addressFull}</p>
      <p style="margin-top:6px">${SITE.landmark[0].toUpperCase() + SITE.landmark.slice(1)}</p>
      <p style="margin-top:14px"><a class="link-arrow" href="${routeHref()}" target="_blank" rel="noopener">Прокласти маршрут ${I.arrow()}</a></p>
    </div>
    <div class="cgroup">
      <h3>Графік прийому авто</h3>
      ${hoursTable()}
      <p style="margin-top:10px">${statusEl()}</p>
    </div>
    <div class="cgroup">
      <h3>Ремонт, ТО, діагностика, шиномонтаж, хімчистка</h3>
      ${phonesList(PHONES.service)}
    </div>
    <div class="cgroup">
      <h3>Рихтування, фарбування, відновлення після ДТП</h3>
      ${phonesList(PHONES.body)}
    </div>
  </div>
  ${mapBox()}
</div>`;
}

export function heroCar() {
  return `
<div class="hero__car" aria-hidden="true">
  <svg viewBox="0 0 820 300" role="presentation">
    <path class="car-detail" d="M10 262 H810" stroke-dasharray="4 6"/>
    <path class="car-body draw" style="--len:2300" d="M70 232 L48 228 L46 182 Q48 158 80 152 L210 140 Q262 98 344 86 Q432 76 492 88 Q544 102 594 142 L712 156 Q772 164 786 192 L790 220 L774 232 L684 232 A64 64 0 0 0 556 232 L262 232 A64 64 0 0 0 134 232 Z"/>
    <path class="car-detail draw" style="--len:600" d="M242 140 Q282 106 342 96 L402 94 L404 142 Z M416 94 L482 96 Q528 108 570 142 L416 142 Z M410 96 V226 M300 150 H330 M470 150 H500 M760 176 L784 180 M54 172 L78 168"/>
    <circle class="car-body draw" style="--len:360" cx="198" cy="232" r="52"/>
    <circle class="car-detail" cx="198" cy="232" r="30"/>
    <circle class="car-detail" cx="198" cy="232" r="6"/>
    <circle class="car-body draw" style="--len:360" cx="620" cy="232" r="52"/>
    <circle class="car-detail" cx="620" cy="232" r="30"/>
    <circle class="car-detail" cx="620" cy="232" r="6"/>
    <g class="car-dim">
      <circle cx="700" cy="170" r="4" fill="currentColor"/><path d="M700 170 L738 118 H812"/>
      <circle cx="440" cy="84" r="4" fill="currentColor"/><path d="M440 84 L470 36 H568"/>
      <circle cx="198" cy="232" r="4" fill="currentColor"/><path d="M198 232 L150 290 H40"/>
      <circle cx="96" cy="190" r="4" fill="currentColor"/><path d="M96 190 L70 120 H6"/>
    </g>
    <text class="car-label" x="742" y="110">ДВИГУН</text>
    <text class="car-label" x="474" y="28">КУЗОВ</text>
    <text class="car-label" x="40" y="282">ХОДОВА</text>
    <text class="car-label car-label--accent" x="6" y="112">ГБО</text>
  </svg>
</div>`;
}

export { SITE, PHONES, MAIN_PHONE, VIBER, viberHref, DIRECTIONS, WORK_GROUPS, BRANDS };
