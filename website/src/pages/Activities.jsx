import Crumbs from '../components/Crumbs.jsx';
import { useLang, useTitle } from '../i18n.jsx';
import content from '../data/content.json';
import activities from '../data/activities.json';
import PostCard from '../components/PostCard.jsx';

export default function Activities() {
  const { t } = useLang();
  useTitle(t({ ar: 'النشاطات | مؤسسة وافي', en: 'Activities | Wafi Foundation' }));
  return (
    <>
      <section className="sec pagehead">
        <div className="wrap">
          <Crumbs />
          <p className="kicker">{t(content.list.kicker)}</p>
          <h1>{t(content.list.title)}</h1>
          <p>{t(content.list.p)}</p>
        </div>
      </section>
      <section className="sec sec--flush">
        <div className="wrap">
          <div className="posts">{activities.map((a) => <PostCard key={a.slug} post={a} />)}</div>
        </div>
      </section>
    </>
  );
}
