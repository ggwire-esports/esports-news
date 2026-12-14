import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TOKEN = process.env.PANDASCORE_TOKEN;
const MATCHES_PER_GAME = 10;
const gamesFile = path.join(ROOT, 'public', 'data', 'games.json');
const matchesFile = path.join(ROOT, 'public', 'data', 'matches.json');

function writeJsonSafely(filePath, data) {
  const temporaryPath = `${filePath}.tmp`;
  fs.writeFileSync(temporaryPath, JSON.stringify(data, null, 2));
  fs.renameSync(temporaryPath, filePath);
}

async function fetchGameMatches(game) {
  const url = new URL(`https://api.pandascore.co/${game.pandascore}/matches/upcoming`);
  url.searchParams.set('sort', 'begin_at');
  url.searchParams.set('per_page', String(MATCHES_PER_GAME));
  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${TOKEN}`, Accept: 'application/json' },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(`${game.name}: PandaScore returned HTTP ${response.status}.`);
  if (!Array.isArray(data)) throw new Error(`${game.name}: unexpected PandaScore response format.`);

  return data.map((match) => ({
    game: game.id,
    time: match.begin_at || match.scheduled_at,
    league: match.league?.name || '',
    teams: (match.opponents || []).map(({ opponent }) => ({
      name: opponent?.acronym || opponent?.name || 'TBD',
      image: opponent?.image_url || '',
    })).slice(0, 2),
    stream: match.streams_list?.find((stream) => stream.raw_url)?.raw_url || '',
  })).filter((match) => match.time && Number.isFinite(new Date(match.time).getTime()));
}

async function main() {
  if (!TOKEN) throw new Error('Missing PANDASCORE_TOKEN environment variable.');
  const games = JSON.parse(fs.readFileSync(gamesFile, 'utf8'));
  const allMatches = [];
  const failures = [];

  for (const game of games) {
    if (!game.pandascore) {
      console.log(`${game.name}: skipped (not currently mapped in PandaScore).`);
      continue;
    }
    try {
      const matches = await fetchGameMatches(game);
      console.log(`${game.name}: ${matches.length} upcoming matches`);
      allMatches.push(...matches);
    } catch (error) {
      console.error(error.message);
      failures.push(error.message);
    }
  }

  const uniqueMatches = [...new Map(allMatches.map((match) => [`${match.game}-${match.time}-${match.teams.map((team) => team.name).join('-')}`, match])).values()]
    .sort((a, b) => new Date(a.time) - new Date(b.time));

  if (!uniqueMatches.length) {
    console.warn('No upcoming matches were received. The existing matches snapshot was preserved.');
    if (failures.length) process.exitCode = 1;
    return;
  }

  writeJsonSafely(matchesFile, { updatedAt: new Date().toISOString(), matches: uniqueMatches });
  console.log(`Saved ${uniqueMatches.length} upcoming matches to ${path.relative(ROOT, matchesFile)}.`);
  if (failures.length) console.warn(`${failures.length} game request(s) failed; successful results were saved.`);
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
