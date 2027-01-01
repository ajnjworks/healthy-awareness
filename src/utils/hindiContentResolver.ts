import type { Metadata } from 'next';
import hiRecipeDetailsRaw from '../data/locales/hi/recipeDetailsHi.json';
import allRecipesIndexHiRaw from '../data/locales/hi/allRecipesIndexHi.json';
import foodGuidesHiRaw from '../data/locales/hi/foodGuidesHi.json';
import hiArticleGuidesRaw from '../data/locales/hi/articleGuidesHi.json';
import type { EnrichedRecipe } from './recipeHelper';
import type { ArticleDetailData } from '../data/articleGuidesData';
import { createPageMetadata, DEFAULT_OG_IMAGE, SITE_URL } from './seoBase';

interface HindiRecipeIndexItem {
  id: string;
  title: string;
  category: string;
  subCategory?: string;
  prepTime?: string;
  calories?: string;
  difficulty?: string;
  tag?: string;
  description?: string;
  image?: string;
  badgeColor?: string;
  foodId?: string;
  foodName?: string;
}

const HI_RECIPES = hiRecipeDetailsRaw as EnrichedRecipe[];
const HI_RECIPE_INDEX = allRecipesIndexHiRaw as HindiRecipeIndexItem[];
const HI_FOODS = foodGuidesHiRaw as Record<string, { categorySlug: string; name: string; type?: string }>;
const HI_ARTICLES = hiArticleGuidesRaw as Record<string, ArticleDetailData>;

const CAT_HI_LABELS: Record<string, string> = {
  Drinks: 'ताज़ा पेय',
  Breakfast: 'नाश्ता',
  Lunch: 'दोपहर का भोजन',
  Dinner: 'रात्रिभोज',
  Snacks: 'अल्पाहार',
  Desserts: 'मिठाई',
};

function buildHindiIngredients(id: string, foodName: string): string[] {
  const lower = id.toLowerCase();
  if (lower.includes('smoothie') || lower.includes('juice') || lower.includes('cooler') || lower.includes('sherbat')) {
    return [
      `1 कप ताज़ा व धुला हुआ ${foodName}`,
      '1 कप ठंडा नारियल पानी या बिना चीनी बादाम दूध',
      '1 छोटा चम्मच चिया बीज या अलसी के बीज',
      '1/2 छोटा चम्मच ताज़ा नींबू का रस',
      'ताज़े पुदीने की 4–5 पत्तियाँ स्वादानुसार',
    ];
  }
  if (lower.includes('salad') || lower.includes('slaw') || lower.includes('chaat')) {
    return [
      `1.5 कप छोटे टुकड़ों में कटा ताज़ा ${foodName}`,
      '2 कप ताज़ी धुली हरी पत्तियाँ (बेबी पालक व सलाद पत्ते)',
      '1/4 कप भुने अखरोट, बादाम या कद्दू के बीज',
      '1 बड़ा चम्मच एक्स्ट्रा वर्जिन जैतून का तेल',
      '1 बड़ा चम्मच ताज़ा नींबू का रस और चुटकी सेंधा नमक व काली मिर्च',
    ];
  }
  if (lower.includes('soup') || lower.includes('dal') || lower.includes('stew') || lower.includes('sambar') || lower.includes('rasam') || lower.includes('curry')) {
    return [
      `2 कप धुला और तैयार किया हुआ ${foodName}`,
      '2.5 कप पानी या हल्का घर का बना सब्ज़ी शोरबा',
      '1 छोटा चम्मच जीरा व 1/2 छोटा चम्मच हल्दी पाउडर',
      '1 इंच कद्दूकस अदरक व 2 बारीक कटी लहसुन की कलियाँ',
      '1 छोटा चम्मच कोल्ड-प्रेस्ड तेल या देसी घी व स्वादानुसार सेंधा नमक',
    ];
  }
  if (lower.includes('bowl') || lower.includes('oats')) {
    return [
      `1 कप ताज़ा व पोषण-समृद्ध ${foodName}`,
      '1/2 कप पका हुआ क्विनोआ, भिगोए ओट्स या ताज़ी सब्ज़ियाँ',
      '2 बड़े चम्मच भुने सूरजमुखी, कद्दू व चिया बीज',
      '1 छोटा चम्मच एक्स्ट्रा वर्जिन तेल या चुटकी दालचीनी',
      'ताज़ा नींबू रस व स्वादानुसार जड़ी-बूटियाँ',
    ];
  }
  return [
    `1.5 कप ताज़ा व धुला हुआ ${foodName}`,
    '1 बड़ा चम्मच कोल्ड-प्रेस्ड जैतून या तिल का तेल',
    'हल्का अदरक, जीरा और ताज़ी हरी धनिया पत्तियाँ',
    'ताज़े नींबू का रस और चुटकी भर प्राकृतिक सेंधा नमक',
  ];
}

function buildHindiInstructions(
  id: string,
  foodName: string
): Array<{ stepNumber: number; title: string; instruction: string }> {
  const lower = id.toLowerCase();
  if (lower.includes('smoothie') || lower.includes('juice') || lower.includes('cooler') || lower.includes('sherbat')) {
    return [
      {
        stepNumber: 1,
        title: `${foodName} साफ करके तैयार करें`,
        instruction: `ताज़ा ${foodName} अच्छी तरह धोकर व काटकर ब्लेंडर या जूसर के लिए तैयार कर लें।`,
      },
      {
        stepNumber: 2,
        title: 'ठंडे आधार संग ब्लेंड करें',
        instruction: 'नारियल पानी या बादाम दूध और पुदीना मिलाकर चिकना और एकसमान होने तक ब्लेंड करें।',
      },
      {
        stepNumber: 3,
        title: 'नींबू व बीज डालकर तुरंत पिएँ',
        instruction: 'ताज़ा नींबू रस व चिया बीज मिलाकर तुरंत सेवन करें ताकि विटामिन सुरक्षित रहें।',
      },
    ];
  }
  if (lower.includes('salad') || lower.includes('slaw') || lower.includes('chaat')) {
    return [
      {
        stepNumber: 1,
        title: `${foodName} व हरी पत्तियाँ धोकर काटें`,
        instruction: `${foodName} और ताज़ी पत्तियों को धोकर अतिरिक्त पानी सुखा लें व समान टुकड़ों में काटें।`,
      },
      {
        stepNumber: 2,
        title: 'नींबू व जैतून तेल की ड्रेसिंग मिलाएँ',
        instruction: 'जैतून का तेल, नींबू रस, सेंधा नमक और काली मिर्च फेंटकर हल्की ड्रेसिंग तैयार करें।',
      },
      {
        stepNumber: 3,
        title: 'मेवे-बीज छिड़ककर तुरंत परोसें',
        instruction: 'सभी सामग्री हल्के हाथों से मिलाएँ और ऊपर से भुने मेवे व बीज डालकर ताज़ा खाएँ।',
      },
    ];
  }
  return [
    {
      stepNumber: 1,
      title: `${foodName} की सफाई व तैयारी`,
      instruction: `ताज़े ${foodName} को अच्छी तरह धोकर उपयोगी भाग चुनें और मध्यम आकार में काट लें।`,
    },
    {
      stepNumber: 2,
      title: 'हल्की आँच पर पोषण-सुरक्षित पकाएँ',
      instruction: 'कोल्ड-प्रेस्ड तेल या भाप में धीमी आँच पर हल्के मसालों संग पकाएँ ताकि सूक्ष्म पोषक तत्व सुरक्षित रहें।',
    },
    {
      stepNumber: 3,
      title: 'ताज़ा नींबू व धनिये संग परोसें',
      instruction: 'आँच से उतारकर ताज़ा हरा धनिया व नींबू की बूंदें मिलाएँ और गरमागरम परोसें।',
    },
  ];
}

function buildHindiRecipeFromIndex(item: HindiRecipeIndexItem): EnrichedRecipe {
  const rawFoodId = item.foodId || '';
  const foodId =
    rawFoodId === 'chicken-breast-skinless' && !HI_FOODS[rawFoodId] && HI_FOODS['chicken-breast']
      ? 'chicken-breast'
      : rawFoodId;
  const hiFood = foodId ? HI_FOODS[foodId] : undefined;
  const foodName = item.foodName || hiFood?.name || 'प्राकृतिक आहार';
  const category =
    CAT_HI_LABELS[item.subCategory || ''] ||
    item.subCategory ||
    CAT_HI_LABELS[item.category] ||
    'पौष्टिक व्यंजन';
  const prepTime = item.prepTime || '15 मिनट';
  const calories = item.calories || '210 kcal';
  const caloriesNum = calories.replace(/[^0-9]/g, '') || '210';

  const categoryImageMap: Record<string, string> = {
    fruits: '/fruits/images',
    vegetables: '/vegetables/images',
    greens: '/vegetables/images',
    'nuts-seeds': '/nuts/images',
    seeds: '/seeds/images',
    spices: '/spices/images',
    grains: '/groceries/images',
    'grains-cereals': '/groceries/images',
    millets: '/millets/images',
    pulses: '/pulses/images',
    groceries: '/groceries/images',
    eggs: '/eggs/images',
    seafood: '/seafood/images',
    meats: '/meats/images',
    dairy: '/dairy/images',
    beverages: '/beverages/images',
    sprouts: '/sprouts/images',
  };
  const foodImgFolder = hiFood?.categorySlug ? categoryImageMap[hiFood.categorySlug] : undefined;
  const foodImage = foodId && foodImgFolder ? `${foodImgFolder}/${foodId}.webp` : undefined;
  const foodUrl = foodId && hiFood ? `/hi/healthy-foods/${hiFood.categorySlug}/${foodId}/` : undefined;

  return {
    id: item.id,
    title: item.title,
    category,
    prepTime,
    cookTime: item.category === 'Drinks' ? '0 मिनट' : '15 मिनट',
    totalTime: prepTime,
    servings: '2 सर्विंग',
    calories,
    difficulty: item.difficulty || 'आसान',
    tag: item.tag || 'स्वास्थ्यवर्धक',
    description:
      item.description ||
      `${foodName} से तैयार एक संतुलित, पौष्टिक और सुपाच्य व्यंजन, जो दैनिक ऊर्जा व स्वास्थ्य के लिए उपयुक्त है।`,
    image: item.image || '/recipes/images/healthy-recipes-placeholder.webp',
    badgeColor:
      item.badgeColor ||
      'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/80 dark:text-emerald-300 dark:border-emerald-800',
    ingredients: buildHindiIngredients(item.id, foodName),
    instructions: buildHindiInstructions(item.id, foodName),
    nutritionHighlights: [
      { label: 'कैलोरी', value: caloriesNum, unit: 'kcal', color: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300' },
      { label: 'फाइबर', value: '5.2', unit: 'ग्राम', color: 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300' },
      { label: 'प्रोटीन', value: '7.5', unit: 'ग्राम', color: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300' },
      { label: 'एंटीऑक्सीडेंट', value: 'उच्च', unit: 'प्राकृतिक', color: 'bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300' },
    ],
    chefTips: [
      `प्राकृतिक विटामिन और फाइबर को सुरक्षित रखने के लिए हमेशा ताज़ा व मौसमी ${foodName} चुनें।`,
      'अधिक पोषण के लिए रिफाइंड तेल या अतिरिक्त चीनी के बिना हल्की आँच व कोल्ड-प्रेस्ड तेल का उपयोग करें।',
    ],
    foodId: foodId || undefined,
    foodName,
    foodUrl,
    foodImage,
  };
}

export function getAllHindiRecipeIds(): string[] {
  const ids = new Set<string>();
  for (const r of HI_RECIPES) ids.add(r.id);
  for (const r of HI_RECIPE_INDEX) ids.add(r.id);
  return Array.from(ids);
}

export function getHindiRecipeById(rawId: string): EnrichedRecipe | null {
  const id = decodeURIComponent(rawId || '').toLowerCase().trim();
  const curated = HI_RECIPES.find((r) => r.id.toLowerCase() === id);
  if (curated) return curated;

  const indexed = HI_RECIPE_INDEX.find((r) => r.id.toLowerCase() === id);
  if (indexed) return buildHindiRecipeFromIndex(indexed);

  return null;
}

export function getHindiRecipeMetadata(rawId: string): Metadata {
  const recipe = getHindiRecipeById(rawId);
  if (!recipe) {
    return createPageMetadata({
      title: 'पौष्टिक व्यंजन',
      description: 'ताज़े प्राकृतिक आहार से बने संतुलित व पौष्टिक व्यंजन।',
      path: '/hi/recipes',
      locale: 'hi_IN',
      noIndex: true,
    });
  }

  return createPageMetadata({
    title: `${recipe.title} — पौष्टिक व्यंजन और पोषण`,
    description: `${recipe.description} तैयारी समय: ${recipe.prepTime}. कैलोरी: ${recipe.calories}.`.slice(0, 160),
    path: `/hi/recipes/${recipe.id}`,
    locale: 'hi_IN',
    type: 'article',
    keywords: [
      recipe.title,
      recipe.category,
      recipe.foodName || 'पौष्टिक व्यंजन',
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

export function getAllHindiArticleIds(): string[] {
  return Object.keys(HI_ARTICLES);
}

export function getHindiArticleById(rawId: string): ArticleDetailData | null {
  const id = decodeURIComponent(rawId || '').toLowerCase().trim();
  return HI_ARTICLES[id] || null;
}

export function getHindiArticleMetadata(rawId: string): Metadata {
  const article = getHindiArticleById(rawId);
  if (!article) {
    return createPageMetadata({
      title: 'पोषण एवं स्वास्थ्य मार्गदर्शिकाएँ',
      description: 'संपूर्ण आहार पोषण, सूक्ष्म पोषक तत्वों और दैनिक स्वास्थ्य पर व्यावहारिक शोध-आधारित लेख।',
      path: '/hi/articles',
      locale: 'hi_IN',
    });
  }

  return createPageMetadata({
    title: article.title,
    description: article.subtitle,
    path: `/hi/articles/${article.id}`,
    locale: 'hi_IN',
    type: 'article',
    keywords: [article.title, article.category, 'पोषण', 'Healthy Awareness'],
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
