import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const BASE_CATALOG_PATH = path.join(ROOT, 'src/data/foodComparisonCatalog.json');
const PUBLIC_DATA_DIR = path.join(ROOT, 'public/data');

fs.mkdirSync(PUBLIC_DATA_DIR, { recursive: true });

// 1. Copy full foodComparisonCatalog.json to public/data/ for on-demand fetch on /compare-foods/
//    and generate a tiny core preset catalog (~16 foods) for instant SSR / first paint.
const fullCatalog = JSON.parse(fs.readFileSync(BASE_CATALOG_PATH, 'utf8'));
fs.writeFileSync(
  path.join(PUBLIC_DATA_DIR, 'foodComparisonCatalog.json'),
  JSON.stringify(fullCatalog) + '\n',
  'utf8'
);

const CORE_COMPARE_IDS = [
  'almonds',
  'walnuts',
  'apple',
  'banana',
  'spinach',
  'broccoli',
  'salmon',
  'chicken-breast',
  'pecans',
  'oats',
  'quinoa',
  'blueberry',
  'strawberry',
  'chia-seeds',
  'flax-seeds',
  'avocado',
];

const coreRecords = {};
const coreAliases = {};
for (const id of CORE_COMPARE_IDS) {
  if (fullCatalog.records[id]) {
    coreRecords[id] = fullCatalog.records[id];
  }
}
for (const [alias, target] of Object.entries(fullCatalog.aliases || {})) {
  if (coreRecords[target]) {
    coreAliases[alias] = target;
  }
}

fs.writeFileSync(
  path.join(ROOT, 'src/data/foodComparisonCore.json'),
  JSON.stringify({ records: coreRecords, aliases: coreAliases }) + '\n',
  'utf8'
);

// 2. Generate slim foodSearchNames.json & foodGuidesLite.json per locale
for (const loc of ['es', 'hi', 'ta']) {
  const cap = loc[0].toUpperCase() + loc.slice(1);
  const srcPath = path.join(ROOT, `src/data/locales/${loc}/foodGuides${cap}.json`);
  const guides = JSON.parse(fs.readFileSync(srcPath, 'utf8'));

  const searchNames = {};
  const liteGuides = {};

  for (const [id, entry] of Object.entries(guides)) {
    if (!entry || typeof entry !== 'object') continue;
    if (entry.name) {
      searchNames[id] = entry.name;
    }
    liteGuides[id] = {
      ...(entry.categorySlug ? { categorySlug: entry.categorySlug } : {}),
      ...(entry.name ? { name: entry.name } : {}),
      ...(entry.type ? { type: entry.type } : {}),
      ...(entry.bestFor ? { bestFor: entry.bestFor } : {}),
      ...(entry.description ? { description: entry.description } : {}),
      ...(Array.isArray(entry.benefits) && entry.benefits.length > 0
        ? {
            benefits: entry.benefits.slice(0, 3).map((b) => ({
              ...(b.title ? { title: b.title } : {}),
              ...(b.desc ? { desc: b.desc } : {}),
            })),
          }
        : {}),
      ...(entry.bestTime ? { bestTime: entry.bestTime } : {}),
    };
  }

  const namesPath = path.join(ROOT, `src/data/locales/${loc}/foodSearchNames.json`);
  const litePath = path.join(ROOT, `src/data/locales/${loc}/foodGuidesLite.json`);
  fs.writeFileSync(namesPath, JSON.stringify(searchNames) + '\n', 'utf8');
  fs.writeFileSync(litePath, JSON.stringify(liteGuides) + '\n', 'utf8');

  const origKB = (fs.statSync(srcPath).size / 1024).toFixed(1);
  const namesKB = (fs.statSync(namesPath).size / 1024).toFixed(1);
  const liteKB = (fs.statSync(litePath).size / 1024).toFixed(1);
  console.log(`${loc}: foodGuides ${origKB} KB -> foodGuidesLite ${liteKB} KB | foodSearchNames ${namesKB} KB`);
}
