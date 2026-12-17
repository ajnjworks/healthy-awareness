import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const detailsPath = path.join(root, 'src', 'data', 'productDetailsData.json');
const detailsMap = JSON.parse(fs.readFileSync(detailsPath, 'utf8'));

function getCategorySlug(category = '') {
  const lower = String(category).toLowerCase().trim();
  const map = {
    fruits: 'fruits',
    vegetables: 'vegetables',
    greens: 'greens',
    spinach: 'greens',
    keeraigal: 'greens',
    'spinach & greens': 'greens',
    'spinach & greens (keeraigal)': 'greens',
    'leafy greens': 'greens',
    'greens (keeraigal)': 'greens',
    'spices & herbs': 'spices',
    spices: 'spices',
    'grains & cereals': 'grains-cereals',
    'grains-cereals': 'grains-cereals',
    grains: 'grains-cereals',
    groceries: 'groceries',
    millets: 'millets',
    'pulses, dals & legumes': 'pulses',
    pulses: 'pulses',
    'cooking oils & fats': 'cooking-oils',
    'cooking-oils': 'cooking-oils',
    'sweeteners & sugars': 'sweeteners',
    sweeteners: 'sweeteners',
    'nuts & seeds': 'nuts-seeds',
    'nuts-seeds': 'nuts-seeds',
    seeds: 'seeds',
    'fish & seafood': 'fishes',
    fishes: 'fishes',
    seafood: 'fishes',
    'meat & poultry': 'meats',
    meats: 'meats',
    eggs: 'eggs',
    beverages: 'beverages',
    'milk & dairy': 'dairy',
    dairy: 'dairy',
    sprouts: 'sprouts',
    'sprouts & microgreens': 'sprouts',
    microgreens: 'sprouts',
  };
  if (map[lower]) return map[lower];
  if (lower.includes('sprout') || lower.includes('microgreen')) return 'sprouts';
  if (lower.includes('spice') || lower.includes('herb')) return 'spices';
  if (lower.includes('dairy') || lower.includes('milk')) return 'dairy';
  if (lower.includes('millet')) return 'millets';
  if (lower.includes('pulse') || lower.includes('dal') || lower.includes('legume')) return 'pulses';
  if (lower === 'seeds' || lower.includes('seed')) return 'seeds';
  if (lower.includes('sweetener') || lower.includes('sugar')) return 'sweeteners';
  if (lower.includes('beverage') || lower.includes('drink')) return 'beverages';
  if (lower.includes('oil') || lower.includes('fat')) return 'cooking-oils';
  if (lower.includes('grain') || lower.includes('cereal') || lower.includes('flour') || lower.includes('rice')) return 'grains-cereals';
  if (lower.includes('fish') || lower.includes('seafood')) return 'fishes';
  if (lower.includes('meat') || lower.includes('poultry')) return 'meats';
  if (lower.includes('egg')) return 'eggs';
  if (lower.includes('green') || lower.includes('spinach') || lower.includes('keerai') || lower.includes('leaf')) return 'greens';
  if (lower.includes('veg')) return 'vegetables';
  if (lower.includes('groc')) return 'groceries';
  if (lower.includes('nut')) return 'nuts-seeds';
  return 'fruits';
}

// 1. foodCategoryIndex.json (key/id -> categorySlug) for lightweight foodUrl.ts
const categoryIndex = {};
for (const [key, item] of Object.entries(detailsMap)) {
  if (!item || typeof item !== 'object') continue;
  const slug = getCategorySlug(item.category);
  const kLower = key.toLowerCase().trim();
  if (kLower) categoryIndex[kLower] = slug;
  if (item.id) {
    categoryIndex[String(item.id).toLowerCase().trim()] = slug;
  }
}
fs.writeFileSync(
  path.join(root, 'src', 'data', 'foodCategoryIndex.json'),
  JSON.stringify(categoryIndex)
);

// 2. homeShowcaseData.json for curated Home Spotlight & Trending foods only
const homeFoodIds = [
  'apple', 'banana', 'mango', 'orange', 'pomegranate', 'blueberry', 'avocado', 'papaya', 'guava', 'watermelon', 'strawberry', 'kiwi', 'date', 'dragon-fruit', 'custard-apple', 'amla', 'fig',
  'carrot', 'beetroot', 'sweet-potato', 'broccoli', 'tomato', 'bitter-gourd', 'lady-finger', 'cucumber', 'radish', 'drumstick', 'pumpkin', 'ash-gourd',
  'spinach', 'moringa-leaves', 'fenugreek-leaves',
  'almonds', 'walnuts', 'chia-seeds', 'flax-seeds', 'pumpkin-seeds', 'pistachios', 'cashews', 'sunflower-seeds', 'sesame-seeds', 'hemp-seeds',
  'salmon', 'mackerel', 'indian-mackerel', 'sardine', 'tuna',
  'finger-millet', 'pearl-millet', 'foxtail-millet', 'kodo-millet', 'barnyard-millet', 'proso-millet', 'barley', 'brown-rice', 'quinoa', 'oats',
  'toor-dal', 'moong-dal', 'chana-dal', 'urad-dal', 'chickpeas', 'rajma', 'horse-gram',
  'chicken-egg', 'duck-egg', 'quail-egg', 'whole-milk', 'paneer', 'ghee',
  'ginger', 'garlic', 'turmeric', 'cinnamon', 'black-pepper', 'cardamom',
  'mung-bean-sprouts', 'alfalfa-sprouts', 'green-tea',
];

const homeShowcase = {};
for (const fid of homeFoodIds) {
  const item =
    detailsMap[fid] ||
    Object.values(detailsMap).find((x) => x?.id === fid);
  if (!item) continue;
  homeShowcase[fid] = {
    id: item.id || fid,
    name: item.name,
    botanicalName: item.botanicalName,
    category: item.category,
    badge: item.badge,
    badgeType: item.badgeType,
    rating: item.rating,
    views: item.views,
    image: item.image,
    description: item.description,
    type: item.type,
    calories: item.calories,
    bestFor: item.bestFor,
    benefits: Array.isArray(item.benefits) ? item.benefits.slice(0, 6) : [],
    nutritionRings: item.nutritionRings,
    quickNutrients: item.quickNutrients,
    comparison: item.comparison,
    bestTime: item.bestTime,
    healthScore: item.healthScore,
    recipes: Array.isArray(item.recipes) ? item.recipes.slice(0, 3) : [],
  };
}
fs.writeFileSync(
  path.join(root, 'src', 'data', 'homeShowcaseData.json'),
  JSON.stringify(homeShowcase)
);

// 3. foodComparisonCatalog.json (compact comparison fields + alias lookup for FoodComparisonCard / Compare page)
const compareRecords = {};
const aliases = {};
const seenNames = new Map();

for (const [key, item] of Object.entries(detailsMap)) {
  if (!item || !item.name) continue;
  const kLower = key.toLowerCase().trim();
  const idLower = String(item.id || key).toLowerCase().trim();
  const normName = item.name.trim().toLowerCase();

  let targetKey = seenNames.get(normName);
  if (!targetKey) {
    targetKey = idLower;
    seenNames.set(normName, targetKey);
    compareRecords[targetKey] = {
      id: item.id || key,
      name: item.name,
      botanicalName: item.botanicalName || '',
      category: item.category || 'Healthy Food',
      image: item.image || '/images/almonds-bowl.webp',
      calories: item.calories || '100 kcal',
      rating: item.rating,
      score: item.score,
      healthScore: item.healthScore,
      quickNutrients: item.quickNutrients,
      nutritionRings: item.nutritionRings,
      bestTime: item.bestTime,
      benefits: Array.isArray(item.benefits)
        ? item.benefits.slice(0, 3).map((b) => ({
            title: b.title || 'Optimal Vitality',
            description: b.description || '',
            icon: b.icon || 'Heart',
          }))
        : [],
      description: item.description ? String(item.description).slice(0, 220) : '',
    };
  }
  if (kLower && kLower !== targetKey) aliases[kLower] = targetKey;
  if (idLower && idLower !== targetKey) aliases[idLower] = targetKey;
}

fs.writeFileSync(
  path.join(root, 'src', 'data', 'foodComparisonCatalog.json'),
  JSON.stringify({ records: compareRecords, aliases })
);

for (const name of ['foodCategoryIndex.json', 'homeShowcaseData.json', 'foodComparisonCatalog.json']) {
  const kb = Math.round((fs.statSync(path.join(root, 'src', 'data', name)).size / 1024) * 10) / 10;
  console.log(`${name}: ${kb} KB`);
}
