// Run (inside the inner plate-trail folder):   node scripts/apply-patches.mjs
// Rebuilds the END of src/app.js so you don't have to paste anything by hand.
// It keeps your app and your data, removes any old or half-pasted patch text,
// adds scripts/places-patch.js and scripts/map-patch.js, then puts render(); last.
// It checks the result first. If something is wrong it prints the error and leaves app.js untouched.
// Use  --no-map  to add only the places patch (no real map yet).
import { readFile, writeFile, copyFile, access, unlink } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';

const APP = 'src/app.js', TMP = 'src/.app-check.mjs';
const exists = p => access(p).then(() => true, () => false);
const withMap = !process.argv.includes('--no-map');
const fail = msg => { console.error('\n' + msg + '\n'); process.exit(1); };

// remove an old patch block: from its first comment line to the closing "})();"
function strip(text, startMarker) {
  let i;
  while ((i = text.indexOf(startMarker)) >= 0) {
    const end = text.indexOf('\n})();', i);
    if (end < 0) break;
    const nl = text.indexOf('\n', end + 1);
    text = text.slice(0, i) + (nl < 0 ? '' : text.slice(nl + 1));
  }
  return text;
}

const src = await readFile(APP, 'utf8');
const marker = "localStorage.getItem(K)||'{}'"; // the last line of your original code, just above render();
const at = src.indexOf(marker);
if (at < 0) fail('Could not find the end of your original code in src/app.js (the line containing ' + marker + ').\nSend me a screenshot of the last 15 lines of app.js.');
const eol = src.indexOf('\n', at);
let base = src.slice(0, eol < 0 ? src.length : eol + 1);
base = strip(strip(base, '/* ===== PLACES PATCH'), '/* ===== REAL MAP PATCH');

if (!(await exists('scripts/places-patch.js'))) fail('Missing scripts/places-patch.js. Copy it into the scripts folder first.');
const parts = [base.trimEnd(), '', (await readFile('scripts/places-patch.js', 'utf8')).trim()];
if (withMap) {
  if (!(await exists('scripts/map-patch.js'))) fail('Missing scripts/map-patch.js. Copy it into the scripts folder first, or run with --no-map.');
  if (!(await exists('src/coords.json'))) fail('Missing src/coords.json. Copy coords.json into the src folder first.');
  parts.push('', (await readFile('scripts/map-patch.js', 'utf8')).trim());
}
parts.push('', 'render();', '');
const out = parts.join('\n');

await writeFile(TMP, out);
const r = spawnSync(process.execPath, ['--check', TMP], { encoding: 'utf8' });
await unlink(TMP).catch(() => {});
if (r.status !== 0) fail('app.js was NOT changed, because the result has a syntax error:\n\n' + r.stderr.replace(/src[\\/]\.app-check\.mjs/g, 'src/app.js') + '\nSend me this message.');

if (!(await exists('src/app.backup.js'))) await copyFile(APP, 'src/app.backup.js');
await writeFile(APP, out);
console.log('Done. src/app.js now ends with ' + (withMap ? 'the places patch, the real map patch' : 'the places patch') + ' and render();');
console.log('Your original file is saved as src/app.backup.js. Now run:  npm.cmd run dev');
if (withMap && !(await exists('.env'))) console.log('Note: there is no .env file yet, so the drawn map will show. Create .env with VITE_MAPBOX_TOKEN=pk... to get the real map.');