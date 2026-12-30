import type { Metadata } from 'next';
import taRecipeDetailsRaw from '../data/locales/ta/recipeDetailsTa.json';
import allRecipesIndexTaRaw from '../data/locales/ta/allRecipesIndexTa.json';
import foodGuidesTaRaw from '../data/locales/ta/foodGuidesTa.json';
import taArticleGuidesRaw from '../data/locales/ta/articleGuidesTa.json';
import type { EnrichedRecipe } from './recipeHelper';
import type { ArticleDetailData } from '../data/articleGuidesData';
import { createPageMetadata, DEFAULT_OG_IMAGE, SITE_URL } from './seoBase';

interface TamilRecipeIndexItem {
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

const TA_RECIPES = taRecipeDetailsRaw as EnrichedRecipe[];
const TA_RECIPE_INDEX = allRecipesIndexTaRaw as TamilRecipeIndexItem[];
const TA_FOODS = foodGuidesTaRaw as Record<string, { categorySlug: string; name: string; type?: string }>;
const TA_ARTICLES = taArticleGuidesRaw as Record<string, ArticleDetailData>;

const CAT_TA_LABELS: Record<string, string> = {
  Drinks: 'பானங்கள்',
  Breakfast: 'காலை உணவு',
  Lunch: 'மதிய உணவு',
  Dinner: 'இரவு உணவு',
  Snacks: 'சிற்றுண்டிகள்',
  Desserts: 'இனிப்புகள்',
};

function buildTamilIngredients(title: string, foodName: string): string[] {
  const lower = title.toLowerCase();

  if (lower.includes('ஸ்மூத்தி') || lower.includes('பானம்') || lower.includes('சாறு') || lower.includes('எலிக்ஸர்')) {
    return [
      `1 கப் சுத்தம் செய்த புதிய ${foodName} (நறுக்கியது)`,
      '1 கப் இனிப்பில்லா பாதாம் பால், இளநீர் அல்லது வீட்டுத் தயிர் மோர்',
      '1 மேசைக்கரண்டி ஊறவைத்த சியா விதை அல்லது அரைத்த ஆளி விதை',
      'இயற்கை மென்மைக்கு 1/2 பழுத்த வாழைப்பழம் அல்லது 2 பேரீச்சம்பழம்',
      '1 சிறிய துண்டு புதிய இஞ்சி மற்றும் சில புதினா இலைகள்',
      'தேவையான அளவு குளிர்ந்த நீர் மற்றும் ஐஸ் கட்டிகள் (விருப்பத்திற்கேற்ப)',
    ];
  }

  if (lower.includes('சாலட்') || lower.includes('பழக் கிண்ணம்') || lower.includes('கிண்ண')) {
    return [
      `1.5 கப் மெல்லியதாக நறுக்கிய புதிய ${foodName}`,
      '2 கப் இளம் பசலைக்கீரை, கொத்தமல்லி மற்றும் காய்கறித் துண்டுகள்',
      '1/4 கப் வறுத்த வால்நட், பூசணி விதை அல்லது தோல் நீக்கிய பாதாம்',
      '1.5 மேசைக்கரண்டி குளிர் அழுத்த ஆலிவ் அல்லது நல்லெண்ணெய்',
      '1 மேசைக்கரண்டி புதிய எலுமிச்சைச் சாறு',
      'தேவையான அளவு கடல் உப்பு மற்றும் புதிதாக அரைத்த மிளகுத்தூள்',
    ];
  }

  if (lower.includes('சூப்') || lower.includes('ரசம்') || lower.includes('சாறு வடி')) {
    return [
      `2 கப் நன்கு கழுவி நறுக்கிய புதிய ${foodName}`,
      '3 கப் குறைந்த உப்பு கொண்ட வீட்டுக் காய்கறி வடிசாறு',
      '2 பல் தட்டிய பூண்டு மற்றும் 1 நடுத்தர சின்ன வெங்காயம்',
      '1 மேசைக்கரண்டி சுத்தமான நெய் அல்லது குளிர் அழுத்த எண்ணெய்',
      '1/2 தேக்கரண்டி சீரகம், மஞ்சள் தூள் மற்றும் கருமிளகு',
      'மேலே தூவ நறுக்கிய கொத்தமல்லி மற்றும் கடல் உப்பு',
    ];
  }

  if (
    lower.includes('கறி') ||
    lower.includes('கூட்டு') ||
    lower.includes('பொரியல்') ||
    lower.includes('பிரட்டல்') ||
    lower.includes('பருப்பு') ||
    lower.includes('வதக்கல்')
  ) {
    return [
      `2 கப் தயார் செய்த புதிய ${foodName}`,
      '1 மேசைக்கரண்டி மரச்செக்கு நல்லெண்ணெய், தேங்காய் எண்ணெய் அல்லது நெய்',
      '1 தேக்கரண்டி சீரகம், கடுகு மற்றும் 1/2 தேக்கரண்டி மஞ்சள் தூள்',
      '1 சிறிய துண்டு துருவிய இஞ்சி மற்றும் 2 பல் நறுக்கிய பூண்டு',
      '1 பழுத்த தக்காளி மற்றும் தாளிக்க புதிய கறிவேப்பிலை, கொத்தமல்லி',
      'சுவைக்கேற்ப கடல் உப்பு',
    ];
  }

  if (lower.includes('வறுவல்') || lower.includes('சுட்ட') || lower.includes('கிரில்') || lower.includes('அவன்')) {
    return [
      `1 பெரிய பங்கு சுத்தம் செய்து உலர்த்திய ${foodName}`,
      '1.5 மேசைக்கரண்டி குளிர் அழுத்த ஆலிவ் அல்லது கடலை எண்ணெய்',
      '1 தேக்கரண்டி சீரகத் தூள், காய்ந்த மூலிகைகள் மற்றும் மிளகுத்தூள்',
      '2 பல் பொடியாக நறுக்கிய பூண்டு',
      'சுவைக்கேற்ப கல் உப்பு',
      'பரிமாறும்போது பிழிய புதிய எலுமிச்சைத் துண்டுகள்',
    ];
  }

  if (lower.includes('புட்டிங்') || lower.includes('பாயசம்') || lower.includes('லட்டு') || lower.includes('பார்ஃபே') || lower.includes('ஜெல்லி')) {
    return [
      `1 கப் புதிய ${foodName}`,
      '1.5 கப் தேங்காய்ப்பால், பாதாம் பால் அல்லது காய்ச்சிய பால்',
      '2 மேசைக்கரண்டி சியா விதைகள் அல்லது ஊறவைத்த ஓட்ஸ் / சிறுதானியம்',
      '1 மேசைக்கரண்டி தூய தேன், பனை வெல்லம் அல்லது பேரீச்சம் கூழ்',
      '1/4 தேக்கரண்டி ஏலக்காய்த் தூள் அல்லது இலவங்கப்பட்டை தூள்',
      'மேலே தூவ நறுக்கிய பிஸ்தா மற்றும் பாதாம் துண்டுகள்',
    ];
  }

  return [
    `1.5 கப் சுத்தம் செய்து நறுக்கிய புதிய ${foodName}`,
    '1 கப் வேகவைத்த முழு தானியம், சிறுதானியம் அல்லது முளைகட்டிய பயறு',
    '1 மேசைக்கரண்டி குளிர் அழுத்த நல்லெண்ணெய், தேங்காய் எண்ணெய் அல்லது ஆலிவ் எண்ணெய்',
    '1 தேக்கரண்டி வறுத்த எள் அல்லது பூசணி விதைகள்',
    'புதிய கொத்தமல்லி, கறிவேப்பிலை மற்றும் எலுமிச்சைச் சாறு',
    'சுவைக்கேற்ப கடல் உப்பு மற்றும் மிளகுத்தூள்',
  ];
}

function buildTamilInstructions(title: string, foodName: string): { stepNumber: number; title: string; instruction: string }[] {
  const lower = title.toLowerCase();

  if (lower.includes('ஸ்மூத்தி') || lower.includes('பானம்') || lower.includes('சாறு') || lower.includes('எலிக்ஸர்')) {
    return [
      {
        stepNumber: 1,
        title: 'பொருட்களைச் சுத்தம் செய்து நறுக்கவும்',
        instruction: `${foodName}-ஐ சுத்தமான நீரில் நன்கு கழுவி சிறிய துண்டுகளாக நறுக்கவும்; அதோடு எலுமிச்சை மற்றும் புதினாவையும் தயாராக வைக்கவும்.`,
      },
      {
        stepNumber: 2,
        title: 'மென்மையாக அரைக்கவும்',
        instruction: `மிக்ஸி ஜாரில் ${foodName}, பாதாம் பால் அல்லது இளநீர் மற்றும் சியா விதைகளைச் சேர்த்து 30 முதல் 40 வினாடிகள் மென்மையாக அரைக்கவும்.`,
      },
      {
        stepNumber: 3,
        title: 'உடனடியாகப் பருகவும்',
        instruction: 'வடிகட்டாமல் குவளையில் ஊற்றி மேலே புதினா இலை தூவி உடனடியாகப் பருகினால் முழு நார்ச்சத்தும் வைட்டமின்களும் கிடைக்கும்.',
      },
    ];
  }

  if (lower.includes('சாலட்') || lower.includes('பழக் கிண்ணம்') || lower.includes('கிண்ண')) {
    return [
      {
        stepNumber: 1,
        title: 'காய்கறி அல்லது பழங்களைத் தயார் செய்யவும்',
        instruction: `${foodName} மற்றும் பசுமைக் கீரைகளைக் குளிர்ந்த நீரில் கழுவி ஈரத்தை உலர்த்தி ஒரே அளவான துண்டுகளாக நறுக்கவும்.`,
      },
      {
        stepNumber: 2,
        title: 'எலுமிச்சை-எண்ணெய் கலவை சேர்க்கவும்',
        instruction: 'சிறிய கிண்ணத்தில் ஆலிவ் எண்ணெய், எலுமிச்சைச் சாறு, கடல் உப்பு மற்றும் மிளகுத்தூளைக் கலந்து இயற்கை தாளிப்பு உருவாக்கவும்.',
      },
      {
        stepNumber: 3,
        title: 'கலந்து உடனே பரிமாறவும்',
        instruction: `நறுக்கிய ${foodName} மீது கலவையை ஊற்றி மென்மையாகப் புரட்டி, மேலே வறுத்த விதைகள் மற்றும் பருப்புகளைத் தூவிப் பரிமாறவும்.`,
      },
    ];
  }

  if (lower.includes('சூப்') || lower.includes('ரசம்')) {
    return [
      {
        stepNumber: 1,
        title: 'மசாலாவை மிதமாக வதக்கவும்',
        instruction: 'அடிகனமான பாத்திரத்தில் சிறிதளவு நெய் அல்லது எண்ணெய் விட்டு பூண்டு, வெங்காயம் மற்றும் சீரகத்தை மிதமான தீயில் வாசனை வரும் வரை வதக்கவும்.',
      },
      {
        stepNumber: 2,
        title: 'கொதிக்க வைத்து வேகவிடவும்',
        instruction: `நறுக்கிய ${foodName} மற்றும் காய்கறி வடிசாறு சேர்த்து மூடிவைத்து 10 முதல் 12 நிமிடங்கள் மென்மையாகக் கொதிக்க விடவும்.`,
      },
      {
        stepNumber: 3,
        title: 'பரிமாறவும்',
        instruction: 'கொத்தமல்லி மற்றும் மிளகுத்தூள் தூவி இளஞ்சூடாகப் பருகவும்.',
      },
    ];
  }

  return [
    {
      stepNumber: 1,
      title: 'பொருட்களைத் தயார் செய்யவும்',
      instruction: `புதிய ${foodName}-ஐ நன்கு கழுவி, அளவான துண்டுகளாக நறுக்கி சமையலுக்குத் தயாராக வைக்கவும்.`,
    },
    {
      stepNumber: 2,
      title: 'மிதமான தீயில் சமைக்கவும்',
      instruction: `${foodName}-ஐ முழு தானியங்கள், நறுமண மசாலாக்கள் மற்றும் இயற்கை எண்ணெயோடு மிதமான தீயில் சமைத்து சத்துக்களைப் பாதுகாக்கவும்.`,
    },
    {
      stepNumber: 3,
      title: 'அலங்கரித்துப் பரிமாறவும்',
      instruction: 'வறுத்த விதைகள், புதிய கொத்தமல்லி மற்றும் சில துளி எலுமிச்சைச் சாறு சேர்த்துச் சூடாகப் பரிமாறவும்.',
    },
  ];
}

function buildTamilRecipeFromIndex(item: TamilRecipeIndexItem): EnrichedRecipe {
  const foodId = item.foodId || '';
  const taFood = foodId ? TA_FOODS[foodId] : undefined;
  const foodName = item.foodName || taFood?.name || 'இயற்கை உணவு';
  const category = CAT_TA_LABELS[item.category] || item.subCategory || 'சத்தான உணவு';
  const prepTime = item.prepTime || '15 நிமிடம்';
  const calories = item.calories || '210 kcal';
  const calNum = calories.replace(/[^0-9]/g, '') || '210';

  const image =
    item.image &&
    (item.image.startsWith('/recipes/images/') ||
      item.image.startsWith('/beverages/images/') ||
      item.image.startsWith('/groceries/images/'))
      ? item.image
      : '/recipes/images/healthy-recipes-placeholder.webp';

  return {
    id: item.id,
    title: item.title,
    category,
    prepTime,
    cookTime: '10 நிமிடம்',
    totalTime: `${(parseInt(prepTime, 10) || 15) + 10} நிமிடம்`,
    servings: '2 பரிமாறல்',
    calories,
    difficulty: item.difficulty || 'எளிது',
    tag: item.tag || 'சத்தான உணவு',
    description: item.description,
    image,
    badgeColor:
      item.badgeColor ||
      'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/80 dark:text-emerald-300 dark:border-emerald-800',
    ingredients: buildTamilIngredients(item.title, foodName),
    instructions: buildTamilInstructions(item.title, foodName),
    nutritionHighlights: [
      { label: 'கலோரி', value: calNum, unit: 'kcal', color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/50' },
      { label: 'நார்ச்சத்து', value: '6.5', unit: 'கி', color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50' },
      { label: 'புரதம்', value: '8.2', unit: 'கி', color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/50' },
      { label: 'ஆரோக்கிய கொழுப்பு', value: '9.4', unit: 'கி', color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/50' },
    ],
    chefTips: [
      `முழுமையான நறுமணம் மற்றும் நுண்ணூட்டச்சத்துக்களைப் பெறப் பருவத்திற்கு ஏற்ற புதிய ${foodName}-ஐத் தேர்ந்தெடுக்கவும்.`,
      'வெப்பத்தில் அழியும் வைட்டமின்களைப் பாதுகாக்க அதிக வெப்பத்தில் பொரிப்பதைத் தவிர்த்து மிதமான தீயில் சமைக்கவும்.',
      'மீதமான உணவை மூடிய கண்ணாடிப் பாத்திரத்தில் குளிர்பதனப் பெட்டியில் வைத்து 24 மணி நேரத்திற்குள் பயன்படுத்தவும்.',
    ],
    foodId: foodId || undefined,
    foodName,
    foodUrl: foodId && taFood ? `/ta/healthy-foods/${taFood.categorySlug}/${foodId}/` : undefined,
    foodImage: undefined,
    foodCategory: taFood?.type || category,
  };
}

export function getAllTamilRecipeIds(): string[] {
  const seen = new Set<string>();
  const ids: string[] = [];
  for (const r of TA_RECIPES) {
    if (r.id && !seen.has(r.id)) {
      seen.add(r.id);
      ids.push(r.id);
    }
  }
  for (const r of TA_RECIPE_INDEX) {
    if (r.id && !seen.has(r.id)) {
      seen.add(r.id);
      ids.push(r.id);
    }
  }
  return ids;
}

export function getTamilRecipeById(rawId: string): EnrichedRecipe | null {
  const id = decodeURIComponent(rawId || '').toLowerCase().trim();
  const curated = TA_RECIPES.find((r) => r.id.toLowerCase() === id);
  if (curated) return curated;

  const indexed = TA_RECIPE_INDEX.find((r) => r.id.toLowerCase() === id);
  if (indexed) return buildTamilRecipeFromIndex(indexed);

  return null;
}

export function getTamilRecipeMetadata(rawId: string): Metadata {
  const recipe = getTamilRecipeById(rawId);
  if (!recipe) {
    return createPageMetadata({
      title: 'ஆரோக்கிய சமையல் குறிப்புகள்',
      description: 'சத்தான, சுவையான மற்றும் எளிதில் செய்யக்கூடிய ஆரோக்கிய உணவு வகைகளைப் பாருங்கள்.',
      path: '/ta/recipes',
      locale: 'ta_IN',
    });
  }

  return createPageMetadata({
    title: `${recipe.title} — ஆரோக்கிய சமையல் (${recipe.prepTime})`,
    description: recipe.description,
    path: `/ta/recipes/${recipe.id}`,
    locale: 'ta_IN',
    keywords: [
      recipe.title,
      'ஆரோக்கிய சமையல்',
      recipe.category,
      recipe.foodName || 'இயற்கை உணவு',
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

export function getAllTamilArticleIds(): string[] {
  return Object.keys(TA_ARTICLES);
}

export function getTamilArticleById(rawId: string): ArticleDetailData | null {
  const id = decodeURIComponent(rawId || '').toLowerCase().trim();
  return TA_ARTICLES[id] || null;
}

export function getTamilArticleMetadata(rawId: string): Metadata {
  const article = getTamilArticleById(rawId);
  if (!article) {
    return createPageMetadata({
      title: 'ஊட்டச்சத்து மற்றும் ஆரோக்கிய கட்டுரைகள்',
      description: 'அறிவியல் ஆதாரப்பூர்வமான ஆரோக்கிய உணவு மற்றும் நல்வாழ்வு வழிகாட்டிகள்.',
      path: '/ta/articles',
      locale: 'ta_IN',
    });
  }

  return createPageMetadata({
    title: article.title,
    description: article.subtitle,
    path: `/ta/articles/${article.id}`,
    locale: 'ta_IN',
    keywords: [article.title, article.category, 'ஊட்டச்சத்து', 'Healthy Awareness'],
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
