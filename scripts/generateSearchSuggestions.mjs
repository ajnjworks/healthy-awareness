import fs from 'node:fs';
import path from 'node:path';

const dataDir = path.join(process.cwd(), 'src', 'data');

const CATEGORY_FILES = [
  ['beveragesData.json', 'beverages', 'Beverages'],
  ['cookingOilsData.json', 'cooking-oils', 'Cooking Oils & Fats'],
  ['dairyData.json', 'dairy', 'Milk & Dairy'],
  ['eggsData.json', 'eggs', 'Eggs'],
  ['fishesData.json', 'fishes', 'Fishes & Seafood'],
  ['fruitsData.json', 'fruits', 'Fruits'],
  ['grainsCerealsData.json', 'grains-cereals', 'Grains & Cereals'],
  ['greensData.json', 'greens', 'Greens'],
  ['groceriesData.json', 'groceries', 'Groceries & Pantry'],
  ['meatsData.json', 'meats', 'Meats & Poultry'],
  ['milletsData.json', 'millets', 'Millets'],
  ['nutsSeedsData.json', 'nuts-seeds', 'Nuts & Seeds'],
  ['pulsesData.json', 'pulses', 'Pulses, Dals & Legumes'],
  ['seedsData.json', 'seeds', 'Seeds'],
  ['spicesData.json', 'spices', 'Spices & Herbs'],
  ['sproutsData.json', 'sprouts', 'Sprouts & Microgreens'],
  ['sweetenersData.json', 'sweeteners', 'Sweeteners & Sugars'],
  ['vegetablesData.json', 'vegetables', 'Vegetables'],
];

const foodsRaw = JSON.parse(fs.readFileSync(path.join(dataDir, 'foodsData.json'), 'utf8'));
const categoryMap = new Map(
  (foodsRaw.categories || []).map((cat) => [cat.id, cat])
);

const categories = CATEGORY_FILES.map(([, slug, fallbackLabel]) => {
  const meta = categoryMap.get(slug);
  return {
    slug,
    label: meta?.label || fallbackLabel,
    image: meta?.image || `/images/categories/${slug}.webp`,
  };
});

const seen = new Map();

for (const [file, slug, label] of CATEGORY_FILES) {
  const filePath = path.join(dataDir, file);
  if (!fs.existsSync(filePath)) continue;
  const raw = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  for (const val of Object.values(raw)) {
    if (!Array.isArray(val)) continue;
    for (const item of val) {
      if (item && typeof item === 'object' && item.id && item.name && item.score !== undefined) {
        if (!seen.has(item.id)) {
          const entry = {
            id: item.id,
            n: item.name,
            c: label,
            cs: slug,
            i: item.image || '',
            r: Number(Number(item.score).toFixed(1)),
          };
          if (item.botanicalName && typeof item.botanicalName === 'string') {
            entry.b = item.botanicalName;
          }
          seen.set(item.id, entry);
        }
      }
    }
  }
}

const foods = Array.from(seen.values()).sort((a, b) => a.n.localeCompare(b.n));

const output = {
  categories,
  foods,
};

fs.writeFileSync(
  path.join(dataDir, 'searchSuggestions.json'),
  JSON.stringify(output),
  'utf8'
);

console.log(`Generated src/data/searchSuggestions.json with ${categories.length} categories and ${foods.length} foods.`);
