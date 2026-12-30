import type { Metadata } from 'next';
import esRecipeDetailsRaw from '../data/locales/es/recipeDetailsEs.json';
import allRecipesIndexEsRaw from '../data/locales/es/allRecipesIndexEs.json';
import foodGuidesEsRaw from '../data/locales/es/foodGuidesEs.json';
import esArticleGuidesRaw from '../data/locales/es/articleGuidesEs.json';
import type { EnrichedRecipe } from './recipeHelper';
import type { ArticleDetailData } from '../data/articleGuidesData';
import { createPageMetadata, DEFAULT_OG_IMAGE, SITE_URL } from './seoBase';

interface SpanishRecipeIndexItem {
  id: string;
  title: string;
  category: string;
  subCategory?: string;
  prepTime: string;
  prepMinutes?: number;
  calories?: string;
  difficulty?: string;
  tag: string;
  description: string;
  image: string;
  badgeColor: string;
  foodId?: string;
  foodName?: string;
}

const ES_RECIPES = esRecipeDetailsRaw as EnrichedRecipe[];
const ES_RECIPE_INDEX = allRecipesIndexEsRaw as SpanishRecipeIndexItem[];
const ES_FOODS = foodGuidesEsRaw as Record<string, { categorySlug: string; name: string; type?: string }>;
const ES_ARTICLES = esArticleGuidesRaw as Record<string, ArticleDetailData>;

const CAT_ES_LABELS: Record<string, string> = {
  Drinks: 'Bebidas',
  Breakfast: 'Desayuno',
  Lunch: 'Almuerzo',
  Dinner: 'Cena',
  Snacks: 'Meriendas',
  Desserts: 'Postres',
};

function buildSpanishIngredients(title: string, foodName: string): string[] {
  const lower = title.toLowerCase();

  if (lower.includes('batido') || lower.includes('zumo') || lower.includes('refresco') || lower.includes('licuado')) {
    return [
      `1 taza de ${foodName} fresco (limpio y en porciones)`,
      '1 taza de bebida de almendras sin azúcar, agua de coco o kéfir frío',
      '1 cucharada de semillas de chía o linaza molida',
      '1/2 plátano maduro congelado para aportar cremosidad natural',
      '1 cucharadita de miel pura o pasta natural de dátil (opcional)',
      'Hojas frescas de menta y cubos de hielo al gusto',
    ];
  }

  if (lower.includes('ensalada')) {
    return [
      `1.5 tazas de ${foodName} fresco en láminas o cubos medianos`,
      '2 tazas de hojas verdes tiernas (espinaca baby, rúcula o berros)',
      '1/4 taza de nueces tostadas, semillas de calabaza o almendras fileteadas',
      '1.5 cucharadas de aceite de oliva virgen extra prensado en frío',
      '1 cucharada de jugo de limón recién exprimido o vinagre de manzana',
      'Pizca de sal marina y pimienta negra recién molida',
    ];
  }

  if (lower.includes('sopa') || lower.includes('crema') || lower.includes('caldo')) {
    return [
      `2 tazas de ${foodName} limpio y picado en trozos uniformes`,
      '3 tazas de caldo natural de verduras bajo en sodio',
      '2 dientes de ajo frescos machacados y 1 cebolla mediana picada',
      '1 cucharada de aceite de oliva virgen extra o ghee',
      '1 ramita de tomillo fresco y 1 hoja de laurel',
      'Sal marina y pimienta negra al gusto',
    ];
  }

  if (lower.includes('guiso') || lower.includes('curry') || lower.includes('estofado') || lower.includes('salteado') || lower.includes('lentejas')) {
    return [
      `2 tazas de ${foodName} fresco preparado`,
      '1 cucharada de aceite de oliva, coco o ghee puro',
      '1 cucharadita de comino en grano y 1/2 cucharadita de cúrcuma',
      '1 trozo pequeño de jengibre rallado y 2 dientes de ajo picados',
      '1 tomate maduro triturado y cilantro fresco para decorar',
      'Sal de mar al gusto',
    ];
  }

  if (lower.includes('asado') || lower.includes('plancha') || lower.includes('parrilla')) {
    return [
      `1 porción generosa de ${foodName} limpio y seco`,
      '1.5 cucharadas de aceite de oliva virgen extra',
      '1 cucharadita de pimentón suave o hierbas mediterráneas (romero y tomillo)',
      '2 dientes de ajo finamente picados',
      'Sal marina gruesa y pimienta negra recién molida',
      'Gajos de limón fresco para servir',
    ];
  }

  if (lower.includes('pudín') || lower.includes('gelatina') || lower.includes('agar') || lower.includes('parfait') || lower.includes('mousse') || lower.includes('compota')) {
    return [
      `1 porción de ${foodName} limpio o hidratado según preparación`,
      '1.5 tazas de bebida de almendras o leche de coco ligera',
      '1 a 2 cucharaditas de miel cruda, pasta de dátil o panela natural',
      '1/4 cucharadita de cardamomo o canela de Ceilán molida',
      'Fruta fresca de temporada y semillas para decorar',
    ];
  }

  if (lower.includes('huevo') || lower.includes('tortilla')) {
    return [
      `2 porciones frescas de ${foodName} a temperatura ambiente`,
      '1 taza de espinaca tierna o hierbas frescas picadas',
      '1 cucharadita de aceite de oliva virgen extra',
      '1/4 cucharadita de pimienta negra y pizca de sal marina',
      'Rebanada de pan integral artesanal o camote cocido para acompañar',
    ];
  }

  if (lower.includes('elixir') || lower.includes('infusión') || lower.includes('agua tibia') || lower.includes('bebida tibia')) {
    return [
      `1 cucharada o ración fresca de ${foodName}`,
      '1.5 tazas de agua filtrada tibia o recién hervida',
      '2 rodajas finas de jengibre fresco y 2 hojas de menta o albahaca',
      '1/2 cucharadita de jugo de limón fresco (añadir al templar)',
    ];
  }

  return [
    `1 taza de ${foodName} fresco (en láminas, rallado o en trozos)`,
    '1/2 taza de quinoa cocida, avena tibia o mix de hojas verdes',
    '2 cucharadas de mezcla de semillas naturales (chía, calabaza y linaza)',
    '1 cucharada de aceite de oliva virgen extra o miel cruda según el perfil del platillo',
    'Pizca aromática de hierbas frescas, canela o cardamomo molido',
  ];
}

function buildSpanishInstructions(title: string, foodName: string): Array<{ stepNumber: number; title: string; instruction: string }> {
  const lower = title.toLowerCase();

  if (lower.includes('batido') || lower.includes('zumo') || lower.includes('refresco') || lower.includes('licuado')) {
    return [
      {
        stepNumber: 1,
        title: 'Lavar y Porcionar',
        instruction: `Lava cuidadosamente el ${foodName} fresco. Pela o trocea los ingredientes en porciones fáciles de licuar.`,
      },
      {
        stepNumber: 2,
        title: 'Licuar Hasta Obtener Textura Sedosa',
        instruction: 'Coloca primero el líquido frío en la licuadora, agrega la fruta o verdura, las semillas y endulzante opcional. Licua de 60 a 90 segundos hasta emulsionar.',
      },
      {
        stepNumber: 3,
        title: 'Decorar y Disfrutar al Instante',
        instruction: 'Sirve en un vaso frío con semillas de chía y menta fresca. Consúmelo pronto para conservar activas sus vitaminas.',
      },
    ];
  }

  if (lower.includes('ensalada')) {
    return [
      {
        stepNumber: 1,
        title: 'Lavar y Secar Bien las Hojas',
        instruction: `Enjuaga el ${foodName} y las hojas verdes con agua fría. Sécalos suavemente para mantener toda su textura crujiente.`,
      },
      {
        stepNumber: 2,
        title: 'Emulsionar la Vinagreta',
        instruction: 'En un tazón pequeño bate enérgicamente el aceite de oliva, el jugo de limón, la sal marina y la pimienta negra.',
      },
      {
        stepNumber: 3,
        title: 'Integrar y Servir Fresca',
        instruction: `Mezcla el ${foodName} con las hojas verdes y nueces tostadas en un bol amplio. Añade el aderezo justo antes de servir.`,
      },
    ];
  }

  if (lower.includes('asado') || lower.includes('plancha') || lower.includes('parrilla')) {
    return [
      {
        stepNumber: 1,
        title: 'Sazonar con Hierbas y Limón',
        instruction: `Seca suavemente el ${foodName} y marínalo con aceite de oliva, ajo picado, sal marina y hierbas aromáticas durante 10 minutos.`,
      },
      {
        stepNumber: 2,
        title: 'Cocción Controlada',
        instruction: 'Cocina a fuego medio en sartén o al horno suave sin quemar la superficie para mantener la jugosidad y proteger nutrientes.',
      },
      {
        stepNumber: 3,
        title: 'Reposar y Servir',
        instruction: 'Retira del fuego, rocía jugo de limón fresco y acompaña con abundantes verduras al vapor o ensalada verde.',
      },
    ];
  }

  if (lower.includes('elixir') || lower.includes('infusión') || lower.includes('agua tibia') || lower.includes('bebida tibia')) {
    return [
      {
        stepNumber: 1,
        title: 'Calentar el Agua Suavemente',
        instruction: 'Lleva el agua filtrada a un hervor muy suave sin hervir en exceso para respetar los compuestos aromáticos.',
      },
      {
        stepNumber: 2,
        title: 'Infusionar Tapado',
        instruction: `Vierte sobre el ${foodName} y los aromáticos, tapa el recipiente y deja reposar de 4 a 7 minutos.`,
      },
      {
        stepNumber: 3,
        title: 'Colar y Beber con Calma',
        instruction: 'Cuela en una taza tibia, añade unas gotas de limón al templar y disfruta despacio.',
      },
    ];
  }

  return [
    {
      stepNumber: 1,
      title: 'Preparar e Higienizar Ingredientes',
      instruction: `Selecciona y lava bien el ${foodName} fresco. Corta en láminas, cubos o raciones uniformes para una textura equilibrada.`,
    },
    {
      stepNumber: 2,
      title: 'Cocinar o Armar con Suavidad',
      instruction: `Combina ${foodName} con cereales integrales tibios, hojas verdes o caldo aromático aplicando cocción suave para proteger micronutrientes.`,
    },
    {
      stepNumber: 3,
      title: 'Sazonar y Servir Fresco',
      instruction: 'Termina con semillas tostadas, hierbas frescas y un hilo de aceite de oliva virgen extra para disfrutar una comida nutritiva.',
    },
  ];
}

function buildSpanishRecipeFromIndex(item: SpanishRecipeIndexItem): EnrichedRecipe {
  const foodId = item.foodId || '';
  const esFood = foodId ? ES_FOODS[foodId] : undefined;
  const foodName = item.foodName || esFood?.name || 'Alimento Saludable';
  const category = CAT_ES_LABELS[item.category] || item.subCategory || 'Comida Saludable';
  const prepTime = item.prepTime || '15 min';
  const calories = item.calories || '210 kcal';
  const calNum = calories.replace(/[^0-9]/g, '') || '210';

  const image =
    item.image && (item.image.startsWith('/recipes/images/') || item.image.startsWith('/beverages/images/'))
      ? item.image
      : '/recipes/images/healthy-recipes-placeholder.webp';

  return {
    id: item.id,
    title: item.title,
    category,
    prepTime,
    cookTime: '10 min',
    totalTime: `${(parseInt(prepTime, 10) || 15) + 10} min`,
    servings: '2 porciones',
    calories,
    difficulty: item.difficulty || 'Fácil',
    tag: item.tag || 'Nutritivo',
    description: item.description,
    image,
    badgeColor:
      item.badgeColor ||
      'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/80 dark:text-emerald-300 dark:border-emerald-800',
    ingredients: buildSpanishIngredients(item.title, foodName),
    instructions: buildSpanishInstructions(item.title, foodName),
    nutritionHighlights: [
      { label: 'Energía', value: calNum, unit: 'kcal', color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/50' },
      { label: 'Fibra Dietética', value: '6.5', unit: 'g', color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50' },
      { label: 'Proteína Limpia', value: '8.2', unit: 'g', color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/50' },
      { label: 'Grasas Sanas', value: '9.4', unit: 'g', color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/50' },
    ],
    chefTips: [
      `Elige ${foodName} fresco y de temporada para aprovechar al máximo su aroma y fitonutrientes naturales.`,
      'Evita temperaturas excesivas o frituras profundas para conservar vitaminas sensibles al calor.',
      'Conserva las sobras en un recipiente hermético de vidrio en el refrigerador y consúmelas dentro de 24 a 48 horas.',
    ],
    foodId: foodId || undefined,
    foodName,
    foodUrl: foodId && esFood ? `/es/healthy-foods/${esFood.categorySlug}/${foodId}/` : undefined,
    foodImage: undefined,
    foodCategory: esFood?.type || category,
  };
}

export function getAllSpanishRecipeIds(): string[] {
  const seen = new Set<string>();
  const ids: string[] = [];
  for (const r of ES_RECIPES) {
    if (r.id && !seen.has(r.id)) {
      seen.add(r.id);
      ids.push(r.id);
    }
  }
  for (const r of ES_RECIPE_INDEX) {
    if (r.id && !seen.has(r.id)) {
      seen.add(r.id);
      ids.push(r.id);
    }
  }
  return ids;
}

export function getSpanishRecipeById(rawId: string): EnrichedRecipe | null {
  const id = decodeURIComponent(rawId || '').toLowerCase().trim();
  const curated = ES_RECIPES.find((r) => r.id.toLowerCase() === id);
  if (curated) return curated;

  const indexed = ES_RECIPE_INDEX.find((r) => r.id.toLowerCase() === id);
  if (indexed) return buildSpanishRecipeFromIndex(indexed);

  return null;
}

export function getSpanishRecipeMetadata(rawId: string): Metadata {
  const recipe = getSpanishRecipeById(rawId);
  if (!recipe) {
    return createPageMetadata({
      title: 'Recetas Saludables',
      description: 'Explora recetas saludables, nutritivas y fáciles de preparar.',
      path: '/es/recipes',
      locale: 'es_ES',
    });
  }

  return createPageMetadata({
    title: `${recipe.title} — Receta Saludable (${recipe.prepTime})`,
    description: recipe.description,
    path: `/es/recipes/${recipe.id}`,
    locale: 'es_ES',
    keywords: [
      recipe.title,
      'receta saludable',
      recipe.category,
      recipe.foodName || 'cocina natural',
      'Healthy Awareness',
    ],
    image: recipe.image || DEFAULT_OG_IMAGE,
    languages: {
      en: `${SITE_URL}/recipes/${recipe.id}/`,
      es: `${SITE_URL}/es/recipes/${recipe.id}/`,
      hi: `${SITE_URL}/hi/recipes/${recipe.id}/`,
      ta: `${SITE_URL}/ta/recipes/${recipe.id}/`,
      'x-default': `${SITE_URL}/recipes/${recipe.id}/`,
    },
  });
}

export function getAllSpanishArticleIds(): string[] {
  return Object.keys(ES_ARTICLES);
}

export function getSpanishArticleById(rawId: string): ArticleDetailData | null {
  const id = decodeURIComponent(rawId || '').toLowerCase().trim();
  return ES_ARTICLES[id] || null;
}

export function getSpanishArticleMetadata(rawId: string): Metadata {
  const article = getSpanishArticleById(rawId);
  if (!article) {
    return createPageMetadata({
      title: 'Artículos de Nutrición y Bienestar',
      description: 'Guías prácticas de alimentación saludable y bienestar basadas en evidencia.',
      path: '/es/articles',
      locale: 'es_ES',
    });
  }

  return createPageMetadata({
    title: article.title,
    description: article.subtitle,
    path: `/es/articles/${article.id}`,
    locale: 'es_ES',
    keywords: [article.title, article.category, 'nutrición', 'Healthy Awareness'],
    image: article.heroImage || DEFAULT_OG_IMAGE,
    languages: {
      en: `${SITE_URL}/articles/${article.id}/`,
      es: `${SITE_URL}/es/articles/${article.id}/`,
      hi: `${SITE_URL}/hi/articles/${article.id}/`,
      ta: `${SITE_URL}/ta/articles/${article.id}/`,
      'x-default': `${SITE_URL}/articles/${article.id}/`,
    },
  });
}
