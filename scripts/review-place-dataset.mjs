import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { findLikelyDuplicatePlaces } from '../src/services/place-duplicates.js';

const inputPath = fileURLToPath(new URL('../data/places.json', import.meta.url));
const outputPath = fileURLToPath(new URL('../data/places-review.csv', import.meta.url));
const bounds = {
  malad: [19.170, 72.825, 19.197, 72.875],
  kandivali: [19.197, 72.825, 19.220, 72.875],
  borivali: [19.220, 72.830, 19.255, 72.875],
};
const attribution = 'OpenStreetMap contributors (ODbL)';
const normalizeName = value => String(value || '')
  .normalize('NFKC')
  .toLowerCase()
  .replace(/[^\p{L}\p{N}]+/gu, ' ')
  .trim();

function csvCell(value) {
  const text = value == null ? '' : String(value);
  return `"${text.replaceAll('"', '""')}"`;
}

function osmUrl(id) {
  const match = /^osm-([nwr])(\d+)$/.exec(id);
  if (!match) throw new Error(`Unsupported OSM element ID: ${id}`);
  const type = { n: 'node', w: 'way', r: 'relation' }[match[1]];
  return `https://www.openstreetmap.org/${type}/${match[2]}`;
}

const places = JSON.parse(await readFile(inputPath, 'utf8'));
if (!Array.isArray(places)) throw new Error('Place dataset must be a JSON array.');

const ids = new Set();
const issues = [];
for (const [index, place] of places.entries()) {
  if (!place || typeof place !== 'object') {
    issues.push(`Record ${index + 1} is not an object.`);
    continue;
  }
  const areaBounds = bounds[place.area];
  if (!/^osm-[nwr]\d+$/.test(place.id || '') || ids.has(place.id)) {
    issues.push(`Record ${index + 1} has a missing or duplicate OSM ID.`);
  }
  ids.add(place.id);
  if (typeof place.name !== 'string' || !place.name.trim()) {
    issues.push(`Record ${index + 1} has no name.`);
  }
  if (!areaBounds
    || !Number.isFinite(place.lat) || !Number.isFinite(place.lng)
    || (areaBounds && !(areaBounds[0] <= place.lat && place.lat < areaBounds[2]
      && areaBounds[1] <= place.lng && place.lng <= areaBounds[3]))) {
    issues.push(`Record ${index + 1} has an invalid area or coordinates.`);
  }
  if (place.source !== attribution) {
    issues.push(`Record ${index + 1} is missing the expected OSM attribution.`);
  }
}
if (issues.length) throw new Error(`Dataset validation failed:\n${issues.join('\n')}`);

const rows = places.map((place, index) => {
  const matches = findLikelyDuplicatePlaces(place, places
    .filter((_, candidateIndex) => candidateIndex !== index))
    .map(match => {
      const candidate = places.find(item => item.id === match.id);
      const sameName = normalizeName(place.name) === normalizeName(candidate.name);
      let note;
      if (!sameName && match.distanceM <= 50) {
        note = 'Nearby different name; do not merge based on distance alone.';
      } else if (sameName && match.distanceM <= 10 && place.kind === candidate.kind
        && (!place.cuisine || !candidate.cuisine || place.cuisine === candidate.cuisine)) {
        note = 'Likely duplicate listing; verify both OSM records before excluding either.';
      } else if (sameName && match.distanceM <= 50) {
        note = 'Possible duplicate; compare OSM records before deciding.';
      } else {
        note = 'Same name in this broad area but farther apart; may be separate branches.';
      }
      return { ...match, note };
    });
  const notes = [...new Set(matches.map(match => match.note))];
  return [
    place.id,
    place.name,
    place.area,
    place.lat,
    place.lng,
    place.kind,
    place.cuisine || '',
    osmUrl(place.id),
    notes.join(' '),
    matches.map(match => `${match.id} (${match.reasons.join('+')}; ${match.distanceM ?? 'n/a'}m; ${match.note})`).join('; '),
  ];
}).sort((a, b) => a[2].localeCompare(b[2]) || a[1].localeCompare(b[1]));

const header = [
  'osm_id',
  'name',
  'area',
  'latitude',
  'longitude',
  'kind',
  'cuisine',
  'openstreetmap_element_url',
  'review_note',
  'possible_duplicate_matches_review_manually',
];
const csv = [header, ...rows].map(row => row.map(csvCell).join(',')).join('\r\n') + '\r\n';
await writeFile(outputPath, csv, 'utf8');

const counts = Object.fromEntries(Object.keys(bounds).map(area => [
  area,
  places.filter(place => place.area === area).length,
]));
const flagged = rows.filter(row => row[9]).length;
const likelyDuplicates = rows.filter(row => row[8].includes('Likely duplicate listing')).length;
console.log(`Validated ${places.length} place candidates: ${Object.entries(counts).map(([area, count]) => `${area}=${count}`).join(', ')}.`);
console.log(`Flagged ${flagged} records with possible nearby or same-name matches for manual review.`);
console.log(`${likelyDuplicates} records have a high-priority same-name/type proximity warning; none were removed.`);
console.log(`Wrote ${outputPath}`);
