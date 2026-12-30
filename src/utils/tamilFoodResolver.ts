import type { Metadata } from 'next';
import foodGuidesTaRaw from '../data/locales/ta/foodGuidesTa.json';
import allRecipesIndexTaRaw from '../data/locales/ta/allRecipesIndexTa.json';
import { resolveFoodDetailProps, type ResolvedFoodPageProps } from './foodDetailResolver';
import { isSpanishFoodPublished } from './spanishFoodResolver';
import { isHindiFoodPublished } from './hindiFoodResolver';
import { createPageMetadata, DEFAULT_OG_IMAGE, SITE_URL } from './seoBase';

export interface TamilFoodGuideOverride {
  categorySlug: string;
  name: string;
  badge: string;
  type: string;
  origin: string;
  bestFor: string;
  description: string;
  benefits: Array<{ title: string; desc: string }>;
  bestTime: {
    morning?: string;
    afternoon?: string;
    evening?: string;
    night?: string;
    avoid?: string;
  };
  howToEat: {
    title: string;
    bullets: string[];
  };
  didYouKnow: {
    fact: string;
  };
  faqs: Array<{ question: string; answer: string }>;
  comparisonBestFor?: string;
}

const TA_FOOD_GUIDES = foodGuidesTaRaw as Record<string, TamilFoodGuideOverride>;
const TA_RECIPE_MAP = new Map(
  (allRecipesIndexTaRaw as Array<{
    id: string;
    title: string;
    category: string;
    subCategory?: string;
    prepTime: string;
    calories?: string;
    difficulty?: string;
    description: string;
    image: string;
    badgeColor: string;
  }>).map((r) => [r.id.toLowerCase(), r])
);

const NUTRIENT_LABEL_TA: Record<string, string> = {
  'Energy / Cal': 'ஆற்றல் / கலோரி',
  Calories: 'கலோரிகள்',
  'Calories (100g dry)': 'கலோரிகள் (100 கி உலர்)',
  Carbs: 'கார்போஹைட்ரேட்',
  'Carbs (dry)': 'கார்போஹைட்ரேட் (உலர்)',
  Carbohydrates: 'கார்போஹைட்ரேட்',
  Protein: 'புரதம்',
  'Protein (dry)': 'புரதம் (உலர்)',
  Fiber: 'நார்ச்சத்து',
  Fibre: 'நார்ச்சத்து',
  'Fiber (dry)': 'நார்ச்சத்து (உலர்)',
  Sugars: 'இயற்கை சர்க்கரை',
  Sugar: 'இயற்கை சர்க்கரை',
  'Sugars / Lactose': 'சர்க்கரை / லாக்டோஸ்',
  Fat: 'கொழுப்பு',
  'Healthy Fat': 'ஆரோக்கியக் கொழுப்பு',
  'Total Fat': 'மொத்தக் கொழுப்பு',
  'Saturated Fat': 'நிறைவுற்ற கொழுப்பு',
  'Trans / Hardened Fat': 'டிரான்ஸ் கொழுப்பு',
  Potassium: 'பொட்டாசியம்',
  Sodium: 'சோடியம்',
  'Vit C': 'வைட்டமின் C',
  'Vitamin C': 'வைட்டமின் C',
  'Vitamin E': 'வைட்டமின் E',
  'Vit K': 'வைட்டமின் K',
  'Vitamin K': 'வைட்டமின் K',
  'Vit A': 'வைட்டமின் A',
  'Vit A (RAE)': 'வைட்டமின் A (RAE)',
  'Vitamin A': 'வைட்டமின் A',
  'Vitamin D': 'வைட்டமின் D',
  'Vitamin B6': 'வைட்டமின் B6',
  Water: 'நீர்ச்சத்து',
  Hydration: 'நீரேற்றம்',
  'Warm Water': 'வெதுவெதுப்பான நீர்',
  'Cool Water': 'குளிர்ந்த நீர்',
  Calcium: 'கால்சியம்',
  'Calcium (dry)': 'கால்சியம் (உலர்)',
  Iron: 'இரும்புச்சத்து',
  'Iron (dry)': 'இரும்புச்சத்து (உலர்)',
  Magnesium: 'மெக்னீசியம்',
  Zinc: 'துத்தநாகம்',
  Copper: 'தாமிரம்',
  Selenium: 'செலினியம்',
  Folate: 'ஃபோலேட்',
  'Omega-3': 'ஒமேகா-3',
  'Omega-3 ALA': 'ஒமேகா-3 ALA',
  Choline: 'கோலின்',
  'Beta-Carotene': 'பீட்டா-கரோட்டின்',
  Carotenoid: 'கரோட்டினாய்டு',
  Antioxidants: 'ஆன்டிஆக்ஸிடன்ட்கள்',
  Bioactive: 'உயிர்செயல் சேர்மம்',
  Enzyme: 'நொதி',
  Minerals: 'தாதுக்கள்',
  'Vitamins/Fiber': 'வைட்டமின் / நார்ச்சத்து',
  'Vitamins / Butyrate': 'வைட்டமின் / பியூட்டிரேட்',
  Energy: 'ஆற்றல்',
  Nutrition: 'ஊட்டச்சத்து',
  'Glycemic Index': 'கிளைசெமிக் குறியீடு',
  Basis: 'அடிப்படை',
  Caffeine: 'காஃபின்',
  Capsaicin: 'கேப்சைசின்',
  Asiaticoside: 'ஏசியாட்டிகோசைடு',
  'Additive Code': 'சேர்க்கை குறியீடு',
  'Common Codes': 'பொது குறியீடுகள்',
  Source: 'ஆதாரம்',
  'Process Risk': 'பதப்படுத்தும் அபாயம்',
  'Contaminant Risk': 'மாசு அபாயம்',
  'Phosphate Salts': 'பாஸ்பேட் உப்புகள்',
};

function translateNutrientLabel(label: string): string {
  return NUTRIENT_LABEL_TA[label] || NUTRIENT_LABEL_TA[label.trim()] || label;
}

export function getTamilFoodStaticParams(): Array<{ category: string; id: string }> {
  return Object.entries(TA_FOOD_GUIDES).map(([id, guide]) => ({
    category: guide.categorySlug,
    id,
  }));
}

export function isTamilFoodPublished(rawId: string, categorySlug?: string): boolean {
  const id = decodeURIComponent(rawId || '').toLowerCase().trim();
  const guide = TA_FOOD_GUIDES[id];
  if (!guide) return false;
  if (categorySlug && guide.categorySlug !== categorySlug) return false;
  return true;
}

export function getTamilFoodPathIfPublished(rawId: string): string | undefined {
  const id = decodeURIComponent(rawId || '').toLowerCase().trim();
  const guide = TA_FOOD_GUIDES[id];
  if (!guide) return undefined;
  return `/ta/healthy-foods/${guide.categorySlug}/${id}/`;
}

export function resolveTamilFoodDetailProps(rawId: string): ResolvedFoodPageProps {
  const resolved = resolveFoodDetailProps(rawId);
  const id = decodeURIComponent(rawId || '').toLowerCase().trim();
  const guide = TA_FOOD_GUIDES[id];

  if (!guide) {
    return resolved;
  }

  const baseRecord = resolved.detailRecord;
  const baseBenefits = Array.isArray(baseRecord.benefits) ? baseRecord.benefits : [];

  const mergedBenefits = guide.benefits.map((b, idx) => ({
    ...(baseBenefits[idx] || {}),
    title: b.title,
    description: b.desc,
    desc: b.desc,
  }));

  const translatedRings = Array.isArray(baseRecord.nutritionRings)
    ? baseRecord.nutritionRings.map((ring: { label?: string; amount?: string; percentage?: number }) => ({
        ...ring,
        label: translateNutrientLabel(String(ring.label || '')),
      }))
    : baseRecord.nutritionRings;

  const translatedQuickNutrients = Array.isArray(baseRecord.quickNutrients)
    ? baseRecord.quickNutrients.map((item: { label?: string; value?: string }) => ({
        ...item,
        label: translateNutrientLabel(String(item.label || '')),
      }))
    : baseRecord.quickNutrients;

  const localizeComparisonSide = (side: any) => {
    if (!side || !side.name) return side;
    const compId = String(side.id || '').toLowerCase().trim();
    const compGuide = TA_FOOD_GUIDES[compId];
    return {
      ...side,
      name: compGuide?.name || side.name,
      serving: typeof side.serving === 'string' ? side.serving.replace(/^Per /i, 'அளவு: ') : side.serving,
      bestFor: compGuide?.comparisonBestFor || compGuide?.bestFor || side.bestFor,
    };
  };

  const mergedComparison = baseRecord.comparison
    ? {
        target: localizeComparisonSide({
          ...baseRecord.comparison.target,
          id: baseRecord.comparison.target?.id || id,
          name: guide.name,
          bestFor: guide.comparisonBestFor || baseRecord.comparison.target?.bestFor,
        }),
        competitor: localizeComparisonSide(baseRecord.comparison.competitor),
      }
    : undefined;

  const localizedSimilarFoods = resolved.similarFoods.map((sim) => {
    const simGuide = TA_FOOD_GUIDES[String(sim.id || '').toLowerCase().trim()];
    return simGuide ? { ...sim, name: simGuide.name } : sim;
  });

  const localizeComparedBenefits = (
    sourceBenefits: Array<{ title: string; desc: string; icon?: string }> | undefined,
    g: TamilFoodGuideOverride
  ) =>
    g.benefits.slice(0, 3).map((b, idx) => ({
      title: b.title,
      desc: b.desc,
      icon: sourceBenefits?.[idx]?.icon || (idx === 0 ? 'Heart' : idx === 1 ? 'Brain' : 'Sun'),
    }));

  const localizedTarget = resolved.comparedTarget
    ? {
        ...resolved.comparedTarget,
        name: guide.name,
        category: guide.type,
        description: guide.description,
        benefits: localizeComparedBenefits(resolved.comparedTarget.benefits, guide),
      }
    : undefined;

  const localizedCompetitor = resolved.comparedCompetitor
    ? (() => {
        const compGuide = TA_FOOD_GUIDES[String(resolved.comparedCompetitor.id || '').toLowerCase().trim()];
        return compGuide
          ? {
              ...resolved.comparedCompetitor,
              name: compGuide.name,
              category: compGuide.type,
              description: compGuide.description,
              benefits: localizeComparedBenefits(resolved.comparedCompetitor.benefits, compGuide),
            }
          : resolved.comparedCompetitor;
      })()
    : undefined;

  const localizedRecipes = Array.isArray(baseRecord.recipes)
    ? baseRecord.recipes.map((rec: any) => {
        if (!rec || typeof rec !== 'object' || !rec.id) return rec;
        const taRec = TA_RECIPE_MAP.get(String(rec.id).toLowerCase());
        return taRec
          ? {
              ...rec,
              title: taRec.title,
              category: taRec.subCategory || taRec.category,
              prepTime: taRec.prepTime,
              difficulty: taRec.difficulty || rec.difficulty,
              description: taRec.description,
            }
          : rec;
      })
    : baseRecord.recipes;

  return {
    foodKey: resolved.foodKey,
    detailRecord: {
      ...baseRecord,
      name: guide.name,
      badge: guide.badge,
      type: guide.type,
      origin: guide.origin,
      bestFor: guide.bestFor,
      description: guide.description,
      benefits: mergedBenefits,
      nutritionRings: translatedRings,
      quickNutrients: translatedQuickNutrients,
      bestTime: guide.bestTime,
      howToEat: {
        ...(typeof baseRecord.howToEat === 'object' ? baseRecord.howToEat : {}),
        title: guide.howToEat.title,
        bullets: guide.howToEat.bullets,
      },
      didYouKnow: {
        ...(typeof baseRecord.didYouKnow === 'object' ? baseRecord.didYouKnow : {}),
        fact: guide.didYouKnow.fact,
      },
      faqs: guide.faqs,
      ...(localizedRecipes ? { recipes: localizedRecipes } : {}),
      ...(mergedComparison ? { comparison: mergedComparison } : {}),
    },
    similarFoods: localizedSimilarFoods,
    comparedTarget: localizedTarget,
    comparedCompetitor: localizedCompetitor,
  };
}

export function getTamilFoodMetadata(rawId: string, categorySlug: string): Metadata {
  const id = decodeURIComponent(rawId || '').toLowerCase().trim();
  const guide = TA_FOOD_GUIDES[id];
  const resolved = resolveFoodDetailProps(id);
  const scoreVal = resolved.detailRecord?.healthScore?.overall ?? resolved.detailRecord?.rating;

  const name = guide?.name || resolved.detailRecord?.name || id;
  const description = guide?.description || resolved.detailRecord?.description || '';
  const image = resolved.detailRecord?.image || DEFAULT_OG_IMAGE;

  const hasEs = isSpanishFoodPublished(id, categorySlug);
  const hasHi = isHindiFoodPublished(id, categorySlug);

  return createPageMetadata({
    title:
      scoreVal !== undefined
        ? `${name} (${scoreVal}/10 ஆரோக்கிய மதிப்பீடு) — சத்துகள், நன்மைகள் & உண்ணும் முறை`
        : `${name} — ஊட்டச்சத்து, கலோரிகள் & ஆரோக்கிய நன்மைகள்`,
    description: description.slice(0, 160),
    path: `/ta/healthy-foods/${categorySlug}/${id}`,
    locale: 'ta_IN',
    keywords: [
      name,
      `${name} நன்மைகள்`,
      `${name} ஊட்டச்சத்து மற்றும் கலோரிகள்`,
      guide?.type || 'ஆரோக்கிய உணவு',
      'Healthy Awareness',
    ],
    image,
    languages: {
      en: `${SITE_URL}/healthy-foods/${categorySlug}/${id}/`,
      ...(hasEs ? { es: `${SITE_URL}/es/healthy-foods/${categorySlug}/${id}/` } : {}),
      ...(hasHi ? { hi: `${SITE_URL}/hi/healthy-foods/${categorySlug}/${id}/` } : {}),
      ta: `${SITE_URL}/ta/healthy-foods/${categorySlug}/${id}/`,
      'x-default': `${SITE_URL}/healthy-foods/${categorySlug}/${id}/`,
    },
  });
}
