import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLang } from '../i18n.jsx';
import faq from '../data/faq.json';

// "Ask Wafi": a bar fixed to the bottom of the page. Clicking it shows suggested questions and prepared
// answers: as a full page on a phone, and as a plain panel above the bar on a wider screen.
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

const Chevron = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

const Spark = () => (
  <svg className="ask__spark" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M11 3l1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9L11 3zM18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /></svg>
);

export default function AskWafi() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [openId, setOpenId] = useState(null);     // the card whose answer is showing
  const [search, setSearch] = useState(null);     // { q, items } after a typed question
  const [showAll, setShowAll] = useState(false);
  const inputRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => { setOpen(false); }, [pathname]);

  // On a phone the panel is a full page, so the page behind is locked. On a wider screen it is a
  // panel above the bar, and a click anywhere else closes it. Escape closes it on both.
  const rootRef = useRef(null);
  useEffect(() => {
    if (!open) return;
    const phone = window.matchMedia && window.matchMedia('(max-width: 700px)').matches;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    const onDown = (e) => { if (!phone && rootRef.current && !rootRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    if (phone) document.documentElement.classList.add('ask-lock');
    // With a mouse, start typing straight away. On a phone, leave the keyboard down so the questions stay visible.
    if (window.matchMedia && window.matchMedia('(pointer: fine)').matches && inputRef.current) inputRef.current.focus();
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown); document.documentElement.classList.remove('ask-lock'); };
  }, [open]);

  // A typed question shows the matching cards, with the best match already open.
  function ask() {
    const q = text.trim();
    if (!q) return;
    const items = findAnswers(q);
    setSearch({ q, items });
    setOpenId(items.length ? items[0].id : null);
    setText('');
  }

  // Opening from the bar. On a touch screen the input is blurred, so the keyboard stays down and the
  // suggested questions are visible; a second tap on the input brings the keyboard up.
  function openFrom(e) {
    if (open) return;
    if (!(window.matchMedia && window.matchMedia('(pointer: fine)').matches)) e.currentTarget.blur();
    setOpen(true);
  }

  // A card opens in place. The list is never scrolled for the visitor, except to bring the end of a
  // newly opened answer into view when it would otherwise sit under the input bar.
  function toggle(id, e) {
    const card = e.currentTarget.closest('.ask__card');
    setOpenId((cur) => (cur === id ? null : id));
    requestAnimationFrame(() => { if (card) card.scrollIntoView({ block: 'nearest' }); });
  }

  const title = t({ ar: 'اسأل وافي', en: 'Ask Wafi' });
  const suggested = SUGGESTED.map((id) => faq.find((f) => f.id === id));
  const cards = search ? search.items : showAll ? faq : suggested;

  const Card = (it) => {
    const isOpen = openId === it.id;
    return (
      <div className={'ask__card' + (isOpen ? ' ask__card--open' : '')} key={it.id}>
        <button type="button" className="ask__cardq" aria-expanded={isOpen} aria-controls={'ask-a-' + it.id} onClick={(e) => toggle(it.id, e)}>
          <Spark />
          <span>{t(it.q)}</span>
          <i aria-hidden="true"><Chevron /></i>
        </button>
        {isOpen && (
          <div className="ask__carda" id={'ask-a-' + it.id}>
            <p>{t(it.a)}</p>
            <Link className="ask__link" to={it.link.to} onClick={() => setOpen(false)}>{t(it.link.label)}</Link>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={'ask' + (open ? ' ask--open' : '')} ref={rootRef}>
      {open && (
        <section className="ask__sheet" role="dialog" aria-modal="true" aria-label={title}>
          <header className="ask__head">
            <div className="ask__headtitle">
              <strong>{title}</strong>
              <span className="ask__badge">{t({ ar: 'إجابات جاهزة', en: 'Ready answers' })}</span>
            </div>
            <button type="button" className="ask__close" onClick={() => setOpen(false)} aria-label={t({ ar: 'إغلاق', en: 'Close' })}>×</button>
          </header>
          <div className="ask__log" aria-live="polite">
            <div className="ask__col">
              <div className="ask__hero">
                <span className="ask__orb ask__orb--big" aria-hidden="true" />
                <h2>{title}</h2>
              </div>
              {search ? (
                <>
                  <p className="ask__label">{t({ ar: 'سؤالك:', en: 'You asked:' })} <b>{search.q}</b></p>
                  {!search.items.length && (
                    <div className="ask__none">
                      <p>{t({ ar: 'لا توجد إجابة جاهزة لهذا السؤال. يمكنك إرساله إلى المؤسسة مباشرة.', en: 'There is no ready answer to that question. You can send it to the foundation directly.' })}</p>
                      <Link className="ask__link" to="/services/contact" onClick={() => setOpen(false)}>{t({ ar: 'نموذج التواصل', en: 'Contact form' })}</Link>
                    </div>
                  )}
                </>
              ) : (
                <p className="ask__label">{t({ ar: 'جرّب أن تسأل', en: 'Try asking' })}</p>
              )}
              <div className="ask__cards">{cards.map(Card)}</div>
              {search
                ? <button type="button" className="ask__more" onClick={() => { setSearch(null); setOpenId(null); }}>{t({ ar: 'عرض الأسئلة المقترحة', en: 'Show suggested questions' })}</button>
                : !showAll && <button type="button" className="ask__more" onClick={() => setShowAll(true)}>{t({ ar: 'عرض كل الأسئلة', en: 'Show all questions' })}</button>}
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
