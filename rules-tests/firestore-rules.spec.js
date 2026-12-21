import { after, before, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
} from '@firebase/rules-unit-testing';
import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';

const projectId = 'demo-food-trail';
const now = Timestamp.fromDate(new Date('2026-12-13T00:00:00.000Z'));
let testEnv;

const placeData = (addedBy, status = 'pending') => ({
  name: 'Test Food Place',
  area: 'Malad',
  city: 'mumbai',
  address: '',
  lat: 19.18,
  lng: 72.85,
  dishes: ['Vada Pav'],
  priceRange: '',
  addedBy,
  status,
  ratingSum: 0,
  avgStars: 0,
  reviewCount: 0,
  createdAt: now,
});

const reviewData = (userId, placeId) => ({
  userId,
  placeId,
  dish: 'Vada Pav',
  photoUrl: 'https://example.com/review.jpg',
  stars: 4,
  review: 'Fresh and tasty.',
  price: 30,
  createdAt: now,
});

async function seedPlace(id, status) {
  await testEnv.withSecurityRulesDisabled(async context => {
    await setDoc(doc(context.firestore(), 'places', id), placeData('seed', status));
  });
}

before(async () => {
  testEnv = await initializeTestEnvironment({
    projectId,
    firestore: {
      rules: await readFile(new URL('../firestore.rules', import.meta.url), 'utf8'),
    },
  });
});

beforeEach(async () => {
  await testEnv.clearFirestore();
});

after(async () => {
  await testEnv.cleanup();
});

test('users can create only their own pending places with empty rating aggregates', async () => {
  const db = testEnv.authenticatedContext('alice').firestore();
  await assertSucceeds(setDoc(doc(db, 'places/alice-place'), placeData('alice')));
  await assertFails(setDoc(doc(db, 'places/other-place'), placeData('bob')));
  await assertFails(setDoc(doc(db, 'places/approved-place'), placeData('alice', 'approved')));
  await assertFails(setDoc(doc(db, 'places/rated-place'), {
    ...placeData('alice'),
    ratingSum: 4,
  }));
  await assertFails(updateDoc(doc(db, 'places/alice-place'), { reviewCount: 5 }));
});

test('only admins can approve pending places and cannot edit rating aggregates', async () => {
  await seedPlace('pending-place', 'pending');
  const userDb = testEnv.authenticatedContext('alice').firestore();
  const adminDb = testEnv.authenticatedContext('admin', { admin: true }).firestore();

  await assertFails(updateDoc(doc(userDb, 'places/pending-place'), { status: 'approved' }));
  await assertSucceeds(updateDoc(doc(adminDb, 'places/pending-place'), { status: 'approved' }));
  await assertFails(updateDoc(doc(adminDb, 'places/pending-place'), { avgStars: 5 }));
});

test('reviews require the signed-in author and an approved place', async () => {
  await seedPlace('approved-place', 'approved');
  await seedPlace('pending-place', 'pending');
  const aliceDb = testEnv.authenticatedContext('alice').firestore();
  const bobDb = testEnv.authenticatedContext('bob').firestore();

  await assertSucceeds(setDoc(doc(aliceDb, 'posts/alice-review'), reviewData('alice', 'approved-place')));
  await assertFails(setDoc(doc(bobDb, 'posts/forged-review'), reviewData('alice', 'approved-place')));
  await assertFails(setDoc(doc(aliceDb, 'posts/pending-review'), reviewData('alice', 'pending-place')));
  await assertFails(updateDoc(doc(bobDb, 'posts/alice-review'), { stars: 1 }));
  await assertSucceeds(deleteDoc(doc(aliceDb, 'posts/alice-review')));
});

test('profile creation and username reservation must be atomic and owned', async () => {
  const aliceDb = testEnv.authenticatedContext('alice').firestore();
  const profile = {
    name: 'Alice',
    username: 'alice',
    photoUrl: '',
    area: 'Malad',
    createdAt: now,
  };
  await assertFails(setDoc(doc(aliceDb, 'users/alice'), profile));

  const batch = writeBatch(aliceDb);
  batch.set(doc(aliceDb, 'usernames/alice'), { uid: 'alice', createdAt: now });
  batch.set(doc(aliceDb, 'users/alice'), profile);
  await assertSucceeds(batch.commit());

  const bobDb = testEnv.authenticatedContext('bob').firestore();
  await assertFails(setDoc(doc(bobDb, 'usernames/alice'), { uid: 'bob', createdAt: now }));
});

test('accepted friend requests allow reciprocal friend records, but requests stay private', async () => {
  await testEnv.withSecurityRulesDisabled(async context => {
    const db = context.firestore();
    await setDoc(doc(db, 'users/alice'), { name: 'Alice' });
    await setDoc(doc(db, 'users/bob'), { name: 'Bob' });
  });
  const aliceDb = testEnv.authenticatedContext('alice').firestore();
  const bobDb = testEnv.authenticatedContext('bob').firestore();
  const strangerDb = testEnv.authenticatedContext('mallory').firestore();
  const request = doc(aliceDb, 'friendRequests/alice_bob');

  await assertSucceeds(setDoc(request, {
    from: 'alice',
    to: 'bob',
    status: 'pending',
    createdAt: now,
  }));
  await assertFails(getDoc(doc(strangerDb, 'friendRequests/alice_bob')));
  await assertSucceeds(updateDoc(doc(bobDb, 'friendRequests/alice_bob'), { status: 'accepted' }));

  const batch = writeBatch(aliceDb);
  batch.set(doc(collection(aliceDb, 'users/alice/friends'), 'bob'), { since: now });
  batch.set(doc(collection(aliceDb, 'users/bob/friends'), 'alice'), { since: now });
  await assertSucceeds(batch.commit());
});

test('reactions are constrained to the signed-in user and valid types', async () => {
  await seedPlace('approved-place', 'approved');
  await testEnv.withSecurityRulesDisabled(async context => {
    await setDoc(doc(context.firestore(), 'posts/review'), reviewData('alice', 'approved-place'));
  });
  const bobDb = testEnv.authenticatedContext('bob').firestore();

  await assertSucceeds(setDoc(doc(bobDb, 'posts/review/reactions/bob'), {
    type: 'yum',
    createdAt: now,
  }));
  await assertFails(setDoc(doc(bobDb, 'posts/review/reactions/mallory'), {
    type: 'yum',
    createdAt: now,
  }));
  await assertFails(setDoc(doc(bobDb, 'posts/review/reactions/bob'), {
    type: 'invalid',
    createdAt: now,
  }));
});
