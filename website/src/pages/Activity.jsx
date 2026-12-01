import { Link, useParams } from 'react-router-dom';
import Crumbs from '../components/Crumbs.jsx';
import { formatDate, useLang, useTitle } from '../i18n.jsx';
import activities from '../data/activities.json';
import PostCard from '../components/PostCard.jsx';
import NotFound from './NotFound.jsx';

export default function Activity() {
  const { slug } = useParams();
  const { lang, t } = useLang();
  const post = activities.find((a) => a.slug === slug);
  useTitle(post ? post[lang][0] + ' | ' + t({ ar: 'مؤسسة وافي', en: 'Wafi Foundation' }) : null);
  if (!post) return <NotFound />;

  const [title, summary, place] = post[lang];
  const [cover, ...rest] = post.imgs;
  const all = t({ ar: 'كل النشاطات', en: 'All activities' });
  return (
    <>
      <section className="sec article">
        <div className="wrap wrap--narrow">
          <Crumbs trail={[{ to: '/activities', label: { ar: 'كل النشاطات', en: 'All activities' } }]} />
          <article>
            <header className="article__head">
              <p className="post__meta"><time dateTime={post.d}>{formatDate(post.d, lang)}</time><span>{place}</span></p>
              <h1>{title}</h1>
              <p className="article__lead">{summary}</p>
            </header>
            <figure className="article__cover"><img src={cover[0]} width={cover[1]} height={cover[2]} alt={title} /></figure>
            <div className="article__body">
              {lang === 'en' && <p className="article__note">The text below is the original post, in Arabic.</p>}
              {/* The caption is shown exactly as published. */}
              <div className="article__caption" lang="ar" dir="rtl">
                {post.caption.split(/\n{2,}/).filter((p) => p.trim()).map((p, i) => <p key={i}>{p}</p>)}
              </div>
              <div className="social">
                {post.ig && <a className="btn btn--indigo" href={post.ig} target="_blank" rel="noopener">{t({ ar: 'المنشور على إنستغرام', en: 'View on Instagram' })}</a>}
                {post.fb && <a className="btn btn--line" href={post.fb} target="_blank" rel="noopener">{t({ ar: 'المنشور على فيسبوك', en: 'View on Facebook' })}</a>}
              </div>
            </div>
            {rest.length > 0 && (
              <div className="article__gallery">
                {rest.map((im) => <figure key={im[0]}><img src={im[0]} width={im[1]} height={im[2]} alt={title} loading="lazy" /></figure>)}
              </div>
            )}
          </article>
        </div>
      </section>
      <section className="sec sec--tint">
        <div className="wrap">
          <div className="sec__head">
            <h2>{t({ ar: 'نشاطات أخرى', en: 'More activities' })}</h2>
            <Link className="btn btn--line" to="/activities">{all}</Link>
          </div>
          <div className="posts">{activities.filter((a) => a.slug !== slug).slice(0, 3).map((a) => <PostCard key={a.slug} post={a} />)}</div>
        </div>
      </section>
    </>
  );
}
