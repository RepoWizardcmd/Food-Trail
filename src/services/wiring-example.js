import { watchUser, signIn, watchPlaces, watchPosts, getFriendIds, createPost } from './firebase.js';
import { initMap, renderPins, here, distanceM } from './map.js';
import { shrink, identifyDish } from './identify.js';

let places = [], posts = [], friends = new Set();
const map = initMap('map');

document.querySelector('#login').onclick = signIn; // a "Continue with Google" button

watchUser(async user => {
  if (!user) return; // show the login button
  friends = new Set(await getFriendIds());
  watchPlaces('mumbai', p => { places = p; draw(); });
  watchPosts(p => { posts = p; draw(); });
});

function draw() {
  const friendsAt = {};
  for (const p of posts) if (friends.has(p.uid)) (friendsAt[p.placeId] ||= []).push(p.userName[0]);
  renderPins(map, places, friendsAt, id => openSheet(id));
}
function openSheet(placeId) { /* reuse the prototype's sheet() renderer with posts.filter(p => p.placeId === placeId) */ }

/* Post flow */
export async function onPhotoPicked(file) {
  const { blob, base64 } = await shrink(file);
  const guess = await identifyDish(base64); // prefill the dish field, let the user edit it
  return { blob, guess };
}
export async function onShare(form) { // form = { blob, dishId, placeId, stars, price, wait, tip }
  const pos = await here();
  const place = places.find(p => p.id === form.placeId);
  if (distanceM(pos, place) > 200) throw new Error('Go to the stall to post here');
  await createPost(form);
}
