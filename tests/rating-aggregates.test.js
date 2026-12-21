import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateReviewDeltas } from '../functions/rating-aggregates.js';

test('adding a review increments the star sum and count', () => {
  assert.deepEqual(calculateReviewDeltas(null, { placeId: 'p1', stars: 4 }), [
    { placeId: 'p1', ratingSumDelta: 4, reviewCountDelta: 1 },
  ]);
});

test('editing stars changes the sum without changing the count', () => {
  assert.deepEqual(calculateReviewDeltas(
    { placeId: 'p1', stars: 2 },
    { placeId: 'p1', stars: 5 },
  ), [{ placeId: 'p1', ratingSumDelta: 3, reviewCountDelta: 0 }]);
});

test('deleting a review decrements its sum and count', () => {
  assert.deepEqual(calculateReviewDeltas({ placeId: 'p1', stars: 3 }, null), [
    { placeId: 'p1', ratingSumDelta: -3, reviewCountDelta: -1 },
  ]);
});

test('moving a review adjusts both places', () => {
  assert.deepEqual(calculateReviewDeltas(
    { placeId: 'p1', stars: 3 },
    { placeId: 'p2', stars: 4 },
  ), [
    { placeId: 'p1', ratingSumDelta: -3, reviewCountDelta: -1 },
    { placeId: 'p2', ratingSumDelta: 4, reviewCountDelta: 1 },
  ]);
});

test('editing non-rating fields produces no aggregate delta', () => {
  assert.deepEqual(calculateReviewDeltas(
    { placeId: 'p1', stars: 4 },
    { placeId: 'p1', stars: 4 },
  ), []);
});

test('rejects invalid star ratings', () => {
  assert.throws(() => calculateReviewDeltas(null, { placeId: 'p1', stars: 6 }), /integer star rating/);
});

test('rejects a place ID that cannot identify one Firestore document', () => {
  assert.throws(() => calculateReviewDeltas(null, { placeId: 'places/p1', stars: 4 }), /place ID/);
});
