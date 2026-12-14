import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { getUpcomingMatches } from '../utils/content';
import { assetUrl } from '../utils/assets';
import LoadingState from '../components/LoadingState';
import EmptyState from '../components/EmptyState';

export default function GamesPage() {
  const { games, allNews, matches, loading } = useData();
  const upcoming = getUpcomingMatches(matches);

  if (loading) return <main className="container page-section"><LoadingState /></main>;

  return (
    <main className="container page-section">
      <div className="page-intro">
        <span className="eyebrow">PICK YOUR ARENA</span>
        <h1 className="page-title">Explore <span>the games.</span></h1>
        <p>Choose a title to see its latest stories and upcoming competitive matches.</p>
      </div>
      {games.length ? (
        <section className="games-grid" aria-label="Supported esports games">
          {games.map((game, index) => {
            const newsCount = allNews.filter((article) => article.game === game.id).length;
            const matchCount = upcoming.filter((match) => match.game === game.id).length;
            return (
              <Link className="game-tile" key={game.id} to={`/games/${game.id}`} style={{ '--game-color': game.color }}>
                <img src={assetUrl(game.image)} alt="" loading="lazy" />
                <span className="game-index">{String(index + 1).padStart(2, '0')}</span>
                <div className="game-tile-content">
                  <span className="game-kicker">GGWIRE GAME HUB</span>
                  <h2>{game.name}</h2>
                  <p>{newsCount} stories <span>·</span> {matchCount} upcoming matches</p>
                  <span className="tile-arrow" aria-hidden="true">↗</span>
                </div>
              </Link>
            );
          })}
        </section>
      ) : <EmptyState title="Game catalogue unavailable" description="The games data could not be loaded. Refresh the page or try again later." />}
    </main>
  );
}
