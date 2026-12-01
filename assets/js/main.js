(function () {
  'use strict';

  var IG = 'https://www.instagram.com/p/';

  // Selected activities from the official Instagram account, newest first.
  var ACTIVITIES = [
    { d: '2026-11-30', id: 'DgXSd6KxsZc',
      ar: ['حملة «أمان» في جامعة تكريت', 'لقاء رئيس الجامعة وعدد من الطالبات لبحث دور المرأة في المؤسسات الأكاديمية وتوفير بيئة جامعية آمنة.', 'صلاح الدين'],
      en: ['“Aman” campaign at Tikrit University', 'Meeting with the university president and students on women’s role in academia and a safe campus.', 'Salah al-Din'] },
    { d: '2026-11-30', id: 'DgXEEffEZ-C',
      ar: ['حملة «أمان» تصل إلى صلاح الدين', 'لقاء محافظ صلاح الدين الدكتور هيثم محمود الزهوان لبحث سبل دعم المرأة وتعزيز فرص تمكينها.', 'صلاح الدين'],
      en: ['“Aman” campaign reaches Salah al-Din', 'Meeting with Governor Dr. Haitham Mahmoud al-Zahwan on supporting and empowering women.', 'Salah al-Din'] },
    { d: '2026-11-27', id: 'DgPA5SaAT1q',
      ar: ['زيارة مستشفى الرشاد للأمراض النفسية', 'الاطلاع على أوضاع النزيلات والخدمات الطبية والنفسية والاجتماعية المقدمة لهن ضمن مبادرة «أمان».', 'بغداد'],
      en: ['Visit to Al-Rashad Psychiatric Hospital', 'Reviewing conditions and services for women patients as part of the “Aman” initiative.', 'Baghdad'] },
    { d: '2026-11-26', id: 'DgNKm1MRmUB', f: 1,
      ar: ['المشاركة في مبادرة «أمان» لرئاسة الجمهورية', 'زيارات ميدانية للمدارس تزامناً مع حملة الـ16 يوماً لمناهضة العنف ضد المرأة.', 'بغداد'],
      en: ['Joining the Presidency’s “Aman” initiative', 'School visits during the 16 Days of Activism against violence against women.', 'Baghdad'] },
    { d: '2026-11-18', id: 'Df4owpeqnlN', f: 1,
      ar: ['مهرجان «مبدعات من أرض دجلة والفرات»', 'نائب رئيس المؤسسة المهندس مؤمل ماجد الجبوري يشارك في المهرجان الذي أقامه قسم شؤون المرأة في وزارة الشباب والرياضة ويكرّم عدداً من المبدعات.', 'بغداد'],
      en: ['“Creative Women of the Tigris and Euphrates” festival', 'Vice-president Eng. Muammal Majid al-Jubouri takes part in the Ministry of Youth and Sports festival and honours creative women.', 'Baghdad'] },
    { d: '2026-10-04', url: 'https://www.facebook.com/reel/1002906849521628/', f: 1,
      ar: ['كسوة مدرسية لأبناء الشهداء', 'توزيع الكسوة المدرسية والمستلزمات الدراسية على أبناء شهداء العراق دعماً لعوائلهم.', 'بغداد'],
      en: ['School clothing for children of the fallen', 'Distributing school uniforms and supplies to the children of Iraq’s fallen, in support of their families.', 'Baghdad'] },
    { d: '2026-09-19', id: 'DdeiW2_AxER',
      ar: ['عودة روضة مريم الأهلية', 'الروضة تعود إلى العمل بحلّة جديدة بعد غياب دام أكثر من خمس سنوات.', 'بغداد – الكريعات'],
      en: ['Maryam Private Kindergarten reopens', 'The kindergarten returns with a new look after more than five years.', 'Al-Kuraiat, Baghdad'] },
    { d: '2026-09-10', id: 'DdHnfgWxSfs', f: 1,
      ar: ['أمسية مع أطفال دار الطفل العراقي', 'مشاركة الأطفال الأيتام ليلة استذكار، والتأكيد على مساندتهم نفسياً وإنسانياً.', 'بغداد'],
      en: ['An evening with the Iraqi Child Home', 'Sharing a night of remembrance with orphaned children and stressing psychological and human support.', 'Baghdad'] },
    { d: '2026-08-10', id: 'Db3XIHmF9-J',
      ar: ['المؤتمر العشائري في السليمانية', 'مشاركة إلى جانب شيوخ ووجهاء العشائر تأكيداً على السلم الأهلي والوحدة الوطنية وثقافة الحوار.', 'السليمانية'],
      en: ['Tribal conference in Sulaymaniyah', 'Taking part alongside tribal leaders in support of civil peace, national unity and dialogue.', 'Sulaymaniyah'] },
    { d: '2026-07-31', id: 'DbcAeNOIDGC',
      ar: ['متابعة خدمات الزيارة الأربعينية', 'جولة ميدانية ولقاء محافظ كربلاء المهندس نصيف جاسم الخطابي للاطلاع على الخدمات المقدمة للزائرين.', 'كربلاء'],
      en: ['Following up Arbaeen services', 'Field tour and meeting with Karbala Governor Nassif Jassim al-Khattabi on services for pilgrims.', 'Karbala'] },
    { d: '2026-07-23', id: 'DbI2Tr-uotr',
      ar: ['جولة في منفذ الشلامجة الحدودي', 'تفقد حركة دخول الزائرين وسير الإجراءات الأمنية والخدمية.', 'البصرة'],
      en: ['Tour of the Shalamcheh border crossing', 'Inspecting pilgrim arrivals and the security and service arrangements.', 'Basra'] },
    { d: '2026-06-04', id: 'DZKmAcQhaKf', f: 1,
      ar: ['عيد الغدير مع الأيتام', 'مشاركة أطفال دار الطفل العراقي احتفالهم بالعيد في أجواء من الفرح والمحبة.', 'بغداد'],
      en: ['Eid al-Ghadir with orphaned children', 'Celebrating with the children of the Iraqi Child Home.', 'Baghdad'] },
    { d: '2026-03-22', id: 'DWLZdnqtByL', f: 1,
      ar: ['البرنامج الرمضاني السنوي', 'مأدبة إفطار جماعي وتوزيع كسوة العيد على الأطفال الأيتام بمشاركة الداعمين والمتطوعين.', 'بغداد – الكريعات'],
      en: ['Annual Ramadan programme', 'Shared iftar and Eid clothing for orphaned children, with supporters and volunteers.', 'Al-Kuraiat, Baghdad'] },
    { d: '2026-03-09', id: 'DVqg1LVDNM6', f: 1,
      ar: ['إطلاق برنامج «لا للمخدرات نعم للحياة»', 'برنامج توعوي بالتعاون مع المديرية العامة لشؤون المخدرات والمؤثرات العقلية.', 'بغداد'],
      en: ['Launch of “No to drugs, yes to life”', 'Awareness programme with the General Directorate for Narcotics Affairs.', 'Baghdad'] },
    { d: '2026-02-25', id: 'DVMM6t1gGbY', f: 1,
      ar: ['انطلاق تجمع صُنّاع الأثر', 'مبادرة مجتمعية لتوحيد الجهود التطوعية وترسيخ التكافل والتضامن.', 'بغداد'],
      en: ['Sunnaa al-Athar launched', 'A community initiative to unite volunteer efforts and strengthen solidarity.', 'Baghdad'] },
    { d: '2025-05-21', id: 'DJ604Csoh7l',
      ar: ['جولة تفقدية لعوائل الشهداء', 'زيارة عدد من العوائل في محافظة البصرة لمتابعة احتياجاتهم.', 'البصرة'],
      en: ['Visits to families of the fallen', 'Meeting families in Basra to follow up on their needs.', 'Basra'] }
  ];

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

  function renderTimeline() {
    var list = document.getElementById('timeline');
    if (!list) return;
    var only = list.getAttribute('data-filter') === 'foundation';
    list.textContent = '';
    ACTIVITIES.filter(function (a) { return !only || a.f; }).forEach(function (a) {
      var t = a[lang];
      var li = el('li');
      var time = el('time', '', fmtDate(a.d));
      time.dateTime = a.d;
      var body = el('div');
      body.appendChild(el('span', 'place', t[2]));
      body.appendChild(el('h3', '', t[0]));
      body.appendChild(el('p', '', t[1]));
      var link = el('a', '', lang === 'ar' ? 'المنشور ↖' : 'View post ↗');
      link.href = a.url || (IG + a.id + '/');
      link.target = '_blank';
      link.rel = 'noopener';
      li.appendChild(time); li.appendChild(body); li.appendChild(link);
      list.appendChild(li);
    });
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
    renderTimeline();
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
