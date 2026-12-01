import { Link } from 'react-router-dom';
import Crumbs from '../components/Crumbs.jsx';
import { useLang, useTitle } from '../i18n.jsx';
import { FORMS } from '../forms.js';

export default function Services() {
  const { t } = useLang();
  useTitle(t({ ar: 'خدماتنا | مؤسسة وافي', en: 'Services | Wafi Foundation' }));
  return (
    <>
      <section className="sec pagehead">
        <div className="wrap">
          <Crumbs />
          <p className="kicker">{t({ ar: 'خدماتنا', en: 'Services' })}</p>
          <h1>{t({ ar: 'كيف نخدمك', en: 'How we can help' })}</h1>
          <p>{t({ ar: 'اختر النموذج المناسب، وسيتواصل معك فريق المؤسسة.', en: 'Choose the form that fits, and the foundation’s team will get back to you.' })}</p>
        </div>
      </section>
      <section className="sec sec--flush">
        <div className="wrap">
          <div className="services">
            {FORMS.map((f) => (
              <Link className="service" key={f.id} to={'/services/' + f.id}>
                <h3>{t(f.title)}</h3>
                <p>{t(f.intro)}</p>
                <span>{t({ ar: 'فتح النموذج', en: 'Open form' })}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
