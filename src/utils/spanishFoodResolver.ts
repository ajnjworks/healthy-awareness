import type { Metadata } from 'next';
import foodGuidesEsRaw from '../data/locales/es/foodGuidesEs.json';
import allRecipesIndexEsRaw from '../data/locales/es/allRecipesIndexEs.json';
import { getHindiFoodPathIfPublished } from './hindiFoodResolver';
import { getTamilFoodPathIfPublished } from './tamilFoodResolver';
import { resolveFoodDetailProps, type ResolvedFoodPageProps } from './foodDetailResolver';
import { createPageMetadata, DEFAULT_OG_IMAGE, SITE_URL } from './seoBase';

export interface SpanishFoodGuideOverride {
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

const ES_FOOD_GUIDES = foodGuidesEsRaw as Record<string, SpanishFoodGuideOverride>;
const ES_RECIPE_MAP = new Map(
  (allRecipesIndexEsRaw as Array<{
    id: string;
    title: string;
    category: string;
    prepTime: string;
    calories?: string;
    difficulty?: string;
    description: string;
    image: string;
    badgeColor: string;
  }>).map((r) => [r.id.toLowerCase(), r])
);

const NUTRIENT_LABEL_ES: Record<string, string> = {
  'Energy / Cal': 'Energía / Cal',
  Calories: 'Calorías',
  Carbs: 'Carbohidratos',
  Carbohydrates: 'Carbohidratos',
  Protein: 'Proteína',
  Fiber: 'Fibra',
  Fibre: 'Fibra',
  Sugars: 'Azúcares',
  Sugar: 'Azúcares',
  Fat: 'Grasas',
  'Total Fat': 'Grasas Totales',
  Potassium: 'Potasio',
  'Vit C': 'Vitamina C',
  'Vitamin C': 'Vitamina C',
  'Vitamin E': 'Vitamina E',
  'Vitamin K': 'Vitamina K',
  'Vitamin A': 'Vitamina A',
  'Vitamin D': 'Vitamina D',
  'Vitamin B6': 'Vitamina B6',
  Water: 'Agua',
  Calcium: 'Calcio',
  Iron: 'Hierro',
  Magnesium: 'Magnesio',
  Zinc: 'Zinc',
  Folate: 'Folato',
  'Omega-3': 'Omega-3',
  Choline: 'Colina',
};

function translateNutrientLabel(label: string): string {
  return NUTRIENT_LABEL_ES[label] || NUTRIENT_LABEL_ES[label.trim()] || label;
}

export function getSpanishFoodStaticParams(): Array<{ category: string; id: string }> {
  return Object.entries(ES_FOOD_GUIDES).map(([id, guide]) => ({
    category: guide.categorySlug,
    id,
  }));
}

export function isSpanishFoodPublished(rawId: string, categorySlug?: string): boolean {
  const id = decodeURIComponent(rawId || '').toLowerCase().trim();
  const guide = ES_FOOD_GUIDES[id];
  if (!guide) return false;
  if (categorySlug && guide.categorySlug !== categorySlug) return false;
  return true;
}

export function getSpanishFoodPathIfPublished(rawId: string): string | undefined {
  const id = decodeURIComponent(rawId || '').toLowerCase().trim();
  const guide = ES_FOOD_GUIDES[id];
  if (!guide) return undefined;
  return `/es/healthy-foods/${guide.categorySlug}/${id}/`;
}

export function resolveSpanishFoodDetailProps(rawId: string): ResolvedFoodPageProps {
  const resolved = resolveFoodDetailProps(rawId);
  const id = decodeURIComponent(rawId || '').toLowerCase().trim();
  const guide = ES_FOOD_GUIDES[id];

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
    const compGuide = ES_FOOD_GUIDES[compId];
    return {
      ...side,
      name: compGuide?.name || side.name,
      serving: typeof side.serving === 'string' ? side.serving.replace(/^Per /i, 'Por ') : side.serving,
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
    const simGuide = ES_FOOD_GUIDES[String(sim.id || '').toLowerCase().trim()];
    return simGuide ? { ...sim, name: simGuide.name } : sim;
  });

  const localizeComparedBenefits = (
    sourceBenefits: Array<{ title: string; desc: string; icon?: string }> | undefined,
    g: SpanishFoodGuideOverride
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
        const compGuide = ES_FOOD_GUIDES[String(resolved.comparedCompetitor.id || '').toLowerCase().trim()];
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
        const esRec = ES_RECIPE_MAP.get(String(rec.id).toLowerCase());
        return esRec
          ? {
              ...rec,
              title: esRec.title,
              category: esRec.category,
              prepTime: esRec.prepTime,
              difficulty: esRec.difficulty || rec.difficulty,
              description: esRec.description,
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

export function getSpanishFoodMetadata(rawId: string, categorySlug: string): Metadata {
  const id = decodeURIComponent(rawId || '').toLowerCase().trim();
  const guide = ES_FOOD_GUIDES[id];
  const resolved = resolveFoodDetailProps(id);
  const scoreVal = resolved.detailRecord?.healthScore?.overall ?? resolved.detailRecord?.rating;

  const name = guide?.name || resolved.detailRecord?.name || id;
  const description = guide?.description || resolved.detailRecord?.description || '';
  const image = resolved.detailRecord?.image || DEFAULT_OG_IMAGE;

  const hiPath = getHindiFoodPathIfPublished(id);
  const taPath = getTamilFoodPathIfPublished(id);

  return createPageMetadata({
    title:
      scoreVal !== undefined
        ? `${name} (${scoreVal}/10 Salud) — Nutrientes, Beneficios y Cómo Comerlo`
        : `${name} — Nutrientes, Calorías y Beneficios para la Salud`,
    description: description.slice(0, 160),
    path: `/es/healthy-foods/${categorySlug}/${id}`,
    locale: 'es_ES',
    keywords: [
      name,
      `${name} beneficios`,
      `${name} calorías y nutrientes`,
      guide?.type || 'alimentos saludables',
      'Healthy Awareness',
    ],
    image,
    languages: {
      en: `${SITE_URL}/healthy-foods/${categorySlug}/${id}/`,
      es: `${SITE_URL}/es/healthy-foods/${categorySlug}/${id}/`,
      ...(hiPath ? { hi: `${SITE_URL}${hiPath}` } : {}),
      ...(taPath ? { ta: `${SITE_URL}${taPath}` } : {}),
      'x-default': `${SITE_URL}/healthy-foods/${categorySlug}/${id}/`,
    },
  });
}
