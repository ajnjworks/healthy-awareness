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

// 4. allRecipesIndex.json (complete index of recipesData.json + embedded food recipes for /recipes page)
const recipesDataRaw = JSON.parse(
  fs.readFileSync(path.join(root, 'src', 'data', 'recipesData.json'), 'utf8')
);

function mapRecipeCategory(rawCat = '', title = '', foodCategory = '') {
  const lc = String(rawCat).toLowerCase().trim();
  const lt = String(title).toLowerCase().trim();
  const fc = String(foodCategory).toLowerCase().trim();

  if (
    lc === 'drinks' ||
    lc === 'smoothie' ||
    lc === 'beverage' ||
    lc === 'cooler' ||
    lt.includes('smoothie') ||
    lt.includes('elixir') ||
    lt.includes('tea') ||
    lt.includes('juice') ||
    lt.includes('water') ||
    fc.includes('beverage') ||
    fc.includes('sweetener')
  ) {
    return 'Drinks';
  }
  if (lc === 'desserts' || lc === 'dessert' || lt.includes('pudding') || lt.includes('kadalpasi') || lt.includes('halwa')) {
    return 'Desserts';
  }
  if (lc === 'breakfast' || lt.includes('overnight oats') || lt.includes('egg')) {
    return 'Breakfast';
  }
  if (lc === 'snacks' || fc.includes('nut') || fc.includes('seed') || lt.includes('chaat') || lt.includes('chickpea')) {
    return 'Snacks';
  }
  if (lc === 'lunch' || lc === 'salad' || lt.includes('salad') || lt.includes('soup') || lt.includes('bowl') && !fc.includes('fish') && !fc.includes('meat')) {
    return 'Lunch';
  }
  if (lc === 'dinner' || lc === 'main course' || lc === 'curry' || lc === 'traditional dish' || fc.includes('fish') || fc.includes('meat') || fc.includes('grain') || fc.includes('pulse') || fc.includes('millet')) {
    return 'Dinner';
  }
  return 'Lunch';
}

function parsePrepMinutes(str = '') {
  const m = String(str).match(/(\d+)/);
  return m ? parseInt(m[1], 10) : 15;
}

function deriveDietTags(foodCategory = '', title = '') {
  const fc = String(foodCategory).toLowerCase();
  const lt = String(title).toLowerCase();
  const tags = new Set();
  const isMeatOrFish = fc.includes('fish') || fc.includes('seafood') || fc.includes('meat') || fc.includes('poultry');
  const isDairyOrEgg = fc.includes('dairy') || fc.includes('milk') || fc.includes('egg') || lt.includes('paneer') || lt.includes('yogurt');
  if (!isMeatOrFish && !isDairyOrEgg) {
    tags.add('Vegetarian');
    tags.add('Vegan');
  } else if (!isMeatOrFish) {
    tags.add('Vegetarian');
  }
  if (isMeatOrFish || isDairyOrEgg || fc.includes('pulse') || fc.includes('nut') || fc.includes('seed') || lt.includes('quinoa') || lt.includes('chickpea')) {
    tags.add('High-Protein');
  }
  if (fc.includes('green') || fc.includes('veg') || fc.includes('nut') || fc.includes('seed') || isMeatOrFish || lt.includes('salad') || lt.includes('keto')) {
    tags.add('Low-Carb');
  }
  return Array.from(tags);
}

function deriveGoalTags(foodCategory = '', title = '', caloriesStr = '') {
  const fc = String(foodCategory).toLowerCase();
  const lt = String(title).toLowerCase();
  const cal = parseInt(String(caloriesStr).replace(/[^0-9]/g, ''), 10) || 200;
  const tags = new Set();
  if (cal <= 220 || lt.includes('salad') || lt.includes('detox') || lt.includes('soup') || fc.includes('green') || fc.includes('veg')) {
    tags.add('Weight Loss');
  }
  if (fc.includes('fish') || fc.includes('meat') || fc.includes('egg') || fc.includes('pulse') || fc.includes('dairy') || lt.includes('protein') || lt.includes('paneer') || lt.includes('quinoa')) {
    tags.add('Muscle Gain');
  }
  if (lt.includes('oats') || lt.includes('smoothie') || lt.includes('bowl') || fc.includes('fruit') || fc.includes('grain') || fc.includes('millet') || fc.includes('beverage')) {
    tags.add('Energy Boost');
  }
  if (tags.size === 0) tags.add('Energy Boost');
  return Array.from(tags);
}

const BADGE_BY_CAT = {
  Breakfast: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/80 dark:text-emerald-300 dark:border-emerald-800',
  Lunch: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/80 dark:text-amber-300 dark:border-amber-800',
  Dinner: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/80 dark:text-rose-300 dark:border-rose-800',
  Snacks: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/80 dark:text-purple-300 dark:border-purple-800',
  Drinks: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/80 dark:text-sky-300 dark:border-sky-800',
  Desserts: 'bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-950/80 dark:text-pink-300 dark:border-pink-800',
};

const recipesIndexMap = new Map();
const CURATED_EMBEDDED_IDS = new Set([
  'apple-bowl',
  'apple-smoothie',
  'apple-salad',
  'banana-bowl',
  'recipe-kadalpasi',
  'recipe-brinjal-long-green',
  'recipe-field-corn',
]);

for (const r of recipesDataRaw) {
  if (!r || !r.id) continue;
  const category = mapRecipeCategory(r.category, r.title);
  recipesIndexMap.set(r.id.trim().toLowerCase(), {
    id: r.id.trim(),
    title: r.title,
    category,
    subCategory: r.category || category,
    prepTime: r.prepTime || '15 mins',
    prepMinutes: parsePrepMinutes(r.prepTime),
    calories: r.calories || '200 kcal',
    difficulty: r.difficulty || 'Easy',
    tag: r.tag || 'Nutrient Dense',
    description: r.description || '',
    image: r.image,
    badgeColor: r.badgeColor || BADGE_BY_CAT[category],
    foodId: '',
    foodName: r.title,
    dietTags: deriveDietTags('', r.title),
    goalTags: deriveGoalTags('', r.title, r.calories),
    score: 9.8,
    featured: true,
    hasCustomImage: true,
  });
}

for (const [prodKey, prod] of Object.entries(detailsMap)) {
  if (!prod || !Array.isArray(prod.recipes)) continue;
  const foodId = prod.id || prodKey;
  const foodName = prod.name || foodId;
  const foodCat = prod.category || '';
  const prodScore = Number(prod.rating || prod.healthScore?.overall || 9.0);

  for (const r of prod.recipes) {
    if (!r || !r.id) continue;
    const normId = r.id.trim().toLowerCase();
    if (recipesIndexMap.has(normId)) continue;

    const img =
      r.image &&
      (r.image.startsWith('/recipes/images/') || r.image.startsWith('/beverages/images/'))
        ? r.image
        : '/recipes/images/healthy-recipes-placeholder.webp';
    const isCurated = CURATED_EMBEDDED_IDS.has(normId);
    const hasCustomImage =
      isCurated ||
      (img.startsWith('/recipes/images/') && img !== '/recipes/images/healthy-recipes-placeholder.webp') ||
      img.startsWith('/beverages/images/');

    const title = r.title || `Wholesome ${foodName} Bowl`;
    const category = mapRecipeCategory(r.category, title, foodCat);
    const prepTime = r.prepTime || r.time || '15 mins';
    const calories = r.calories || '210 kcal';
    recipesIndexMap.set(normId, {
      id: r.id.trim(),
      title,
      category,
      subCategory: r.category || category,
      prepTime,
      prepMinutes: parsePrepMinutes(prepTime),
      calories,
      difficulty: r.difficulty || 'Easy',
      tag: r.tag || (prod.badge && !String(prod.badge).includes('Verified') ? prod.badge : 'Nutrient Dense'),
      description:
        r.description ||
        `A wholesome ${category.toLowerCase()} recipe built around fresh ${foodName} for sustained daily energy and natural nutrition.`,
      image: img,
      badgeColor: r.badgeColor || BADGE_BY_CAT[category],
      foodId,
      foodName,
      dietTags: deriveDietTags(foodCat, title),
      goalTags: deriveGoalTags(foodCat, title, calories),
      score: prodScore,
      featured: isCurated,
      hasCustomImage,
    });
  }
}

const allRecipesList = Array.from(recipesIndexMap.values()).sort((a, b) => {
  if (a.featured !== b.featured) return a.featured ? -1 : 1;
  if (Boolean(a.hasCustomImage) !== Boolean(b.hasCustomImage)) return a.hasCustomImage ? -1 : 1;
  return 0;
});
fs.writeFileSync(
  path.join(root, 'src', 'data', 'allRecipesIndex.json'),
  JSON.stringify(allRecipesList)
);
console.log(`allRecipesIndex.json: ${allRecipesList.length} recipes`);

for (const name of ['foodCategoryIndex.json', 'homeShowcaseData.json', 'foodComparisonCatalog.json', 'allRecipesIndex.json']) {
  const kb = Math.round((fs.statSync(path.join(root, 'src', 'data', name)).size / 1024) * 10) / 10;
  console.log(`${name}: ${kb} KB`);
}
