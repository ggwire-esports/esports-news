import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getAdminPosts, getGames, getMatchSnapshot, getNewsSnapshot } from '../services/dataService';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [games, setGames] = useState([]);
  const [news, setNews] = useState([]);
  const [matches, setMatches] = useState([]);
  const [adminPosts, setAdminPosts] = useState([]);
  const [newsUpdatedAt, setNewsUpdatedAt] = useState(null);
  const [matchesUpdatedAt, setMatchesUpdatedAt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState([]);

  const refreshPosts = useCallback(async () => {
    try {
      const posts = await getAdminPosts();
      setAdminPosts(posts);
      setErrors((current) => current.filter((message) => !message.startsWith('Community posts:')));
      return posts;
    } catch (error) {
      setErrors((current) => [
        ...current.filter((message) => !message.startsWith('Community posts:')),
        `Community posts: ${error.message}`,
      ]);
      throw error;
    }
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true);
    const [gamesResult, newsResult, matchesResult, postsResult] = await Promise.allSettled([
      getGames(), getNewsSnapshot(), getMatchSnapshot(), getAdminPosts(),
    ]);
    const nextErrors = [];

    if (gamesResult.status === 'fulfilled') setGames(gamesResult.value);
    else nextErrors.push(`Games: ${gamesResult.reason.message}`);

    if (newsResult.status === 'fulfilled') {
      setNews(newsResult.value.articles);
      setNewsUpdatedAt(newsResult.value.updatedAt);
    } else nextErrors.push(`News: ${newsResult.reason.message}`);

    if (matchesResult.status === 'fulfilled') {
      setMatches(matchesResult.value.matches);
      setMatchesUpdatedAt(matchesResult.value.updatedAt);
    } else nextErrors.push(`Matches: ${matchesResult.reason.message}`);

    if (postsResult.status === 'fulfilled') setAdminPosts(postsResult.value);
    else nextErrors.push(`Community posts: ${postsResult.reason.message}`);

    setErrors(nextErrors);
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const allNews = useMemo(() => [...news, ...adminPosts]
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt)), [news, adminPosts]);

  const value = useMemo(() => ({
    games, news, matches, adminPosts, allNews,
    newsUpdatedAt, matchesUpdatedAt, loading, errors,
    refresh, refreshPosts,
  }), [games, news, matches, adminPosts, allNews, newsUpdatedAt, matchesUpdatedAt, loading, errors, refresh, refreshPosts]);

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used inside DataProvider.');
  return context;
}
