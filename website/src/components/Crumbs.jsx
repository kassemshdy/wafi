import { Link } from 'react-router-dom';
import { useLang } from '../i18n.jsx';

// The way back: Home, then any parent pages. `trail` is a list of { to, label }.
export default function Crumbs({ trail = [] }) {
  const { t, lang } = useLang();
  const arrow = lang === 'ar' ? '→ ' : '← ';
  return (
    <p className="crumb">
      <Link to="/">{arrow}{t({ ar: 'الرئيسية', en: 'Home' })}</Link>
      {trail.map((c) => (
        <span key={c.to}>/ <Link to={c.to}>{t(c.label)}</Link></span>
      ))}
    </p>
  );
}
