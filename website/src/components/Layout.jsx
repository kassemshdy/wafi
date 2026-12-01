import { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { useLang } from '../i18n.jsx';
import content from '../data/content.json';
import AskWafi from './AskWafi.jsx';

const NAV = [
  { to: '/#mission', label: { ar: 'رسالتنا', en: 'Mission' } },
  { to: '/#programs', label: { ar: 'البرامج', en: 'Programmes' } },
  { to: '/#about', label: { ar: 'رئيس المؤسسة', en: 'President' } },
  { to: '/activities', label: { ar: 'النشاطات', en: 'Activities' } },
  { to: '/services', label: { ar: 'خدماتنا', en: 'Services' } },
  { to: '/#contact', label: { ar: 'تواصل', en: 'Contact' } },
];

export function Contact() {
  const { t } = useLang();
  const c = content.contact;
  return (
    <section className="sec contact" id="contact">
      <div className="wrap contact__in">
        <div>
          <p className="kicker kicker--lime">{t(c.kicker)}</p>
          <h2>{t(c.title)}</h2>
          <p>{t(c.p)}</p>
          <p className="more"><Link className="btn btn--lime" to="/services/contact">{t({ ar: 'أرسل رسالة', en: 'Send a message' })}</Link></p>
        </div>
        <ul className="contact__list">
          {c.rows.map((r) => (
            <li key={r.k.en}>
              <span>{t(r.k)}</span>
              {r.href
                ? <a href={r.href} target="_blank" rel="noopener" dir="ltr">{t(r.v)}</a>
                : <b>{t(r.v)}</b>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Layout() {
  const { t, lang, toggle } = useLang();
  const [open, setOpen] = useState(false);
  return (
    <>
      <a className="skip" href="#main">{t(content.skip)}</a>
      <header className="nav">
        <div className="wrap nav__in">
          <Link className="brand" to="/" aria-label={t(content.brand[0])}>
            <span className="brand__mark" aria-hidden="true">وافي</span>
            <span className="brand__text">
              <strong>{t(content.brand[0])}</strong>
              <small>{t(content.brand[1])}</small>
            </span>
          </Link>
          <button className="nav__toggle" aria-expanded={open} aria-controls="menu"
            aria-label={t({ ar: 'القائمة', en: 'Menu' })} onClick={() => setOpen((o) => !o)}>
            <span /><span /><span />
          </button>
          <nav className={'menu' + (open ? ' open' : '')} id="menu">
            {NAV.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)}>{t(n.label)}</Link>)}
            <button className="lang" type="button" onClick={toggle} aria-label="Switch language">{lang === 'ar' ? 'EN' : 'عربي'}</button>
          </nav>
        </div>
      </header>
      <main id="main">
        <Outlet />
        <Contact />
      </main>
      <footer className="foot">
        <div className="wrap foot__in">
          <span className="brand__mark" aria-hidden="true">وافي</span>
          <p>{t(content.footer)}</p>
        </div>
      </footer>
      <AskWafi />
    </>
  );
}
