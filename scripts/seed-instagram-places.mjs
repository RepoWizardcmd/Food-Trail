// Dry run (no keys needed):  node scripts/seed-instagram-places.mjs
// Real write (needs serviceAccount.json): node scripts/seed-instagram-places.mjs --write
// Imports the Instagram-sourced places from src/app.js (RAW_PLACES) with positions from src/coords.json
// into Firestore as PENDING places. Same-name places already in the database are skipped.
import { readFile } from 'node:fs/promises';
import { mapPlaceForImport } from './place-import-mapping.js';
import { findLikelyDuplicatePlaces } from '../src/services/place-duplicates.js';

const write = process.argv.includes('--write');
const src = await readFile('src/app.js', 'utf8');
const raw = JSON.parse(src.match(/const RAW_PLACES\s*=\s*(\[[\s\S]*?\n\]);/)[1]);
const coords = JSON.parse(await readFile('src/coords.json', 'utf8'));

const places = raw
  .filter(p => /instagram\.com/.test(p.sourceUrl || '') && coords[p.id])
  .map(p => ({
    id: 'ig-' + p.id, name: p.name, area: p.area, address: p.locality, dishes: p.knownFor,
    kind: p.type, lat: coords[p.id].lat, lng: coords[p.id].lng,
    source: 'Instagram food guides (unverified)', sourceUrl: p.sourceUrl, coordPrecision: coords[p.id].precision,
  }));

const count = f => places.filter(f).length;
console.log(`${places.length} Instagram places with positions (of ${raw.length} in app.js)`);
for (const a of ['malad', 'kandivali', 'borivali']) console.log(`  ${a}: ${count(p => p.area === a)}`);
console.log(`  road-level positions: ${count(p => p.coordPrecision === 'road')}, neighbourhood-level: ${count(p => p.coordPrecision === 'area')}`);
if (!write) { console.log('Dry run only. Add --write to save them to Firestore.'); process.exit(); }

const { initializeApp, cert } = await import('firebase-admin/app');
const { FieldValue, getFirestore } = await import('firebase-admin/firestore');
initializeApp({ credential: cert(JSON.parse(await readFile('serviceAccount.json', 'utf8'))) });
const db = getFirestore();
const existing = (await db.collection('places').get()).docs.map(d => ({ id: d.id, ...d.data() }));

let saved = 0, skipped = 0;
const todo = [];
for (const p of places) {
  const dup = findLikelyDuplicatePlaces(p, existing).find(d => d.reasons.includes('same-name-area') && d.id !== p.id);
  if (dup) { skipped++; console.log('skip (already in database):', p.name, '=', dup.id); } else todo.push(p);
}
for (let i = 0; i < todo.length; i += 400) {
  const batch = db.batch(), chunk = todo.slice(i, i + 400);
  const current = await Promise.all(chunk.map(p => db.doc(`places/${p.id}`).get()));
  chunk.forEach((p, j) => {
    const cur = current[j].data() || {};
    const mapped = mapPlaceForImport(p, cur, () => FieldValue.serverTimestamp());
    batch.set(db.doc(`places/${p.id}`), {
      ...mapped, addedBy: cur.addedBy || 'instagram-import', sourceUrl: p.sourceUrl, coordPrecision: p.coordPrecision,
    }, { merge: true });
  });
  await batch.commit(); saved += chunk.length;
}
console.log(`saved ${saved} as pending, skipped ${skipped} duplicates`);