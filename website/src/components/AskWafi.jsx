import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLang } from '../i18n.jsx';
import faq from '../data/faq.json';

// "Ask Wafi": a bar fixed to the bottom of the page. Clicking it opens a full-page sheet with suggested
// questions and prepared answers.
// The answers are written in advance in src/data/faq.json. Nothing is generated and nothing is sent anywhere.

// Makes Arabic and English text comparable: no diacritics, one form of alef, lower case.
const norm = (s) => String(s).toLowerCase()
  .replace(/[ً-ْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
  .replace(/[^ء-يa-z0-9\s]/g, ' ');
// Words that carry no meaning for matching.
const STOP = new Set('ما هي هو من عن في على الى إلى هل كيف متى لماذا شنو شلون اريد أريد ابي اود ان أن او أو مع هذا هذه التي الذي انا نحن انتم كم يوم اليوم what is are the a an how can do does i we you to of in on for with and or my our your who when'.split(' ').map((w) => norm(w).trim()));
const words = (s) => norm(s).split(/\s+/).map((w) => w.replace(/^(و|ب|ل)?ال/, '')).filter((w) => w.length > 2 && !STOP.has(w));

const INDEX = faq.map((item) => ({ item, title: new Set(words(item.q.ar + ' ' + item.q.en)), keys: new Set(words(item.keys)) }));

// Scores each prepared answer against the question. Returns the clear winner alone, or up to three candidates.
export function findAnswers(text) {
  const asked = words(text);
  if (!asked.length) return [];
  const near = (set, w) => [...set].some((b) => b.length > 3 && w.length > 3 && (b.startsWith(w) || w.startsWith(b)));
  const scored = INDEX
    .map(({ item, title, keys }) => ({ item, score: asked.reduce((n, w) => n + (keys.has(w) ? 3 : title.has(w) ? 2 : near(keys, w) || near(title, w) ? 1 : 0), 0) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);
  if (!scored.length) return [];
  if (scored.length === 1 || scored[0].score >= scored[1].score + 2) return [scored[0].item];
  return scored.slice(0, 3).map((x) => x.item);
}

const SUGGESTED = ['what', 'programs', 'volunteer', 'help', 'contact'];

const Arrow = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M17 17L7 7M7 7v8M7 7h8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export default function AskWafi() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [thread, setThread] = useState([]);   // { q, item } or { q, matches } or { q, none: true }
  const logRef = useRef(null);
  const inputRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => { setOpen(false); }, [pathname]);

  // While the full-page sheet is open: Escape closes it and the page behind does not scroll.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.documentElement.classList.add('ask-lock');
    // With a mouse, start typing straight away. On a phone, leave the keyboard down so the questions stay visible.
    if (window.matchMedia && window.matchMedia('(pointer: fine)').matches && inputRef.current) inputRef.current.focus();
    return () => { document.removeEventListener('keydown', onKey); document.documentElement.classList.remove('ask-lock'); };
  }, [open]);
  useEffect(() => { if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight; }, [thread]);

  const answer = (item) => setThread((th) => [...th, { q: t(item.q), item }]);

  function ask() {
    const q = text.trim();
    if (!q) return;
    const matches = findAnswers(q);
    setThread((th) => [...th, matches.length === 1 ? { q, item: matches[0] } : matches.length ? { q, matches } : { q, none: true }]);
    setText('');
  }

  // Opening from the bar. On a touch screen the input is blurred, so the keyboard stays down and the
  // suggested questions are visible; a second tap on the input brings the keyboard up.
  function openFrom(e) {
    if (open) return;
    if (!(window.matchMedia && window.matchMedia('(pointer: fine)').matches)) e.currentTarget.blur();
    setOpen(true);
  }

  const fresh = thread.length === 0;
  const cards = fresh
    ? SUGGESTED.map((id) => faq.find((f) => f.id === id))
    : faq.filter((f) => !thread.some((m) => m.item && m.item.id === f.id)).slice(0, 4);
  const title = t({ ar: 'اسأل وافي', en: 'Ask Wafi' });

  return (
    <div className={'ask' + (open ? ' ask--open' : '')}>
      {open && (
        <section className="ask__sheet" role="dialog" aria-modal="true" aria-label={title}>
          <header className="ask__head">
            <div className="ask__headtitle">
              <strong>{title}</strong>
              <span className="ask__badge">{t({ ar: 'إجابات جاهزة', en: 'Ready answers' })}</span>
            </div>
            <button type="button" className="ask__close" onClick={() => setOpen(false)} aria-label={t({ ar: 'إغلاق', en: 'Close' })}>×</button>
          </header>
          <div className="ask__log" ref={logRef} aria-live="polite">
            <div className="ask__col">
              {fresh && (
                <div className="ask__hero">
                  <span className="ask__orb ask__orb--big" aria-hidden="true" />
                  <h2>{title}</h2>
                </div>
              )}
              {thread.map((m, i) => (
                <div className="ask__turn" key={i}>
                  <p className="ask__q">{m.q}</p>
                  {m.item && (
                    <div className="ask__a">
                      <p>{t(m.item.a)}</p>
                      <Link className="ask__link" to={m.item.link.to} onClick={() => setOpen(false)}>{t(m.item.link.label)}</Link>
                    </div>
                  )}
                  {m.matches && (
                    <div className="ask__a">
                      <p>{t({ ar: 'هل تقصد أحد هذه الأسئلة؟', en: 'Did you mean one of these?' })}</p>
                      <div className="ask__chips">{m.matches.map((it) => <button type="button" key={it.id} className="ask__chip" onClick={() => answer(it)}>{t(it.q)}</button>)}</div>
                    </div>
                  )}
                  {m.none && (
                    <div className="ask__a">
                      <p>{t({ ar: 'لا توجد إجابة جاهزة لهذا السؤال. يمكنك إرساله إلى المؤسسة مباشرة.', en: 'There is no ready answer to that question. You can send it to the foundation directly.' })}</p>
                      <Link className="ask__link" to="/services/contact" onClick={() => setOpen(false)}>{t({ ar: 'نموذج التواصل', en: 'Contact form' })}</Link>
                    </div>
                  )}
                </div>
              ))}
              <p className="ask__label">{fresh ? t({ ar: 'جرّب أن تسأل', en: 'Try asking' }) : t({ ar: 'أسئلة أخرى', en: 'Other questions' })}</p>
              <div className="ask__cards">
                {cards.map((it) => (
                  <button type="button" key={it.id} className="ask__card" onClick={() => answer(it)}>
                    <span>{t(it.q)}</span>
                    <i aria-hidden="true"><Arrow /></i>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
      <form className="ask__bar" onSubmit={(e) => { e.preventDefault(); if (open) ask(); }} role="search">
        <span className="ask__orb" aria-hidden="true" />
        <label className="sr-only" htmlFor="ask-input">{title}</label>
        <input id="ask-input" ref={inputRef} type="text" autoComplete="off" value={text} maxLength={160}
          readOnly={!open} placeholder={t({ ar: 'اسأل وافي عن أي شيء…', en: 'Ask Wafi anything…' })}
          onChange={(e) => setText(e.target.value)} onClick={openFrom}
          onKeyDown={(e) => { if (!open && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); setOpen(true); } }} />
        <button type="button" className="ask__send" onClick={() => (open ? ask() : setOpen(true))}
          aria-label={open ? t({ ar: 'إرسال السؤال', en: 'Send question' }) : title}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 19V6M6 11l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </form>
    </div>
  );
}
