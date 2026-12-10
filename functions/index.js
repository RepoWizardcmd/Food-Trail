import { onCall, HttpsError } from 'firebase-functions/v2/https';
import { defineSecret } from 'firebase-functions/params';
import Anthropic from '@anthropic-ai/sdk';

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
