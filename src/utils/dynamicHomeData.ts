import homeShowcaseRaw from '../data/homeShowcaseData.json';
import { ALMONDS_DATA } from '../data/foodsData';
import { FoodItem } from '../types/food';
import type { SupportedLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/getDictionary';
import { getCachedLocaleSpotlight } from './localeSpotlightLoader';

const productDetailsRaw = homeShowcaseRaw as Record<string, any>;

function getLocaleSpotlightOverride(
  foodId: string | undefined,
  locale: SupportedLocale = 'en',
  externalMap?: Record<string, any>
) {
  if (!foodId || locale === 'en') return undefined;
  const map = externalMap || getCachedLocaleSpotlight(locale);
  const key = foodId.toLowerCase().trim();
  return map?.[key];
}

function getLocalizedCategoryName(
  slug: string,
  fallbackName: string,
  locale: SupportedLocale = 'en'
): string {
  if (locale === 'en') return fallbackName;
  const dict = getDictionary(locale) as any;
  return dict?.categoryNames?.[slug] || fallbackName;
}

function localizeViewsCount(viewsText: string, locale: SupportedLocale = 'en'): string {
  if (locale === 'en') return viewsText;
  const unit =
    locale === 'ta' ? 'பார்வைகள்' : locale === 'hi' ? 'व्यूज़' : locale === 'es' ? 'vistas' : 'views';
  return String(viewsText || '1.1k views').replace(/\s*views\b/i, ` ${unit}`);
}

export interface CategoryMeta {
  slug: string;
  name: string;
  count: number;
}

export const CATEGORY_META: Record<string, CategoryMeta> = {
  fruits: { slug: 'fruits', name: 'Fruits', count: 126 },
  vegetables: { slug: 'vegetables', name: 'Vegetables', count: 98 },
  greens: { slug: 'greens', name: 'Spinach & Leafy Greens', count: 35 },
  'nuts-seeds': { slug: 'nuts-seeds', name: 'Nuts & Seeds', count: 65 },
  seeds: { slug: 'seeds', name: 'Seeds', count: 50 },
  'grains-cereals': { slug: 'grains-cereals', name: 'Grains & Cereals', count: 89 },
  millets: { slug: 'millets', name: 'Millets', count: 64 },
  pulses: { slug: 'pulses', name: 'Pulses & Legumes', count: 80 },
  fishes: { slug: 'fishes', name: 'Fishes & Seafood', count: 143 },
  meats: { slug: 'meats', name: 'Meats & Poultry', count: 150 },
  eggs: { slug: 'eggs', name: 'Eggs', count: 60 },
  dairy: { slug: 'dairy', name: 'Milk & Dairy', count: 62 },
  'cooking-oils': { slug: 'cooking-oils', name: 'Cooking Oils', count: 52 },
  beverages: { slug: 'beverages', name: 'Healthy Beverages', count: 170 },
  sweeteners: { slug: 'sweeteners', name: 'Natural Sweeteners', count: 48 },
  spices: { slug: 'spices', name: 'Spices & Herbs', count: 59 },
  sprouts: { slug: 'sprouts', name: 'Sprouts & Microgreens', count: 73 },
  groceries: { slug: 'groceries', name: 'Groceries & Pantry', count: 67 },
};

export function getCategorySlug(category?: string): string {
  if (!category) return 'fruits';
  const c = category.toLowerCase();
  if (c.includes('sprout') || c.includes('microgreen')) return 'sprouts';
  if (c.includes('spinach') || c.includes('green') || c.includes('keerai')) return 'greens';
  if (c.includes('fruit')) return 'fruits';
  if (c.includes('vegetable')) return 'vegetables';
  if (c.includes('millet')) return 'millets';
  if (c.includes('pulse') || c.includes('dal') || c.includes('legume')) return 'pulses';
  if (c.includes('grain') || c.includes('cereal') || c.includes('bread') || c.includes('bakery')) return 'grains-cereals';
  if (c.includes('nut')) return 'nuts-seeds';
  if (c.includes('seed')) return 'seeds';
  if (c.includes('fish') || c.includes('seafood')) return 'fishes';
  if (c.includes('meat') || c.includes('poultry')) return 'meats';
  if (c.includes('egg')) return 'eggs';
  if (c.includes('oil')) return 'cooking-oils';
  if (c.includes('milk') || c.includes('dairy')) return 'dairy';
  if (c.includes('beverage') || c.includes('drink')) return 'beverages';
  if (c.includes('sweetener') || c.includes('sugar')) return 'sweeteners';
  if (c.includes('spice') || c.includes('herb')) return 'spices';
  if (c.includes('grocer') || c.includes('pantry') || c.includes('snack')) return 'groceries';
  return 'fruits';
}

export function getCategoryMeta(category?: string): CategoryMeta {
  const slug = getCategorySlug(category);
  return CATEGORY_META[slug] || { slug, name: category || 'Healthy Foods', count: 50 };
}

export function getCategoryDisplayName(category?: string): string {
  return getCategoryMeta(category).name;
}

export interface DailyPickItem {
  id: string;
  slug?: string;
  name: string;
  category: string;
  categorySlug: string;
  routeCategorySlug?: string;
  categoryDisplayName: string;
  badge: string;
  badgeType: string;
  rating: number;
  image: string;
  bullets: string[];
}

export interface DynamicTrendingItem {
  id: string;
  slug?: string;
  name: string;
  category: string;
  categorySlug: string;
  routeCategorySlug?: string;
  badge: string;
  badgeType: string;
  views: string;
  image: string;
}

// Curated list of verified spotlight foods with high-resolution webp images in public/
export const SPOTLIGHT_FOOD_IDS = [
  // Fruits
  'apple', 'banana', 'mango', 'orange', 'pomegranate', 'blueberry', 'avocado', 'papaya', 'guava', 'watermelon', 'strawberry', 'kiwi', 'date', 'dragon-fruit', 'custard-apple', 'amla', 'fig',
  // Vegetables
  'carrot', 'beetroot', 'sweet-potato', 'broccoli', 'tomato', 'bitter-gourd', 'lady-finger', 'cucumber', 'radish', 'drumstick', 'pumpkin', 'ash-gourd',
  // Greens
  'spinach', 'moringa-leaves', 'fenugreek-leaves',
  // Nuts & Seeds
  'almonds', 'walnuts', 'chia-seeds', 'flax-seeds', 'pumpkin-seeds', 'pistachios', 'cashews', 'sunflower-seeds', 'sesame-seeds', 'hemp-seeds',
  // Fishes & Seafood
  'salmon', 'mackerel', 'indian-mackerel', 'sardine', 'tuna',
  // Millets & Grains
  'finger-millet', 'pearl-millet', 'foxtail-millet', 'kodo-millet', 'barnyard-millet', 'proso-millet', 'barley', 'brown-rice', 'quinoa', 'oats',
  // Pulses
  'toor-dal', 'moong-dal', 'chana-dal', 'urad-dal', 'chickpeas', 'rajma', 'horse-gram',
  // Dairy & Eggs
  'chicken-egg', 'duck-egg', 'quail-egg', 'whole-milk', 'paneer', 'ghee',
  // Spices & Herbs
  'ginger', 'garlic', 'turmeric', 'cinnamon', 'black-pepper', 'cardamom',
  // Sprouts & Beverages
  'mung-bean-sprouts', 'alfalfa-sprouts', 'green-tea'
];

export function getFoodBulletPoints(food: any): string[] {
  if (Array.isArray(food?.benefits) && food.benefits.length >= 4) {
    return food.benefits.slice(0, 4).map((b: any) =>
      typeof b === 'string' ? b : (b.title || b.name || b.description || 'Health & Vitality')
    );
  }
  const bestFor = food?.bestFor || 'Daily Vitality';
  const category = (food?.category || '').toLowerCase();
  return [
    `Rich in bioavailable ${food?.type || 'essential nutrients'} & vitality`,
    `Naturally supports ${bestFor.toLowerCase()}`,
    category.includes('fruit') || category.includes('vegetable')
      ? 'Packed with natural antioxidants & cellular protection'
      : category.includes('millet') || category.includes('grain')
      ? 'High in complex fiber for sustained clean energy'
      : category.includes('pulse') || category.includes('egg') || category.includes('fish') || category.includes('meat')
      ? 'Excellent source of quality protein & amino acids'
      : category.includes('seed') || category.includes('nut')
      ? 'Rich in healthy essential fatty acids & minerals'
      : 'Wholesome nutrition supporting metabolic wellness',
    'Supports optimal digestive health and everyday balance',
  ];
}

function resolveShowcaseRecord(foodId?: string): Record<string, any> | undefined {
  if (!foodId) return undefined;
  const rawId = foodId.toLowerCase().trim();
  const map = productDetailsRaw as Record<string, any>;
  if (map[rawId]) return map[rawId];
  return Object.values(map).find(
    (item: any) =>
      item?.id?.toLowerCase() === rawId ||
      item?.name?.toLowerCase() === rawId ||
      item?.id?.toLowerCase().replace(/-/g, '') === rawId.replace(/-/g, '')
  );
}

export function formatFoodForDailyPick(
  foodId: string,
  locale: SupportedLocale = 'en',
  spotlightMap?: Record<string, any>
): DailyPickItem {
  const rawItem = resolveShowcaseRecord(foodId) || ALMONDS_DATA;
  const actualId = rawItem.id || foodId;
  const meta = getCategoryMeta(rawItem.category);
  const override =
    getLocaleSpotlightOverride(actualId, locale, spotlightMap) ||
    getLocaleSpotlightOverride(foodId, locale, spotlightMap);
  const localizedCat = getLocalizedCategoryName(meta.slug, meta.name, locale);
  const localizedBullets =
    override && Array.isArray(override.benefits) && override.benefits.length >= 4
      ? override.benefits.slice(0, 4).map((b: any) => b.title || b.desc)
      : undefined;

  return {
    id: actualId,
    slug: foodId,
    name: override?.name || rawItem.name || 'Almonds',
    category: localizedCat,
    categorySlug: meta.slug,
    routeCategorySlug: override?.categorySlug || meta.slug,
    categoryDisplayName: localizedCat,
    badge: override?.badge || rawItem.badge || 'Super Food',
    badgeType: rawItem.badgeType || 'superfood',
    rating: rawItem.rating || 5,
    image: rawItem.image || '/nuts-seeds/images/almonds.webp',
    bullets: localizedBullets || getFoodBulletPoints(rawItem),
  };
}

// Category Pools for Trending Today to guarantee 5 distinct categories every time
export const TRENDING_CATEGORY_POOLS = [
  // Group 1: Fruits
  ['apple', 'banana', 'mango', 'pomegranate', 'blueberry', 'avocado', 'papaya', 'guava', 'watermelon', 'strawberry', 'kiwi', 'dragon-fruit', 'amla'],
  // Group 2: Vegetables & Greens
  ['spinach', 'moringa-leaves', 'fenugreek-leaves', 'carrot', 'beetroot', 'sweet-potato', 'broccoli', 'tomato', 'bitter-gourd', 'lady-finger'],
  // Group 3: Fishes, Eggs & Dairy
  ['salmon', 'mackerel', 'indian-mackerel', 'sardine', 'tuna', 'chicken-egg', 'duck-egg', 'quail-egg', 'paneer', 'whole-milk', 'ghee'],
  // Group 4: Nuts, Seeds & Millets
  ['almonds', 'walnuts', 'chia-seeds', 'flax-seeds', 'pumpkin-seeds', 'pistachios', 'cashews', 'finger-millet', 'pearl-millet', 'foxtail-millet', 'quinoa', 'oats'],
  // Group 5: Pulses, Sprouts, Beverages & Spices
  ['chickpeas', 'rajma', 'moong-dal', 'mung-bean-sprouts', 'alfalfa-sprouts', 'green-tea', 'turmeric', 'ginger', 'garlic']
];

const NON_VEG_HOME_CATEGORIES = new Set(['meats', 'fishes', 'eggs']);

function isVegShowcaseId(foodId: string): boolean {
  const raw = resolveShowcaseRecord(foodId);
  if (!raw) return true;
  const slug = getCategorySlug(raw.category);
  return !NON_VEG_HOME_CATEGORIES.has(slug);
}

export function getRandomDailyPick(
  excludeId?: string,
  vegOnly = false,
  locale: SupportedLocale = 'en'
): DailyPickItem {
  const excludedRecord = resolveShowcaseRecord(excludeId);
  const excludedActualId = excludedRecord?.id;
  let eligible = excludeId
    ? SPOTLIGHT_FOOD_IDS.filter(
        (id) => id !== excludeId && resolveShowcaseRecord(id)?.id !== excludedActualId
      )
    : SPOTLIGHT_FOOD_IDS;
  if (vegOnly) {
    const vegEligible = eligible.filter(isVegShowcaseId);
    if (vegEligible.length > 0) eligible = vegEligible;
  }
  const randomIndex = Math.floor(Math.random() * eligible.length);
  const selectedId = eligible[randomIndex] || 'almonds';
  return formatFoodForDailyPick(selectedId, locale);
}

function buildTrendingFoods(
  chooseFromPool: (candidates: string[], index: number) => string,
  excludeDailyId?: string,
  vegOnly = false,
  locale: SupportedLocale = 'en',
  spotlightMap?: Record<string, any>
): DynamicTrendingItem[] {
  const viewsList = ['1.5k views', '1.3k views', '1.1k views', '980 views', '870 views', '760 views'];
  const excludedActualId = resolveShowcaseRecord(excludeDailyId)?.id;
  const seenIds = new Set<string>();
  const results: DynamicTrendingItem[] = [];

  TRENDING_CATEGORY_POOLS.forEach((pool, index) => {
    let candidates = pool.filter((id) => {
      const recId = resolveShowcaseRecord(id)?.id || id;
      return id !== excludeDailyId && recId !== excludedActualId && !seenIds.has(recId);
    });
    if (vegOnly) {
      const vegCandidates = candidates.filter(isVegShowcaseId);
      if (vegCandidates.length > 0) candidates = vegCandidates;
    }
    const chosenId = chooseFromPool(candidates.length > 0 ? candidates : pool, index);
    const raw = resolveShowcaseRecord(chosenId) || ALMONDS_DATA;
    const itemId = raw.id || chosenId;
    if (seenIds.has(itemId)) return;
    seenIds.add(itemId);
    const meta = getCategoryMeta(raw.category);
    const override =
      getLocaleSpotlightOverride(itemId, locale, spotlightMap) ||
      getLocaleSpotlightOverride(chosenId, locale, spotlightMap);
    const rawViews = raw.views
      ? (typeof raw.views === 'number' ? (raw.views >= 1000 ? (raw.views / 1000).toFixed(1) + 'k' : raw.views) + ' views' : raw.views)
      : (viewsList[index] || '1.1k views');
    results.push({
      id: itemId,
      slug: chosenId,
      name: override?.name || raw.name || 'Healthy Food',
      category: getLocalizedCategoryName(meta.slug, meta.name, locale),
      categorySlug: meta.slug,
      routeCategorySlug: override?.categorySlug || meta.slug,
      badge: override?.badge || raw.badge || 'Super Food',
      badgeType: raw.badgeType || 'superfood',
      views: localizeViewsCount(String(rawViews), locale),
      image: raw.image || '/fruits/images/apple.webp',
    });
  });

  return results;
}

export function getInitialTrendingFoods(
  excludeDailyId?: string,
  vegOnly = false,
  locale: SupportedLocale = 'en',
  spotlightMap?: Record<string, any>
): DynamicTrendingItem[] {
  return buildTrendingFoods((candidates) => candidates[0], excludeDailyId, vegOnly, locale, spotlightMap);
}

export function getRandomTrendingFoods(
  excludeDailyId?: string,
  vegOnly = false,
  locale: SupportedLocale = 'en',
  spotlightMap?: Record<string, any>
): DynamicTrendingItem[] {
  return buildTrendingFoods(
    (candidates) => candidates[Math.floor(Math.random() * candidates.length)] || candidates[0],
    excludeDailyId,
    vegOnly,
    locale,
    spotlightMap
  );
}

export function getTrendingFoodsByIds(
  ids: string[],
  locale: SupportedLocale = 'en',
  spotlightMap?: Record<string, any>
): DynamicTrendingItem[] {
  const viewsList = ['1.5k views', '1.3k views', '1.1k views', '980 views', '870 views', '760 views'];
  const seenIds = new Set<string>();
  const items: DynamicTrendingItem[] = [];
  ids.forEach((id, index) => {
    const raw = resolveShowcaseRecord(id) || ALMONDS_DATA;
    const itemId = raw.id || id;
    if (seenIds.has(itemId)) return;
    seenIds.add(itemId);
    const meta = getCategoryMeta(raw.category);
    const override =
      getLocaleSpotlightOverride(itemId, locale, spotlightMap) ||
      getLocaleSpotlightOverride(id, locale, spotlightMap);
    const rawViews = raw.views
      ? (typeof raw.views === 'number' ? (raw.views >= 1000 ? (raw.views / 1000).toFixed(1) + 'k' : raw.views) + ' views' : raw.views)
      : (viewsList[index] || '1.1k views');
    items.push({
      id: itemId,
      slug: id,
      name: override?.name || raw.name || 'Healthy Food',
      category: getLocalizedCategoryName(meta.slug, meta.name, locale),
      categorySlug: meta.slug,
      routeCategorySlug: override?.categorySlug || meta.slug,
      badge: override?.badge || raw.badge || 'Super Food',
      badgeType: raw.badgeType || 'superfood',
      views: localizeViewsCount(String(rawViews), locale),
      image: raw.image || '/fruits/images/apple.webp',
    });
  });
  return items;
}

export function getShowcaseFood(
  foodId?: string,
  locale: SupportedLocale = 'en',
  spotlightMap?: Record<string, any>
): FoodItem {
  const rawItem = (foodId ? resolveShowcaseRecord(foodId) : undefined) || ALMONDS_DATA;
  const actualId = rawItem.id || foodId || 'almonds';
  const override =
    getLocaleSpotlightOverride(actualId, locale, spotlightMap) ||
    getLocaleSpotlightOverride(foodId, locale, spotlightMap);

  const rawBenefits =
    Array.isArray(rawItem.benefits) && rawItem.benefits.length >= 3
      ? rawItem.benefits
      : ALMONDS_DATA.benefits;

  const safeBenefits =
    override && Array.isArray(override.benefits) && override.benefits.length > 0
      ? override.benefits.map((b: any, idx: number) => ({
          ...(rawBenefits[idx] || {}),
          title: b.title,
          description: b.desc,
          desc: b.desc,
        }))
      : rawBenefits;

  const baseRings =
    Array.isArray(rawItem.nutritionRings) && rawItem.nutritionRings.length > 0
      ? rawItem.nutritionRings
      : ALMONDS_DATA.nutritionRings;

  const safeNutritionRings =
    override && Array.isArray(override.ringLabels)
      ? baseRings.map((ring: any, idx: number) => ({
          ...ring,
          label: override.ringLabels[idx] || ring.label,
        }))
      : baseRings;

  const baseQuick =
    Array.isArray(rawItem.quickNutrients) && rawItem.quickNutrients.length > 0
      ? rawItem.quickNutrients
      : ALMONDS_DATA.quickNutrients;

  const safeQuickNutrients =
    override && Array.isArray(override.quickLabels)
      ? baseQuick.map((q: any, idx: number) => ({
          ...q,
          label: override.quickLabels[idx] || q.label,
        }))
      : baseQuick;

  const rawComparison =
    rawItem.comparison && rawItem.comparison.target && rawItem.comparison.competitor
      ? rawItem.comparison
      : {
          target: {
            id: actualId,
            name: rawItem.name || 'Selected Food',
            serving: 'Per 100g',
            image: rawItem.image,
            calories: rawItem.calories || '120 kcal',
            protein: '3.5g',
            fiber: '4.0g',
            fat: '1.2g',
          },
          competitor: ALMONDS_DATA.comparison.competitor,
        };

  const localizeComparisonSide = (side: any, sideOverride?: any) => {
    if (!side) return side;
    const compId = String(side.id || '').toLowerCase().trim();
    const resolvedSide = sideOverride || getLocaleSpotlightOverride(compId, locale, spotlightMap);
    let localizedServing = side.serving;
    if (locale !== 'en' && typeof side.serving === 'string') {
      localizedServing = side.serving
        .replace(
          /^Per /i,
          locale === 'ta' ? 'அளவு: ' : locale === 'hi' ? 'मात्रा: ' : 'Porción: '
        )
        .replace(/\bDry\b/gi, locale === 'ta' ? 'உலர்ந்தது' : locale === 'hi' ? 'सूखा' : 'Seco')
        .replace(/\bFresh\b/gi, locale === 'ta' ? 'புதியது' : locale === 'hi' ? 'ताज़ा' : 'Fresco')
        .replace(/\bRaw\b/gi, locale === 'ta' ? 'பச்சையானது' : locale === 'hi' ? 'कच्चा' : 'Crudo')
        .replace(/\bCooked\b/gi, locale === 'ta' ? 'சமைத்தது' : locale === 'hi' ? 'पका हुआ' : 'Cocido');
    }
    return {
      ...side,
      ...(resolvedSide?.name ? { name: resolvedSide.name } : {}),
      serving: localizedServing,
      bestFor: resolvedSide?.comparisonBestFor || resolvedSide?.bestFor || side.bestFor,
    };
  };

  const safeComparison = {
    target: localizeComparisonSide(
      { ...rawComparison.target, id: rawComparison.target?.id || actualId },
      override
    ),
    competitor: localizeComparisonSide(rawComparison.competitor),
  };

  const safeBestTime =
    override?.bestTime && typeof override.bestTime === 'object' && Object.keys(override.bestTime).length > 0
      ? override.bestTime
      : rawItem.bestTime && typeof rawItem.bestTime === 'object'
      ? rawItem.bestTime
      : typeof rawItem.bestTime === 'string' && rawItem.bestTime.trim().length > 0
      ? { afternoon: rawItem.bestTime.trim() }
      : ALMONDS_DATA.bestTime;

  return {
    ...ALMONDS_DATA,
    ...rawItem,
    ...(override
      ? {
          name: override.name || rawItem.name,
          badge: override.badge || rawItem.badge,
          type: override.type || rawItem.type,
          origin: override.origin || rawItem.origin,
          bestFor: override.bestFor || rawItem.bestFor,
          description: override.description || rawItem.description,
          ...(Array.isArray(override.recipes) ? { recipes: override.recipes } : {}),
        }
      : {}),
    benefits: safeBenefits,
    nutritionRings: safeNutritionRings,
    quickNutrients: safeQuickNutrients,
    comparison: safeComparison,
    bestTime: safeBestTime,
    healthScore: rawItem.healthScore ?? 9.3,
  };
}
