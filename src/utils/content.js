export function filterNews(articles, gameId = 'all', searchTerm = '') {
  const query = String(searchTerm || '').trim().toLocaleLowerCase();
  return (articles || []).filter((article) => {
    const gameMatches = gameId === 'all' || article.game === gameId;
    const searchableText = `${article.title || ''} ${article.description || ''}`.toLocaleLowerCase();
    return gameMatches && (!query || searchableText.includes(query));
  });
}

export function getUpcomingMatches(matches, now = new Date()) {
  const currentTime = new Date(now).getTime();
  return (matches || [])
    .filter((match) => {
      const matchTime = new Date(match.time).getTime();
      return Number.isFinite(matchTime) && matchTime >= currentTime;
    })
    .sort((a, b) => new Date(a.time) - new Date(b.time));
}

export function validatePostInput({ title, game, summary, content }) {
  const errors = {};
  const cleanTitle = String(title || '').trim();
  const cleanSummary = String(summary || '').trim();
  const cleanContent = String(content || '').trim();

  if (cleanTitle.length < 5) errors.title = 'Title must contain at least 5 characters.';
  if (cleanTitle.length > 140) errors.title = 'Title must be 140 characters or fewer.';
  if (!game) errors.game = 'Choose a game.';
  if (cleanSummary.length > 200) errors.summary = 'Summary must be 200 characters or fewer.';
  if (cleanContent.length < 30) errors.content = 'Article content must contain at least 30 characters.';
  return errors;
}

export function validateImageFile(file) {
  if (!file) return '';
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
  if (!allowedTypes.includes(file.type)) return 'Choose a JPG, PNG, or WebP image.';
  if (file.size > 5 * 1024 * 1024) return 'Image size must be 5 MB or less.';
  return '';
}

export function formatDate(dateValue) {
  const date = new Date(dateValue);
  if (!Number.isFinite(date.getTime())) return 'Date unavailable';
  return new Intl.DateTimeFormat('en', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

export function timeAgo(dateValue, now = Date.now()) {
  const timestamp = new Date(dateValue).getTime();
  if (!Number.isFinite(timestamp)) return 'Recently';
  const minutes = Math.max(0, Math.floor((now - timestamp) / 60000));
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return formatDate(dateValue);
}

export function safeExternalUrl(value) {
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
  } catch {
    return '';
  }
}
