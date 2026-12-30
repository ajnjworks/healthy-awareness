import type { Metadata } from 'next';
import foodGuidesHiRaw from '../data/locales/hi/foodGuidesHi.json';
import allRecipesIndexHiRaw from '../data/locales/hi/allRecipesIndexHi.json';
import { getTamilFoodPathIfPublished } from './tamilFoodResolver';
import { resolveFoodDetailProps, type ResolvedFoodPageProps } from './foodDetailResolver';
import { createPageMetadata, DEFAULT_OG_IMAGE, SITE_URL } from './seoBase';

export interface HindiFoodGuideOverride {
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

const HI_FOOD_GUIDES = foodGuidesHiRaw as Record<string, HindiFoodGuideOverride>;
const HI_RECIPE_MAP = new Map(
  (allRecipesIndexHiRaw as Array<{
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

const NUTRIENT_LABEL_HI: Record<string, string> = {
  'Energy / Cal': 'ऊर्जा / कैलोरी',
  Calories: 'कैलोरी',
  'Calories (100g dry)': 'कैलोरी (100 ग्राम सूखा)',
  Carbs: 'कार्बोहाइड्रेट',
  'Carbs (dry)': 'कार्बोहाइड्रेट (सूखा)',
  Carbohydrates: 'कार्बोहाइड्रेट',
  Protein: 'प्रोटीन',
  'Protein (dry)': 'प्रोटीन (सूखा)',
  Fiber: 'फाइबर',
  Fibre: 'फाइबर',
  'Fiber (dry)': 'फाइबर (सूखा)',
  Sugars: 'प्राकृतिक शर्करा',
  Sugar: 'प्राकृतिक शर्करा',
  'Sugars / Lactose': 'शर्करा / लैक्टोज़',
  Fat: 'वसा',
  'Healthy Fat': 'स्वस्थ वसा',
  'Total Fat': 'कुल वसा',
  'Saturated Fat': 'संतृप्त वसा',
  'Trans / Hardened Fat': 'ट्रांस वसा',
  Potassium: 'पोटैशियम',
  Sodium: 'सोडियम',
  'Vit C': 'विटामिन C',
  'Vitamin C': 'विटामिन C',
  'Vitamin E': 'विटामिन E',
  'Vit K': 'विटामिन K',
  'Vitamin K': 'विटामिन K',
  'Vit A': 'विटामिन A',
  'Vit A (RAE)': 'विटामिन A (RAE)',
  'Vitamin A': 'विटामिन A',
  'Vitamin D': 'विटामिन D',
  'Vitamin B6': 'विटामिन B6',
  Water: 'पानी',
  Hydration: 'जलयोजन',
  'Warm Water': 'गुनगुना पानी',
  'Cool Water': 'शीतल जल',
  Calcium: 'कैल्शियम',
  'Calcium (dry)': 'कैल्शियम (सूखा)',
  Iron: 'आयरन',
  'Iron (dry)': 'आयरन (सूखा)',
  Magnesium: 'मैग्नीशियम',
  Zinc: 'जिंक',
  Copper: 'कॉपर',
  Selenium: 'सेलेनियम',
  Folate: 'फोलेट',
  'Omega-3': 'ओमेगा-3',
  'Omega-3 ALA': 'ओमेगा-3 ALA',
  Choline: 'कोलीन',
  'Beta-Carotene': 'बीटा-कैरोटीन',
  Carotenoid: 'कैरोटीनॉइड',
  Antioxidants: 'एंटीऑक्सीडेंट्स',
  Bioactive: 'जैव-सक्रिय यौगिक',
  Enzyme: 'एंजाइम',
  Minerals: 'खनिज',
  'Vitamins/Fiber': 'विटामिन / फाइबर',
  'Vitamins / Butyrate': 'विटामिन / ब्यूटिरेट',
  Energy: 'ऊर्जा',
  Nutrition: 'पोषण',
  'Glycemic Index': 'ग्लाइसेमिक इंडेक्स',
  Basis: 'आधार',
  Caffeine: 'कैफीन',
  Capsaicin: 'कैप्सेसिन',
  Asiaticoside: 'एशियाटिकोसाइड',
  'Additive Code': 'एडिटिव कोड',
  'Common Codes': 'सामान्य कोड',
  Source: 'स्रोत',
  'Process Risk': 'प्रसंस्करण जोखिम',
  'Contaminant Risk': 'संदूषण जोखिम',
  'Phosphate Salts': 'फॉस्फेट लवण',
};

function translateNutrientLabel(label: string): string {
  return NUTRIENT_LABEL_HI[label] || NUTRIENT_LABEL_HI[label.trim()] || label;
}

export function getHindiFoodStaticParams(): Array<{ category: string; id: string }> {
  return Object.entries(HI_FOOD_GUIDES).map(([id, guide]) => ({
    category: guide.categorySlug,
    id,
  }));
}

export function isHindiFoodPublished(rawId: string, categorySlug?: string): boolean {
  const id = decodeURIComponent(rawId || '').toLowerCase().trim();
  const guide = HI_FOOD_GUIDES[id];
  if (!guide) return false;
  if (categorySlug && guide.categorySlug !== categorySlug) return false;
  return true;
}

export function getHindiFoodPathIfPublished(rawId: string): string | undefined {
  const id = decodeURIComponent(rawId || '').toLowerCase().trim();
  const guide = HI_FOOD_GUIDES[id];
  if (!guide) return undefined;
  return `/hi/healthy-foods/${guide.categorySlug}/${id}/`;
}

export function resolveHindiFoodDetailProps(rawId: string): ResolvedFoodPageProps {
  const resolved = resolveFoodDetailProps(rawId);
  const id = decodeURIComponent(rawId || '').toLowerCase().trim();
  const guide = HI_FOOD_GUIDES[id];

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
    const compGuide = HI_FOOD_GUIDES[compId];
    return {
      ...side,
      name: compGuide?.name || side.name,
      serving: typeof side.serving === 'string' ? side.serving.replace(/^Per /i, 'प्रति ') : side.serving,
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
    const simGuide = HI_FOOD_GUIDES[String(sim.id || '').toLowerCase().trim()];
    return simGuide ? { ...sim, name: simGuide.name } : sim;
  });

  const localizeComparedBenefits = (
    sourceBenefits: Array<{ title: string; desc: string; icon?: string }> | undefined,
    g: HindiFoodGuideOverride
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
        const compGuide = HI_FOOD_GUIDES[String(resolved.comparedCompetitor.id || '').toLowerCase().trim()];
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
        const hiRec = HI_RECIPE_MAP.get(String(rec.id).toLowerCase());
        return hiRec
          ? {
              ...rec,
              title: hiRec.title,
              category: hiRec.subCategory || hiRec.category,
              prepTime: hiRec.prepTime,
              difficulty: hiRec.difficulty || rec.difficulty,
              description: hiRec.description,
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

export function getHindiFoodMetadata(rawId: string, categorySlug: string): Metadata {
  const id = decodeURIComponent(rawId || '').toLowerCase().trim();
  const guide = HI_FOOD_GUIDES[id];
  const resolved = resolveFoodDetailProps(id);
  const scoreVal = resolved.detailRecord?.healthScore?.overall ?? resolved.detailRecord?.rating;

  const name = guide?.name || resolved.detailRecord?.name || id;
  const description = guide?.description || resolved.detailRecord?.description || '';
  const image = resolved.detailRecord?.image || DEFAULT_OG_IMAGE;
  const taPath = getTamilFoodPathIfPublished(id);

  return createPageMetadata({
    title:
      scoreVal !== undefined
        ? `${name} (${scoreVal}/10 स्वास्थ्य स्कोर) — पोषक तत्व, लाभ और खाने का तरीका`
        : `${name} — पोषण, कैलोरी और स्वास्थ्य लाभ`,
    description: description.slice(0, 160),
    path: `/hi/healthy-foods/${categorySlug}/${id}`,
    locale: 'hi_IN',
    keywords: [
      name,
      `${name} के फायदे`,
      `${name} पोषण और कैलोरी`,
      guide?.type || 'पौष्टिक आहार',
      'Healthy Awareness',
    ],
    image,
    languages: {
      en: `${SITE_URL}/healthy-foods/${categorySlug}/${id}/`,
      es: `${SITE_URL}/es/healthy-foods/${categorySlug}/${id}/`,
      hi: `${SITE_URL}/hi/healthy-foods/${categorySlug}/${id}/`,
      ...(taPath ? { ta: `${SITE_URL}${taPath}` } : {}),
      'x-default': `${SITE_URL}/healthy-foods/${categorySlug}/${id}/`,
    },
  });
}
