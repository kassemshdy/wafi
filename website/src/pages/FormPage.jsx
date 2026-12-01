import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Crumbs from '../components/Crumbs.jsx';
import { useLang, useTitle } from '../i18n.jsx';
import { formById, sendLinks, toMessage, validate } from '../forms.js';
import site from '../data/site.json';
import NotFound from './NotFound.jsx';

const ERR = {
  required: { ar: 'هذا الحقل مطلوب.', en: 'This field is required.' },
  invalid: { ar: 'اختر قيمة من القائمة.', en: 'Choose a value from the list.' },
  phone: { ar: 'أدخل رقم هاتف صحيحاً.', en: 'Enter a valid phone number.' },
  number: { ar: 'أدخل رقماً.', en: 'Enter a number.' },
  long: { ar: 'النص أطول من المسموح.', en: 'This text is too long.' },
};

function Field({ f, value, error, onChange }) {
  const { t } = useLang();
  const id = 'f-' + f.name;
  const err = error && <p className="field__err" id={id + '-err'}>{t(ERR[error])}</p>;
  const label = <>{t(f.label)}{f.required && <b aria-hidden="true"> *</b>}</>;
  const aria = { 'aria-invalid': !!error, 'aria-describedby': error ? id + '-err' : undefined };

  if (f.type === 'consent') {
    return (
      <div className="field">
        <label className="check"><input type="checkbox" id={id} checked={!!value} onChange={(e) => onChange(e.target.checked)} {...aria} /><span>{label}</span></label>
        {err}
      </div>
    );
  }
  if (f.type === 'chips' || f.type === 'choice') {
    const many = f.type === 'chips';
    const list = many ? (value || []) : value;
    const isOn = (v) => (many ? list.includes(v) : list === v);
    const pick = (v) => onChange(many ? (isOn(v) ? list.filter((x) => x !== v) : [...list, v]) : v);
    return (
      <fieldset className="field">
        <legend>{label}</legend>
        <div className="chips">
          {f.options.map((opt) => (
            <button type="button" key={opt.value} className={'chip' + (isOn(opt.value) ? ' on' : '')} aria-pressed={isOn(opt.value)} onClick={() => pick(opt.value)}>{t(opt)}</button>
          ))}
        </div>
        {err}
      </fieldset>
    );
  }
  let control;
  if (f.type === 'select') {
    control = (
      <select id={id} value={value || ''} onChange={(e) => onChange(e.target.value)} {...aria}>
        <option value="">{t({ ar: 'اختر', en: 'Choose' })}</option>
        {f.options.map((opt) => <option key={opt.value} value={opt.value}>{t(opt)}</option>)}
      </select>
    );
  } else if (f.type === 'textarea') {
    control = <textarea id={id} rows="5" maxLength={f.max} value={value || ''} onChange={(e) => onChange(e.target.value)} {...aria} />;
  } else {
    control = <input id={id} type={f.type === 'tel' ? 'tel' : 'text'} inputMode={f.type === 'number' ? 'numeric' : undefined} dir={f.type === 'tel' || f.type === 'number' ? 'ltr' : undefined}
      maxLength={f.max} value={value || ''} onChange={(e) => onChange(e.target.value)} autoComplete={f.name === 'name' ? 'name' : f.type === 'tel' ? 'tel' : 'off'} {...aria} />;
  }
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {control}
      {f.hint && !error && <p className="field__hint">{t(f.hint)}</p>}
      {err}
    </div>
  );
}

export default function FormPage() {
  const { formId } = useParams();
  const { t, lang } = useLang();
  const form = formById(formId);
  const [data, setData] = useState({});
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');   // set once the form is complete
  const [copied, setCopied] = useState(false);
  useTitle(form ? t(form.title) + ' | ' + t({ ar: 'مؤسسة وافي', en: 'Wafi Foundation' }) : null);
  if (!form) return <NotFound />;

  function onSubmit(e) {
    e.preventDefault();
    const res = validate(form, data);
    setErrors(res.errors);
    if (!res.ok) {
      const first = document.getElementById('f-' + Object.keys(res.errors)[0]);
      if (first) first.focus();
      return;
    }
    setMessage(toMessage(form, res.clean));
    setCopied(false);
    window.scrollTo(0, 0);
  }

  async function copy() {
    try { await navigator.clipboard.writeText(message); setCopied(true); }
    catch (err) { const box = document.getElementById('message-text'); if (box) { box.focus(); box.select(); } }
  }

  // Step two: nothing has been sent or stored yet. The visitor sends the message themselves.
  if (message) {
    const links = sendLinks(site, form, message);
    const direct = links.whatsapp || links.email;
    return (
      <section className="sec">
        <div className="wrap wrap--narrow">
          <div className="formcard">
            <header className="formcard__head">
              <h1>{t({ ar: 'خطوة أخيرة: أرسل طلبك', en: 'One last step: send your request' })}</h1>
              <p>{direct
                ? t({ ar: 'طلبك جاهز. اضغط الزر لإرساله إلى المؤسسة.', en: 'Your request is ready. Press the button to send it to the foundation.' })
                : t({ ar: 'طلبك جاهز. انسخ الرسالة وأرسلها إلينا في رسالة خاصة على إنستغرام أو فيسبوك.', en: 'Your request is ready. Copy the message and send it to us as a direct message on Instagram or Facebook.' })}</p>
            </header>
            <div className="formcard__body">
              <p className="formcard__notice">{t({ ar: 'لم يُرسل الطلب بعد، والموقع لا يحفظ بياناتك. يصل الطلب إلى المؤسسة عند إرسالك الرسالة.', en: 'The request has not been sent yet, and this site does not store your details. The foundation receives it when you send the message.' })}</p>
              <div className="field">
                <label htmlFor="message-text">{t({ ar: 'نص الرسالة', en: 'Message text' })}</label>
                <textarea id="message-text" className="message" dir="rtl" lang="ar" readOnly rows={Math.min(14, message.split('\n').length + 1)} value={message} />
              </div>
              <div className="sendrow">
                {links.whatsapp && <a className="btn btn--lime" href={links.whatsapp} target="_blank" rel="noopener">{t({ ar: 'إرسال عبر واتساب', en: 'Send on WhatsApp' })}</a>}
                {links.email && <a className="btn btn--indigo" href={links.email}>{t({ ar: 'إرسال بالبريد الإلكتروني', en: 'Send by email' })}</a>}
                <button type="button" className={'btn ' + (direct ? 'btn--line' : 'btn--lime')} onClick={copy}>{copied ? t({ ar: 'تم النسخ ✓', en: 'Copied ✓' }) : t({ ar: 'نسخ الرسالة', en: 'Copy message' })}</button>
                <a className="btn btn--line" href={site.instagram} target="_blank" rel="noopener">{t({ ar: 'فتح إنستغرام', en: 'Open Instagram' })}</a>
                <a className="btn btn--line" href={site.facebook} target="_blank" rel="noopener">{t({ ar: 'فتح فيسبوك', en: 'Open Facebook' })}</a>
              </div>
              <p className="field__hint"><button type="button" className="linklike" onClick={() => setMessage('')}>{t({ ar: 'تعديل الطلب', en: 'Edit the request' })}</button></p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="sec">
      <div className="wrap wrap--narrow">
        <Crumbs trail={[{ to: '/services', label: { ar: 'كل الخدمات', en: 'All services' } }]} />
        <form className="formcard" onSubmit={onSubmit} noValidate>
          <header className="formcard__head">
            <h1>{t(form.title)}</h1>
            <p>{t(form.intro)}</p>
          </header>
          <div className="formcard__body">
            {form.notice && <p className="formcard__notice">{t(form.notice)}</p>}
            {form.fields.map((f) => (
              <Field key={f.name} f={f} value={data[f.name]} error={errors[f.name]}
                onChange={(v) => { setData((d) => ({ ...d, [f.name]: v })); setErrors((er) => ({ ...er, [f.name]: undefined })); }} />
            ))}
            <button className="btn btn--lime formcard__submit" type="submit">{t({ ar: 'متابعة', en: 'Continue' })}</button>
            <p className="field__hint">{t({ ar: 'الحقول المعلّمة بـ * مطلوبة.', en: 'Fields marked * are required.' })}</p>
          </div>
        </form>
      </div>
    </section>
  );
}
