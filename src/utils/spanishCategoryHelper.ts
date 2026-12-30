import foodGuidesEsRaw from '../data/locales/es/foodGuidesEs.json';
import productDetailsRaw from '../data/productDetailsData.json';
import type { SpanishFoodGuideOverride } from './spanishFoodResolver';

export interface SpanishCategoryMeta {
  slug: string;
  name: string;
  description: string;
  bannerImage: string;
  keywords: string[];
}

export interface SpanishCategoryFoodCard {
  id: string;
  categorySlug: string;
  name: string;
  enName?: string;
  badge: string;
  type: string;
  bestFor: string;
  enBestFor?: string;
  description: string;
  image: string;
  calories: string;
  score: number;
}

export const ES_CATEGORIES_META: Record<string, SpanishCategoryMeta> = {
  fruits: {
    slug: 'fruits',
    name: 'Frutas',
    description:
      'Frutas frescas cargadas de vitaminas antioxidantes, fibra prebiótica y minerales esenciales para tu energía diaria.',
    bannerImage: '/images/banners/fruits.webp',
    keywords: ['frutas saludables', 'vitaminas', 'fibra soluble', 'antioxidantes'],
  },
  vegetables: {
    slug: 'vegetables',
    name: 'Verduras',
    description:
      'Hortalizas frescas, raíces y crucíferas bajas en calorías con gran aporte de fibra, fitonutrientes y potasio.',
    bannerImage: '/images/banners/vegetables.webp',
    keywords: ['verduras saludables', 'hortalizas', 'fibra', 'crucíferas'],
  },
  greens: {
    slug: 'greens',
    name: 'Hojas Verdes y Espinacas',
    description:
      'Hojas verdes ricas en clorofila, vitamina K, hierro vegetal, folato y carotenoides protectores.',
    bannerImage: '/images/banners/greens.webp',
    keywords: ['hojas verdes', 'espinaca', 'kale', 'vitamina K'],
  },
  millets: {
    slug: 'millets',
    name: 'Mijos Antiguos',
    description:
      'Cereales ancestrales naturalmente libres de gluten con carbohidratos complejos de absorción lenta y minerales.',
    bannerImage: '/images/banners/millets.webp',
    keywords: ['mijos', 'cereales integrales', 'fibra prebiótica'],
  },
  pulses: {
    slug: 'pulses',
    name: 'Legumbres y Lentejas',
    description:
      'Garbanzos, lentejas y alubias ricas en proteína vegetal, hierro, folato y fibra favorable para el corazón.',
    bannerImage: '/images/banners/pulses.webp',
    keywords: ['legumbres', 'garbanzos', 'proteína vegetal', 'fibra'],
  },
  dairy: {
    slug: 'dairy',
    name: 'Leche y Lácteos',
    description:
      'Yogur natural probiótico, kéfir y lácteos nutritivos ricos en calcio biodisponible y proteína completa.',
    bannerImage: '/images/banners/dairy.webp',
    keywords: ['lácteos', 'yogur griego', 'probióticos', 'calcio'],
  },
  seeds: {
    slug: 'seeds',
    name: 'Semillas Nutritivas',
    description:
      'Chía, linaza, calabaza, sésamo y girasol ricas en omega-3 vegetal, magnesio, zinc y lignanos.',
    bannerImage: '/images/banners/seeds.webp',
    keywords: ['semillas', 'chía', 'linaza', 'sésamo', 'girasol'],
  },
  sprouts: {
    slug: 'sprouts',
    name: 'Brotes y Germinados',
    description:
      'Germinados vivos ricos en enzimas activas, antioxidantes y micronutrientes de alta absorción.',
    bannerImage: '/images/banners/sprouts.webp',
    keywords: ['brotes', 'germinados', 'enzimas'],
  },
  'grains-cereals': {
    slug: 'grains-cereals',
    name: 'Cereales y Granos',
    description:
      'Avena entera, quinoa, arroz integral y granos ricos en betaglucanos, magnesio y energía sostenida.',
    bannerImage: '/images/banners/grains-cereals.webp',
    keywords: ['cereales integrales', 'avena', 'quinoa', 'arroz integral'],
  },
  groceries: {
    slug: 'groceries',
    name: 'Despensa Saludable',
    description:
      'Ingredientes básicos naturales para cocinar en casa con menor procesamiento y mayor densidad nutricional.',
    bannerImage: '/images/banners/groceries.webp',
    keywords: ['despensa saludable', 'alimentos básicos', 'cocina natural'],
  },
  'nuts-seeds': {
    slug: 'nuts-seeds',
    name: 'Frutos Secos',
    description:
      'Almendras, nueces, pistachos y anacardos ricos en grasas insaturadas saludables, vitamina E y magnesio.',
    bannerImage: '/images/banners/nuts-seeds.webp',
    keywords: ['frutos secos', 'almendras', 'nueces', 'pistachos', 'anacardos'],
  },
  fishes: {
    slug: 'fishes',
    name: 'Pescados y Mariscos',
    description:
      'Pescados ricos en ácidos grasos omega-3 EPA/DHA, proteína completa, selenio y vitamina D natural.',
    bannerImage: '/images/banners/fishes.webp',
    keywords: ['pescados', 'salmón', 'omega 3', 'mariscos'],
  },
  meats: {
    slug: 'meats',
    name: 'Carnes y Aves',
    description:
      'Cortes magros de ave y carnes de alta calidad con proteína completa, hierro hemo, zinc y vitamina B12.',
    bannerImage: '/images/banners/meats.webp',
    keywords: ['carnes magras', 'aves', 'proteína'],
  },
  eggs: {
    slug: 'eggs',
    name: 'Huevos y Variedades',
    description:
      'Fuente completa de aminoácidos esenciales, colina cerebral, luteína ocular y vitaminas liposolubles.',
    bannerImage: '/images/banners/eggs.webp',
    keywords: ['huevos', 'proteína completa', 'colina'],
  },
  'cooking-oils': {
    slug: 'cooking-oils',
    name: 'Aceites y Grasas Saludables',
    description:
      'Aceite de oliva virgen extra y grasas culinarias mínimamente procesadas ricas en polifenoles.',
    bannerImage: '/images/banners/cooking-oils.webp',
    keywords: ['aceite de oliva', 'grasas saludables', 'polifenoles'],
  },
  beverages: {
    slug: 'beverages',
    name: 'Bebidas e Hidratación',
    description:
      'Té verde rico en catequinas, infusiones botánicas y bebidas naturales sin azúcares refinados.',
    bannerImage: '/images/banners/beverages.webp',
    keywords: ['bebidas saludables', 'té verde', 'hidratación'],
  },
  sweeteners: {
    slug: 'sweeteners',
    name: 'Endulzantes Naturales',
    description:
      'Miel pura y alternativas naturales sin refinar para endulzar recetas cotidianas con moderación.',
    bannerImage: '/images/banners/sweeteners.webp',
    keywords: ['endulzantes naturales', 'miel pura', 'alternativas al azúcar'],
  },
  spices: {
    slug: 'spices',
    name: 'Especias y Hierbas',
    description:
      'Cúrcuma, jengibre, ajo, canela y pimienta negra cargados de polifenoles antiinflamatorios y sabor natural.',
    bannerImage: '/images/banners/spices.webp',
    keywords: ['especias', 'cúrcuma', 'jengibre', 'ajo', 'canela'],
  },
};

const ES_FOOD_GUIDES = foodGuidesEsRaw as Record<string, SpanishFoodGuideOverride>;
const EN_DETAILS = productDetailsRaw as Record<string, Record<string, unknown>>;

export function getAllSpanishCategorySlugs(): string[] {
  return Object.keys(ES_CATEGORIES_META);
}

export function getSpanishCategoryMeta(slug: string): SpanishCategoryMeta | undefined {
  return ES_CATEGORIES_META[String(slug || '').toLowerCase().trim()];
}

export function getSpanishCategoryFoods(categorySlug: string): SpanishCategoryFoodCard[] {
  const cleanSlug = String(categorySlug || '').toLowerCase().trim();
  const cards: SpanishCategoryFoodCard[] = [];

  for (const [id, guide] of Object.entries(ES_FOOD_GUIDES)) {
    if (guide.categorySlug !== cleanSlug) continue;
    const base = EN_DETAILS[id] || {};
    const healthScoreObj = base.healthScore as { overall?: number } | undefined;
    const score = Number(healthScoreObj?.overall ?? base.rating ?? 8.8);
    const rawCal = String(base.calories || '').replace(/\s*\(per 100g[^)]*\)/i, '').trim();
    const calories = rawCal ? (/kcal/i.test(rawCal) ? rawCal : `${rawCal} kcal`) : '—';

    cards.push({
      id,
      categorySlug: guide.categorySlug,
      name: guide.name,
      enName: typeof base.name === 'string' ? base.name : undefined,
      badge: guide.badge,
      type: guide.type,
      bestFor: guide.bestFor,
      enBestFor: typeof base.bestFor === 'string' ? base.bestFor : undefined,
      description: guide.description,
      image: String(base.image || '/fruits/images/apple.webp'),
      calories,
      score: Number.isFinite(score) ? score : 8.8,
    });
  }

  return cards.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, 'es'));
}

export function getSpanishCategoryLinks(): Array<{ slug: string; name: string; count: number }> {
  const counts: Record<string, number> = {};
  for (const guide of Object.values(ES_FOOD_GUIDES)) {
    counts[guide.categorySlug] = (counts[guide.categorySlug] || 0) + 1;
  }
  return Object.values(ES_CATEGORIES_META).map((meta) => ({
    slug: meta.slug,
    name: meta.name,
    count: counts[meta.slug] || 0,
  }));
}
