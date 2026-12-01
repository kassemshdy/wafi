import { Link } from 'react-router-dom';
import { formatDate, useLang } from '../i18n.jsx';

export default function PostCard({ post }) {
  const { lang } = useLang();
  const [title, summary, place] = post[lang];
  const href = '/activities/' + post.slug;
  const [src, w, h] = post.imgs[0];
  const tag = post.video
    ? (lang === 'ar' ? 'فيديو' : 'Video')
    : post.imgs.length > 1 ? post.imgs.length + ' ' + (lang === 'ar' ? 'صور' : 'photos') : null;
  return (
    <article className="post">
      <Link className="post__img" to={href} aria-label={title}>
        <img src={src} width={w} height={h} alt="" loading="lazy" />
        {tag && <span className="post__tag">{tag}</span>}
      </Link>
      <div className="post__body">
        <p className="post__meta"><time dateTime={post.d}>{formatDate(post.d, lang)}</time><span>{place}</span></p>
        <h3><Link to={href}>{title}</Link></h3>
        <p>{summary}</p>
        <Link className="post__more" to={href}>{lang === 'ar' ? 'اقرأ المزيد' : 'Read more'}</Link>
      </div>
    </article>
  );
}
