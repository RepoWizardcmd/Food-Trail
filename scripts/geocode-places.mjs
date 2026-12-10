// Run:  node scripts/geocode-places.mjs you@example.com        (needs internet, takes a few minutes)
// Reads RAW_PLACES from src/app.js, looks up approximate positions on OpenStreetMap (Nominatim),
// and writes src/coords.json. Positions are road or neighbourhood level, not the exact stall.
// Data: OpenStreetMap contributors (ODbL). Nominatim allows 1 request per second, so this script waits between requests.
import { readFile, writeFile } from 'node:fs/promises';

const contact = process.argv[2] || process.env.CONTACT_EMAIL;
if (!contact) { console.error('Usage: node scripts/geocode-places.mjs your@email.com'); process.exit(1); }
const UA = `PlateTrail/0.1 (student project; ${contact})`;
const DELAY = Number(process.env.GEOCODE_DELAY_MS ?? 1100);
const AREA_CENTER = { malad: [19.186, 72.848], kandivali: [19.205, 72.852], borivali: [19.231, 72.857] };

const src = await readFile('src/app.js', 'utf8');
const m = src.match(/const RAW_PLACES\s*=\s*(\[[\s\S]*?\n\]);/);
if (!m) throw new Error('Could not find "const RAW_PLACES = [ ... ];" in src/app.js');
const raw = JSON.parse(m[1]);

// the hand-written sample places have no locality line, so give them one here
const SAMPLES = [
  { id: 'm1', area: 'malad', locality: 'Marve Road, Malad West' }, { id: 'm2', area: 'malad', locality: 'Orlem, Malad West' },
  { id: 'k2', area: 'kandivali', locality: 'Mahavir Nagar, Kandivali West' }, { id: 'k3', area: 'kandivali', locality: 'Mahavir Nagar, Kandivali West' },
  { id: 'b1', area: 'borivali', locality: 'Borivali Railway Station, Borivali West' },
  { id: 'b2', area: 'borivali', locality: 'Sardar Vallabhbhai Patel Road, Borivali West' },
  { id: 'b3', area: 'borivali', locality: 'Goyal Shopping Arcade, Borivali West' },
];

const sleep = ms => new Promise(r => setTimeout(r, ms));
const cache = new Map();
async function lookup(q) {
  if (cache.has(q)) return cache.get(q);
  const url = 'https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=in&bounded=1&viewbox=72.75,19.30,72.95,19.05&q=' + encodeURIComponent(q);
  const res = await fetch(url, { headers: { 'User-Agent': UA, 'Accept-Language': 'en' } });
  if (DELAY) await sleep(DELAY);
  if (!res.ok) throw new Error('Nominatim HTTP ' + res.status);
  const j = await res.json();
  const r = j[0] ? { lat: +j[0].lat, lng: +j[0].lon } : null;
  cache.set(q, r);
  return r;
}

const hash = s => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return h; };
const jit = (id, k, span) => (((hash(id + k) >>> 0) % 1000) / 1000 - 0.5) * span; // keeps pins from stacking exactly
const NOISE = /^(opp\.?|opposite|near|shop|plot|ground floor|front of|behind|next to|gali no)\b/i;

const out = {}; let road = 0, area = 0, miss = 0;
for (const p of [...raw, ...SAMPLES]) {
  const parts = String(p.locality || '').split(',').map(s => s.trim()).filter(s => s && !NOISE.test(s) && !/^\d/.test(s));
  let hit = null, precision = 'area';
  for (const n of [3, 2]) { // most specific first: last 3 parts, then last 2
    if (hit || parts.length < n) continue;
    hit = await lookup(parts.slice(-n).join(', ') + ', Mumbai'); precision = 'road';
  }
  if (!hit && parts.length) { hit = await lookup(parts[parts.length - 1] + ', Mumbai'); precision = 'area'; }
  if (!hit) { const c = AREA_CENTER[p.area]; if (c) { hit = { lat: c[0], lng: c[1] }; precision = 'area'; } }
  if (!hit) { miss++; console.log('no position for', p.id); continue; }
  const span = precision == 'road' ? 0.0006 : 0.003;
  out[p.id] = { lat: +(hit.lat + jit(p.id, 'a', span)).toFixed(6), lng: +(hit.lng + jit(p.id, 'b', span)).toFixed(6), precision };
  precision == 'road' ? road++ : area++;
  if ((road + area) % 10 == 0) console.log((road + area) + ' places done...');
}
await writeFile('src/coords.json', JSON.stringify(out, null, 1));
console.log(`saved src/coords.json: ${road} road-level, ${area} neighbourhood-level, ${miss} missing`);