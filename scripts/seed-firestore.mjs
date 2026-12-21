// Run: node scripts/seed-firestore.mjs
// Needs: npm i firebase-admin, and serviceAccount.json from Firebase console > Project settings > Service accounts.
// Never commit serviceAccount.json.
import { readFile } from 'node:fs/promises';
import { initializeApp, cert } from 'firebase-admin/app';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';
import { mapPlaceForImport } from './place-import-mapping.js';

initializeApp({ credential: cert(JSON.parse(await readFile('serviceAccount.json', 'utf8'))) });
const db = getFirestore();
const places = JSON.parse(await readFile('data/places.json', 'utf8'));

for (let i = 0; i < places.length; i += 400) {
  const batch = db.batch();
  const chunk = places.slice(i, i + 400);
  const existing = await Promise.all(chunk.map(p => db.doc(`places/${p.id}`).get()));
  for (let j = 0; j < chunk.length; j++) {
    const p = chunk[j], current = existing[j].data() || {};
    const mapped = mapPlaceForImport(p, current, () => FieldValue.serverTimestamp());
    batch.set(db.doc(`places/${p.id}`), mapped, { merge: true });
  }
  await batch.commit();
}
console.log('seeded', places.length, 'places');
