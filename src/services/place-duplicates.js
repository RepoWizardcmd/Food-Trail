import { distanceM } from './geo.js';

const DUPLICATE_DISTANCE_M = 50;

const normalize = value => String(value || '')
  .normalize('NFKC')
  .toLowerCase()
  .replace(/[^\p{L}\p{N}]+/gu, ' ')
  .trim();

export function findLikelyDuplicatePlaces(place, candidates) {
  if (!Number.isFinite(place.lat) || place.lat < -90 || place.lat > 90
    || !Number.isFinite(place.lng) || place.lng < -180 || place.lng > 180) {
    throw new Error('A place needs valid coordinates before duplicate checking.');
  }

  const name = normalize(place.name);
  const area = normalize(place.area);
  if (!name || !area) throw new Error('A place name and area are required for duplicate checking.');

  return candidates.map(candidate => {
    const sameNameAndArea = name === normalize(candidate.name) && area === normalize(candidate.area);
    const hasCoordinates = Number.isFinite(candidate.lat) && Number.isFinite(candidate.lng);
    const distance = hasCoordinates ? distanceM(place, candidate) : null;
    const reasons = [];
    if (sameNameAndArea) reasons.push('same-name-area');
    if (distance !== null && distance <= DUPLICATE_DISTANCE_M) reasons.push('within-50m');
    if (!reasons.length) return null;

    return {
      id: candidate.id,
      name: candidate.name,
      area: candidate.area,
      status: candidate.status,
      distanceM: distance === null ? null : Math.round(distance),
      reasons,
    };
  })
    .filter(Boolean)
    .sort((a, b) => (a.distanceM ?? Infinity) - (b.distanceM ?? Infinity));
}
