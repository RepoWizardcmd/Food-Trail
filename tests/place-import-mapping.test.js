import test from 'node:test';
import assert from 'node:assert/strict';
import { mapPlaceForImport } from '../scripts/place-import-mapping.js';

const sourcePlace = {
  id: 'osm-n12345',
  name: 'Test Vada Pav',
  area: 'malad',
  lat: 19.18,
  lng: 72.85,
  kind: 'fast_food',
  cuisine: 'indian',
  source: 'OpenStreetMap contributors (ODbL)',
};

test('maps a new OSM place to a pending record with zeroed ratings', () => {
  const serverTimestamp = () => 'SERVER_TIMESTAMP';
  const mapped = mapPlaceForImport(sourcePlace, {}, serverTimestamp);

  assert.equal(mapped.name, sourcePlace.name);
  assert.equal(mapped.status, 'pending');
  assert.equal(mapped.addedBy, 'osm-import');
  assert.equal(mapped.ratingSum, 0);
  assert.equal(mapped.avgStars, 0);
  assert.equal(mapped.reviewCount, 0);
  assert.equal(mapped.createdAt, 'SERVER_TIMESTAMP');
  assert.equal(mapped.source, sourcePlace.source);
  assert.equal(Object.hasOwn(mapped, 'reviews'), false);
});

test('preserves existing approval, owner, creation time, and rating aggregates', () => {
  const createdAt = { existing: true };
  const mapped = mapPlaceForImport(sourcePlace, {
    addedBy: 'alice',
    status: 'approved',
    createdAt,
    ratingSum: 11,
    reviewCount: 3,
    avgStars: 3.67,
  }, () => {
    throw new Error('Should preserve the existing creation time.');
  });

  assert.equal(mapped.addedBy, 'alice');
  assert.equal(mapped.status, 'approved');
  assert.equal(mapped.createdAt, createdAt);
  assert.equal(mapped.ratingSum, 11);
  assert.equal(mapped.reviewCount, 3);
  assert.equal(mapped.avgStars, 11 / 3);
});

test('converts legacy rating counts and average to integer rating sums', () => {
  const mapped = mapPlaceForImport(sourcePlace, {
    ratingCount: 3,
    avgStars: 4.33,
  }, () => 'SERVER_TIMESTAMP');

  assert.equal(mapped.reviewCount, 3);
  assert.equal(mapped.ratingSum, 13);
  assert.equal(mapped.avgStars, 13 / 3);
});

test('rejects invalid source coordinates, IDs, and existing aggregates', () => {
  assert.throws(() => mapPlaceForImport({ ...sourcePlace, lat: 190 }, {}, () => 'timestamp'), /valid coordinates/);
  assert.throws(() => mapPlaceForImport({ ...sourcePlace, id: 'place/123' }, {}, () => 'timestamp'), /stable OpenStreetMap element ID/);
  assert.throws(() => mapPlaceForImport(sourcePlace, { reviewCount: -1 }, () => 'timestamp'), /invalid review count/);
});
