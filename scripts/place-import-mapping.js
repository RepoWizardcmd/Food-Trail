const PLACE_STATUSES = new Set(['pending', 'approved', 'rejected']);
const OSM_ID = /^(osm-[nwr]\d+|ig-[a-z0-9-]+)$/;

function validateSourcePlace(place) {
  if (!place || typeof place !== 'object' || Array.isArray(place)) {
    throw new Error('Each imported place must be an object.');
  }
  if (typeof place.id !== 'string' || !OSM_ID.test(place.id)) {
    throw new Error('Imported place must have a stable OpenStreetMap element ID.');
  }
  if (typeof place.name !== 'string' || !place.name.trim() || place.name.length > 160) {
    throw new Error(`Imported place ${place.id} must have a name of 1–160 characters.`);
  }
  if (typeof place.area !== 'string' || !place.area.trim()) {
    throw new Error(`Imported place ${place.id} must have an area.`);
  }
  if (!Number.isFinite(place.lat) || place.lat < -90 || place.lat > 90
    || !Number.isFinite(place.lng) || place.lng < -180 || place.lng > 180) {
    throw new Error(`Imported place ${place.id} must have valid coordinates.`);
  }
  if (place.dishes !== undefined && (!Array.isArray(place.dishes) || place.dishes.length > 50)) {
    throw new Error(`Imported place ${place.id} must have at most 50 dishes.`);
  }
}

function aggregateValue(value, field, placeId) {
  if (!Number.isInteger(value) || value < 0) {
    throw new Error(`Existing place ${placeId} has an invalid ${field}.`);
  }
  return value;
}

export function mapPlaceForImport(place, current = {}, serverTimestamp) {
  validateSourcePlace(place);
  if (typeof serverTimestamp !== 'function') {
    throw new Error('A server timestamp provider is required for new places.');
  }

  if (current.status != null && !PLACE_STATUSES.has(current.status)) {
    throw new Error(`Existing place ${place.id} has an invalid status.`);
  }

  const legacyCount = current.ratingCount == null
    ? 0
    : aggregateValue(current.ratingCount, 'legacy rating count', place.id);
  const reviewCount = current.reviewCount == null
    ? legacyCount
    : aggregateValue(current.reviewCount, 'review count', place.id);
  let ratingSum;
  if (current.ratingSum != null) {
    ratingSum = aggregateValue(current.ratingSum, 'rating sum', place.id);
  } else if (current.avgStars != null) {
    if (typeof current.avgStars !== 'number' || !Number.isFinite(current.avgStars)
      || current.avgStars < 0 || current.avgStars > 5) {
      throw new Error(`Existing place ${place.id} has an invalid average rating.`);
    }
    ratingSum = Math.round(current.avgStars * reviewCount);
  } else {
    ratingSum = 0;
  }

  const createdAt = current.createdAt ?? serverTimestamp();
  return {
    name: place.name,
    area: place.area,
    city: place.city || 'mumbai',
    address: place.address || '',
    lat: place.lat,
    lng: place.lng,
    dishes: place.dishes || [],
    priceRange: place.priceRange || '',
    addedBy: current.addedBy || 'osm-import',
    status: current.status || 'pending',
    ratingSum,
    avgStars: reviewCount ? ratingSum / reviewCount : 0,
    reviewCount,
    createdAt,
    source: place.source || 'OpenStreetMap contributors (ODbL)',
    kind: place.kind || null,
    cuisine: place.cuisine || null,
    vegetarian: place.vegetarian ?? null,
  };
}