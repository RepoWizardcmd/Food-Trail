export function distanceM(a, b) {
  const earthRadiusM = 6371000;
  const toRadians = degrees => (degrees * Math.PI) / 180;
  const latA = toRadians(a.lat), latB = toRadians(b.lat);
  const dLat = latB - latA, dLng = toRadians(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2
    + Math.cos(latA) * Math.cos(latB) * Math.sin(dLng / 2) ** 2;
  return 2 * earthRadiusM * Math.asin(Math.sqrt(Math.min(1, h)));
}
