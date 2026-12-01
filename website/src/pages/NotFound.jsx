import { Link } from 'react-router-dom';
import { useLang } from '../i18n.jsx';

export default function NotFound() {
  const { t } = useLang();
  return (
    <section className="sec pagehead">
      <div className="wrap">
        <h1>{t({ ar: 'الصفحة غير موجودة', en: 'Page not found' })}</h1>
        <p>{t({ ar: 'لم نجد الصفحة التي تبحث عنها.', en: 'We could not find the page you were looking for.' })}</p>
        <p className="more"><Link className="btn btn--indigo" to="/">{t({ ar: 'العودة إلى الرئيسية', en: 'Back to home' })}</Link></p>
      </div>
    </section>
  );
}
