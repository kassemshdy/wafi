import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useLang, useTitle } from '../i18n.jsx';
import { formById, validate } from '../forms.js';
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
  const [state, setState] = useState({ status: 'idle' });   // idle | sending | done | failed
  const [trap, setTrap] = useState('');
  useTitle(form ? t(form.title) + ' | ' + t({ ar: 'مؤسسة وافي', en: 'Wafi Foundation' }) : null);
  if (!form) return <NotFound />;

  async function onSubmit(e) {
    e.preventDefault();
    const res = validate(form, data);
    setErrors(res.errors);
    if (!res.ok) {
      const first = document.getElementById('f-' + Object.keys(res.errors)[0]);
      if (first) first.focus();
      return;
    }
    setState({ status: 'sending' });
    try {
      const r = await fetch('/api/submit', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ form: form.id, lang, data: res.clean, website: trap }),
      });
      const body = await r.json().catch(() => ({}));
      if (r.ok && body.ok) setState({ status: 'done', ref: body.ref });
      else if (r.status === 422 && body.errors) { setErrors(body.errors); setState({ status: 'idle' }); }
      else setState({ status: 'failed' });
    } catch (err) {
      setState({ status: 'failed' });
    }
  }

  if (state.status === 'done') {
    return (
      <section className="sec">
        <div className="wrap wrap--narrow">
          <div className="formcard done" role="status">
            <span className="done__tick" aria-hidden="true">✓</span>
            <h1>{t({ ar: 'تم استلام طلبك', en: 'Your request was received' })}</h1>
            {state.ref && <p className="done__ref">{t({ ar: 'رقم الطلب:', en: 'Request number:' })} <b dir="ltr">{state.ref}</b></p>}
            <p>{t({ ar: 'سيتواصل معك فريق المؤسسة. احتفظ برقم الطلب للمتابعة.', en: 'The foundation’s team will contact you. Keep the request number to follow up.' })}</p>
            <p className="more"><Link className="btn btn--indigo" to="/">{t({ ar: 'العودة إلى الرئيسية', en: 'Back to home' })}</Link></p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="sec">
      <div className="wrap wrap--narrow">
        <p className="crumb"><Link to="/services">{lang === 'ar' ? '→ ' : '← '}{t({ ar: 'كل الخدمات', en: 'All services' })}</Link></p>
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
            {/* Hidden from people; automated spam fills it in. */}
            <div className="trap" aria-hidden="true"><label>Website<input tabIndex="-1" autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} /></label></div>
            {state.status === 'failed' && (
              <p className="formcard__error" role="alert">{t({ ar: 'تعذّر إرسال الطلب. لم يُحفظ أي شيء. حاول مرة أخرى، أو راسلنا عبر إنستغرام أو فيسبوك.', en: 'The request could not be sent and nothing was saved. Try again, or message us on Instagram or Facebook.' })}</p>
            )}
            <button className="btn btn--lime formcard__submit" type="submit" disabled={state.status === 'sending'}>
              {state.status === 'sending' ? t({ ar: 'جارٍ الإرسال…', en: 'Sending…' }) : t(form.submit)}
            </button>
            <p className="field__hint">{t({ ar: 'الحقول المعلّمة بـ * مطلوبة.', en: 'Fields marked * are required.' })}</p>
          </div>
        </form>
      </div>
    </section>
  );
}
