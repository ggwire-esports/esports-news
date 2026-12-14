import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterNews,
  getUpcomingMatches,
  safeExternalUrl,
  validateImageFile,
  validatePostInput,
} from '../src/utils/content.js';

test('filterNews filters by game and searches title/description without case sensitivity', () => {
  const stories = [
    { title: 'Valorant Masters', description: 'Grand final recap', game: 'valorant' },
    { title: 'Dota 2 Update', description: 'New hero revealed', game: 'dota2' },
  ];
  assert.equal(filterNews(stories, 'valorant').length, 1);
  assert.equal(filterNews(stories, 'all', 'NEW HERO').length, 1);
  assert.equal(filterNews(stories, 'cs2', '').length, 0);
});

test('getUpcomingMatches removes past or invalid dates and sorts soonest first', () => {
  const now = new Date('2026-12-13T12:00:00.000Z');
  const matches = [
    { time: '2026-12-14T15:00:00.000Z', id: 'later' },
    { time: '2026-12-12T15:00:00.000Z', id: 'past' },
    { time: '2026-12-13T13:00:00.000Z', id: 'soon' },
    { time: 'not-a-date', id: 'invalid' },
  ];
  assert.deepEqual(getUpcomingMatches(matches, now).map((match) => match.id), ['soon', 'later']);
});

test('validatePostInput returns useful field errors and accepts a valid post', () => {
  assert.deepEqual(validatePostInput({ title: 'No', game: '', summary: '', content: 'short' }), {
    title: 'Title must contain at least 5 characters.',
    game: 'Choose a game.',
    content: 'Article content must contain at least 30 characters.',
  });
  assert.deepEqual(validatePostInput({
    title: 'A meaningful esports headline',
    game: 'valorant',
    summary: 'A concise summary.',
    content: 'This is a sufficiently long article body for the validation test.',
  }), {});
});

test('validateImageFile only accepts supported image types under 5 MB', () => {
  assert.equal(validateImageFile({ type: 'image/jpeg', size: 1024 }), '');
  assert.match(validateImageFile({ type: 'image/gif', size: 1024 }), /JPG, PNG, or WebP/);
  assert.match(validateImageFile({ type: 'image/png', size: 6 * 1024 * 1024 }), /5 MB/);
});

test('safeExternalUrl rejects non-web protocols and malformed URLs', () => {
  assert.equal(safeExternalUrl('https://example.com/story'), 'https://example.com/story');
  assert.equal(safeExternalUrl('javascript:alert(1)'), '');
  assert.equal(safeExternalUrl('/relative/path'), '');
});
