// Run: node scripts/seed-firestore.mjs
// Needs: npm i firebase-admin, and serviceAccount.json from Firebase console > Project settings > Service accounts.
// Never commit serviceAccount.json.
import { readFile } from 'node:fs/promises';
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

initializeApp({ credential: cert(JSON.parse(await readFile('serviceAccount.json', 'utf8'))) });
const db = getFirestore();
const places = JSON.parse(await readFile('data/places.json', 'utf8'));

for (let i = 0; i < places.length; i += 400) {
  const batch = db.batch();
  for (const p of places.slice(i, i + 400)) {
    // no rating counters here, so re-running never resets real ratings
    batch.set(db.doc(`places/${p.id}`), p, { merge: true });
  }
  await batch.commit();
}
console.log('seeded', places.length, 'places');
