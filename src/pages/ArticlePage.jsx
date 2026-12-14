import { Link, useParams } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { formatDate } from '../utils/content';
import { assetUrl } from '../utils/assets';
import LoadingState from '../components/LoadingState';
import EmptyState from '../components/EmptyState';

export default function ArticlePage() {
  const { postId } = useParams();
  const { adminPosts, games, loading } = useData();
  const post = adminPosts.find((item) => String(item.id) === String(postId));
  const game = games.find((item) => item.id === post?.game);

  if (loading) return <main className="container page-section"><LoadingState label="Loading article…" /></main>;
  if (!post) return <main className="container page-section"><EmptyState title="Article not found" description="This original GGWire story may have been removed or is not available." /><Link className="button" to="/">Back to news</Link></main>;

  const imageUrl = post.image ? (post.image.startsWith('http') ? post.image : assetUrl(post.image)) : '';
  return (
    <main className="container page-section article-page">
      <Link className="back-link" to="/">← Back to all news</Link>
      <article className="article-body">
        <span className="tag" style={{ '--game-color': game?.color || '#a4f06a' }}>{game?.name || 'Esports'}</span>
        <span className="tag tag-original article-original">GGWire Original</span>
        <h1>{post.title}</h1>
        <p className="article-meta">GGWire Editorial · <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time></p>
        {imageUrl && <img className="article-image" src={imageUrl} alt={`${post.title} — article illustration`} />}
        <div className="article-content">{post.content}</div>
      </article>
    </main>
  );
}
