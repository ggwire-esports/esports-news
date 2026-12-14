import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { filterNews, getUpcomingMatches } from '../utils/content';
import { assetUrl } from '../utils/assets';
import NewsCard from '../components/NewsCard';
import MatchCard from '../components/MatchCard';
import LoadingState from '../components/LoadingState';
import EmptyState from '../components/EmptyState';

export default function GamePage() {
  const { gameId } = useParams();
  const { games, allNews, matches, loading } = useData();
  const game = games.find((item) => item.id === gameId);
  const gameNews = useMemo(() => filterNews(allNews, gameId), [allNews, gameId]);
  const gameMatches = useMemo(() => getUpcomingMatches(matches).filter((match) => match.game === gameId), [matches, gameId]);

  if (loading) return <main className="container page-section"><LoadingState /></main>;
  if (!game) return <main className="container page-section"><EmptyState title="Game not found" description="This game is not part of the current GGWire catalogue." /><Link className="button" to="/games">Back to games</Link></main>;

  return (
    <>
      <section className="game-hero" style={{ '--game-color': game.color, '--game-image': `url("${assetUrl(game.image)}")` }}>
        <div className="container game-hero-inner">
          <Link className="back-link" to="/games">← All games</Link>
          <span className="eyebrow">GAME HUB / {game.id.toUpperCase()}</span>
          <h1>{game.name}</h1>
          <p>{gameNews.length} stories <span>·</span> {gameMatches.length} upcoming matches</p>
        </div>
      </section>
      <main className="container page-section">
        <div className="content-layout game-content-layout">
          <section className="news-column">
            <div className="subsection-heading"><h2>Latest {game.name} news</h2><span>{gameNews.length} stories</span></div>
            {gameNews.length ? <div className="news-grid">{gameNews.map((article, index) => <NewsCard key={`${article.url}-${index}`} article={article} game={game} />)}</div> : <EmptyState title="No stories for this game" description="New coverage will appear here when it becomes available." />}
          </section>
          <aside className="matches-sidebar">
            <div className="sidebar-heading"><div><span className="eyebrow">ON THE CALENDAR</span><h2>Upcoming matches</h2></div><span className="match-count">{gameMatches.length.toString().padStart(2, '0')}</span></div>
            {gameMatches.length ? gameMatches.map((match, index) => <MatchCard key={`${match.time}-${index}`} match={match} game={game} />) : <EmptyState title="No upcoming matches" description="No future matches are listed for this game in the current snapshot." />}
          </aside>
        </div>
      </main>
    </>
  );
}
