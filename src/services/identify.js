import { getFunctions, httpsCallable } from 'firebase/functions';
import { app } from './firebase.js';

const call = httpsCallable(getFunctions(app, 'asia-south1'), 'identifyDish');

/** Resize to max 960px and re-encode as JPEG. Returns { blob (for Storage), base64 (for the AI call) }. */
export async function shrink(file, max = 960, quality = 0.78) {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas');
  c.width = Math.round(bmp.width * k);
  c.height = Math.round(bmp.height * k);
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', quality));
  const base64 = await new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result.split(',')[1]); f.readAsDataURL(blob); });
  return { blob, base64 };
}

/** Returns { dish, confidence, alternatives, veg }. Show it as an editable suggestion, never as final. */
export async function identifyDish(base64) {
  const { data } = await call({ image: base64, mediaType: 'image/jpeg' });
  return data;
}
