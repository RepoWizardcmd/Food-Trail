import { getFunctions, httpsCallable } from 'firebase/functions';
import { app } from './firebase.js';
import { MAX_POST_PHOTO_BYTES, validatePostPhoto } from './post-photo.js';

const call = httpsCallable(getFunctions(app, 'asia-south1'), 'identifyDish');

/** Resize to max 960px and re-encode as JPEG. Returns { blob (for Storage), base64 (for the AI call) }. */
export async function shrink(file, max = 960, quality = 0.78) {
  const bmp = await createImageBitmap(file);
  if (!(max > 0) || !(quality > 0 && quality <= 1)) {
    throw new Error('Photo resize settings must have a positive size and JPEG quality from 0 to 1.');
  }

  const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const baseWidth = Math.max(1, Math.round(bmp.width * scale));
  const baseHeight = Math.max(1, Math.round(bmp.height * scale));
  const c = document.createElement('canvas');
  const context = c.getContext('2d');
  if (!context) throw new Error('Could not prepare the photo for upload.');

  let blob;
  let dimensionScale = 1;
  let jpegQuality = quality;
  for (let attempt = 0; attempt < 20; attempt++) {
    c.width = Math.max(1, Math.round(baseWidth * dimensionScale));
    c.height = Math.max(1, Math.round(baseHeight * dimensionScale));
    context.drawImage(bmp, 0, 0, c.width, c.height);
    blob = await new Promise(resolve => c.toBlob(resolve, 'image/jpeg', jpegQuality));
    if (!blob) throw new Error('Could not encode the photo as JPEG.');
    if (blob.size < MAX_POST_PHOTO_BYTES) break;

    if (jpegQuality > 0.4) {
      jpegQuality = Math.max(0.4, jpegQuality - 0.08);
    } else {
      dimensionScale *= 0.8;
      jpegQuality = quality;
    }
  }
  validatePostPhoto(blob);
  const base64 = await new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result.split(',')[1]); f.readAsDataURL(blob); });
  return { blob, base64 };
}

/** Returns { dish, confidence, alternatives, veg }. Show it as an editable suggestion, never as final. */
export async function identifyDish(base64) {
  const { data } = await call({ image: base64, mediaType: 'image/jpeg' });
  return data;
}
