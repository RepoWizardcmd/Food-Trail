import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN; // public pk. token, restrict it to your site URL

export function initMap(container) {
  const map = new mapboxgl.Map({ container, style: 'mapbox://styles/mapbox/streets-v12', center: [72.8777, 19.076], zoom: 11.5 });
  // Food-only map: hide the base map's own shop labels, we draw our own pins
  map.on('style.load', () => { if (map.getLayer('poi-label')) map.setLayoutProperty('poi-label', 'visibility', 'none'); });
  return map;
}

let markers = [];
/** places: [{id,lat,lng,ratingSum,ratingCount}], friendsAt: { placeId: ['A','M'] } (friend initials) */
export function renderPins(map, places, friendsAt, onSelect) {
  markers.forEach(m => m.remove());
  markers = [];
  for (const p of places) {
    const f = friendsAt[p.id] || [];
    const el = document.createElement('button');
    el.className = 'pin' + (f.length ? ' f' : '') + (p.ratingCount ? '' : ' new');
    el.innerHTML = `${f.slice(0, 2).map(i => `<span class="av">${i}</span>`).join('')}${p.ratingCount ? '★ ' + (p.ratingSum / p.ratingCount).toFixed(1) : 'New'}`;
    el.onclick = () => onSelect(p.id);
    markers.push(new mapboxgl.Marker({ element: el, anchor: 'bottom' }).setLngLat([p.lng, p.lat]).addTo(map));
  }
}

/* GPS check: only let people post when they are near the stall */
export function distanceM(a, b) {
  const R = 6371000, rad = x => (x * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat), dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
export const here = () => new Promise((ok, no) =>
  navigator.geolocation.getCurrentPosition(p => ok({ lat: p.coords.latitude, lng: p.coords.longitude }), no, { enableHighAccuracy: true, timeout: 8000 }));
