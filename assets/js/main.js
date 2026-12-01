(function () {
  'use strict';

  // Activity data lives in assets/js/activities.js (window.WAFI_ACTIVITIES).
  var ACTIVITIES = window.WAFI_ACTIVITIES || [];

  var T = {
    ar: { read: 'اقرأ المزيد', ig: 'المنشور على إنستغرام', fb: 'المنشور على فيسبوك', video: 'فيديو',
          missing: 'لم نجد هذا النشاط.', note: '', photos: 'صور' },
    en: { read: 'Read more', ig: 'View on Instagram', fb: 'View on Facebook', video: 'Video',
          missing: 'This activity could not be found.',
          note: 'The text below is the original post, in Arabic.', photos: 'photos' }
  };

  var lang = 'ar';
  try { lang = localStorage.getItem('wafi-lang') || 'ar'; } catch (e) {}

  function fmtDate(iso) {
    var d = new Date(iso + 'T00:00:00Z');
    try {
      return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-IQ-u-nu-latn' : 'en-GB',
        { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
    } catch (e) { return iso; }
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function img(src, alt) {
    var i = el('img');
    i.src = src[0]; i.width = src[1]; i.height = src[2];
    i.alt = alt || ''; i.loading = 'lazy';
    return i;
  }

  function extLink(href, label, cls) {
    var a = el('a', cls, label);
    a.href = href; a.target = '_blank'; a.rel = 'noopener';
    return a;
  }

  function socialLinks(a) {
    var box = el('div', 'social');
    if (a.ig) box.appendChild(extLink(a.ig, T[lang].ig, 'btn btn--indigo'));
    if (a.fb) box.appendChild(extLink(a.fb, T[lang].fb, 'btn btn--line'));
    return box;
  }

  function metaLine(a) {
    var meta = el('p', 'post__meta');
    var time = el('time', '', fmtDate(a.d)); time.dateTime = a.d;
    meta.appendChild(time); meta.appendChild(el('span', '', a[lang][2]));
    return meta;
  }

  function card(a) {
    var t = a[lang];
    var href = 'activity.html?id=' + encodeURIComponent(a.slug);
    var c = el('article', 'post');
    var link = el('a', 'post__img');
    link.href = href;
    link.setAttribute('aria-label', t[0]);
    link.appendChild(img(a.imgs[0], ''));
    if (a.video) link.appendChild(el('span', 'post__tag', T[lang].video));
    else if (a.imgs.length > 1) link.appendChild(el('span', 'post__tag', a.imgs.length + ' ' + T[lang].photos));
    c.appendChild(link);
    var b = el('div', 'post__body');
    b.appendChild(metaLine(a));
    var h = el('h3');
    var hl = el('a', '', t[0]); hl.href = href;
    h.appendChild(hl); b.appendChild(h);
    b.appendChild(el('p', '', t[1]));
    var more = el('a', 'post__more', T[lang].read); more.href = href;
    b.appendChild(more);
    c.appendChild(b);
    return c;
  }

  function renderList() {
    document.querySelectorAll('[data-posts]').forEach(function (box) {
      var limit = parseInt(box.getAttribute('data-posts'), 10) || ACTIVITIES.length;
      box.textContent = '';
      ACTIVITIES.slice(0, limit).forEach(function (a) { box.appendChild(card(a)); });
    });
  }

  function renderArticle() {
    var box = document.getElementById('article');
    if (!box) return;
    var id = new URLSearchParams(location.search).get('id');
    var a = ACTIVITIES.filter(function (x) { return x.slug === id; })[0];
    box.textContent = '';
    if (!a) {
      box.appendChild(el('p', '', T[lang].missing));
      return;
    }
    var t = a[lang];
    document.title = t[0] + ' | ' + (lang === 'ar' ? 'مؤسسة وافي' : 'Wafi Foundation');

    var head = el('header', 'article__head');
    head.appendChild(metaLine(a));
    head.appendChild(el('h1', '', t[0]));
    head.appendChild(el('p', 'article__lead', t[1]));
    box.appendChild(head);

    var fig = el('figure', 'article__cover');
    var cover = img(a.imgs[0], t[0]);
    cover.loading = 'eager';
    fig.appendChild(cover);
    box.appendChild(fig);

    var body = el('div', 'article__body');
    if (T[lang].note) body.appendChild(el('p', 'article__note', T[lang].note));
    var cap = el('div', 'article__caption');
    cap.lang = 'ar'; cap.dir = 'rtl';
    a.caption.split(/\n{2,}/).forEach(function (para) {
      if (para.trim()) cap.appendChild(el('p', '', para));
    });
    body.appendChild(cap);
    body.appendChild(socialLinks(a));
    box.appendChild(body);

    if (a.imgs.length > 1) {
      var g = el('div', 'article__gallery');
      a.imgs.slice(1).forEach(function (s) {
        var f = el('figure'); f.appendChild(img(s, t[0])); g.appendChild(f);
      });
      box.appendChild(g);
    }

    var more = document.getElementById('morePosts');
    if (more) {
      more.textContent = '';
      ACTIVITIES.filter(function (x) { return x.slug !== a.slug; }).slice(0, 3)
        .forEach(function (x) { more.appendChild(card(x)); });
    }
  }

  function applyLang() {
    var html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-en]').forEach(function (n) {
      if (!n.hasAttribute('data-ar')) n.setAttribute('data-ar', n.textContent);
      n.textContent = n.getAttribute(lang === 'ar' ? 'data-ar' : 'data-en');
    });
    document.getElementById('langBtn').textContent = lang === 'ar' ? 'EN' : 'عربي';
    var t = html.getAttribute(lang === 'ar' ? 'data-title-ar' : 'data-title-en');
    if (t) document.title = t;
    renderList();
    renderArticle();
  }

  document.getElementById('langBtn').addEventListener('click', function () {
    lang = lang === 'ar' ? 'en' : 'ar';
    try { localStorage.setItem('wafi-lang', lang); } catch (e) {}
    applyLang();
  });

  var menu = document.getElementById('menu');
  var menuBtn = document.getElementById('menuBtn');
  menuBtn.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { menu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  });

  applyLang();
})();
