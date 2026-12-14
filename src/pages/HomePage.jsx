import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { filterNews, getUpcomingMatches } from '../utils/content';
import NewsCard from '../components/NewsCard';
import MatchCard from '../components/MatchCard';
import GameTabs from '../components/GameTabs';
import LoadingState from '../components/LoadingState';
import EmptyState from '../components/EmptyState';

export default function HomePage() {
  const { games, allNews, matches, loading, errors, newsUpdatedAt, matchesUpdatedAt } = useData();
  const [selectedGame, setSelectedGame] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredNews = useMemo(
    () => filterNews(allNews, selectedGame, searchTerm),
    [allNews, selectedGame, searchTerm],
  );
  const filteredMatches = useMemo(
    () => getUpcomingMatches(matches).filter((match) => selectedGame === 'all' || match.game === selectedGame).slice(0, 6),
    [matches, selectedGame],
  );
  const gameById = useMemo(() => new Map(games.map((game) => [game.id, game])), [games]);
  const selectedName = selectedGame === 'all' ? 'Latest stories' : `${gameById.get(selectedGame)?.name || 'Game'} news`;
  const hasActiveFilters = selectedGame !== 'all' || searchTerm.trim().length > 0;

  const handleResetFilters = () => {
    setSelectedGame('all');
    setSearchTerm('');
  };

  if (loading) return <main className="container page-section"><LoadingState /></main>;

  return (
    <>
      <section className="hero-section">
        <div className="container hero-content">
          <div className="hero-text">
            <span className="eyebrow"><span className="live-dot" /> THE ESPORTS BRIEFING</span>
            <h1>Stay ahead of<br /><span>the game.</span></h1>
            <p>Breaking stories, game updates, and match days — all in one place.</p>
            <div className="hero-actions">
              <a className="button" href="#latest-news">Explore latest news <span aria-hidden="true">↓</span></a>
              <Link className="text-link" to="/games">Browse games <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
            <div className="hero-monogram">GG<span>W</span></div>
            <div className="hero-chip chip-top">ESPORTS / 01</div>
            <div className="hero-chip chip-bottom">NEWS • MATCHES • COMMUNITY</div>
          </div>
        </div>
      </section>

      <main className="container page-section home-section">
        <div className="section-heading-row">
          <div>
            <span className="eyebrow">THE FEED</span>
            <h2 id="latest-news" className="section-title">Latest coverage</h2>
          </div>
          <label className="search-control">
            <span className="sr-only">Search news stories</span>
            <span className="search-icon" aria-hidden="true">⌕</span>
            <input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} type="search" placeholder="Search stories…" />
            {searchTerm && <button type="button" aria-label="Clear search" onClick={() => setSearchTerm('')}>×</button>}
          </label>
        </div>

        <GameTabs games={games} selectedGame={selectedGame} onSelect={setSelectedGame} />

        {errors.length > 0 && (
          <div className="notice notice-warning" role="status">
            <strong>Some data could not be loaded.</strong>
            <ul>{errors.map((error) => <li key={error}>{error}</li>)}</ul>
          </div>
        )}

        <div className="content-layout">
          <section className="news-column" aria-labelledby="news-list-heading">
            <div className="subsection-heading">
              <h3 id="news-list-heading">{selectedName}</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                {hasActiveFilters && (
                  <button type="button" className="text-link" onClick={handleResetFilters}>
                    Reset filters
                  </button>
                )}
                <span>{filteredNews.length} {filteredNews.length === 1 ? 'story' : 'stories'}</span>
              </div>
            </div>
            {filteredNews.length === 0 ? (
              <EmptyState title="No stories found" description="Try another game filter or a different search phrase." />
            ) : (
              <>
                <NewsCard article={filteredNews[0]} game={gameById.get(filteredNews[0].game)} featured />
                {filteredNews.length > 1 && <div className="news-grid">{filteredNews.slice(1).map((article, index) => <NewsCard key={`${article.url}-${index}`} article={article} game={gameById.get(article.game)} />)}</div>}
              </>
            )}
            <div className="data-stamps">
              <span>News snapshot: {newsUpdatedAt ? new Date(newsUpdatedAt).toLocaleString() : 'not available'}</span>
            </div>
          </section>

          <aside className="matches-sidebar" aria-labelledby="matches-heading">
            <div className="sidebar-heading">
              <div><span className="eyebrow">ON THE CALENDAR</span><h2 id="matches-heading">Upcoming matches</h2></div>
              <span className="match-count">{filteredMatches.length.toString().padStart(2, '0')}</span>
            </div>
            {filteredMatches.length ? filteredMatches.map((match, index) => <MatchCard key={`${match.game}-${match.time}-${index}`} match={match} game={gameById.get(match.game)} />) : <EmptyState title="No upcoming matches" description="There are no future matches in the current data snapshot." />}
            <div className="data-stamps">Match snapshot: {matchesUpdatedAt ? new Date(matchesUpdatedAt).toLocaleString() : 'not available'}</div>
          </aside>
        </div>
      </main>
    </>
  );
}