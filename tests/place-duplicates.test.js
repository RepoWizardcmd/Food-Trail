import test from 'node:test';
import assert from 'node:assert/strict';
import { findLikelyDuplicatePlaces } from '../src/services/place-duplicates.js';

const place = { name: 'Aaswad Vada Pav', area: 'Dadar', lat: 19.0176, lng: 72.8478 };

test('matches normalized names in the same area even when far apart', () => {
  const matches = findLikelyDuplicatePlaces(place, [
    { id: 'existing', name: 'AASWAD-vada pav', area: 'dadar', lat: 19.03, lng: 72.86, status: 'approved' },
  ]);

  assert.deepEqual(matches[0].reasons, ['same-name-area']);
});

test('warns for any place within 50 meters', () => {
  const matches = findLikelyDuplicatePlaces(place, [
    { id: 'nearby', name: 'Different Stall', area: 'Another area', lat: 19.0177, lng: 72.8478 },
  ]);

  assert.deepEqual(matches[0].reasons, ['within-50m']);
});

test('uses the 50 meter threshold', () => {
  const degreesPerMeter = 180 / (Math.PI * 6371000);
  const atThreshold = {
    id: 'at-threshold',
    name: 'Different Stall',
    area: 'Another area',
    lat: place.lat + 49.9 * degreesPerMeter,
    lng: place.lng,
  };
  const outsideThreshold = {
    ...atThreshold,
    id: 'outside-threshold',
    lat: place.lat + 50.1 * degreesPerMeter,
  };

  assert.equal(findLikelyDuplicatePlaces(place, [atThreshold]).length, 1);
  assert.deepEqual(findLikelyDuplicatePlaces(place, [outsideThreshold]), []);
});

test('does not warn for a different place farther than 50 meters', () => {
  const matches = findLikelyDuplicatePlaces(place, [
    { id: 'far-away', name: 'Different Stall', area: 'Another area', lat: 19.02, lng: 72.85 },
  ]);

  assert.deepEqual(matches, []);
});
