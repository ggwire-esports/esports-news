import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const API_KEY = process.env.GNEWS_API_KEY;
const ARTICLES_PER_GAME = 10;
const WAIT_BETWEEN_GAMES = 1500;
const gamesFile = path.join(ROOT, 'public', 'data', 'games.json');
const newsFile = path.join(ROOT, 'public', 'data', 'news.json');

const wait = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

function writeJsonSafely(filePath, data) {
  const temporaryPath = `${filePath}.tmp`;
  fs.writeFileSync(temporaryPath, JSON.stringify(data, null, 2));
  fs.renameSync(temporaryPath, filePath);
}

async function fetchGameNews(game) {
  const url = new URL('https://gnews.io/api/v4/search');
  url.searchParams.set('q', game.query);
  url.searchParams.set('lang', 'en');
  url.searchParams.set('max', String(ARTICLES_PER_GAME));
  url.searchParams.set('apikey', API_KEY);

  const response = await fetch(url, { headers: { Accept: 'application/json' } });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const detail = data.errors ? JSON.stringify(data.errors) : `HTTP ${response.status}`;
    throw new Error(`${game.name}: ${detail}`);
  }

  return (Array.isArray(data.articles) ? data.articles : []).map((article) => ({
    title: String(article.title || '').trim(),
    description: String(article.description || article.content || '').trim(),
    url: article.url,
    image: article.image || '',
    publishedAt: article.publishedAt || new Date().toISOString(),
    source: article.source?.name || 'GNews',
    game: game.id,
  })).filter((article) => article.title && article.url);
}

async function main() {
  if (!API_KEY) throw new Error('Missing GNEWS_API_KEY environment variable.');
  const games = JSON.parse(fs.readFileSync(gamesFile, 'utf8'));
  const allArticles = [];
  const failures = [];

  for (const [index, game] of games.entries()) {
    if (index > 0) await wait(WAIT_BETWEEN_GAMES);
    try {
      const articles = await fetchGameNews(game);
      console.log(`${game.name}: ${articles.length} articles`);
      allArticles.push(...articles);
    } catch (error) {
      console.error(error.message);
      failures.push(error.message);
    }
  }

  const uniqueArticles = [...new Map(allArticles.map((article) => [article.url, article])).values()]
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));

  if (!uniqueArticles.length) {
    console.warn('No new articles were received. The existing news snapshot was preserved.');
    if (failures.length) process.exitCode = 1;
    return;
  }

  writeJsonSafely(newsFile, { updatedAt: new Date().toISOString(), articles: uniqueArticles });
  console.log(`Saved ${uniqueArticles.length} unique articles to ${path.relative(ROOT, newsFile)}.`);
  if (failures.length) console.warn(`${failures.length} game request(s) failed; successful results were saved.`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
