import test from 'node:test';
import assert from 'node:assert/strict';
import { CHARACTERS, GALLERY_ITEMS, INITIAL_GUESTBOOK_ENTRIES } from '../data/archiveData';
import {
  createCustomGalleryItem,
  createGuestbookEntry,
  filterGalleryItems,
  mergeCharacterImages,
  nextQuoteIndex,
  safeLoadArray,
  safeLoadRecord,
  toggleWishlistId,
  validateCustomGalleryInput,
  validateGuestbookInput,
} from './archiveLogic';

test('filterGalleryItems filters by all, scene, goods, and wishlist state', () => {
  assert.equal(filterGalleryItems(GALLERY_ITEMS, 'all').length, 6);
  const scenes = filterGalleryItems(GALLERY_ITEMS, 'scene');
  assert.equal(scenes.length, 3);
  assert.ok(scenes.every((item) => item.category === 'scene'));

  const goods = filterGalleryItems(GALLERY_ITEMS, 'goods');
  assert.equal(goods.length, 3);
  assert.ok(goods.every((item) => item.category === 'goods'));

  const wishlistedOnly = filterGalleryItems(GALLERY_ITEMS, 'all', true, ['goods-plush', 'scene-ramen']);
  assert.equal(wishlistedOnly.length, 2);
});

test('toggleWishlistId adds and removes IDs cleanly without duplicates', () => {
  const added = toggleWishlistId([], 'goods-plush');
  assert.deepEqual(added, ['goods-plush']);

  const addedSecond = toggleWishlistId(added, 'scene-ramen');
  assert.deepEqual(addedSecond, ['goods-plush', 'scene-ramen']);

  const removed = toggleWishlistId(addedSecond, 'goods-plush');
  assert.deepEqual(removed, ['scene-ramen']);
});

test('validateGuestbookInput rejects empty fields and accepts valid Korean messages', () => {
  const emptyBoth = validateGuestbookInput('   ', '');
  assert.equal(emptyBoth.valid, false);
  assert.ok(emptyBoth.errors.nickname);
  assert.ok(emptyBoth.errors.message);

  const missingMessage = validateGuestbookInput('치이팬', '   ');
  assert.equal(missingMessage.valid, false);
  assert.equal(missingMessage.errors.nickname, undefined);
  assert.ok(missingMessage.errors.message);

  const valid = validateGuestbookInput('하치좋아', '오늘도 어떻게든 돼라!');
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('createGuestbookEntry trims inputs and formats timestamp deterministically', () => {
  const fixedDate = new Date(2026, 10, 26, 9, 5);
  const entry = createGuestbookEntry('  우사기러버  ', 'usagi', '  우라! 오늘도 파이팅  ', fixedDate);
  assert.equal(entry.nickname, '우사기러버');
  assert.equal(entry.favoriteCharacterId, 'usagi');
  assert.equal(entry.message, '우라! 오늘도 파이팅');
  assert.equal(entry.createdAt, '2026-11-26 09:05');
});

test('nextQuoteIndex cycles through quotes properly', () => {
  assert.equal(nextQuoteIndex(null, 4), 0);
  assert.equal(nextQuoteIndex(0, 4), 1);
  assert.equal(nextQuoteIndex(3, 4), 0);
});

test('safeLoadArray and safeLoadRecord fall back cleanly on malformed JSON', () => {
  assert.deepEqual(safeLoadArray('{broken', INITIAL_GUESTBOOK_ENTRIES), INITIAL_GUESTBOOK_ENTRIES);
  assert.deepEqual(safeLoadArray('["goods-plush"]', []), ['goods-plush']);
  assert.deepEqual(safeLoadRecord('["not-object"]', {}), {});
  assert.deepEqual(safeLoadRecord('{"chiikawa":"data:image/png;base64,abc"}', {}), {
    chiikawa: 'data:image/png;base64,abc',
  });
});

test('mergeCharacterImages overrides matching character imageUrl cleanly', () => {
  const merged = mergeCharacterImages(CHARACTERS, { chiikawa: 'data:image/gif;base64,test' });
  const chii = merged.find((c) => c.id === 'chiikawa');
  const hachi = merged.find((c) => c.id === 'hachiware');
  assert.equal(chii?.imageUrl, 'data:image/gif;base64,test');
  assert.equal(hachi?.imageUrl, CHARACTERS[1].imageUrl);
});

test('validateCustomGalleryInput and createCustomGalleryItem handle uploads cleanly', () => {
  const invalid = validateCustomGalleryInput(' ', null);
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.title);
  assert.ok(invalid.errors.image);

  const valid = validateCustomGalleryInput('치이카와 울음 짤', 'data:image/gif;base64,abc');
  assert.equal(valid.valid, true);

  const item = createCustomGalleryItem('치이카와 울음 짤', 'scene', '너무 귀여워', 'data:image/gif;base64,abc');
  assert.equal(item.category, 'scene');
  assert.equal(item.categoryLabel, '내 명장면');
  assert.equal(item.title, '치이카와 울음 짤');
});
