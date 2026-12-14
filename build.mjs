// Static site generator: node build.mjs  →  ./docs
import { mkdirSync, writeFileSync, cpSync, rmSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import {
  esc, I, header, footer, bookDialog, leadCard, crumbs, priceRow, priceLines, ctaBand, warrantyNotice,
  phonesList, contactsBlock, heroCar, dirIcon, statusEl, telHref, hoursTable, mapBox, routeHref,
  SITE, PHONES, MAIN_PHONE, VIBER, viberHref, DIRECTIONS, WORK_GROUPS, BRANDS,
} from './src/components.mjs';
import {
  BODY_WORKS, BODY_BENEFITS, DETAILING, GBO, BRAND_SERVICE_SECTIONS, WARRANTY_NOTE, FAQ,
} from './src/data.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = join(ROOT, 'docs');

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(join(ROOT, 'src/assets'), join(OUT, 'assets'), { recursive: true });
cpSync(join(ROOT, 'src/static'), OUT, { recursive: true });

// cache-busting hash for css/js
const hash = (p) => createHash('md5').update(readFileSync(join(ROOT, 'src/assets', p))).digest('hex').slice(0, 8);
const V = { css: hash('css/main.css'), js: hash('js/main.js') };

const BRAND_COUNT = BRANDS.length + 1; // + IVECO
const pages = [];

/* ---------------- Layout ---------------- */
function layout({ path, title, description, active, body, jsonld = [] }) {
  const depth = path.split('/').length - 1;
  const base = depth ? '../'.repeat(depth) : '';
  const canonical = `${SITE.url}/${path === 'index.html' ? '' : path}`;
  const org = {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    name: 'СТО САВТОСЕРВІС',
    legalName: SITE.legalName,
    url: SITE.url + '/',
    telephone: MAIN_PHONE.tel,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'вул. Максима Залізняка, 2А',
      addressLocality: 'Київ',
      addressCountry: 'UA',
    },
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '19:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '08:00', closes: '15:00' },
    ],
    areaServed: 'Київ',
  };
  const ld = [org, ...jsonld].map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n');
  const cfg = { hours: SITE.hours, endpoint: SITE.formEndpoint, viber: VIBER.tel, address: SITE.addressFull };

  pages.push(path);
  const html = `<!doctype html>
<html lang="uk">
<head>
<meta charset="utf-8">
${path === '404.html' ? `<script>(function(){var h=location.hostname,p=location.pathname.split('/');var r=/github\.io$/.test(h)&&p[1]?'/'+p[1]+'/':'/';document.write('<base href="'+r+'">');})();</script>` : ''}
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta name="theme-color" content="#0e1013">
<meta property="og:type" content="website">
<meta property="og:locale" content="uk_UA">
<meta property="og:site_name" content="СТО САВТОСЕРВІС">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE.url}/assets/img/og.png">
<link rel="icon" href="${base}assets/img/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${base}assets/fonts/unbounded-cyr.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${base}assets/fonts/manrope-cyr.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}assets/css/main.css?v=${V.css}">
<script>document.documentElement.classList.add('js');window.SITE_CFG=${JSON.stringify(cfg)};</script>
<script src="${base}assets/js/main.js?v=${V.js}" defer></script>
${ld}
</head>
<body>
${header(active, base)}
<main id="main">
${body(base)}
</main>
${footer(base)}
${bookDialog()}
</body>
</html>
`;
  const file = join(OUT, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

const breadcrumbLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem', position: i + 1, name: it.label, item: `${SITE.url}/${it.href === 'index.html' ? '' : it.href}`,
  })),
});

const eyebrow = (n, t) => `<span class="eyebrow"><b>${n}</b>${t}</span>`;
const faqBlock = (items) => `
<div class="faq reveal">
  ${items.map((f) => `<details><summary>${f.q} ${I.plus()}</summary><div class="faq__a">${f.a}</div></details>`).join('')}
</div>`;
const faqLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

const pricedGroups = WORK_GROUPS.filter((g) => g.works.some((w) => w.price));
const popular = WORK_GROUPS.flatMap((g) => g.works.filter((w) => w.popular && w.price));

/* ---------------- HOME ---------------- */
layout({
  path: 'index.html',
  active: 'home',
  title: 'СТО в Києві на Залізняка, 2А — ремонт, ТО, кузов | САВТОСЕРВІС',
  description: `СТО САВТОСЕРВІС у Києві: діагностика, ТО, ремонт двигуна й ходової, відновлення після ДТП, ГБО, хімчистка. ${BRAND_COUNT}+ марок, авторизований сервіс IVECO. Запис: ${MAIN_PHONE.display}.`,
  jsonld: [faqLd(FAQ)],
  body: (base) => `
<section class="hero">
  <div class="container">
    <div class="hero__grid">
      <div>
        <span class="eyebrow">СТО у Києві · Залізняка, 2А</span>
        <h1 class="hero__title">Ремонт, ТО і кузов авто — <span class="accent">в одному сервісі</span></h1>
        <p class="hero__lead">Незалежна СТО для ${BRAND_COUNT}+ марок та авторизований сервісний центр IVECO. Діагностика, двигун, ходова, гальма, кондиціонер, відновлення після ДТП, ГБО і хімчистка — запишіться онлайн або за телефоном.</p>
        <div class="hero__ctas">
          <a class="btn btn--lg" href="#zapys" data-book>Записатися на сервіс ${I.arrow()}</a>
          <a class="btn btn--lg btn--ghost-light" href="${base}remont.html">Ціни на роботи</a>
        </div>
        ${heroCar()}
      </div>
      ${leadCard('hero')}
    </div>
    <div class="facts">
      <div class="fact"><div class="fact__k">${statusEl()}</div><div class="fact__v">Пн–Пт 8:00–19:00<br>Сб 8:00–15:00</div></div>
      <div class="fact"><div class="fact__k">${BRAND_COUNT}+ марок</div><div class="fact__v">Від Acura до Volvo — легкові, позашляховики, вантажівки</div></div>
      <div class="fact"><div class="fact__k">IVECO</div><div class="fact__v">Офіційний (авторизований) сервісний центр</div></div>
      <div class="fact"><div class="fact__k">5 років</div><div class="fact__v">Гарантія на установку ГБО без обмеження пробігу</div></div>
    </div>
  </div>
</section>

<section class="section" id="napryamky" aria-labelledby="dirs-title">
  <div class="container">
    <div class="section-head reveal">
      <div>
        ${eyebrow('01', 'Напрямки')}
        <h2 class="h2" id="dirs-title">Що потрібно вашому авто?</h2>
      </div>
      <p>Оберіть напрямок — покажемо перелік робіт і орієнтовні ціни. Не знаєте, що саме зламалось? Почнемо з діагностики.</p>
    </div>
    <div class="dirs reveal-stagger">
      ${DIRECTIONS.map((d, i) => {
        const cls = i === 0 ? 'dir dir--xl' : i === 1 ? 'dir dir--lg dir--dark' : 'dir';
        const tags = i === 0 ? ['Планове ТО', 'Діагностика', 'Двигун', 'Ходова', 'Гальма', 'Зчеплення', 'Електрика']
          : i === 1 ? ['Страхові випадки', 'Рихтування', 'Фарбування', 'Полірування'] : null;
        return `<a class="${cls}" href="${base}${d.href}">
          ${dirIcon(d.id)}
          <span class="dir__go">${I.arrow()}</span>
          <h3 class="dir__title">${d.title}</h3>
          <p class="dir__lead">${d.lead}</p>
          ${tags ? `<div class="dir__tags">${tags.map((t) => `<span>${t}</span>`).join('')}</div>` : ''}
        </a>`;
      }).join('')}
    </div>
  </div>
</section>

<section class="section section--white" id="tsiny" aria-labelledby="price-title">
  <div class="container">
    <div class="section-head reveal">
      <div>
        ${eyebrow('02', 'Ціни')}
        <h2 class="h2" id="price-title">Орієнтовна вартість популярних робіт</h2>
      </div>
      <p>Точна ціна залежить від марки, моделі та стану авто — її назве майстер. Записатися можна прямо з рядка прайсу.</p>
    </div>
    <div class="pricebox">
      <div class="tabs" role="tablist" aria-label="Категорії робіт">
        ${pricedGroups.map((g, i) => `<button class="tab" role="tab" id="tab-${g.id}" aria-controls="panel-${g.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${g.short}<small>${String(g.works.length).padStart(2, '0')}</small></button>`).join('')}
      </div>
      <div>
        ${pricedGroups.map((g, i) => `
        <div class="panel" role="tabpanel" id="panel-${g.id}" aria-labelledby="tab-${g.id}"${i ? ' hidden' : ''}>
          <div class="plist">
            ${[...g.works].sort((a, b) => (b.price ? 1 : 0) - (a.price ? 1 : 0)).map(priceRow).join('')}
          </div>
          <p class="plist__foot">Ціни орієнтовні (за прайсом 2024 р.). <a class="link-arrow" href="${base}remont.html#${g.id}">Усі роботи розділу «${g.short}» ${I.arrow()}</a></p>
        </div>`).join('')}
      </div>
    </div>
  </div>
</section>

<section class="section" id="marky" aria-labelledby="brands-title">
  <div class="container">
    <div class="section-head reveal">
      <div>
        ${eyebrow('03', 'Марки')}
        <h2 class="h2" id="brands-title">Обслуговуємо ${BRAND_COUNT}+ марок</h2>
      </div>
      <p>Для більшості марок ми — незалежний сервіс. Не знайшли свою у списку? Зателефонуйте — швидше за все, ми теж з нею працюємо.</p>
    </div>
    <div class="iveco reveal">
      <div class="iveco__badge">IVECO</div>
      <div class="iveco__text"><strong>Офіційний (авторизований) сервісний центр IVECO</strong><span>${SITE.legalName} — авторизований сервіс IVECO у Києві.</span></div>
      <a class="btn btn--outline" href="${base}marky/iveco.html">Детальніше ${I.arrow()}</a>
    </div>
    <div class="brandwall reveal">
      ${BRANDS.map((b) => `<a href="${base}marky/${b.slug}.html">${b.name}</a>`).join('')}
    </div>
  </div>
</section>

<section class="section section--dark" id="kuzov" aria-labelledby="body-title">
  <div class="container split split--60">
    <div class="reveal">
      ${eyebrow('04', 'Кузов і ДТП')}
      <h2 class="h2" id="body-title">Відновимо авто після ДТП — від вм’ятини до повної реставрації</h2>
      <p class="lead" style="color:var(--mist);margin-top:20px">Кузовним ремонтом опікується керуючий — телефонуйте йому напряму. Працюємо зі страховими компаніями.</p>
      <div class="benefits">
        ${BODY_BENEFITS.map((b) => `<div class="benefit"><b>${b.t}</b><p>${b.d}</p></div>`).join('')}
      </div>
    </div>
    <div class="reveal">
      <ol class="numlist">${BODY_WORKS.map((w) => `<li>${w}</li>`).join('')}</ol>
      <div class="callout">
        <div class="callout__who">
          <small>Кузовний цех</small>
          <a href="${telHref(PHONES.body[0])}">${PHONES.body[0].display}</a>
          <span>${PHONES.body[0].person} · Viber</span>
        </div>
        <div class="callout__btns">
          <a class="btn btn--viber" href="${viberHref(PHONES.body[0].tel)}">${I.viber()} Viber</a>
          <a class="btn btn--ghost-light" href="${base}kuzov.html">Детальніше</a>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--white" aria-labelledby="steps-title">
  <div class="container">
    <div class="section-head reveal">
      <div>
        ${eyebrow('05', 'Запис')}
        <h2 class="h2" id="steps-title">Як записатися на сервіс</h2>
      </div>
      <p>Три прості кроки. Оберіть спосіб зв’язку, який зручніший саме вам.</p>
    </div>
    <div class="steps reveal-stagger">
      <div class="step"><div class="step__n">01</div><h3>Залиште заявку</h3><p>Через форму на сайті, у Viber або за телефоном ${MAIN_PHONE.display} — як вам зручніше.</p></div>
      <div class="step"><div class="step__n">02</div><h3>Підтвердимо час</h3><p>Менеджер зв’яжеться з вами, уточнить задачу та запропонує зручний час візиту.</p></div>
      <div class="step"><div class="step__n">03</div><h3>Приїжджайте</h3><p>${SITE.addressFull} — ${SITE.landmark}. Пн–Пт 8:00–19:00, Сб 8:00–15:00.</p></div>
    </div>
  </div>
</section>

<section class="section" id="faq" aria-labelledby="faq-title">
  <div class="container split">
    <div class="reveal">
      ${eyebrow('06', 'Питання')}
      <h2 class="h2" id="faq-title">Часті запитання</h2>
      <p class="lead" style="margin-top:20px">Не знайшли відповіді? Зателефонуйте — підкажемо.</p>
      <p style="margin-top:24px"><a class="btn btn--dark" href="${telHref(MAIN_PHONE)}">${I.phone()} ${MAIN_PHONE.display}</a></p>
    </div>
    ${faqBlock(FAQ)}
  </div>
</section>

<section class="section section--white" id="kontakty" aria-labelledby="contacts-title">
  <div class="container">
    <div class="section-head reveal">
      <div>
        ${eyebrow('07', 'Контакти')}
        <h2 class="h2" id="contacts-title">Чекаємо на Залізняка, 2А</h2>
      </div>
      <p>Поруч із тенісними кортами СК «Наука». Перед візитом радимо записатися — так ми підберемо зручний для вас час.</p>
    </div>
    ${contactsBlock()}
  </div>
</section>
${ctaBand()}
`,
});

/* ---------------- REMONT (catalog) ---------------- */
{
  const items = [{ label: 'Головна', href: 'index.html' }, { label: 'Ремонт і ТО', href: 'remont.html' }];
  const total = WORK_GROUPS.reduce((n, g) => n + g.works.length, 0);
  layout({
    path: 'remont.html',
    active: 'remont',
    title: 'Ремонт і ТО авто в Києві — ціни на роботи | СТО САВТОСЕРВІС',
    description: 'Ціни на ремонт і ТО авто в Києві: заміна оливи, антифризу, колодок, амортизаторів, зчеплення, заправка кондиціонера. СТО САВТОСЕРВІС, вул. Максима Залізняка, 2А.',
    jsonld: [breadcrumbLd(items)],
    body: (base) => `
<section class="page-hero">
  <div class="container page-hero__grid">
    <div>
      ${crumbs(items, base)}
      <h1>Ремонт і технічне обслуговування авто</h1>
      <p class="lead">Планове ТО, комп’ютерна діагностика, двигун, ходова, гальма, кондиціонер, трансмісія та електрика. ${total} видів робіт з орієнтовними цінами — знайдіть потрібну та запишіться в один клік.</p>
      <div class="page-hero__ctas">
        <button class="btn btn--lg" type="button" data-book>Записатися ${I.arrow()}</button>
        <a class="btn btn--lg btn--ghost-light" href="${telHref(MAIN_PHONE)}">${I.phone()} ${MAIN_PHONE.display}</a>
      </div>
    </div>
    <dl class="keyfacts">
      <div><dt>Марок у роботі</dt><dd class="big">${BRAND_COUNT}+</dd></div>
      <div><dt>Графік прийому</dt><dd>Пн–Пт 8–19, Сб 8–15</dd></div>
      <div><dt>Адреса</dt><dd>Залізняка, 2А</dd></div>
      <div><dt>Зараз</dt><dd>${statusEl()}</dd></div>
    </dl>
  </div>
</section>

<section class="section">
  <div class="container catalog">
    <nav class="catalog__nav" aria-label="Категорії робіт">
      ${WORK_GROUPS.map((g) => `<a href="#${g.id}">${g.short}<small>${g.works.length}</small></a>`).join('')}
    </nav>
    <div>
      <div class="catalog__search">
        ${I.search()}
        <label class="visually-hidden" for="catalog-search">Пошук роботи</label>
        <input class="input" id="catalog-search" type="search" placeholder="Пошук: колодки, антифриз, ГРМ…" autocomplete="off">
      </div>
      ${WORK_GROUPS.map((g, gi) => `
      <div class="cgroup-block" id="${g.id}">
        <h2><small>${String(gi + 1).padStart(2, '0')}</small>${g.title}</h2>
        <div class="acc">
          ${g.works.map((w) => {
            const head = w.price ? w.price[0][1] : 'Ціна за запитом';
            return `
          <div class="acc__item" id="${w.id}">
            <div class="acc__head">
              <button class="acc__btn" type="button" aria-expanded="false" aria-controls="${w.id}-body">${I.plus()}<span>${w.name}</span></button>
              <span class="acc__price${w.price ? '' : ' is-ask'}">${w.price && w.price.length > 1 ? 'від ' + head.replace(/^~/, '').split(' – ')[0].trim() + ' грн' : head}</span>
              <button class="btn btn--outline btn--sm acc__cta" type="button" data-book="${esc(w.name)}" data-book-title="${esc(w.name)}">Записатися</button>
            </div>
            <div class="acc__body" id="${w.id}-body"><div><div class="acc__inner">
              ${priceLines(w)}
              ${w.details ? `<div><b>Як ми це робимо</b><ul class="checks" style="margin-top:10px">${w.details.map((d) => `<li>${I.check()}<span>${d}</span></li>`).join('')}</ul></div>` : ''}
              <div><button class="btn btn--sm" type="button" data-book="${esc(w.name)}" data-book-title="${esc(w.name)}">Записатися на «${w.name.toLowerCase()}»</button></div>
            </div></div></div>
          </div>`;
          }).join('')}
        </div>
      </div>`).join('')}
      <p class="catalog__empty">Не знайшли потрібну роботу? Ми виконуємо більше, ніж вказано у прайсі. <a href="${telHref(MAIN_PHONE)}"><b>Зателефонуйте ${MAIN_PHONE.display}</b></a> або <button class="link-arrow" style="border:0;background:none;padding:0;color:var(--accent)" type="button" data-book>залиште заявку</button>.</p>
      <p class="muted small">Ціни орієнтовні (за прайсом 2024 р.) і вказані за роботу, якщо не зазначено інше. Точну вартість назве майстер після огляду авто.</p>
    </div>
  </div>
</section>

<section class="section section--white">
  <div class="container">
    <div class="section-head reveal">
      <div>${eyebrow('—', 'Комплексно')}<h2 class="h2">Обслуговуємо авто повністю</h2></div>
      <p>Однаковий набір послуг для всіх марок, з якими працюємо: від планового ТО до шиномонтажу.</p>
    </div>
    <div class="benefits benefits--light reveal" style="grid-template-columns:repeat(auto-fill,minmax(240px,1fr));margin-top:0">
      ${BRAND_SERVICE_SECTIONS.map((s) => `<div class="benefit"><b>${s.t}</b><p>${s.d}</p></div>`).join('')}
    </div>
    <div style="margin-top:40px">${warrantyNotice(WARRANTY_NOTE)}</div>
  </div>
</section>
${ctaBand({ title: 'Не знаєте, що саме зламалось?', text: 'Почнемо з діагностики. Опишіть симптоми менеджеру — підкажемо, з чого почати, і запишемо на зручний час.', service: 'Діагностика — не знаю, що зламалось' })}
`,
  });
}

/* ---------------- KUZOV ---------------- */
{
  const items = [{ label: 'Головна', href: 'index.html' }, { label: 'Кузов і ДТП', href: 'kuzov.html' }];
  const faq = [FAQ[3], FAQ[5], FAQ[2]];
  layout({
    path: 'kuzov.html',
    active: 'kuzov',
    title: 'Відновлення авто після ДТП, рихтування, фарбування в Києві | САВТОСЕРВІС',
    description: 'Кузовний ремонт у Києві: відновлення після ДТП, рихтування, зварювання, фарбування з підбором кольору, полірування. Працюємо зі страховими. Тел. 050 330-99-39.',
    jsonld: [breadcrumbLd(items), faqLd(faq)],
    body: (base) => `
<section class="page-hero">
  <div class="container page-hero__grid">
    <div>
      ${crumbs(items, base)}
      <h1>Кузовний ремонт і відновлення після ДТП</h1>
      <p class="lead">Від локального ремонту деталі до повної реставрації кузова. Рихтування, зварювання, фарбування з підбором кольору, лакування та полірування. Працюємо зі страховими компаніями.</p>
      <div class="page-hero__ctas">
        <a class="btn btn--lg" href="${telHref(PHONES.body[0])}">${I.phone()} ${PHONES.body[0].display}</a>
        <a class="btn btn--lg btn--viber" href="${viberHref(PHONES.body[0].tel)}">${I.viber()} Надіслати фото у Viber</a>
      </div>
    </div>
    <dl class="keyfacts">
      <div><dt>Керуючий кузовним цехом</dt><dd>Валерій</dd></div>
      <div><dt>Страхові випадки</dt><dd>Працюємо зі страховими</dd></div>
      <div><dt>Запчастини</dt><dd>Оригінал · аналог · б/в</dd></div>
      <div><dt>Авто</dt><dd>Легкові, позашляховики, вантажівки</dd></div>
    </dl>
  </div>
</section>

<section class="section">
  <div class="container split split--60">
    <div class="reveal">
      ${eyebrow('01', 'Роботи')}
      <h2 class="h2">Що ми робимо з кузовом</h2>
      <ol class="numlist numlist--light" style="margin-top:32px">${BODY_WORKS.map((w) => `<li>${w}</li>`).join('')}</ol>
    </div>
    <div class="reveal">
      ${eyebrow('02', 'Чому до нас')}
      <div class="benefits benefits--light" style="grid-template-columns:minmax(0,1fr);margin-top:0">
        ${BODY_BENEFITS.map((b) => `<div class="benefit"><b>${b.t}</b><p>${b.d}</p></div>`).join('')}
      </div>
    </div>
  </div>
</section>

<section class="section section--dark">
  <div class="container">
    <div class="section-head reveal">
      <div>${eyebrow('03', 'Зв’язок')}<h2 class="h2">Оцінимо ремонт — зателефонуйте або надішліть фото</h2></div>
      <p>Телефонуйте напряму керуючому або надішліть фото пошкоджень у Viber.</p>
    </div>
    <div class="callout reveal" style="margin-top:0">
      <div class="callout__who">
        <small>Валерій, керуючий</small>
        <a href="${telHref(PHONES.body[0])}">${PHONES.body[0].display}</a>
        <span>Дзвінок або Viber</span>
      </div>
      <div class="callout__who">
        <small>Кузовний цех</small>
        <a href="${telHref(PHONES.body[1])}">${PHONES.body[1].display}</a>
        <span>Дзвінок або Viber</span>
      </div>
      <div class="callout__btns">
        <a class="btn btn--viber btn--lg" href="${viberHref(PHONES.body[0].tel)}">${I.viber()} Viber</a>
        <button class="btn btn--lg" type="button" data-book="Кузовний ремонт, ДТП, фарбування" data-book-title="Запис на огляд кузова">Записатися на огляд</button>
      </div>
    </div>
  </div>
</section>

<section class="section section--white">
  <div class="container">
    <div class="section-head reveal">
      <div>${eyebrow('04', 'Фарбування за марками')}<h2 class="h2">Фарбуємо та відновлюємо ${BRAND_COUNT}+ марок</h2></div>
      <p>Не знайшли свою марку у списку — швидше за все, ми теж зможемо її відновити. Уточніть у керуючого.</p>
    </div>
    <div class="brandwall reveal">${BRANDS.map((b) => `<a href="${base}marky/${b.slug}.html#kuzov">${b.name}</a>`).join('')}<a href="${base}marky/iveco.html#kuzov">IVECO</a></div>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal">${eyebrow('05', 'Питання')}<h2 class="h2">Часті запитання</h2></div>
    ${faqBlock(faq)}
  </div>
</section>
${ctaBand({ title: 'Потрапили в ДТП?', text: 'Зателефонуйте керуючому кузовним цехом — підкажемо, з чого почати, і запишемо на огляд.', service: 'Кузовний ремонт, ДТП, фарбування' })}
`,
  });
}

/* ---------------- GBO ---------------- */
{
  const items = [{ label: 'Головна', href: 'index.html' }, { label: 'Установка ГБО', href: 'gbo.html' }];
  layout({
    path: 'gbo.html',
    active: 'gbo',
    title: 'Установка ГБО в Києві — від 550 $, гарантія 5 років | САВТОСЕРВІС',
    description: 'Установка ГБО в Києві: польське обладнання Versus та Zenit PRO (AG Centrum), ціна від 550–570 $ з установкою та документами, гарантія 5 років без обмеження пробігу.',
    jsonld: [breadcrumbLd(items)],
    body: (base) => `
<section class="page-hero">
  <div class="container page-hero__grid" style="align-items:start">
    <div>
      ${crumbs(items, base)}
      <h1>Установка ГБО в Києві</h1>
      <p class="lead">Ставимо газобалонне обладнання польських виробників — Versus та Zenit PRO (AG Centrum). Ціна з установкою та документами — ${GBO.price}. Гарантія ${GBO.warranty} ${GBO.warrantyNote}.</p>
      <div class="page-hero__ctas">
        <a class="btn btn--lg" href="${telHref(PHONES.gbo[0])}">${I.phone()} ${PHONES.gbo[0].display}</a>
        <a class="btn btn--lg btn--ghost-light" href="${telHref(MAIN_PHONE)}">${MAIN_PHONE.display}</a>
      </div>
    </div>
    ${leadCard('gbo', { title: 'Розрахувати ГБО для вашого авто', sub: 'Вкажіть марку й модель — підкажемо, яке обладнання підійде.', service: 'Установка ГБО' })}
  </div>
</section>

<section class="section section--white">
  <div class="container">
    <div class="bigstats reveal-stagger">
      <div class="bigstat"><div class="bigstat__k">${GBO.price}</div><div class="bigstat__v">Вартість ГБО ${GBO.priceNote}</div></div>
      <div class="bigstat"><div class="bigstat__k">${GBO.warranty}</div><div class="bigstat__v">Гарантія ${GBO.warrantyNote}</div></div>
      <div class="bigstat"><div class="bigstat__k">${GBO.origin}</div><div class="bigstat__v">Обладнання: ${GBO.equipment.join(', ')}</div></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal">
      ${eyebrow('01', 'Обмеження')}
      <h2 class="h2">Важливо знати перед установкою</h2>
      <p class="lead" style="margin-top:20px">Підходить ГБО чи ні — залежить від двигуна. Уточніть модель авто у менеджера.</p>
    </div>
    <div class="reveal">
      <ul class="checks" style="gap:18px">${GBO.limits.map((l) => `<li>${I.alert()}<span>${l}</span></li>`).join('')}</ul>
      <div style="margin-top:32px">${warrantyNotice(WARRANTY_NOTE)}</div>
    </div>
  </div>
</section>
${ctaBand({ title: 'Переведіть авто на газ', text: 'Залиште заявку — розповімо про обладнання для вашого двигуна та запишемо на установку.', service: 'Установка ГБО' })}
`,
  });
}

/* ---------------- HIMCHISTKA ---------------- */
{
  const items = [{ label: 'Головна', href: 'index.html' }, { label: 'Хімчистка і детейлінг', href: 'himchistka.html' }];
  layout({
    path: 'himchistka.html',
    active: 'himchistka',
    title: 'Хімчистка салону авто, полірування кузова в Києві | САВТОСЕРВІС',
    description: 'Хімчистка салону авто в Києві: стеля, підлога, сидіння, дверні карти, багажник. Полірування кузова, віск, наноскло, захисні плівки, антигравій. СТО САВТОСЕРВІС.',
    jsonld: [breadcrumbLd(items)],
    body: (base) => `
<section class="page-hero">
  <div class="container page-hero__grid">
    <div>
      ${crumbs(items, base)}
      <h1>Хімчистка салону і догляд за кузовом</h1>
      <p class="lead">Комплексна або вибіркова хімчистка салону, полірування кузова, віск і наноскло, захисні плівки та антигравій — у тому ж сервісі, де ви обслуговуєте авто.</p>
      <div class="page-hero__ctas">
        <button class="btn btn--lg" type="button" data-book="Хімчистка, детейлінг" data-book-title="Запис на хімчистку">Записатися на хімчистку ${I.arrow()}</button>
        <a class="btn btn--lg btn--ghost-light" href="${telHref(MAIN_PHONE)}">${I.phone()} ${MAIN_PHONE.display}</a>
      </div>
    </div>
    <dl class="keyfacts">
      <div><dt>Вартість</dt><dd>Залежить від складності та ступеня забруднення</dd></div>
      <div><dt>Запис</dt><dd>${MAIN_PHONE.display}</dd></div>
      <div><dt>Viber</dt><dd>${VIBER.display}</dd></div>
    </dl>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head reveal">
      <div>${eyebrow('01', 'Послуги')}<h2 class="h2">Від салону до лакофарбового покриття</h2></div>
      <p>Можна замовити комплекс або окрему зону — наприклад, лише стелю чи сидіння.</p>
    </div>
    <div class="cols3 reveal-stagger">
      ${DETAILING.map((c) => `<div class="col-card"><h3>${c.title}</h3><ul class="checks">${c.items.map((i) => `<li>${I.check()}<span>${i}</span></li>`).join('')}</ul></div>`).join('')}
    </div>
    <p class="muted small" style="margin-top:24px">Ціна залежить від складності, ступеня забруднення та інших факторів. Щоб дізнатися вартість для вашого авто — зателефонуйте або надішліть фото салону у Viber.</p>
  </div>
</section>
${ctaBand({ title: 'Повернемо салону свіжість', text: 'Надішліть фото салону у Viber або залиште заявку — назвемо вартість і запишемо на зручний час.', service: 'Хімчистка, детейлінг' })}
`,
  });
}

/* ---------------- MARKY ---------------- */
{
  const items = [{ label: 'Головна', href: 'index.html' }, { label: 'Марки', href: 'marky.html' }];
  layout({
    path: 'marky.html',
    active: 'marky',
    title: `Сервіс ${BRAND_COUNT}+ марок авто в Києві — СТО САВТОСЕРВІС`,
    description: 'Незалежний сервіс Audi, BMW, Toyota, Volkswagen, Skoda, Mercedes, Hyundai, KIA та інших марок у Києві. Авторизований сервісний центр IVECO. Вул. Максима Залізняка, 2А.',
    jsonld: [breadcrumbLd(items)],
    body: (base) => `
<section class="page-hero">
  <div class="container page-hero__grid">
    <div>
      ${crumbs(items, base)}
      <h1>Ремонт і обслуговування ${BRAND_COUNT}+ марок</h1>
      <p class="lead">Авторизований сервісний центр IVECO та незалежний (не офіційний) сервіс для понад сорока марок легкових авто, позашляховиків і вантажівок.</p>
    </div>
    <dl class="keyfacts">
      <div><dt>Офіційний сервіс</dt><dd class="big">IVECO</dd></div>
      <div><dt>Незалежний сервіс</dt><dd>${BRANDS.length} марок</dd></div>
    </dl>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="brand-search">
      ${I.search()}
      <label class="visually-hidden" for="brand-search">Пошук марки</label>
      <input class="input" id="brand-search" type="search" placeholder="Знайдіть свою марку" autocomplete="off">
    </div>
    <div class="brand-grid">
      <a class="brand-cell brand-cell--iveco" href="${base}marky/iveco.html" data-search="iveco івеко"><b>IVECO</b><span>Авторизований сервіс ${I.arrow()}</span></a>
      ${BRANDS.map((b) => `<a class="brand-cell" href="${base}marky/${b.slug}.html" data-search="${esc((b.name + ' ' + b.ua).toLowerCase())}"><b>${b.name}</b><span>${b.ua} ${I.arrow()}</span></a>`).join('')}
    </div>
    <div class="brand-empty">
      <p><b>Не знайшли свою марку?</b> Швидше за все, ми теж з нею працюємо.</p>
      <p style="margin-top:14px"><a class="btn" href="${telHref(MAIN_PHONE)}">${I.phone()} ${MAIN_PHONE.display}</a></p>
    </div>
    <div style="margin-top:40px">${warrantyNotice(WARRANTY_NOTE)}</div>
  </div>
</section>
${ctaBand()}
`,
  });
}

/* ---------------- BRAND PAGES ---------------- */
for (const b of [...BRANDS, { name: 'IVECO', ua: 'Івеко', slug: 'iveco', official: true }]) {
  const items = [
    { label: 'Головна', href: 'index.html' },
    { label: 'Марки', href: 'marky.html' },
    { label: b.name, href: `marky/${b.slug}.html` },
  ];
  const service = `Сервіс ${b.name}`;
  layout({
    path: `marky/${b.slug}.html`,
    active: 'marky',
    title: b.official
      ? 'Сервіс IVECO в Києві — авторизований сервісний центр | САВТОСЕРВІС'
      : `Сервіс ${b.name} (${b.ua}) у Києві — ремонт, ТО, фарбування | САВТОСЕРВІС`,
    description: b.official
      ? 'ТОВ «САВТОСЕРВІС» — офіційний (авторизований) сервісний центр IVECO у Києві. Вул. Максима Залізняка, 2А. Запис: 044 469-01-33.'
      : `Незалежний сервіс ${b.name} (${b.ua}) у Києві: ТО, діагностика, ремонт двигуна й ходової, кондиціонер, фарбування та відновлення після ДТП. Вул. Максима Залізняка, 2А.`,
    jsonld: [breadcrumbLd(items)],
    body: (base) => `
<section class="page-hero">
  <div class="container page-hero__grid" style="align-items:start">
    <div>
      ${crumbs(items, base)}
      <span class="eyebrow">${b.official ? 'Офіційний (авторизований) сервісний центр' : `Незалежний сервіс · не офіційний дилер ${b.name}`}</span>
      <h1>Сервіс ${b.name} у Києві</h1>
      <p class="lead">${b.official
        ? `${SITE.legalName} — офіційний (авторизований) сервісний центр IVECO. Технічне обслуговування, діагностика, ремонт, а також кузовний ремонт і фарбування на одній станції.`
        : `Обслуговуємо ${b.ua} (${b.name}): планове ТО, діагностика, ремонт двигуна, ходової, гальм і кондиціонера, а також фарбування та відновлення після ДТП.`}</p>
      <div class="page-hero__ctas">
        <a class="btn btn--lg btn--ghost-light" href="${telHref(MAIN_PHONE)}">${I.phone()} ${MAIN_PHONE.display}</a>
        <a class="btn btn--lg btn--viber" href="${viberHref(VIBER.tel)}">${I.viber()} Viber</a>
      </div>
    </div>
    ${leadCard('brand', { title: `Запис на сервіс ${b.name}`, service })}
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head reveal">
      <div>${eyebrow('01', 'Послуги')}<h2 class="h2">Що робимо для ${b.name}</h2></div>
      <p>Повний цикл обслуговування — від планового ТО до шиномонтажу.</p>
    </div>
    <div class="benefits benefits--light reveal" style="grid-template-columns:repeat(auto-fill,minmax(240px,1fr));margin-top:0">
      ${BRAND_SERVICE_SECTIONS.map((s) => `<div class="benefit"><b>${s.t} ${b.name}</b><p>${s.d}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="section section--white">
  <div class="container">
    <div class="section-head reveal">
      <div>${eyebrow('02', 'Ціни')}<h2 class="h2">Орієнтовна вартість робіт</h2></div>
      <p>Точну ціну для вашого ${b.name} назве майстер — вона залежить від моделі та стану авто.</p>
    </div>
    <div class="plist reveal">${popular.map(priceRow).join('')}</div>
    <p class="plist__foot"><a class="link-arrow" href="${base}remont.html">Усі роботи та ціни ${I.arrow()}</a></p>
  </div>
</section>

<section class="section section--dark" id="kuzov">
  <div class="container split split--60">
    <div class="reveal">
      ${eyebrow('03', 'Кузов')}
      <h2 class="h2">Фарбування та кузовний ремонт ${b.name}</h2>
      <p class="lead" style="color:var(--mist);margin-top:20px">Відновлення після ДТП, рихтування, зварювання, фарбування з підбором кольору. Працюємо зі страховими компаніями.</p>
      <div class="callout">
        <div class="callout__who">
          <small>Кузовний цех</small>
          <a href="${telHref(PHONES.body[0])}">${PHONES.body[0].display}</a>
          <span>${PHONES.body[0].person} · Viber</span>
        </div>
        <div class="callout__btns"><a class="btn btn--viber" href="${viberHref(PHONES.body[0].tel)}">${I.viber()} Viber</a></div>
      </div>
    </div>
    <ol class="numlist reveal">${BODY_WORKS.map((w) => `<li>${w}</li>`).join('')}</ol>
  </div>
</section>

${b.official ? '' : `<section class="section section--tight">
  <div class="container">${warrantyNotice(`Ми не є офіційним сервісом ${b.name}. ${WARRANTY_NOTE}`)}</div>
</section>`}
${ctaBand({ title: `Запишіть свій ${b.name} на сервіс`, text: 'Залиште заявку — менеджер передзвонить і підбере зручний час.', service })}
`,
  });
}

/* ---------------- KONTAKTY ---------------- */
{
  const items = [{ label: 'Головна', href: 'index.html' }, { label: 'Контакти', href: 'kontakty.html' }];
  layout({
    path: 'kontakty.html',
    active: 'kontakty',
    title: 'Контакти СТО САВТОСЕРВІС — Київ, вул. Максима Залізняка, 2А',
    description: 'СТО САВТОСЕРВІС: Київ, вул. Максима Залізняка, 2А (біля тенісних кортів СК «Наука»). Тел. 044 469-01-33, 050 469-01-33, Viber 050 332-90-55. Пн–Пт 8:00–19:00, Сб 8:00–15:00.',
    jsonld: [breadcrumbLd(items)],
    body: (base) => `
<section class="page-hero">
  <div class="container page-hero__grid">
    <div>
      ${crumbs(items, base)}
      <h1>Контакти</h1>
      <p class="lead">${SITE.addressFull} — ${SITE.landmark}. Записуйтесь за телефоном, у Viber або через форму на сайті.</p>
      <div class="page-hero__ctas">
        <a class="btn btn--lg" href="${telHref(MAIN_PHONE)}">${I.phone()} ${MAIN_PHONE.display}</a>
        <a class="btn btn--lg btn--viber" href="${viberHref(VIBER.tel)}">${I.viber()} Viber</a>
        <a class="btn btn--lg btn--ghost-light" href="${routeHref()}" target="_blank" rel="noopener">${I.pin()} Маршрут</a>
      </div>
    </div>
    <dl class="keyfacts">
      <div><dt>Зараз</dt><dd>${statusEl()}</dd></div>
      <div><dt>Пн – Пт</dt><dd>8:00 – 19:00</dd></div>
      <div><dt>Субота</dt><dd>8:00 – 15:00</dd></div>
      <div><dt>Неділя</dt><dd>вихідний</dd></div>
    </dl>
  </div>
</section>

<section class="section section--white" aria-labelledby="ci-title">
  <div class="container">
    <h2 class="visually-hidden" id="ci-title">Контактна інформація</h2>
    ${contactsBlock()}
    <div class="cgroup" style="border-bottom:0;margin-top:16px">
      <h3>Установка ГБО</h3>
      ${phonesList(PHONES.gbo)}
    </div>
    <div class="cgroup" style="border-bottom:0">
      <h3>Юридичні питання</h3>
      <p><a href="mailto:${SITE.legalEmail}"><b>${SITE.legalEmail}</b></a></p>
      <p style="margin-top:6px">${SITE.legalName}</p>
    </div>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal">
      ${eyebrow('—', 'Онлайн-запис')}
      <h2 class="h2">Запишіться без дзвінка</h2>
      <p class="lead" style="margin-top:20px">Залиште ім’я та телефон — менеджер передзвонить, уточнить задачу і запропонує зручний час.</p>
    </div>
    ${leadCard('contacts', { title: 'Заявка на сервіс' })}
  </div>
</section>
`,
  });
}

/* ---------------- 404 ---------------- */
layout({
  path: '404.html',
  active: '',
  title: 'Сторінку не знайдено — СТО САВТОСЕРВІС',
  description: 'Сторінку не знайдено. Перейдіть на головну або зателефонуйте нам.',
  body: () => `
<section class="nf">
  <div class="container">
    <div class="nf__code">404</div>
    <h1 class="h2" style="margin-top:16px">Такої сторінки немає</h1>
    <p class="lead" style="margin:16px auto 0;max-width:46ch">Можливо, її перенесли під час оновлення сайту. Почніть з головної або одразу зателефонуйте.</p>
    <div class="hero__ctas" style="justify-content:center">
      <a class="btn btn--lg" href="index.html">На головну</a>
      <a class="btn btn--lg btn--outline" href="${telHref(MAIN_PHONE)}">${MAIN_PHONE.display}</a>
    </div>
  </div>
</section>`,
});

/* ---------------- Legacy URL redirects (old site structure) ---------------- */
const OLD_WORKS = {
  'заміна-радіатора': 'zamina-radiatora',
  'заміна-рульової-тяги': 'zamina-rulovoyi-tyagy',
  'заміна-охолоджуючої-рідини': 'zamina-antyfryzu',
  'заміна-передніх-задніх-стійок': 'zamina-amortyzatoriv',
  'заміна-масла-оливи': 'zamina-olyvy',
  'заміна-зчеплення': 'zamina-zcheplennya',
  'заміна-тормозних-колодок': 'zamina-kolodok',
  'заміна-гальмівних-колодок': 'zamina-kolodok',
  'заміна-антифризу': 'zamina-antyfryzu',
  'чистка-автокондиціонера': 'chystka-kondytsionera',
  'заміна-внутрішнього-шруса': 'zamina-shrusa',
  'заміна-термостата-в-києві': 'zamina-termostata',
  'заміна-амортизаторів-авто': 'zamina-amortyzatoriv',
  'заміна-фреону-в-авто': 'zamina-freonu',
  'заміна-гальмівної-рідини': 'zamina-galmivnoyi-ridyny',
  'заміна-радіатора-пічки-авто': 'zamina-radiatora-pichky',
  'заміна-сайлентблоків': 'zamina-saylentblokiv',
  'заміна-шарової-опори': 'zamina-sharovoyi',
  'заміна-помпи': 'zamina-pompy',
  'заміна-фільтра-масла-оливи': 'zamina-filtra-olyvy',
  'заміна-батарейки-ключ-брелок': 'batareyka-klyuch',
  'заміна-фільтра-салону-салонного': 'zamina-filtra-salonu',
  'заміна-вижимного-підшипника': 'zamina-vyzhymnogo',
  'заміна-лампочки-ближнього-світла': 'zamina-lamp',
};
const redirects = {
  'contacts': 'kontakty.html',
  'works': 'remont.html',
  'dtp-avariya': 'kuzov.html',
  'himchustka': 'himchistka.html',
  'gbo': 'gbo.html',
  'servis-mazerati': 'marky/maserati.html',
  'farbuvannya-mazerati': 'marky/maserati.html#kuzov',
};
for (const [o, n] of Object.entries(OLD_WORKS)) redirects[`works/${o}`] = `remont.html#${n}`;
for (const b of [...BRANDS, { slug: 'iveco' }]) {
  redirects[`servis-${b.slug}`] ??= `marky/${b.slug}.html`;
  redirects[`farbuvannya-${b.slug}`] ??= `marky/${b.slug}.html#kuzov`;
  redirects[`sto/sto-${b.slug}`] ??= `marky/${b.slug}.html`;
}
for (const [from, to] of Object.entries(redirects)) {
  const depth = from.split('/').length;
  const rel = '../'.repeat(depth) + to;
  const file = join(OUT, from, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, `<!doctype html><html lang="uk"><head><meta charset="utf-8"><title>Сторінку перенесено</title><meta name="robots" content="noindex"><link rel="canonical" href="${SITE.url}/${to.split('#')[0]}"><meta http-equiv="refresh" content="0;url=${rel}"><script>location.replace(${JSON.stringify(rel)})</script></head><body><p>Сторінку перенесено: <a href="${rel}">перейти</a></p></body></html>\n`);
}
console.log(`Legacy redirects: ${Object.keys(redirects).length}`);

/* ---------------- sitemap / robots ---------------- */
const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  join(OUT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .filter((p) => p !== '404.html')
  .map((p) => `  <url><loc>${SITE.url}/${p === 'index.html' ? '' : p}</loc><lastmod>${today}</lastmod><priority>${p === 'index.html' ? '1.0' : p.startsWith('marky/') ? '0.6' : '0.8'}</priority></url>`)
  .join('\n')}
</urlset>
`
);
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

console.log(`Built ${pages.length} pages → docs/`);
