import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_UNIVERSE_CONTENT } from './universeData';
import {
  buildShareUrl,
  decodeUniverseOverrides,
  encodeUniverseOverrides,
  extractUniverseOverrides,
  getConstellationProgress,
  mergeUniverseOverrides,
} from './shareState';

test('mergeUniverseOverrides updates letter and creature notes without mutating base', () => {
  const merged = mergeUniverseOverrides(DEFAULT_UNIVERSE_CONTENT, {
    letter: {
      salutation: 'My dearest Memo,',
      body: 'Happy birthday!',
    },
    creatures: {
      'flower-snake': 'A custom note for the flower snake.',
    },
  });

  assert.equal(merged.letter.salutation, 'My dearest Memo,');
  assert.equal(merged.letter.body, 'Happy birthday!');
  assert.equal(merged.letter.closing, DEFAULT_UNIVERSE_CONTENT.letter.closing);
  assert.equal(
    merged.creatures.find((c) => c.id === 'flower-snake')?.note,
    'A custom note for the flower snake.',
  );
  assert.equal(
    DEFAULT_UNIVERSE_CONTENT.creatures.find((c) => c.id === 'flower-snake')?.note.includes('moonflower'),
    true,
  );
});

test('encodeUniverseOverrides and decodeUniverseOverrides round-trip Unicode text cleanly', () => {
  const overrides = {
    letter: {
      salutation: 'Dearest Memo ✨',
      body: 'Wishing you warmth on December 6th — always.',
      signature: 'With love, Alex',
    },
    stars: {
      s1: 'Brightest star in the sky!',
    },
  };

  const token = encodeUniverseOverrides(overrides);
  const decoded = decodeUniverseOverrides(token);

  assert.deepEqual(decoded, overrides);
});

test('decodeUniverseOverrides returns null for malformed or non-object payloads', () => {
  assert.equal(decodeUniverseOverrides(''), null);
  assert.equal(decodeUniverseOverrides('not-valid-base64!!!'), null);
  const arrayToken = encodeUniverseOverrides([] as unknown as Record<string, never>);
  assert.equal(decodeUniverseOverrides(arrayToken), null);
});

test('extractUniverseOverrides produces empty object when unchanged and buildShareUrl strips autostart', () => {
  const emptyOverrides = extractUniverseOverrides(DEFAULT_UNIVERSE_CONTENT);
  assert.deepEqual(emptyOverrides, {});

  const defaultUrl = buildShareUrl('https://memo.example.com/?autostart=1', DEFAULT_UNIVERSE_CONTENT);
  assert.equal(defaultUrl, 'https://memo.example.com/');

  const customized = mergeUniverseOverrides(DEFAULT_UNIVERSE_CONTENT, {
    reminders: { r1: 'Always keep shining.' },
  });
  const sharedUrl = buildShareUrl('https://memo.example.com/?autostart=1', customized);
  const parsed = new URL(sharedUrl);
  assert.equal(parsed.searchParams.has('autostart'), false);
  const uParam = parsed.searchParams.get('u');
  assert.ok(uParam);
  assert.deepEqual(decodeUniverseOverrides(uParam), {
    reminders: { r1: 'Always keep shining.' },
  });
});

test('getConstellationProgress bounds discovered count and computes ratio accurately', () => {
  const progress = getConstellationProgress(new Set(['s1', 's2', 's3']), 12);
  assert.equal(progress.discovered, 3);
  assert.equal(progress.total, 12);
  assert.equal(progress.ratio, 0.25);

  const zeroTotal = getConstellationProgress(new Set(['s1']), 0);
  assert.equal(zeroTotal.discovered, 0);
  assert.equal(zeroTotal.ratio, 0);
});
