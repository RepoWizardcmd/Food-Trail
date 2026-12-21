import test from 'node:test';
import assert from 'node:assert/strict';
import { MAX_POST_PHOTO_BYTES, validatePostPhoto } from '../src/services/post-photo.js';

test('accepts a non-empty JPEG smaller than the Storage rule limit', () => {
  assert.doesNotThrow(() => validatePostPhoto({
    size: MAX_POST_PHOTO_BYTES - 1,
    type: 'image/jpeg',
  }));
});

test('rejects empty photos and non-JPEG content', () => {
  assert.throws(() => validatePostPhoto({ size: 0, type: 'image/jpeg' }), /non-empty photo/);
  assert.throws(() => validatePostPhoto({ size: 100, type: 'image/png' }), /JPEG images/);
});

test('rejects photos at or above the strict one-megabyte Storage limit', () => {
  assert.throws(() => validatePostPhoto({
    size: MAX_POST_PHOTO_BYTES,
    type: 'image/jpeg',
  }), /smaller than 1 MB/);
});
