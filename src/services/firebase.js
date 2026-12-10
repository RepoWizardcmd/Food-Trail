import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import { getFirestore, collection, doc, addDoc, setDoc, deleteDoc, getDocs, query, where, orderBy, limit, onSnapshot, serverTimestamp, increment, runTransaction } from 'firebase/firestore';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';

const e = import.meta.env;
export const app = initializeApp({
  apiKey: e.VITE_FIREBASE_API_KEY,
  authDomain: e.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: e.VITE_FIREBASE_PROJECT_ID,
  storageBucket: e.VITE_FIREBASE_STORAGE_BUCKET,
  appId: e.VITE_FIREBASE_APP_ID,
});
export const auth = getAuth(app);
export const db = getFirestore(app);
const storage = getStorage(app);

/* ---------- Auth ---------- */
export const watchUser = cb => onAuthStateChanged(auth, async u => {
  if (u) await setDoc(doc(db, 'users', u.uid), { name: u.displayName, nameLower: (u.displayName || '').toLowerCase() }, { merge: true });
  cb(u);
});
export const signIn = () => signInWithPopup(auth, new GoogleAuthProvider()); // call from a button click
export const logOut = () => signOut(auth);

/* ---------- Friends ---------- */
const fid = friendUid => `${auth.currentUser.uid}_${friendUid}`;
export const addFriend = friendUid => setDoc(doc(db, 'follows', fid(friendUid)), { follower: auth.currentUser.uid, following: friendUid, createdAt: serverTimestamp() });
export const removeFriend = friendUid => deleteDoc(doc(db, 'follows', fid(friendUid)));
export async function getFriendIds() {
  const s = await getDocs(query(collection(db, 'follows'), where('follower', '==', auth.currentUser.uid)));
  return s.docs.map(d => d.data().following);
}
export async function findPeople(text) { // "People you may know" / search by name
  const q = text.toLowerCase();
  const s = await getDocs(query(collection(db, 'users'), where('nameLower', '>=', q), where('nameLower', '<=', q + '\uf8ff'), limit(10)));
  return s.docs.map(d => ({ uid: d.id, ...d.data() })).filter(u => u.uid !== auth.currentUser.uid);
}

/* ---------- Places & posts ---------- */
const list = s => s.docs.map(d => ({ id: d.id, ...d.data() }));
export const watchPlaces = (city, cb) => onSnapshot(query(collection(db, 'places'), where('city', '==', city)), s => cb(list(s)));
export const watchPosts = cb => onSnapshot(query(collection(db, 'posts'), orderBy('createdAt', 'desc'), limit(100)), s => cb(list(s)));

export async function createPost({ blob, dishId, placeId, stars, price, wait, tip, aiGuess }) {
  const u = auth.currentUser;
  const photoRef = ref(storage, `posts/${u.uid}/${Date.now()}.jpg`);
  await uploadBytes(photoRef, blob, { contentType: 'image/jpeg' });
  const photoUrl = await getDownloadURL(photoRef);
  await addDoc(collection(db, 'posts'), {
    uid: u.uid, userName: u.displayName, placeId, dishId, aiGuess: aiGuess ?? null, photoUrl, stars, price, wait, tip,
    helpful: 0, reactions: { yum: 0, fire: 0, wow: 0 }, createdAt: serverTimestamp(),
  });
  await setDoc(doc(db, 'places', placeId), { ratingSum: increment(stars), ratingCount: increment(1), priceSum: increment(price) }, { merge: true });
}

/* ---------- Reactions & Helpful (one per user, counts kept on the post) ---------- */
export const react = (postId, key) => runTransaction(db, async tx => {
  const pRef = doc(db, 'posts', postId), rRef = doc(pRef, 'reactions', auth.currentUser.uid);
  const old = (await tx.get(rRef)).data()?.key, upd = {};
  if (old) upd[`reactions.${old}`] = increment(-1);
  if (old === key) tx.delete(rRef);
  else { upd[`reactions.${key}`] = increment(1); tx.set(rRef, { key }); }
  tx.update(pRef, upd);
});

export const toggleHelpful = postId => runTransaction(db, async tx => {
  const pRef = doc(db, 'posts', postId), hRef = doc(pRef, 'helpful', auth.currentUser.uid);
  const had = (await tx.get(hRef)).exists();
  if (had) tx.delete(hRef); else tx.set(hRef, { at: serverTimestamp() });
  tx.update(pRef, { helpful: increment(had ? -1 : 1) });
});
