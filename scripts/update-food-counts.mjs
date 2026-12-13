import fs from 'node:fs';
import path from 'node:path';

const dataDir = path.join(process.cwd(), 'src', 'data');

const CATEGORY_FILES = [
  'beveragesData.json',
  'cookingOilsData.json',
  'dairyData.json',
  'eggsData.json',
  'fishesData.json',
  'fruitsData.json',
  'grainsCerealsData.json',
  'greensData.json',
  'groceriesData.json',
  'meatsData.json',
  'milletsData.json',
  'nutsSeedsData.json',
  'pulsesData.json',
  'seedsData.json',
  'spicesData.json',
  'sproutsData.json',
  'sweetenersData.json',
  'vegetablesData.json',
];

const detailsRaw = JSON.parse(
  fs.readFileSync(path.join(dataDir, 'productDetailsData.json'), 'utf8')
);
const uniqueDetailIds = new Set();
for (const [key, item] of Object.entries(detailsRaw)) {
  if (item && typeof item === 'object') {
    uniqueDetailIds.add(item.id || key);
  }
}

const categoryFoodIds = new Set();
for (const file of CATEGORY_FILES) {
  const filePath = path.join(dataDir, file);
  if (!fs.existsSync(filePath)) continue;
  const raw = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  for (const val of Object.values(raw)) {
    if (Array.isArray(val)) {
      for (const item of val) {
        if (item && typeof item === 'object' && item.id && item.score !== undefined) {
          categoryFoodIds.add(item.id);
        }
      }
    }
  }
}

const searchRaw = JSON.parse(
  fs.readFileSync(path.join(dataDir, 'searchResultsData.json'), 'utf8')
);
const uniqueSearchIds = new Set(
  (searchRaw.results || []).map((r) => r?.id).filter(Boolean)
);

const stats = {
  totalFoods: uniqueDetailIds.size,
  categoryFoods: categoryFoodIds.size,
  searchFoods: uniqueSearchIds.size,
  categoriesCount: CATEGORY_FILES.length,
};

fs.writeFileSync(
  path.join(dataDir, 'siteStats.json'),
  JSON.stringify(stats, null, 2) + '\n',
  'utf8'
);

console.log('Updated siteStats.json:', stats);
