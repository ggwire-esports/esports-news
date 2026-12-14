import { Link } from 'react-router-dom';
import { timeAgo, safeExternalUrl } from '../utils/content';
import { assetUrl } from '../utils/assets';

export default function NewsCard({ article, game, featured = false }) {
  const imageUrl = article.image ? (article.image.startsWith('http') ? article.image : assetUrl(article.image)) : '';
  const externalUrl = safeExternalUrl(article.url);
  const style = { '--game-color': game?.color || '#7c8aa5' };

  const content = (
    <>
      <div className={`news-image ${!imageUrl ? 'image-fallback' : ''}`} data-game={game?.name || 'Esports'}>
        {imageUrl && <img src={imageUrl} alt="" loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none'; event.currentTarget.parentElement.classList.add('image-fallback'); }} />}
        <span className="tag">{game?.name || 'Esports'}</span>
        {article.isOriginal && <span className="tag tag-original">GGWire Original</span>}
      </div>
      <div className="news-copy">
        <div className="news-meta"><span>{article.source || 'Esports Desk'}</span><span aria-hidden="true">·</span><time dateTime={article.publishedAt}>{timeAgo(article.publishedAt)}</time></div>
        <h3>{article.title}</h3>
        <p>{article.description || 'Open this story to read the latest update.'}</p>
        <span className="read-link">Read story <span aria-hidden="true">↗</span></span>
      </div>
    </>
  );

  const className = `news-card ${featured ? 'news-card-featured' : ''}`;
  if (article.isOriginal) return <Link className={className} style={style} to={article.url}>{content}</Link>;
  if (externalUrl) return <a className={className} style={style} href={externalUrl} target="_blank" rel="noopener noreferrer">{content}</a>;
  return <article className={className} style={style}>{content}</article>;
}
