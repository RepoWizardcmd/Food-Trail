import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
export { distanceM } from './geo.js';

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN; // public pk. token, restrict it to your site URL

export function initMap(container) {
  const map = new mapboxgl.Map({ container, style: 'mapbox://styles/mapbox/streets-v12', center: [72.8777, 19.076], zoom: 11.5 });
  // Food-only map: hide the base map's own shop labels, we draw our own pins
  map.on('style.load', () => { if (map.getLayer('poi-label')) map.setLayoutProperty('poi-label', 'visibility', 'none'); });
  return map;
}

let markers = [];
/** places: [{id,lat,lng,avgStars,reviewCount}], friendsAt: { placeId: ['A','M'] } (friend initials) */
export function renderPins(map, places, friendsAt, onSelect) {
  markers.forEach(m => m.remove());
  markers = [];
  for (const p of places) {
    const f = friendsAt[p.id] || [];
    const el = document.createElement('button');
    el.className = 'pin' + (f.length ? ' f' : '') + (p.reviewCount ? '' : ' new');
    el.innerHTML = `${f.slice(0, 2).map(i => `<span class="av">${i}</span>`).join('')}${p.reviewCount ? '★ ' + p.avgStars.toFixed(1) : 'New'}`;
    el.onclick = () => onSelect(p.id);
    markers.push(new mapboxgl.Marker({ element: el, anchor: 'bottom' }).setLngLat([p.lng, p.lat]).addTo(map));
  }
}

export const here = () => new Promise((ok, no) =>
  navigator.geolocation.getCurrentPosition(p => ok({ lat: p.coords.latitude, lng: p.coords.longitude }), no, { enableHighAccuracy: true, timeout: 8000 }));
