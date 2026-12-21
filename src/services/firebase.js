import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import {
  getFirestore, collection, doc, addDoc, setDoc, updateDoc, deleteDoc, getDoc, getDocs,
  query, where, documentId, orderBy, limit, onSnapshot, serverTimestamp, runTransaction,
} from 'firebase/firestore';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { findLikelyDuplicatePlaces } from './place-duplicates.js';
import { validatePostPhoto } from './post-photo.js';

const e = import.meta.env;
const storageBucket = e.VITE_FIREBASE_STORAGE_BUCKET?.trim();
const config = {
  apiKey: e.VITE_FIREBASE_API_KEY,
  authDomain: e.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: e.VITE_FIREBASE_PROJECT_ID,
  appId: e.VITE_FIREBASE_APP_ID,
  ...(storageBucket ? { storageBucket } : {}),
};
const missing = [
  'VITE_FIREBASE_API_KEY',
  'VITE_FIREBASE_AUTH_DOMAIN',
  'VITE_FIREBASE_PROJECT_ID',
  'VITE_FIREBASE_APP_ID',
].filter(key => !e[key]?.trim());

if (missing.length) {
  throw new Error(`Missing Firebase configuration: ${missing.join(', ')}. Copy .env.example to .env and fill in your Firebase web app settings.`);
}

export const app = initializeApp(config);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = storageBucket ? getStorage(app) : null;

const currentUid = () => {
  if (!auth.currentUser) throw new Error('Sign in before using Food Trail data.');
  return auth.currentUser.uid;
};

/* ---------- Auth and public profiles ---------- */
export const watchUser = cb => onAuthStateChanged(auth, cb);
export const signIn = () => signInWithPopup(auth, new GoogleAuthProvider());
export const logOut = () => signOut(auth);

export async function createProfile({ username, area = '' }) {
  const user = auth.currentUser;
  if (!user) throw new Error('Sign in before creating a profile.');
  if (!user.displayName) throw new Error('A Google profile name is required.');

  const normalized = username.trim().toLowerCase();
  if (!/^[a-z0-9_]{3,20}$/.test(normalized)) {
    throw new Error('Username must be 3–20 characters using lowercase letters, numbers, or underscores.');
  }

  const profileRef = doc(db, 'users', user.uid);
  const usernameRef = doc(db, 'usernames', normalized);
  return runTransaction(db, async tx => {
    const profile = await tx.get(profileRef);
    if (profile.exists()) return profile.data();

    const reserved = await tx.get(usernameRef);
    if (reserved.exists()) throw new Error('That username is already taken.');

    const createdAt = serverTimestamp();
    const data = {
      name: user.displayName,
      username: normalized,
      photoUrl: user.photoURL || '',
      area,
      createdAt,
    };
    tx.set(usernameRef, { uid: user.uid, createdAt });
    tx.set(profileRef, data);
    return data;
  });
}

/* ---------- Friends ---------- */
export async function findPeople(text) {
  const uid = currentUid();
  const prefix = text.trim().toLowerCase();
  if (!prefix) throw new Error('Enter a username to search.');

  const matches = await getDocs(query(
    collection(db, 'usernames'),
    where(documentId(), '>=', prefix),
    where(documentId(), '<=', prefix + '\uf8ff'),
    limit(10),
  ));
  const profiles = await Promise.all(matches.docs.map(async match => {
    const profile = await getDoc(doc(db, 'users', match.data().uid));
    return profile.exists() && profile.id !== uid ? { uid: profile.id, ...profile.data() } : null;
  }));
  return profiles.filter(Boolean);
}

export async function sendFriendRequest(friendUid) {
  const uid = currentUid();
  if (!friendUid || friendUid === uid) throw new Error('You can’t send a friend request to yourself.');

  const requestRef = doc(db, 'friendRequests', `${uid}_${friendUid}`);
  const reverseRef = doc(db, 'friendRequests', `${friendUid}_${uid}`);
  const friendProfileRef = doc(db, 'users', friendUid);
  await runTransaction(db, async tx => {
    const [friend, request, reverse] = await Promise.all([
      tx.get(friendProfileRef),
      tx.get(requestRef),
      tx.get(reverseRef),
    ]);
    if (!friend.exists()) throw new Error('That user profile was not found.');
    if (request.exists() || reverse.exists()) throw new Error('A request or friendship already exists.');
    tx.set(requestRef, {
      from: uid,
      to: friendUid,
      status: 'pending',
      createdAt: serverTimestamp(),
    });
  });
}

export async function respondToFriendRequest(fromUid, accept) {
  const toUid = currentUid();
  const requestRef = doc(db, 'friendRequests', `${fromUid}_${toUid}`);
  await runTransaction(db, async tx => {
    const request = await tx.get(requestRef);
    if (!request.exists() || request.data().status !== 'pending') {
      throw new Error('This friend request is no longer pending.');
    }

    tx.update(requestRef, { status: accept ? 'accepted' : 'rejected' });
    if (accept) {
      const since = serverTimestamp();
      tx.set(doc(db, 'users', fromUid, 'friends', toUid), { since });
      tx.set(doc(db, 'users', toUid, 'friends', fromUid), { since });
    }
  });
}

export async function removeFriend(friendUid) {
  const uid = currentUid();
  if (friendUid === uid) throw new Error('You can’t remove yourself as a friend.');

  const friendshipRefs = [
    doc(db, 'users', uid, 'friends', friendUid),
    doc(db, 'users', friendUid, 'friends', uid),
  ];
  const requestRefs = [
    doc(db, 'friendRequests', `${uid}_${friendUid}`),
    doc(db, 'friendRequests', `${friendUid}_${uid}`),
  ];

  await runTransaction(db, async tx => {
    const snapshots = await Promise.all([...friendshipRefs, ...requestRefs].map(ref => tx.get(ref)));
    snapshots.forEach((snapshot, index) => {
      if (snapshot.exists()) tx.delete(index < 2 ? friendshipRefs[index] : requestRefs[index - 2]);
    });
  });
}

export const addFriend = sendFriendRequest;

export async function getFriendIds() {
  const uid = currentUid();
  const friends = await getDocs(collection(db, 'users', uid, 'friends'));
  return friends.docs.map(friend => friend.id);
}

/* ---------- Places and reviews ---------- */
const list = snapshot => snapshot.docs.map(item => ({ id: item.id, ...item.data() }));

export const watchPlaces = (city, cb) =>
  onSnapshot(query(collection(db, 'places'), where('city', '==', city)), snapshot => cb(list(snapshot)));

export const watchPendingPlaces = cb =>
  onSnapshot(query(collection(db, 'places'), where('status', '==', 'pending')), snapshot => cb(list(snapshot)));

export const watchPosts = cb =>
  onSnapshot(query(collection(db, 'posts'), orderBy('createdAt', 'desc'), limit(100)), snapshot => cb(list(snapshot)));

export async function findDuplicatePlaces(place) {
  currentUid();
  const city = place.city || 'mumbai';
  const existing = await getDocs(query(collection(db, 'places'), where('city', '==', city)));
  const candidates = existing.docs
    .map(item => ({ ...item.data(), id: item.id }))
    .filter(item => item.status !== 'rejected');
  return findLikelyDuplicatePlaces(place, candidates);
}

export async function createPlace({ name, area, city = 'mumbai', address = '', lat, lng, dishes = [], priceRange = '' }) {
  const uid = currentUid();
  const place = await addDoc(collection(db, 'places'), {
    name, area, city, address, lat, lng, dishes, priceRange,
    addedBy: uid,
    status: 'pending',
    ratingSum: 0,
    avgStars: 0,
    reviewCount: 0,
    createdAt: serverTimestamp(),
  });
  return place.id;
}

export async function approvePlace(placeId) {
  currentUid();
  await updateDoc(doc(db, 'places', placeId), { status: 'approved' });
}

export async function rejectPlace(placeId) {
  currentUid();
  await updateDoc(doc(db, 'places', placeId), { status: 'rejected' });
}

export async function createPost({ blob, dishId, placeId, stars, price, tip = '' }) {
  const uid = currentUid();
  if (!storage) {
    throw new Error('Firebase Storage is not configured. Set VITE_FIREBASE_STORAGE_BUCKET after enabling Storage.');
  }
  validatePostPhoto(blob);

  const place = await getDoc(doc(db, 'places', placeId));
  if (!place.exists() || place.data().status !== 'approved') {
    throw new Error('Reviews can only be posted for approved places.');
  }

  const postRef = doc(collection(db, 'posts'));
  const photoRef = ref(storage, `posts/${uid}/${postRef.id}.jpg`);
  await uploadBytes(photoRef, blob, { contentType: 'image/jpeg' });
  const photoUrl = await getDownloadURL(photoRef);
  await setDoc(postRef, {
    userId: uid,
    placeId,
    dish: dishId,
    photoUrl,
    stars,
    review: tip,
    price,
    createdAt: serverTimestamp(),
  });
  return postRef.id;
}

export const updatePost = (postId, changes) =>
  updateDoc(doc(db, 'posts', postId), changes);

export const deletePost = postId =>
  deleteDoc(doc(db, 'posts', postId));

export async function react(postId, type) {
  const uid = currentUid();
  const reactionRef = doc(db, 'posts', postId, 'reactions', uid);
  await runTransaction(db, async tx => {
    const existing = await tx.get(reactionRef);
    if (existing.exists() && existing.data().type === type) {
      tx.delete(reactionRef);
    } else if (existing.exists()) {
      tx.update(reactionRef, { type });
    } else {
      tx.set(reactionRef, { type, createdAt: serverTimestamp() });
    }
  });
}

export async function toggleHelpful(postId) {
  const uid = currentUid();
  const helpfulRef = doc(db, 'posts', postId, 'helpful', uid);
  await runTransaction(db, async tx => {
    const existing = await tx.get(helpfulRef);
    if (existing.exists()) tx.delete(helpfulRef);
    else tx.set(helpfulRef, { createdAt: serverTimestamp() });
  });
}
