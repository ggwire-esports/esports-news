import { supabase } from './supabase';

const baseUrl = import.meta.env.BASE_URL || '/';

async function fetchJson(fileName) {
  const response = await fetch(`${baseUrl}data/${fileName}`, { cache: 'no-store' });
  if (!response.ok) throw new Error(`Could not load ${fileName} (${response.status}).`);
  return response.json();
}

export async function getGames() {
  const games = await fetchJson('games.json');
  if (!Array.isArray(games)) throw new Error('The games data has an invalid format.');
  return games;
}

export async function getNewsSnapshot() {
  const snapshot = await fetchJson('news.json');
  return {
    updatedAt: snapshot.updatedAt || null,
    articles: Array.isArray(snapshot.articles) ? snapshot.articles : [],
  };
}

export async function getMatchSnapshot() {
  const snapshot = await fetchJson('matches.json');
  return {
    updatedAt: snapshot.updatedAt || null,
    matches: Array.isArray(snapshot.matches) ? snapshot.matches : [],
  };
}

export async function getAdminPosts() {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('posts')
    .select('id, title, game, summary, content, image_url, created_at')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return (data || []).map((post) => ({
    id: post.id,
    title: post.title,
    description: post.summary || '',
    content: post.content || '',
    url: `/posts/${post.id}`,
    image: post.image_url || '',
    publishedAt: post.created_at,
    source: 'GGWire Original',
    game: post.game,
    isOriginal: true,
  }));
}
