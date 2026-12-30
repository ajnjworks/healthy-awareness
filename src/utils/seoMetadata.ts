import type { Metadata } from 'next';
import productDetailsRaw from '@/data/productDetailsData.json';
import articlesRaw from '@/data/articlesData.json';
import { GUIDE_ARTICLES } from '@/data/articleGuidesData';
import { getCategorySlug } from '@/utils/foodUrl';
import { getRecipeById } from '@/utils/recipeHelper';
import { isSpanishFoodPublished } from '@/utils/spanishFoodResolver';
import { isHindiFoodPublished } from '@/utils/hindiFoodResolver';
import { isTamilFoodPublished } from '@/utils/tamilFoodResolver';
import { PUBLISHED_LOCALE_ROUTES } from '@/i18n/config';
import {
  createPageMetadata,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  type PageSeoInput,
} from '@/utils/seoBase';

export { createPageMetadata, DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL, type PageSeoInput };

import beveragesData from '@/data/beveragesData.json';
import cookingOilsData from '@/data/cookingOilsData.json';
import dairyData from '@/data/dairyData.json';
import eggsData from '@/data/eggsData.json';
import fishesData from '@/data/fishesData.json';
import fruitsData from '@/data/fruitsData.json';
import grainsCerealsData from '@/data/grainsCerealsData.json';
import greensData from '@/data/greensData.json';
import groceriesData from '@/data/groceriesData.json';
import meatsData from '@/data/meatsData.json';
import milletsData from '@/data/milletsData.json';
import nutsSeedsData from '@/data/nutsSeedsData.json';
import pulsesData from '@/data/pulsesData.json';
import seedsData from '@/data/seedsData.json';
import spicesData from '@/data/spicesData.json';
import sproutsData from '@/data/sproutsData.json';
import sweetenersData from '@/data/sweetenersData.json';
import vegetablesData from '@/data/vegetablesData.json';

type CategoryFoodRecord = {
  id: string;
  name?: string;
  subtitle?: string;
  category?: string;
  image?: string;
  badge?: string;
  score?: number | string;
};

const CATEGORY_LISTS: Record<string, CategoryFoodRecord[]> = {
  fruits: (fruitsData as any).fruitsList || [],
  vegetables: (vegetablesData as any).vegetablesList || [],
  greens: (greensData as any).greensList || [],
  sprouts: (sproutsData as any).sproutsList || [],
  meats: (meatsData as any).meatsList || [],
  fishes: (fishesData as any).fishesList || [],
  eggs: (eggsData as any).eggsList || [],
  dairy: (dairyData as any).dairyList || [],
  'grains-cereals': (grainsCerealsData as any).grainsCerealsList || [],
  millets: (milletsData as any).milletsList || [],
  pulses: (pulsesData as any).pulsesList || [],
  'nuts-seeds': (nutsSeedsData as any).nutsSeedsList || [],
  seeds: (seedsData as any).seedsList || [],
  spices: (spicesData as any).spicesList || [],
  groceries: (groceriesData as any).groceriesList || [],
  'cooking-oils': (cookingOilsData as any).cookingOilsList || [],
  sweeteners: (sweetenersData as any).sweetenersList || [],
  beverages: (beveragesData as any).beveragesList || [],
};

function findCategoryFallbackFood(id: string, categorySlug?: string): CategoryFoodRecord | undefined {
  if (categorySlug && CATEGORY_LISTS[categorySlug]) {
    const match = CATEGORY_LISTS[categorySlug].find((x) => x.id === id);
    if (match) return match;
  }
  for (const list of Object.values(CATEGORY_LISTS)) {
    const match = list.find((x) => x.id === id);
    if (match) return match;
  }
  return undefined;
}

export function getFoodDetailMetadata(rawId: string, routeCategorySlug?: string): Metadata {
  const id = decodeURIComponent(rawId || '').trim();
  const details = (productDetailsRaw as Record<string, any>)[id];
  const fallback = findCategoryFallbackFood(id, routeCategorySlug);

  if (!details && !fallback) {
    return createPageMetadata({
      title: 'Food Nutrition Details',
      description:
        'Explore research-backed nutrition facts, health score ratings, glycemic impact, and culinary pairings on Healthy Awareness.',
      path: routeCategorySlug ? `/healthy-foods/${routeCategorySlug}` : '/healthy-foods',
      noIndex: true,
    });
  }

  const name = details?.name || fallback?.name || id.replace(/-/g, ' ');
  const categorySlug = routeCategorySlug || getCategorySlug(details?.category || fallback?.category);
  const scoreVal = details?.healthScore?.overall ?? fallback?.score;
  const scoreText = scoreVal !== undefined ? ` Health Rating: ${scoreVal}/10.` : '';
  const caloriesVal = details?.calories ?? details?.quickNutrients?.[0]?.value;
  const calText = caloriesVal ? ` (${caloriesVal}).` : '.';

  const tagline = details?.tagline || fallback?.subtitle || details?.description || '';
  const benefitsPreview = Array.isArray(details?.healthBenefits)
    ? details.healthBenefits
        .slice(0, 3)
        .map((b: { title?: string }) => b.title)
        .filter(Boolean)
        .join(', ')
    : '';

  const description = tagline
    ? `${scoreText.trim()}${scoreText ? ' ' : ''}${tagline}${benefitsPreview ? ` Key benefits: ${benefitsPreview}.` : ''}`
    : `Discover ${name} nutrition facts, vitamins, minerals, calories${calText}${scoreText} Compiled from trusted dietary nutrition references.`;

  const image = details?.image || fallback?.image || DEFAULT_OG_IMAGE;

  const hasEsTranslation = isSpanishFoodPublished(id, categorySlug);
  const hasHiTranslation = isHindiFoodPublished(id, categorySlug);
  const hasTaTranslation = isTamilFoodPublished(id, categorySlug);
  const foodLanguages: Record<string, string> | undefined =
    hasEsTranslation || hasHiTranslation || hasTaTranslation
      ? {
          en: `${SITE_URL}/healthy-foods/${categorySlug}/${id}/`,
          ...(hasEsTranslation ? { es: `${SITE_URL}/es/healthy-foods/${categorySlug}/${id}/` } : {}),
          ...(hasHiTranslation ? { hi: `${SITE_URL}/hi/healthy-foods/${categorySlug}/${id}/` } : {}),
          ...(hasTaTranslation ? { ta: `${SITE_URL}/ta/healthy-foods/${categorySlug}/${id}/` } : {}),
          'x-default': `${SITE_URL}/healthy-foods/${categorySlug}/${id}/`,
        }
      : undefined;

  return createPageMetadata({
    title: scoreVal !== undefined
      ? `${name} (${scoreVal}/10 Health Rating) — Nutrition Facts & Benefits`
      : `${name} — Nutrition Facts, Calories & Health Benefits`,
    description: description.slice(0, 160),
    path: `/healthy-foods/${categorySlug}/${id}`,
    keywords: [
      name,
      `${name} nutrition facts`,
      `${name} calories`,
      `${name} health benefits`,
      details?.category || categorySlug,
      'Healthy Awareness',
    ],
    image,
    ...(foodLanguages ? { languages: foodLanguages } : {}),
  });
}

export function getArticleMetadata(rawId: string): Metadata {
  const id = decodeURIComponent(rawId || '').trim();
  if (!id || id === '[id]' || id === '%5Bid%5D') {
    return createPageMetadata({
      title: 'Nutrition & Health Article',
      description: 'Evidence-based articles on whole food nutrition, micronutrients, and daily wellness.',
      path: '/articles',
      noIndex: true,
    });
  }

  const guide = (GUIDE_ARTICLES as Record<string, any>)[id];
  const listItem = ((articlesRaw.articleList || []) as Array<any>).find(
    (a) => a.id === id || a.slug === id
  );
  const popItem = ((articlesRaw.popularSidebar || []) as Array<any>).find((p) => p.id === id);

  const title =
    guide?.title ||
    listItem?.title ||
    popItem?.title ||
    id
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');

  const description =
    guide?.subtitle ||
    guide?.intro ||
    listItem?.description ||
    `Read ${title} — practical, research-backed nutrition guidance, healthy eating habits, and micronutrient insights.`;

  const image = guide?.heroImage || listItem?.image || popItem?.image || DEFAULT_OG_IMAGE;

  const hasEs = PUBLISHED_LOCALE_ROUTES.es.has(`/articles/${id}/`);
  const hasHi = PUBLISHED_LOCALE_ROUTES.hi.has(`/articles/${id}/`);
  const hasTa = PUBLISHED_LOCALE_ROUTES.ta.has(`/articles/${id}/`);
  const articleLanguages: Record<string, string> | undefined =
    hasEs || hasHi || hasTa
      ? {
          en: `${SITE_URL}/articles/${id}/`,
          ...(hasEs ? { es: `${SITE_URL}/es/articles/${id}/` } : {}),
          ...(hasHi ? { hi: `${SITE_URL}/hi/articles/${id}/` } : {}),
          ...(hasTa ? { ta: `${SITE_URL}/ta/articles/${id}/` } : {}),
          'x-default': `${SITE_URL}/articles/${id}/`,
        }
      : undefined;

  return createPageMetadata({
    title,
    description: String(description).slice(0, 160),
    path: `/articles/${id}`,
    type: 'article',
    keywords: [title, guide?.category || listItem?.category || 'Nutrition', 'Healthy Awareness'],
    image,
    languages: articleLanguages,
  });
}

export function getRecipeMetadata(rawId: string): Metadata {
  const id = decodeURIComponent(rawId || '').trim();
  const recipe = getRecipeById(id);

  if (!recipe) {
    return createPageMetadata({
      title: 'Healthy Recipes',
      description: 'Wholesome, nutrient-dense recipes built around whole natural ingredients.',
      path: '/recipes',
      noIndex: true,
    });
  }

  const hasEs = PUBLISHED_LOCALE_ROUTES.es.has(`/recipes/${recipe.id}/`);
  const hasHi = PUBLISHED_LOCALE_ROUTES.hi.has(`/recipes/${recipe.id}/`);
  const hasTa = PUBLISHED_LOCALE_ROUTES.ta.has(`/recipes/${recipe.id}/`);
  const recipeLanguages: Record<string, string> | undefined =
    hasEs || hasHi || hasTa
      ? {
          en: `${SITE_URL}/recipes/${recipe.id}/`,
          ...(hasEs ? { es: `${SITE_URL}/es/recipes/${recipe.id}/` } : {}),
          ...(hasHi ? { hi: `${SITE_URL}/hi/recipes/${recipe.id}/` } : {}),
          ...(hasTa ? { ta: `${SITE_URL}/ta/recipes/${recipe.id}/` } : {}),
          'x-default': `${SITE_URL}/recipes/${recipe.id}/`,
        }
      : undefined;

  return createPageMetadata({
    title: `${recipe.title} — Healthy Recipe & Nutrition`,
    description: `${recipe.description} Prep time: ${recipe.prepTime}. Calories: ${recipe.calories}.`.slice(0, 160),
    path: `/recipes/${recipe.id}`,
    type: 'article',
    keywords: [recipe.title, recipe.category, recipe.foodName || 'Healthy recipe', 'Nutrition'],
    image: recipe.image || DEFAULT_OG_IMAGE,
    languages: recipeLanguages,
  });
}

export function getAllCanonicalFoodSitemapEntries(): Array<{
  url: string;
  category: string;
  id: string;
}> {
  const seen = new Set<string>();
  const entries: Array<{ url: string; category: string; id: string }> = [];

  for (const [category, items] of Object.entries(CATEGORY_LISTS)) {
    for (const item of items) {
      if (!item?.id || item.id === '[id]') continue;
      const path = `/healthy-foods/${category}/${item.id}/`;
      if (seen.has(path)) continue;
      seen.add(path);
      entries.push({
        url: `${SITE_URL}${path}`,
        category,
        id: item.id,
      });
    }
  }

  return entries;
}
