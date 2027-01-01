import foodComparisonCore from '../data/foodComparisonCore.json';
import {
  buildComparisonVerdict,
  parseFirstNumber,
  type ComparedFoodData,
  type FoodComparisonMetrics,
  type FoodMetric,
} from './comparisonVerdict';

export { buildComparisonVerdict, parseFirstNumber };
export type { ComparedFoodData, FoodComparisonMetrics, FoodMetric };

const coreData = foodComparisonCore as {
  records: Record<string, any>;
  aliases: Record<string, string>;
};
let detailsMap: Record<string, any> = { ...coreData.records };
let aliasMap: Record<string, string> = { ...coreData.aliases };
let fullCatalogLoaded = false;
let fullCatalogPromise: Promise<void> | null = null;

export function isFullComparisonCatalogLoaded(): boolean {
  return fullCatalogLoaded;
}

/** Fetches the full ~1.9 MB comparison catalog from public/data/ on demand so it stays out of the JS bundle. */
export function loadFullComparisonCatalog(): Promise<void> {
  if (fullCatalogLoaded) return Promise.resolve();
  if (fullCatalogPromise) return fullCatalogPromise;
  if (typeof window === 'undefined') return Promise.resolve();

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  fullCatalogPromise = fetch(`${basePath}/data/foodComparisonCatalog.json`)
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((fullData: { records?: Record<string, any>; aliases?: Record<string, string> }) => {
      if (fullData?.records) {
        detailsMap = { ...detailsMap, ...fullData.records };
      }
      if (fullData?.aliases) {
        aliasMap = { ...aliasMap, ...fullData.aliases };
      }
      fullCatalogLoaded = true;
    })
    .catch(() => {
      fullCatalogPromise = null;
    });

  return fullCatalogPromise;
}

// Find nutrient from quickNutrients or nutritionRings
function findNutrientValue(item: any, patterns: string[]): number | null {
  if (item.quickNutrients && Array.isArray(item.quickNutrients)) {
    for (const q of item.quickNutrients) {
      const lbl = (q.label || '').toLowerCase();
      if (patterns.some((p) => lbl.includes(p))) {
        return parseFirstNumber(q.value);
      }
    }
  }
  if (item.nutritionRings && Array.isArray(item.nutritionRings)) {
    for (const r of item.nutritionRings) {
      const lbl = (r.label || '').toLowerCase();
      if (patterns.some((p) => lbl.includes(p))) {
        return parseFirstNumber(r.amount);
      }
    }
  }
  return null;
}

const fallbackRecord =
  detailsMap['almonds'] ||
  (aliasMap['almonds'] ? detailsMap[aliasMap['almonds']] : undefined) ||
  Object.values(detailsMap)[0];

// Normalize key to find in compact comparison catalog
export function getFoodDetails(rawKey: string): any {
  if (!rawKey) return fallbackRecord;
  const key = rawKey.toLowerCase().trim();
  const singular = key.endsWith('s') && key.length > 2 ? key.slice(0, -1) : key;
  const hyphens = key.replace(/\s+/g, '-');
  const spaces = key.replace(/-/g, ' ');

  const resolvedKey = aliasMap[key] || aliasMap[singular] || aliasMap[hyphens] || aliasMap[spaces];
  if (resolvedKey && detailsMap[resolvedKey]) return detailsMap[resolvedKey];
  if (detailsMap[key]) return detailsMap[key];
  if (detailsMap[singular]) return detailsMap[singular];
  if (detailsMap[hyphens]) return detailsMap[hyphens];
  if (detailsMap[spaces]) return detailsMap[spaces];

  // Try finding by name or ID
  const found = Object.values(detailsMap).find((item: any) => {
    if (!item) return false;
    const itemId = (item.id || '').toLowerCase();
    const itemName = (item.name || '').toLowerCase();
    return (
      itemId === key ||
      itemId === singular ||
      itemName === key ||
      itemName === singular ||
      itemId === hyphens ||
      itemName === spaces
    );
  });

  return found || fallbackRecord;
}

// Build complete compared food object with accurate metrics based on portion
export function buildComparedFood(rawKey: string, portion: '100g' | 'serving' = '100g'): ComparedFoodData {
  const data = getFoodDetails(rawKey);

  const isNutOrSeed = (data.category || '').toLowerCase().includes('nut') || (data.category || '').toLowerCase().includes('seed');
  const standardServingWeight = isNutOrSeed ? 30 : 100;
  const multiplier = portion === 'serving' ? standardServingWeight / 100 : 1;

  // Base 100g metrics
  const cal100 = parseFirstNumber(data.calories) || findNutrientValue(data, ['cal', 'energy']) || 150;
  const protein100 = findNutrientValue(data, ['protein']) ?? 2;
  const carbs100 = findNutrientValue(data, ['carb', 'carbohydrate']) ?? 15;
  const fiber100 = findNutrientValue(data, ['fiber', 'fibre']) ?? 2;

  let fat100 = findNutrientValue(data, ['fat', 'total fat']);
  if (fat100 === null) {
    const rem = Math.max(0, cal100 - protein100 * 4 - carbs100 * 4);
    fat100 = Math.round((rem / 9) * 10) / 10;
  }

  const potassium100 = findNutrientValue(data, ['potassium']) ?? Math.round(cal100 * 0.7);
  const calcium100 = findNutrientValue(data, ['calcium']) ?? Math.round(cal100 * 0.15);
  const iron100 = findNutrientValue(data, ['iron']) ?? Math.round(cal100 * 0.005 * 10) / 10;
  const rawScore = Number(data.healthScore?.overall ?? data.score ?? data.rating ?? 9.0);
  const score = rawScore > 10 ? Number((rawScore / 10).toFixed(1)) : rawScore;

  // Adjusted values based on portion
  const cal = Math.round(cal100 * multiplier);
  const protein = Math.round(protein100 * multiplier * 10) / 10;
  const fiber = Math.round(fiber100 * multiplier * 10) / 10;
  const carbs = Math.round(carbs100 * multiplier * 10) / 10;
  const netCarbs = Math.max(0, Math.round((carbs - fiber) * 10) / 10);
  const fat = Math.round(fat100 * multiplier * 10) / 10;
  const potassium = Math.round(potassium100 * multiplier);
  const calcium = Math.round(calcium100 * multiplier);
  const iron = Math.round(iron100 * multiplier * 10) / 10;

  // Format serving sizes
  const servingSizes = isNutOrSeed
    ? ['30 g (approx. 1 oz / handful)', '100 g (Standard Reference)']
    : ['100 g (Standard Reference)', '1 Serving (Standard Portion)'];

  // Map benefits from JSON
  const benefits = (data.benefits && Array.isArray(data.benefits) && data.benefits.length > 0)
    ? data.benefits.slice(0, 3).map((b: any, idx: number) => ({
        title: b.title || 'Optimal Vitality',
        desc: b.description || 'Rich in bioactive phytonutrients supporting daily bodily functions.',
        icon: b.icon || (idx === 0 ? 'Heart' : idx === 1 ? 'Brain' : 'Sun'),
      }))
    : [
        {
          title: 'Immune & Vitality Support',
          desc: 'Packed with cellular antioxidants that reinforce systemic resilience against oxidative stress.',
          icon: 'ShieldCheck',
        },
        {
          title: 'Cardiovascular Wellness',
          desc: 'Delivers healthy minerals and plant compounds that encourage balanced circulation.',
          icon: 'Heart',
        },
        {
          title: 'Metabolic Energy',
          desc: 'Sustained micronutrient release ensuring smooth metabolic conversion without glycemic spikes.',
          icon: 'Sun',
        },
      ];

  const rawBt = data.bestTime;
  const bestTime =
    rawBt && typeof rawBt === 'object'
      ? rawBt
      : typeof rawBt === 'string' && rawBt.trim().length > 0
      ? { afternoon: rawBt.trim() }
      : {
          morning: 'Consume in morning meals or smoothies for steady, clean metabolic fuel throughout the day.',
          afternoon: 'Pair with balanced midday meals for steady digestion.',
        };

  return {
    id: data.id || rawKey,
    name: data.name || 'Selected Food',
    localName: data.botanicalName ? `(${data.botanicalName})` : '',
    category: data.category || 'Healthy Food',
    image: data.image || '/images/almonds-bowl.webp',
    score,
    description: data.description || '',
    servingSizes,
    metrics: {
      calories: { raw: cal, formatted: `${cal} kcal` },
      protein: { raw: protein, formatted: `${protein} g` },
      fiber: { raw: fiber, formatted: `${fiber} g` },
      carbs: { raw: carbs, formatted: `${carbs} g` },
      netCarbs: { raw: netCarbs, formatted: `${netCarbs} g` },
      fat: { raw: fat, formatted: `${fat} g` },
      potassium: { raw: potassium, formatted: `${potassium} mg` },
      calcium: { raw: calcium, formatted: `${calcium} mg` },
      iron: { raw: iron, formatted: `${iron} mg` },
      healthScore: { raw: score, formatted: `${score} / 10` },
    },
    benefits,
    bestTime,
    didYouKnow: data.description ? data.description.slice(0, 160) + '...' : undefined,
  };
}

// Popular Preset Comparisons
export const POPULAR_COMPARISONS = [
  { label: 'Almonds vs Walnuts', foodA: 'almonds', foodB: 'walnuts', emoji: '🌰' },
  { label: 'Apple vs Banana', foodA: 'apple', foodB: 'banana', emoji: '🍎' },
  { label: 'Spinach vs Broccoli', foodA: 'spinach', foodB: 'broccoli', emoji: '🥦' },
  { label: 'Salmon vs Chicken Breast', foodA: 'salmon', foodB: 'chicken-breast', emoji: '🐟' },
  { label: 'Pecans vs Almonds', foodA: 'pecans', foodB: 'almonds', emoji: '🥜' },
  { label: 'Oats vs Quinoa', foodA: 'oats', foodB: 'quinoa', emoji: '🌾' },
  { label: 'Blueberry vs Strawberry', foodA: 'blueberry', foodB: 'strawberry', emoji: '🫐' },
  { label: 'Chia Seeds vs Flax Seeds', foodA: 'chia-seeds', foodB: 'flax-seeds', emoji: '🌱' },
];

// Extract full unique catalog for searchable combobox
export function getAllUniqueFoods(): Array<{
  id: string;
  name: string;
  category: string;
  image: string;
  calories: string;
  rating: number;
}> {
  const map = new Map<string, any>();
  for (const key of Object.keys(detailsMap)) {
    const item = detailsMap[key];
    if (!item || !item.name) continue;
    const normalizedName = item.name.trim().toLowerCase();
    if (!map.has(normalizedName)) {
      const rawRating = Number(item.healthScore?.overall ?? item.score ?? item.rating ?? 8.5);
      map.set(normalizedName, {
        id: item.id || key,
        name: item.name,
        category: item.category || 'General',
        image: item.image,
        calories: item.calories || '100 kcal',
        rating: rawRating > 10 ? Number((rawRating / 10).toFixed(1)) : rawRating,
      });
    }
  }
  return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
}
