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
| `DATABASE.md` | Firestore schema and access-control notes |
| `scripts/` | OSM place-data extraction and Firestore import utilities |
| `firestore.rules`, `storage.rules`, `firebase.json` | Firebase security rules and deploy config |

## Going live (Firebase + Mapbox + AI)
1. Create or select a Firebase project, then add a Web app in Project settings.
2. Copy `.env.example` to `.env` and fill in the Firebase Web app values and Mapbox token.
   Firebase web config values are public identifiers. Restrict the Mapbox `pk.` token to your site URL.
3. In Firebase Console, enable Google as a sign-in provider and create the Firestore database.
   Choose its location carefully; it cannot be changed later.
4. Before enabling Cloud Storage, confirm the project's billing plan with the project owner.
   If a paid plan is required, get approval and set a budget alert before upgrading.
   `VITE_FIREBASE_STORAGE_BUCKET` can stay blank until Storage is enabled; photo uploads remain unavailable.
5. Run `npm install`, then `npx firebase login` and `npx firebase use <your-project-id>`.
6. `cd functions && npm install`, then `npx firebase functions:secrets:set ANTHROPIC_API_KEY`
   (never put this key in `.env` or frontend code), then `npx firebase deploy --only functions,firestore,storage`.
   Cloud Functions need the Blaze (pay-as-you-go) plan as far as I know. Check current pricing.
7. Swap the sample data in `src/app.js` for the real calls:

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

### Firebase setup completed for `food-trail-35f3c`

The live database setup for the `food-trail-35f3c` Firebase project has been completed:

- Google sign-in is enabled.
- Firestore is created in `asia-south1`.
- Firestore security rules are deployed.
- 136 OSM place candidates were imported and then approved after current OSM name and
  coordinate checks.
- An admin custom claim was created and verified.
- A live two-account test verified place approval, profile creation, friend-request acceptance,
  review creation, and read access.
- Temporary acceptance-test records were removed after the test.

The rating trigger in `functions/index.js` has not been deployed because Cloud Functions
require the paid Blaze plan. The project has not been upgraded because the owner cannot pay.
The 58 flagged candidates in `data/places-review.csv` were checked against current OSM
records. Their names and coordinates matched, and duplicate warnings were not merged
automatically. All 136 places are approved; no OSM record was removed or merged.

Versions I tested: firebase 13.4, mapbox-gl 3.36, firebase-functions 7.4, firebase-admin 14.6, @anthropic-ai/sdk 1.18, Vite 8.
Firebase SDK 13 asks for Node 24.12 or newer, so Node 22 prints engine warnings. Node 24 avoids them.

## Real places for Malad, Kandivali and Borivali
Don't copy from Google: Google Maps Platform terms only let you keep IDs like `place_id` long-term and coordinates for a short caching period.
Its names, reviews and photos can't be reused as your own posts, and scraping Google Maps is not allowed as far as I know.
1. Download the Western Zone `.osm.pbf` extract from [Geofabrik](https://download.geofabrik.de/asia/india/western-zone.html); this is an OpenStreetMap data download, not an Overpass query.
2. Create a temporary Python environment and install the data-only dependency:
   ```powershell
   py -3.12 -m venv "$env:TEMP\food-trail-osm-venv"
   & "$env:TEMP\food-trail-osm-venv\Scripts\python.exe" -m pip install -r requirements-osm.txt
   & "$env:TEMP\food-trail-osm-venv\Scripts\python.exe" scripts\filter-geofabrik-extract.py path\to\western-zone-latest.osm.pbf
   ```
   The script filters named food places in the three target boxes into `data/places.json`.
3. Run `node scripts/review-place-dataset.mjs` to validate the dataset shape and create `data/places-review.csv` with possible duplicate matches. Run `npm test` to check the import mapping without Firebase credentials.
4. OSM listings may be stale, and the boxes are approximate. Review names, locations, and flagged matches before approving places; nearby businesses are not automatically treated as duplicates. Include “© OpenStreetMap contributors” attribution.
5. Only after project access and credentials are secure, install `firebase-admin`, download `serviceAccount.json` from Firebase Console > Project settings > Service accounts, then run `node scripts/seed-firestore.mjs`.
6. Places with no posts show as dashed "New" pins. Street carts may be missing from OpenStreetMap; add them only after verification. Never seed fake reviews.

## Building your own AI dataset
Each post saves `aiGuess` next to the confirmed `dishId`, so every post is a labelled photo.
Export these later (say so in your terms) to measure accuracy, improve the prompt and dish list, or fine-tune a model.

## Before real users
- The GPS check in `wiring-example.js` runs in the browser and can be bypassed. Move it into a Cloud Function.
- Turn on Firebase App Check and add a daily per-user limit on `identifyDish` to control AI cost.
- Run `npm run test:rules` to test Firestore security rules against the local emulator (demo project only; no cloud project is used).
- For many cities, use geohash queries (`geofire-common`) instead of `where('city', '==', ...)`.
