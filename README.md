# Plate Trail

A food-first social map for Mumbai street food: dish photo cards with ratings, a friends layer on the map,
emoji reactions, a dish passport, and areas for Malad, Kandivali, Borivali and South & Central Mumbai.
It runs today with sample data and needs no keys.

## Run it in VS Code
1. Install Node.js 22 or newer from nodejs.org.
2. VS Code: File > Open Folder, and pick this folder.
3. Open a terminal (Terminal > New Terminal) and run:
   ```
   npm install
   npm run dev
   ```
4. Open the link it prints (
   
   
). Press F12 and switch to the phone view for the best look.

No-install option: open `standalone.html` (double-click it, or right-click > Open with Live Server).

## Your own food photos
Put JPGs in `public/images/` named `vp.jpg pb.jpg ms.jpg pp.jpg bm.jpg dosa.jpg momo.jpg chaat.jpg`.
The app uses them automatically, otherwise it shows the built-in dish art. Use your own photos, or ones whose licence allows it.
Photos people post in the app always show first.

## What is where
| Path | What it is |
|---|---|
| `index.html`, `src/style.css` | page and all styling |
| `src/app.js` | the whole app with sample data (map, feed, post, friends, reactions, passport) |
| `src/services/` | ready-made Firebase, Mapbox and dish-AI code, not used until you wire it in |
| `functions/index.js` | Cloud Function that sends a photo to the Claude API to name the dish |
| `scripts/` | `fetch-places.mjs` (food places from OpenStreetMap) and `seed-firestore.mjs` |
| `firestore.rules`, `storage.rules`, `firebase.json` | Firebase security rules and deploy config |

## Going live (Firebase + Mapbox + AI)
1. Create a Firebase project. Enable Google sign-in, Firestore and Storage.
2. `npm i firebase mapbox-gl`, then copy `.env.example` to `.env` and fill it in.
   Firebase web config values are public identifiers. Mapbox needs a public `pk.` token restricted to your site URL.
3. Install the Firebase CLI, run `firebase login`, then `firebase use <your-project-id>`.
4. `cd functions && npm install`, then `firebase functions:secrets:set ANTHROPIC_API_KEY`
   (never put this key in `.env` or frontend code), then `firebase deploy --only functions,firestore,storage`.
   Cloud Functions need the Blaze (pay-as-you-go) plan as far as I know. Check current pricing.
5. Swap the sample data in `src/app.js` for the real calls:

| Prototype | Replace with (in `src/services/`) |
|---|---|
| `P` (posts) | `watchPosts(cb)` |
| `PL` (places) | `watchPlaces('mumbai', cb)` |
| `A.share` | `createPost({...})` |
| `A.react` | `react(postId, key)` |
| `A.like` (Helpful) | `toggleHelpful(postId)` |
| `A.add` (add friend) | `addFriend(uid)` and `findPeople(text)` |
| dish guess timer in the `change` handler | `identifyDish(base64)` |
| pins built in `mapView()` | `renderPins(map, places, friendsAt, onSelect)` |
| `localStorage` save and load | delete it |

Mapbox positions markers itself, so add this to `src/style.css`:
```css
.mapboxgl-marker .pin { position: static; transform: none; }
.mapboxgl-marker .pin.on { transform: scale(1.18); }
```
`src/services/wiring-example.js` shows the whole flow end to end.

Versions I tested: firebase 13.4, mapbox-gl 3.36, firebase-functions 7.4, firebase-admin 14.6, @anthropic-ai/sdk 1.18, Vite 8.
Firebase SDK 13 asks for Node 24.12 or newer, so Node 22 prints engine warnings. Node 24 avoids them.

## Real places for Malad, Kandivali and Borivali
Don't copy from Google: Google Maps Platform terms only let you keep IDs like `place_id` long-term and coordinates for a short caching period.
Its names, reviews and photos can't be reused as your own posts, and scraping Google Maps is not allowed as far as I know.
1. `node scripts/fetch-places.mjs` pulls food places for the three areas from OpenStreetMap (free, needs attribution) into `data/places.json`.
2. `npm i firebase-admin`, download `serviceAccount.json` from Firebase console > Project settings > Service accounts, then `node scripts/seed-firestore.mjs`.
3. Places with no posts show as dashed "New" pins. Street carts are often missing from OpenStreetMap, so add famous ones by hand.
4. Don't seed fake reviews. Ask 10 to 15 friends to post the first real ones.

## Building your own AI dataset
Each post saves `aiGuess` next to the confirmed `dishId`, so every post is a labelled photo.
Export these later (say so in your terms) to measure accuracy, improve the prompt and dish list, or fine-tune a model.

## Before real users
- The GPS check in `wiring-example.js` runs in the browser and can be bypassed. Move it into a Cloud Function.
- Turn on Firebase App Check and add a daily per-user limit on `identifyDish` to control AI cost.
- Test the security rules in the Firebase emulator. They are a starting point.
- For many cities, use geohash queries (`geofire-common`) instead of `where('city', '==', ...)`.
