# Database

The app uses Firebase Authentication for identity, Cloud Firestore for app data, and Cloud Storage for post photos. The prototype UI is not connected to this schema yet.

## Firestore collections

| Path | Fields | Purpose |
|---|---|---|
| `users/{uid}` | `name`, `username`, `photoUrl`, `area`, `createdAt` | Public profile fields only; never store email or phone here |
| `usernames/{username}` | `uid`, `createdAt` | Reserve a lowercase username uniquely |
| `places/{placeId}` | `name`, `area`, `city`, `address`, `lat`, `lng`, `dishes`, `priceRange`, `addedBy`, `status`, `ratingSum`, `avgStars`, `reviewCount`, `createdAt` | Food places; user-submitted places start as `pending` |
| `posts/{postId}` | `userId`, `placeId`, `dish`, `photoUrl`, `stars`, `review`, `price`, `createdAt` | Reviews for approved places |
| `posts/{postId}/reactions/{uid}` | `type`, `createdAt` | One reaction per user per post |
| `posts/{postId}/helpful/{uid}` | `createdAt` | One helpful vote per user per post |
| `friendRequests/{fromUid_toUid}` | `from`, `to`, `status`, `createdAt` | Private request; status is `pending`, `accepted`, or `rejected` |
| `users/{uid}/friends/{friendUid}` | `since` | Accepted friendship |
| `processedReviewEvents/{eventHash}` | `postId`, `processedAt` | Server-only idempotency marker for rating updates |

`ratingSum`, `avgStars`, and `reviewCount` are server-maintained fields. The review trigger updates them transactionally and records processed event IDs so duplicate deliveries cannot double-count. Client writes to these fields are denied.

## Access rules

- Signed-in users can read profiles, places, posts, usernames, and reactions. Profile documents have an allowlist that excludes email and phone fields.
- Users can create their own profile and reserve a username only when both documents are written together. Usernames cannot be overwritten by another user.
- Signed-in users can submit places, but only with `pending` status. Only a user with the Firebase Auth custom claim `admin: true` can approve or reject one.
- Call `findDuplicatePlaces()` before `createPlace()` to warn about the same normalized name in the same area or any existing place within 50 m. The warning is advisory; creating the place remains allowed.
- Admins can watch pending places and call `approvePlace()` or `rejectPlace()`; Firestore rules enforce the admin claim.
- Reviews can be created only by their author and only for an approved place. Authors can edit or delete their own review; place rating aggregates are not client-writable.
- Only the sender and recipient can read or respond to a friend request. Friend records can only be created after an accepted request and can only be read or removed by either participant.
- Storage rules are maintained separately in `storage.rules`; photo uploads should remain unavailable until Storage has been enabled and approved.
- Post photos are JPEGs under 1 MB to match the Storage upload rule. The image helper reduces quality and dimensions as needed, and `createPost()` checks the limit before uploading.

## Setup notes

- Install the project dependencies and Java 11 or newer, then run `npm run test:rules` to exercise Firestore rules locally with the `demo-food-trail` emulator project. This command does not connect to a real Firebase project.
- Deploy the Firestore rules with `npx firebase deploy --only firestore:rules` after reviewing them.
- Admin approval requires assigning the `admin: true` custom claim from a trusted Admin SDK environment. Never set admin claims from browser code.
- After project credentials are secured and `firebase-admin` is installed in the root project, grant/revoke an admin with `node scripts/set-admin.mjs grant <uid>` or `node scripts/set-admin.mjs revoke <uid>`. The target user must refresh their ID token or sign in again to receive updated claims.
- The OSM import uses stable IDs and the Admin SDK; review and verify imported places before marking them approved.
- `npm test` includes offline tests for the importer mapping: new imports remain pending with zero reviews, and existing place approval, creation time, and rating aggregates are preserved.
- Before enabling `updatePlaceRatings` on a populated database, ensure existing places have consistent `ratingSum`, `avgStars`, and `reviewCount` values. Keep `processedReviewEvents` markers so redelivered events cannot double-count.
- `src/services/firebase.js` exposes `createProfile`, username search and friend-request helpers, `createPlace`, review helpers, and reactions. The prototype UI still needs to be wired to them.
- Review rating aggregates are deliberately not writable from browser code; deploy `updatePlaceRatings` before relying on `avgStars` or `reviewCount`.
