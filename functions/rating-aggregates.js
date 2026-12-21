function contribution(review) {
  if (review === null) return null;
  if (typeof review.placeId !== 'string' || !review.placeId || review.placeId.includes('/')
    || !Number.isInteger(review.stars) || review.stars < 1 || review.stars > 5) {
    throw new Error('Review must contain a place ID and an integer star rating from 1 to 5.');
  }
  return { placeId: review.placeId, stars: review.stars };
}

export function calculateReviewDeltas(before, after) {
  const changes = new Map();
  for (const [review, direction] of [[contribution(before), -1], [contribution(after), 1]]) {
    if (!review) continue;
    const delta = changes.get(review.placeId) || { placeId: review.placeId, ratingSumDelta: 0, reviewCountDelta: 0 };
    delta.ratingSumDelta += direction * review.stars;
    delta.reviewCountDelta += direction;
    changes.set(review.placeId, delta);
  }
  return [...changes.values()].filter(delta => delta.ratingSumDelta || delta.reviewCountDelta);
}
