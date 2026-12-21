// Run: node scripts/fetch-places.mjs   (Node 18+)  ->  writes data/places.json
// Source: OpenStreetMap contributors (ODbL). Show "© OpenStreetMap contributors" somewhere in the app.
import { writeFile, mkdir } from 'node:fs/promises';

// [south, west, north, east]. Rough boxes. Check and adjust them at https://overpass-turbo.eu
const AREAS = {
  malad:     [19.170, 72.825, 19.197, 72.875],
  kandivali: [19.197, 72.825, 19.220, 72.875],
  borivali:  [19.220, 72.830, 19.255, 72.875],
};
const ENDPOINT = 'https://overpass-api.de/api/interpreter';

const query = ([s, w, n, e]) => `[out:json][timeout:60];
(
  nwr["amenity"~"^(fast_food|restaurant|cafe|food_court|ice_cream)$"]["name"](${s},${w},${n},${e});
  nwr["shop"~"^(bakery|sweets|confectionery)$"]["name"](${s},${w},${n},${e});
);
out center tags;`;

const sleep = ms => new Promise(r => setTimeout(r, ms));
const out = [];

for (const [area, box] of Object.entries(AREAS)) {
  const res = await fetch(ENDPOINT, { method: 'POST', body: new URLSearchParams({ data: query(box) }) });
  if (!res.ok) throw new Error(`${area}: HTTP ${res.status}`);
  const payload = await res.json();
  if (payload.error) throw new Error(`${area}: Overpass API error: ${payload.error}`);
  if (!Array.isArray(payload.elements)) {
    throw new Error(`${area}: Overpass response did not contain an elements array.`);
  }
  const { elements } = payload;
  for (const el of elements) {
    const t = el.tags, lat = el.lat ?? el.center?.lat, lng = el.lon ?? el.center?.lon;
    if (!t?.name || lat == null) continue;
    out.push({
      id: `osm-${el.type[0]}${el.id}`, name: t.name, area, city: 'mumbai', lat, lng,
      kind: t.amenity || t.shop, cuisine: t.cuisine || null,
      vegetarian: t['diet:vegetarian'] === 'only' ? true : null,
      source: 'OpenStreetMap contributors (ODbL)',
    });
  }
  console.log(area, elements.length, 'results');
  await sleep(5000); // be polite to the free server
}

await mkdir('data', { recursive: true });
await writeFile('data/places.json', JSON.stringify(out, null, 2));
console.log('saved', out.length, 'places to data/places.json');
