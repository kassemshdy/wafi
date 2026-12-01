import { Link } from 'react-router-dom';
import { useLang, useTitle } from '../i18n.jsx';
import content from '../data/content.json';
import activities from '../data/activities.json';
import PostCard from '../components/PostCard.jsx';

const Img = ({ img, ...rest }) => <img src={img.src} width={img.w} height={img.h} alt={img.alt} loading="lazy" {...rest} />;

export default function Home() {
  const { t } = useLang();
  const c = content;
  useTitle(t({ ar: 'مؤسسة وافي لحقوق الإنسان والتنمية المستدامة', en: 'Wafi Foundation for Human Rights and Sustainable Development' }));
  return (
    <>
      <section className="hero fhero" id="top">
        <div className="wrap fhero__in">
          <div className="hero__copy">
            <p className="eyebrow">{t(c.hero.eyebrow)}</p>
            <h1>{t(c.hero.title)}</h1>
            <p className="hero__lead">{t(c.hero.lead)}</p>
            <div className="hero__cta">
              <Link className="btn btn--lime" to="/#programs">{t(c.hero.cta[0])}</Link>
              <Link className="btn btn--ghost" to="/services">{t(c.hero.cta[1])}</Link>
            </div>
          </div>
          <div className="mark" aria-hidden="true"><b>وافي</b><small>WAFI FOUNDATION</small></div>
        </div>
        <div className="wrap">
          <dl className="facts">
            {c.hero.facts.map((f) => <div key={f.n + f.t.en}><dt>{f.n}</dt><dd>{t(f.t)}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="sec" id="mission">
        <div className="wrap">
          <p className="kicker">{t(c.mission.kicker)}</p>
          <h2>{t(c.mission.title)}</h2>
          <p>{t(c.mission.text)}</p>
          <div className="pillars">
            {c.mission.pillars.map((p) => <div key={p.h.en}><h3>{t(p.h)}</h3><p>{t(p.p)}</p></div>)}
          </div>
        </div>
      </section>

      <section className="sec sec--tint" id="programs">
        <div className="wrap">
          <p className="kicker">{t(c.programs.kicker)}</p>
          <h2>{t(c.programs.title)}</h2>
          <div className="cards">
            {c.programs.cards.map((card) => (
              <Link className="card card--link" key={card.h.en} to={card.to}>
                <Img img={card.img} />
                <div className="card__body">
                  <h3>{t(card.h)}</h3>
                  {card.p.map((p) => <p key={p.en}>{t(p)}</p>)}
                  <span className="card__more">{t({ ar: 'اقرأ المزيد', en: 'Read more' })}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" id="about">
        <div className="wrap about">
          <figure className="about__photo"><Img img={c.about.img} /></figure>
          <div className="about__copy">
            <p className="kicker">{t(c.about.kicker)}</p>
            <h2>{t(c.about.title)}</h2>
            {c.about.p.map((p) => <p key={p.en}>{t(p)}</p>)}
            <ul className="roles">{c.about.roles.map((r) => <li key={r.en}>{t(r)}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="sec legacy" id="legacy">
        <div className="wrap legacy__in">
          <figure className="legacy__photo"><Img img={c.legacy.img} /></figure>
          <div>
            <p className="kicker kicker--lime">{t(c.legacy.kicker)}</p>
            <h2>{t(c.legacy.title)}</h2>
            <p>{t(c.legacy.p)}</p>
            <blockquote>{t(c.legacy.quote)}</blockquote>
          </div>
        </div>
      </section>

      <section className="sec" id="vice">
        <div className="wrap deputy">
          <figure className="deputy__photo"><Img img={c.deputy.img} /></figure>
          <div className="deputy__copy">
            <p className="kicker">{t(c.deputy.kicker)}</p>
            <h2>{t(c.deputy.title)}</h2>
            {c.deputy.p.map((p) => <p key={p.en}>{t(p)}</p>)}
            <blockquote>{t(c.deputy.quote)}</blockquote>
            <ul className="roles">{c.deputy.roles.map((r) => <li key={r.en}>{t(r)}</li>)}</ul>
            <p className="more"><a className="btn btn--line" href={c.deputy.instagram} target="_blank" rel="noopener" dir="ltr">{c.deputy.handle}</a></p>
          </div>
        </div>
      </section>

      <section className="sec sec--tint" id="partners">
        <div className="wrap">
          <p className="kicker">{t(c.partners.kicker)}</p>
          <h2>{t(c.partners.title)}</h2>
          <ul className="partners">
            {c.partners.items.map((p) => <li key={p.b.en}><b>{t(p.b)}</b><span>{t(p.s)}</span></li>)}
          </ul>
        </div>
      </section>

      <section className="sec" id="activity">
        <div className="wrap">
          <div className="sec__head">
            <div>
              <p className="kicker">{t(c.activity.kicker)}</p>
              <h2>{t(c.activity.title)}</h2>
            </div>
            <Link className="btn btn--line" to="/activities">{t(c.activity.all)}</Link>
          </div>
          <div className="posts">{activities.slice(0, 6).map((a) => <PostCard key={a.slug} post={a} />)}</div>
        </div>
      </section>

      <section className="sec sec--tint" id="gallery">
        <div className="wrap">
          <p className="kicker">{t(c.gallery.kicker)}</p>
          <h2>{t(c.gallery.title)}</h2>
          <div className="grid">
            {c.gallery.figs.map((f) => (
              <figure className={f.cls} key={f.img.src}><Img img={{ ...f.img, alt: '' }} /><figcaption>{t(f.cap)}</figcaption></figure>
            ))}
          </div>
        </div>
      </section>

      <section className="sec join">
        <div className="wrap join__in">
          <div><h2>{t(c.join.title)}</h2><p>{t(c.join.p)}</p></div>
          <Link className="btn btn--dark" to="/services">{t({ ar: 'خدماتنا ونماذج التسجيل', en: 'Services and forms' })}</Link>
        </div>
      </section>
    </>
  );
}
