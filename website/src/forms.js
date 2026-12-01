// Form definitions, shared by the pages (src/pages/FormPage.jsx) and the server (functions/api/submit.js).
// Field types: text, tel, number, textarea, select, chips (many), choice (one), consent.

const GOVS = [
  ['baghdad', 'بغداد', 'Baghdad'], ['basra', 'البصرة', 'Basra'], ['karbala', 'كربلاء', 'Karbala'], ['najaf', 'النجف', 'Najaf'],
  ['wasit', 'واسط', 'Wasit'], ['babil', 'بابل', 'Babil'], ['diyala', 'ديالى', 'Diyala'], ['salahaldin', 'صلاح الدين', 'Salah al-Din'],
  ['anbar', 'الأنبار', 'Anbar'], ['nineveh', 'نينوى', 'Nineveh'], ['kirkuk', 'كركوك', 'Kirkuk'], ['dhiqar', 'ذي قار', 'Dhi Qar'],
  ['maysan', 'ميسان', 'Maysan'], ['muthanna', 'المثنى', 'Muthanna'], ['qadisiyah', 'القادسية', 'Al-Qadisiyah'],
  ['erbil', 'أربيل', 'Erbil'], ['sulaymaniyah', 'السليمانية', 'Sulaymaniyah'], ['duhok', 'دهوك', 'Duhok'],
].map(([value, ar, en]) => ({ value, ar, en }));

const o = (value, ar, en) => ({ value, ar, en });
const name = { name: 'name', type: 'text', required: true, max: 80, label: { ar: 'الاسم الكامل', en: 'Full name' } };
const phone = { name: 'phone', type: 'tel', required: true, max: 20, label: { ar: 'رقم الهاتف', en: 'Phone number' }, hint: { ar: 'مثال: 07XX XXX XXXX', en: 'Example: 07XX XXX XXXX' } };
const gov = { name: 'governorate', type: 'select', required: true, label: { ar: 'المحافظة', en: 'Governorate' }, options: GOVS };

export const FORMS = [
  {
    id: 'contact', phase: 1,
    title: { ar: 'تواصل معنا', en: 'Contact us' },
    intro: { ar: 'للاستفسارات العامة والإعلامية.', en: 'For general and media enquiries.' },
    submit: { ar: 'إرسال الرسالة', en: 'Send message' },
    fields: [
      name, phone,
      { name: 'topic', type: 'select', required: true, label: { ar: 'موضوع الرسالة', en: 'Topic' },
        options: [o('general', 'استفسار عام', 'General enquiry'), o('media', 'استفسار إعلامي', 'Media enquiry'), o('other', 'موضوع آخر', 'Something else')] },
      { name: 'message', type: 'textarea', required: true, max: 2000, label: { ar: 'الرسالة', en: 'Message' } },
    ],
  },
  {
    id: 'volunteer', phase: 1,
    title: { ar: 'استمارة التطوع', en: 'Volunteer sign-up' },
    intro: { ar: 'انضم إلى تجمع صُنّاع الأثر وشارك في نشاطات المؤسسة.', en: 'Join the Sunnaa al-Athar volunteers and take part in the foundation’s work.' },
    submit: { ar: 'تسجيل كمتطوع', en: 'Sign up' },
    fields: [
      name, phone, gov,
      { name: 'skills', type: 'chips', label: { ar: 'المهارات', en: 'Skills' },
        options: [o('teaching', 'التعليم', 'Teaching'), o('photo', 'التصوير', 'Photography'), o('firstaid', 'الإسعافات الأولية', 'First aid'), o('events', 'تنظيم الفعاليات', 'Event organising'), o('design', 'التصميم', 'Design'), o('driving', 'النقل والتوزيع', 'Transport and distribution')] },
      { name: 'availability', type: 'chips', label: { ar: 'أوقات التفرغ', en: 'Availability' },
        options: [o('weekends', 'عطلة نهاية الأسبوع', 'Weekends'), o('evenings', 'مساءً', 'Evenings'), o('seasons', 'المواسم والمناسبات', 'Seasons and occasions')] },
      { name: 'about', type: 'textarea', max: 1000, label: { ar: 'نبذة قصيرة عنك (اختياري)', en: 'A little about you (optional)' } },
      { name: 'consent', type: 'consent', required: true, label: { ar: 'أوافق على تواصل المؤسسة معي بخصوص فرص التطوع.', en: 'I agree to be contacted by the foundation about volunteering.' } },
    ],
  },
  {
    id: 'partnership', phase: 1,
    title: { ar: 'طلب شراكة', en: 'Partnership request' },
    intro: { ar: 'للمنظمات والجهات الحكومية والشركات الراغبة بالتعاون.', en: 'For NGOs, government bodies and companies that want to work with us.' },
    submit: { ar: 'إرسال الطلب', en: 'Send request' },
    fields: [
      { name: 'organisation', type: 'text', required: true, max: 120, label: { ar: 'اسم الجهة', en: 'Organisation name' } },
      { name: 'orgType', type: 'select', required: true, label: { ar: 'نوع الجهة', en: 'Organisation type' },
        options: [o('ngo', 'منظمة غير حكومية', 'Non-governmental organisation'), o('gov', 'جهة حكومية', 'Government body'), o('company', 'شركة', 'Company'), o('other', 'أخرى', 'Other')] },
      { ...name, label: { ar: 'اسم المسؤول', en: 'Contact person' } }, phone,
      { name: 'areas', type: 'chips', label: { ar: 'مجال التعاون', en: 'Area of cooperation' },
        options: [o('orphans', 'رعاية الأيتام', 'Orphan care'), o('women', 'حماية المرأة', 'Women’s protection'), o('drugs', 'مكافحة المخدرات', 'Anti-drugs'), o('volunteering', 'التطوع', 'Volunteering'), o('education', 'التربية والتعليم', 'Education')] },
      { name: 'proposal', type: 'textarea', required: true, max: 2000, label: { ar: 'نبذة عن المقترح', en: 'About the proposal' } },
    ],
  },
  {
    id: 'help', phase: 2,
    title: { ar: 'طلب مساعدة', en: 'Request help' },
    intro: { ar: 'لأولياء الأيتام والعوائل المحتاجة. تُدرس الطلبات بسرّية تامة.', en: 'For orphans’ guardians and families in need. Requests are handled in confidence.' },
    submit: { ar: 'تقديم الطلب', en: 'Submit request' },
    notice: { ar: 'في الحالات الطارئة أو عند التعرض لخطر، يُرجى الاتصال بالجهات المختصة مباشرة. هذا النموذج ليس خدمة طوارئ.', en: 'In an emergency or if you are in danger, contact the authorities directly. This form is not an emergency service.' },
    fields: [
      { ...name, label: { ar: 'اسم مقدّم الطلب', en: 'Applicant’s name' } }, phone, gov,
      { name: 'need', type: 'select', required: true, label: { ar: 'نوع الحاجة', en: 'Type of need' },
        options: [o('orphan', 'رعاية يتيم', 'Orphan care'), o('clothing', 'كسوة أو مستلزمات دراسية', 'Clothing or school supplies'), o('food', 'مواد غذائية', 'Food'), o('medical', 'حاجة طبية', 'Medical need'), o('other', 'أخرى', 'Other')] },
      { name: 'family', type: 'number', max: 3, label: { ar: 'عدد أفراد الأسرة', en: 'Family members' } },
      { name: 'contactBy', type: 'choice', required: true, label: { ar: 'طريقة التواصل المفضّلة', en: 'Preferred contact' },
        options: [o('whatsapp', 'واتساب', 'WhatsApp'), o('call', 'اتصال هاتفي', 'Phone call')] },
      { name: 'details', type: 'textarea', required: true, max: 2000, label: { ar: 'تفاصيل الطلب', en: 'Details' } },
      { name: 'consent', type: 'consent', required: true, label: { ar: 'أوافق على استخدام بياناتي لدراسة الطلب فقط، ولا تُنشر أو تُشارك مع أي جهة.', en: 'I agree that my details are used only to assess this request and are not published or shared.' } },
    ],
  },
  {
    id: 'session', phase: 2,
    title: { ar: 'التسجيل في الجلسات التوعوية', en: 'Register for awareness sessions' },
    intro: { ar: 'سجّل اهتمامك وسنتواصل معك عند تحديد موعد الجلسة القادمة.', en: 'Register your interest and we will contact you when the next session is scheduled.' },
    submit: { ar: 'تسجيل الاهتمام', en: 'Register interest' },
    fields: [
      { name: 'topics', type: 'chips', required: true, label: { ar: 'موضوع الجلسة', en: 'Session topic' },
        options: [o('drugs', 'حماية الأبناء من المخدرات', 'Protecting children from drugs'), o('women', 'الحقوق القانونية للمرأة', 'Women’s legal rights'), o('parenting', 'التربية ورعاية اليتيم', 'Parenting and orphan care')] },
      { name: 'mode', type: 'choice', required: true, label: { ar: 'طريقة الحضور', en: 'How you will attend' },
        options: [o('online', 'عبر الإنترنت', 'Online'), o('inperson', 'حضورياً في مقر المؤسسة', 'In person at the foundation')] },
      name, phone,
      { name: 'attendees', type: 'number', max: 2, label: { ar: 'عدد الحاضرين', en: 'Number attending' } },
      { name: 'question', type: 'textarea', max: 1000, label: { ar: 'سؤال تودّ طرحه (اختياري)', en: 'A question you would like answered (optional)' } },
    ],
  },
];

export const formById = (id) => FORMS.find((f) => f.id === id);

// Checks a submission against its form. Returns { ok, errors: {field: code}, clean }.
export function validate(form, data) {
  const errors = {}, clean = {};
  for (const f of form.fields) {
    let v = data ? data[f.name] : undefined;
    if (f.type === 'chips') {
      const allowed = f.options.map((x) => x.value);
      v = Array.isArray(v) ? v.filter((x) => allowed.includes(x)) : [];
      if (f.required && !v.length) errors[f.name] = 'required';
    } else if (f.type === 'consent') {
      v = v === true;
      if (f.required && !v) errors[f.name] = 'required';
    } else {
      v = typeof v === 'string' ? v.trim() : '';
      if (f.required && !v) errors[f.name] = 'required';
      else if (v) {
        if (f.type === 'select' || f.type === 'choice') { if (!f.options.some((x) => x.value === v)) errors[f.name] = 'invalid'; }
        else if (f.type === 'tel') { if (!/^\+?[0-9\s-]{7,20}$/.test(v)) errors[f.name] = 'phone'; }
        else if (f.type === 'number') { if (!/^[0-9]{1,3}$/.test(v)) errors[f.name] = 'number'; }
        else if (v.length > (f.max || 2000)) errors[f.name] = 'long';
      }
    }
    clean[f.name] = v;
  }
  return { ok: Object.keys(errors).length === 0, errors, clean };
}
