// Run only with trusted, secured project credentials: node scripts/set-admin.mjs <grant|revoke> <uid>
// Never commit serviceAccount.json.
import { readFile } from 'node:fs/promises';
import { initializeApp, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

const [action, uid] = process.argv.slice(2);
if (!['grant', 'revoke'].includes(action) || !uid) {
  throw new Error('Usage: node scripts/set-admin.mjs <grant|revoke> <uid>');
}

const serviceAccount = JSON.parse(await readFile('serviceAccount.json', 'utf8'));
initializeApp({ credential: cert(serviceAccount) });

const auth = getAuth();
const user = await auth.getUser(uid);
const claims = { ...(user.customClaims || {}) };
if (action === 'grant') claims.admin = true;
else delete claims.admin;

await auth.setCustomUserClaims(uid, Object.keys(claims).length ? claims : null);
console.log(`${action === 'grant' ? 'Granted' : 'Revoked'} admin access for ${uid}.`);
