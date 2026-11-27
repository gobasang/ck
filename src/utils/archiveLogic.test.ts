import test from 'node:test';
import assert from 'node:assert/strict';
import { CHARACTERS } from '../data/archiveData';
import { mergeCharacterImages, nextQuoteIndex, safeLoadRecord } from './archiveLogic';

test('nextQuoteIndex cycles through quotes properly', () => {
  assert.equal(nextQuoteIndex(null, 4), 0);
  assert.equal(nextQuoteIndex(0, 4), 1);
  assert.equal(nextQuoteIndex(3, 4), 0);
});

test('safeLoadRecord falls back cleanly on malformed JSON', () => {
  assert.deepEqual(safeLoadRecord('{broken', {}), {});
  assert.deepEqual(safeLoadRecord('["not-object"]', {}), {});
  assert.deepEqual(safeLoadRecord('{"chiikawa":"data:image/png;base64,abc"}', {}), {
    chiikawa: 'data:image/png;base64,abc',
  });
});

test('mergeCharacterImages overrides matching character imageUrl cleanly', () => {
  const merged = mergeCharacterImages(CHARACTERS, { shisa: 'data:image/png;base64,test' });
  const shisa = merged.find((c) => c.id === 'shisa');
  const kani = merged.find((c) => c.id === 'kani');
  assert.equal(shisa?.imageUrl, 'data:image/png;base64,test');
  assert.equal(kani?.imageUrl, '/images/카니.png');
  assert.equal(CHARACTERS.length, 8);
});
