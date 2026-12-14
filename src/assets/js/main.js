/* САВТОСЕРВІС — site interactions. No dependencies. */
(function () {
  'use strict';

  var CFG = window.SITE_CFG || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var track = function (event, data) {
    window.dataLayer = window.dataLayer || [];
    var o = { event: event };
    for (var k in data) o[k] = data[k];
    window.dataLayer.push(o);
  };

  /* ---------- Kyiv time & opening status ---------- */
  var DAYS_ACC = ['неділю', 'понеділок', 'вівторок', 'середу', 'четвер', 'пʼятницю', 'суботу'];
  function kyivNow() {
    try {
      var parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Kyiv', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false
      }).formatToParts(new Date());
      var map = {};
      parts.forEach(function (p) { map[p.type] = p.value; });
      var wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(map.weekday);
      return { day: wd, h: parseInt(map.hour, 10) % 24, m: parseInt(map.minute, 10) };
    } catch (e) {
      var d = new Date();
      return { day: d.getDay(), h: d.getHours(), m: d.getMinutes() };
    }
  }
  function status() {
    var hours = CFG.hours || {};
    var now = kyivNow();
    var today = hours[now.day];
    var t = now.h + now.m / 60;
    if (today && t >= today[0] && t < today[1]) {
      return { open: true, text: 'Відчинено до ' + today[1] + ':00' };
    }
    if (today && t < today[0]) {
      return { open: false, text: 'Відкриємо сьогодні о ' + today[0] + ':00' };
    }
    for (var i = 1; i <= 7; i++) {
      var d = (now.day + i) % 7;
      if (hours[d]) {
        return { open: false, text: 'Відкриємо ' + (i === 1 ? 'завтра' : 'в ' + DAYS_ACC[d]) + ' о ' + hours[d][0] + ':00' };
      }
    }
    return { open: false, text: '' };
  }
  function renderStatus() {
    var s = status();
    $$('[data-status]').forEach(function (el) {
      el.classList.toggle('is-open', s.open);
      el.classList.toggle('is-closed', !s.open);
      var t = $('.status__text', el);
      if (t) t.textContent = s.text;
    });
    var day = kyivNow().day;
    $$('[data-day]').forEach(function (row) {
      var days = row.getAttribute('data-day').split(',').map(Number);
      row.classList.toggle('is-today', days.indexOf(day) > -1);
    });
  }
  renderStatus();
  setInterval(renderStatus, 60000);

  /* ---------- Mobile menu ---------- */
  var burger = $('.burger');
  var mmenu = $('#mmenu');
  function setMenu(open) {
    if (!burger || !mmenu) return;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
    mmenu.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    $('.i-menu', burger).style.display = open ? 'none' : '';
    $('.i-close', burger).style.display = open ? '' : 'none';
    if (open) mmenu.removeAttribute('inert'); else mmenu.setAttribute('inert', '');
  }
  if (burger) {
    burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    $$('a, button', mmenu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    window.addEventListener('resize', function () { if (window.innerWidth > 1060) setMenu(false); });
  }

  /* ---------- Mobile action bar ---------- */
  var mbar = $('.mbar');
  if (mbar) {
    var onScroll = function () { mbar.classList.toggle('is-visible', window.scrollY > 320); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Click tracking ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="tel:"], a[href^="viber:"]');
    if (!a) return;
    track(a.href.indexOf('tel:') === 0 ? 'phone_click' : 'viber_click', { href: a.getAttribute('href') });
  });

  /* ---------- Booking dialog ---------- */
  var dialog = $('#book');
  function openBook(service, title) {
    if (!dialog) return;
    var form = $('form', dialog);
    resetForm(form);
    var sel = $('select[name="service"]', form);
    if (sel && service) {
      var found = false;
      for (var i = 0; i < sel.options.length; i++) {
        if (sel.options[i].value === service) { sel.selectedIndex = i; found = true; }
      }
      if (!found) {
        var opt = document.createElement('option');
        opt.value = service; opt.textContent = service; opt.setAttribute('data-dynamic', '');
        sel.appendChild(opt); sel.value = service;
      }
    }
    var h = $('#book-title', dialog);
    if (h) h.textContent = title || 'Запис на сервіс';
    if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
    setTimeout(function () {
      var ae = document.activeElement;
      if (ae && dialog.contains(ae) && /INPUT|SELECT|TEXTAREA/.test(ae.tagName)) return;
      var n = $('input[name="name"]', dialog); if (n) n.focus();
    }, 60);
    track('book_open', { service: service || '' });
  }
  function closeBook() { if (dialog) { if (dialog.close) dialog.close(); else dialog.removeAttribute('open'); } }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-book]');
    if (!b) return;
    e.preventDefault();
    openBook(b.getAttribute('data-book') || '', b.getAttribute('data-book-title'));
  });
  if (dialog) {
    $('.dialog__close', dialog).addEventListener('click', closeBook);
    dialog.addEventListener('click', function (e) { if (e.target === dialog) closeBook(); });
  }

  /* ---------- Lead forms ---------- */
  // Ukrainian numbers: national part after +380 is 9 digits and never starts with 0
  function localDigits(v) {
    var d = String(v || '').replace(/\D/g, '');
    if (d.indexOf('380') === 0) d = d.slice(3);           // our "+380 " prefix
    d = d.replace(/^0+/, '');
    if (d.length > 9 && d.indexOf('380') === 0) d = d.slice(3); // pasted +380… on top of the prefix
    else if (d.length > 9 && d.indexOf('80') === 0) d = d.slice(2);
    return d.replace(/^0+/, '');
  }
  function normPhone(v) {
    var d = localDigits(v);
    return d.length === 9 ? '+380' + d : '';
  }
  function fmtPhone(v) {
    var d = localDigits(v).slice(0, 9);
    var out = '+380';
    if (d.length) out += ' ' + d.slice(0, 2);
    if (d.length > 2) out += ' ' + d.slice(2, 5);
    if (d.length > 5) out += '-' + d.slice(5, 7);
    if (d.length > 7) out += '-' + d.slice(7, 9);
    return out;
  }
  function setInvalid(field, bad) { if (field) field.classList.toggle('is-invalid', bad); }
  function resetForm(form) {
    if (!form) return;
    form.reset();
    form.hidden = false;
    $$('.field', form).forEach(function (f) { f.classList.remove('is-invalid'); });
    $$('option[data-dynamic]', form).forEach(function (o) { o.remove(); });
    var done = form.parentNode.querySelector('.form-done');
    if (done) done.classList.remove('is-visible');
  }

  $$('input[type="tel"]').forEach(function (inp) {
    inp.addEventListener('focus', function () { if (!inp.value) inp.value = '+380 '; });
    inp.addEventListener('blur', function () { if (inp.value.trim() === '+380') inp.value = ''; });
    inp.addEventListener('input', function () {
      var pos = inp.value.length;
      inp.value = fmtPhone(inp.value);
      if (pos >= inp.value.length) inp.setSelectionRange(inp.value.length, inp.value.length);
      var f = inp.closest('.field'); if (f && normPhone(inp.value)) setInvalid(f, false);
    });
  });

  $$('form[data-lead-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = {};
      new FormData(form).forEach(function (v, k) { data[k] = String(v).trim(); });
      if (data.website) return; // honeypot

      var ok = true;
      var nameF = form.querySelector('[name="name"]');
      var phoneF = form.querySelector('[name="phone"]');
      if (nameF && data.name.length < 2) { setInvalid(nameF.closest('.field'), true); ok = false; } else if (nameF) setInvalid(nameF.closest('.field'), false);
      var phone = normPhone(data.phone);
      if (!phone) { setInvalid(phoneF.closest('.field'), true); ok = false; } else setInvalid(phoneF.closest('.field'), false);
      if (!ok) { var bad = form.querySelector('.is-invalid input'); if (bad) bad.focus(); return; }

      data.phone = phone;
      data.page = location.pathname;
      var lines = [
        'Заявка з сайту САВТОСЕРВІС',
        'Ім’я: ' + (data.name || '—'),
        'Телефон: ' + phone,
      ];
      if (data.service) lines.push('Послуга: ' + data.service);
      if (data.car) lines.push('Авто: ' + data.car);
      if (data.comment) lines.push('Коментар: ' + data.comment);
      var text = lines.join('\n');

      var btn = form.querySelector('[type="submit"]');
      var done = form.parentNode.querySelector('.form-done');

      function showDone(sent) {
        form.hidden = true;
        if (!done) return;
        $('.form-done__sent', done).hidden = !sent;
        $('.form-done__manual', done).hidden = sent;
        if (!sent) {
          $('.form-done__msg', done).textContent = text;
          var vb = $('.js-viber-send', done);
          if (vb) vb.href = 'viber://chat?number=' + encodeURIComponent(CFG.viber || '') + '&draft=' + encodeURIComponent(text);
        }
        done.classList.add('is-visible');
        var h = $(sent ? '.form-done__sent h3' : '.form-done__manual h3', done);
        if (h) { h.setAttribute('tabindex', '-1'); h.focus(); }
      }

      track('lead_submit', { service: data.service || '', form: form.getAttribute('data-lead-form') });

      if (CFG.endpoint) {
        btn.classList.add('is-loading');
        fetch(CFG.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data)
        }).then(function (r) {
          btn.classList.remove('is-loading');
          showDone(r.ok);
        }).catch(function () {
          btn.classList.remove('is-loading');
          showDone(false);
        });
      } else {
        showDone(false);
      }
    });
  });

  $$('.js-copy').forEach(function (b) {
    b.addEventListener('click', function () {
      var msg = b.closest('.form-done').querySelector('.form-done__msg').textContent;
      var done = function () { var t = b.textContent; b.textContent = 'Скопійовано ✓'; setTimeout(function () { b.textContent = t; }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(msg).then(done, done); else done();
    });
  });

  /* ---------- Tabs (home price list) ---------- */
  $$('[role="tablist"]').forEach(function (list) {
    var tabs = $$('[role="tab"]', list);
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        var p = document.getElementById(t.getAttribute('aria-controls'));
        if (p) p.hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var dir = (e.key === 'ArrowDown' || e.key === 'ArrowRight') ? 1 : (e.key === 'ArrowUp' || e.key === 'ArrowLeft') ? -1 : 0;
        if (!dir) return;
        e.preventDefault();
        select(tabs[(i + dir + tabs.length) % tabs.length], true);
      });
    });
  });

  /* ---------- Accordion (catalog) ---------- */
  $$('.acc__btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var item = b.closest('.acc__item');
      var open = !item.classList.contains('is-open');
      item.classList.toggle('is-open', open);
      b.setAttribute('aria-expanded', String(open));
    });
  });
  // open item from hash (on load and on in-page navigation)
  function openFromHash() {
    if (!location.hash) return;
    var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target && target.classList.contains('acc__item')) {
      target.classList.add('is-open');
      var tb = $('.acc__btn', target); if (tb) tb.setAttribute('aria-expanded', 'true');
    }
  }
  openFromHash();
  window.addEventListener('hashchange', openFromHash);

  /* ---------- Catalog search ---------- */
  var csearch = $('#catalog-search');
  if (csearch) {
    var groups = $$('.cgroup-block');
    var empty = $('.catalog__empty');
    csearch.addEventListener('input', function () {
      var q = csearch.value.trim().toLowerCase();
      var any = false;
      groups.forEach(function (g) {
        var vis = 0;
        $$('.acc__item', g).forEach(function (it) {
          var hit = !q || it.textContent.toLowerCase().indexOf(q) > -1;
          it.hidden = !hit; if (hit) vis++;
        });
        g.hidden = vis === 0; if (vis) any = true;
      });
      if (empty) empty.classList.toggle('is-visible', !any);
    });
  }

  /* ---------- Scrollspy (catalog nav) ---------- */
  var cnav = $('.catalog__nav');
  if (cnav && 'IntersectionObserver' in window) {
    var links = $$('a', cnav);
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (l) {
          var on = l.getAttribute('href') === '#' + en.target.id;
          l.classList.toggle('is-active', on);
          if (on && cnav.scrollWidth > cnav.clientWidth) {
            cnav.scrollTo({ left: l.offsetLeft - 16, behavior: 'smooth' });
          }
        });
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    $$('.cgroup-block').forEach(function (g) { io2.observe(g); });
  }

  /* ---------- Brand search ---------- */
  var bsearch = $('#brand-search');
  if (bsearch) {
    var cells = $$('.brand-cell');
    var bempty = $('.brand-empty');
    bsearch.addEventListener('input', function () {
      var q = bsearch.value.trim().toLowerCase();
      var n = 0;
      cells.forEach(function (c) {
        var hit = !q || (c.getAttribute('data-search') || '').indexOf(q) > -1;
        c.hidden = !hit; if (hit) n++;
      });
      if (bempty) bempty.classList.toggle('is-visible', n === 0);
    });
  }

  /* ---------- Lazy map ---------- */
  $$('[data-map]').forEach(function (box) {
    var load = function () {
      if (box.querySelector('iframe')) return;
      var f = document.createElement('iframe');
      f.src = box.getAttribute('data-map');
      f.title = 'Карта: ' + (CFG.address || 'СТО САВТОСЕРВІС');
      f.loading = 'lazy';
      f.referrerPolicy = 'no-referrer-when-downgrade';
      f.setAttribute('allowfullscreen', '');
      box.appendChild(f);
    };
    var btn = box.querySelector('[data-map-load]');
    if (btn) btn.addEventListener('click', load);
    if ('IntersectionObserver' in window) {
      var mo = new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) { load(); mo.disconnect(); }
      }, { rootMargin: '200px' });
      mo.observe(box);
    }
  });

  /* ---------- Reveal on scroll ---------- */
  var reveals = $$('.reveal, .reveal-stagger');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Footer year ---------- */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
