/* ===== REAL MAP PATCH =====
   1. In the terminal (inner plate-trail folder):   npm install mapbox-gl
   2. Create a file named  .env  next to package.json with one line:   VITE_MAPBOX_TOKEN=pk.your_token_here
      (then stop and restart  npm run dev)
   3. Put coords.json inside the src folder (an empty {} is fine until you run the geocode script).
   4. Paste this whole block at the END of src/app.js, after places-patch and just ABOVE the last line:  render();
   No token = the app keeps the drawn map, so nothing breaks. */
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import COORDS from './coords.json';

(function mapPatch() {
  const TOKEN = import.meta.env.VITE_MAPBOX_TOKEN;
  const CENTER = { malad: [72.848, 19.186], kandivali: [72.852, 19.205], borivali: [72.857, 19.231], south: [72.843, 19.018] }; // rough fallback centres [lng, lat]
  let map = null, markers = [];

  for (const l of PL) { const c = COORDS[l.id]; if (c) { l.lat = c.lat; l.lng = c.lng; } }

  const mapView0 = mapView;
  mapView = function () {
    if (!TOKEN) return mapView0();
    const F = [['friends', 'Friends'], ['all', 'Everyone'], ['u100', 'Under \u20b9100'], ['top', 'Top rated']];
    if (map) { map.remove(); map = null; }
    markers = [];
    $('#main').innerHTML = '<div class="mapwrap"><div class="top"><h1 class="logo">Plate Trail</h1>' + zoneChips() + '<div class="chips">' +
      F.map(f => '<button class="chip" data-a="f" data-v="' + f[0] + '" aria-pressed="' + (S.f == f[0]) + '">' + f[1] + '</button>').join('') +
      '</div></div><div class="map" id="gmap"></div><div id="sheet"></div></div>';
    try {
      mapboxgl.accessToken = TOKEN;
      const dark = matchMedia('(prefers-color-scheme: dark)').matches;
      map = new mapboxgl.Map({ container: 'gmap', style: 'mapbox://styles/mapbox/' + (dark ? 'dark-v11' : 'streets-v12'), center: CENTER[S.z] || CENTER.malad, zoom: 13 });
    } catch (e) { console.warn('Real map could not start, using the drawn map:', e); map = null; return mapView0(); }
    map.addControl(new mapboxgl.NavigationControl({ showCompass: false }), 'bottom-right');
    map.on('style.load', () => { if (map.getLayer('poi-label')) map.setLayoutProperty('poi-label', 'visibility', 'none'); }); // our pins only
    drawPins();
    applyF(); sheet();
  };

  function drawPins() {
    const pts = [];
    for (const l of PL) {
      if (zn(l) != S.z || l.lat == null) continue;
      const q = ps(l.id), fr = [...new Set(q.filter(x => U[x.u].f).map(x => x.u))].slice(0, 2);
      const el = document.createElement('button');
      el.className = 'pin' + (fr.length ? ' f' : '') + (S.sel == l.id ? ' on' : '') + (q.length ? '' : ' new');
      el.dataset.a = 'sel'; el.dataset.v = l.id; el.setAttribute('aria-label', l.n);
      el.innerHTML = (fr.length ? '<span class="avs">' + fr.map(av).join('') + '</span>' : '<span class="np"></span>') + (q.length ? '<span class="st1">\u2605</span>' + avg(q, 's').toFixed(1) : 'New');
      markers.push(new mapboxgl.Marker({ element: el, anchor: 'bottom' }).setLngLat([l.lng, l.lat]).addTo(map));
      pts.push([l.lng, l.lat]);
    }
    if (pts.length) {
      const b = pts.reduce((bb, p) => bb.extend(p), new mapboxgl.LngLatBounds(pts[0], pts[0]));
      map.fitBounds(b, { padding: { top: 200, bottom: 90, left: 30, right: 30 }, maxZoom: 16, duration: 0 });
    } else {
      document.getElementById('gmap').insertAdjacentHTML('beforeend', '<p class="empty" style="position:absolute;z-index:2;top:46%;left:0;right:0;text-align:center;padding:0 24px">No map positions for this area yet. Run the geocode script, then restart.</p>');
    }
  }

  const pinOn0 = pinOn;
  pinOn = function () {
    pinOn0();
    if (!map) return;
    const l = S.sel && pl(S.sel);
    if (l && l.lat != null) map.easeTo({ center: [l.lng, l.lat], padding: { top: 190, bottom: Math.round(innerHeight * 0.42) }, duration: 450 });
    else if (!S.sel) map.easeTo({ padding: { top: 0, bottom: 0, left: 0, right: 0 }, duration: 300 });
  };

  // Mapbox moves the pins itself, so switch off the drawn map's pin animation
  document.head.insertAdjacentHTML('beforeend', '<style>.map{min-height:0}.mapboxgl-marker.pin{transition:none;animation:none;z-index:1}.mapboxgl-marker.pin.on{z-index:3}</style>');
})();