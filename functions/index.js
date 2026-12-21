import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { onDocumentWritten } from 'firebase-functions/v2/firestore';
import { defineSecret } from 'firebase-functions/params';
import { initializeApp } from 'firebase-admin/app';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';
import { createHash } from 'node:crypto';
import Anthropic from '@anthropic-ai/sdk';
import { calculateReviewDeltas } from './rating-aggregates.js';

initializeApp();
const db = getFirestore();

const ANTHROPIC_API_KEY = defineSecret('ANTHROPIC_API_KEY');
const DISHES = ['Vada Pav', 'Pav Bhaji', 'Misal Pav', 'Pani Puri', 'Bun Maska', 'Dosa', 'Momos', 'Chaat']; // add more as you seed them

export const identifyDish = onCall(
  { region: 'asia-south1', secrets: [ANTHROPIC_API_KEY], maxInstances: 5 /* , enforceAppCheck: true */ },
  async req => {
    if (!req.auth) throw new HttpsError('unauthenticated', 'Sign in first');
    const { image, mediaType = 'image/jpeg' } = req.data || {};
    if (!image || image.length > 4_000_000) throw new HttpsError('invalid-argument', 'Send a JPEG under about 3 MB');

    const client = new Anthropic({ apiKey: ANTHROPIC_API_KEY.value() });
    const msg = await client.messages.create({
      model: 'claude-sonnet-5-5', // use 'claude-haiku-5-5' for cheaper, faster guesses
      max_tokens: 300,
      system: 'You identify Indian street food from photos. Reply with JSON only: {"dish": string, "confidence": number between 0 and 1, "alternatives": string[], "veg": boolean or null}. If the photo is not food, use dish "none".',
      messages: [{
        role: 'user',
        content: [
          { type: 'image', source: { type: 'base64', media_type: mediaType, data: image } },
          { type: 'text', text: `Which dish is this? Prefer a name from this list when it fits: ${DISHES.join(', ')}.` },
        ],
      }],
    });

    const text = msg.content.find(b => b.type === 'text')?.text ?? '{}';
    try { return JSON.parse(text.replace(/```json|```/g, '').trim()); }
    catch { return { dish: 'none', confidence: 0, alternatives: [], veg: null }; }
  }
);

export const updatePlaceRatings = onDocumentWritten(
  { document: 'posts/{postId}', region: 'asia-south1', retry: true },
  async event => {
    if (!event.data || !event.id) throw new Error('Review event is missing its data or event ID.');

    const before = event.data.before.exists ? event.data.before.data() : null;
    const after = event.data.after.exists ? event.data.after.data() : null;
    const deltas = calculateReviewDeltas(before, after);
    const eventKey = createHash('sha256').update(event.id).digest('hex');
    const markerRef = db.doc(`processedReviewEvents/${eventKey}`);

    await db.runTransaction(async transaction => {
      const marker = await transaction.get(markerRef);
      if (marker.exists) return;

      const placeRefs = deltas.map(delta => db.doc(`places/${delta.placeId}`));
      const placeSnapshots = await Promise.all(placeRefs.map(placeRef => transaction.get(placeRef)));
      const updates = [];

      for (let i = 0; i < deltas.length; i++) {
        const place = placeSnapshots[i];
        if (!place.exists) throw new Error(`Review references missing place ${deltas[i].placeId}.`);

        const data = place.data();
        if (!Number.isInteger(data.reviewCount) || data.reviewCount < 0
          || !Number.isInteger(data.ratingSum) || data.ratingSum < 0) {
          throw new Error(`Place ${deltas[i].placeId} has invalid rating aggregates.`);
        }

        const reviewCount = data.reviewCount + deltas[i].reviewCountDelta;
        const ratingSum = data.ratingSum + deltas[i].ratingSumDelta;
        if (reviewCount < 0 || ratingSum < 0) {
          throw new Error(`Review event would make place ${deltas[i].placeId} aggregates negative.`);
        }
        updates.push({
          ref: placeRefs[i],
          ratingSum,
          reviewCount,
          avgStars: reviewCount ? ratingSum / reviewCount : 0,
        });
      }

      for (const update of updates) {
        transaction.update(update.ref, {
          ratingSum: update.ratingSum,
          reviewCount: update.reviewCount,
          avgStars: update.avgStars,
        });
      }
      transaction.create(markerRef, {
        postId: event.params.postId,
        processedAt: FieldValue.serverTimestamp(),
      });
    });
  },
);
