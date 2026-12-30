import { MetadataRoute } from 'next';
import { getAllCanonicalFoodSitemapEntries, SITE_URL } from '@/utils/seoMetadata';
import { getSpanishFoodStaticParams } from '@/utils/spanishFoodResolver';
import { getAllSpanishCategorySlugs } from '@/utils/spanishCategoryHelper';
import { getHindiFoodStaticParams } from '@/utils/hindiFoodResolver';
import { getAllHindiCategorySlugs } from '@/utils/hindiCategoryHelper';
import { getTamilFoodStaticParams } from '@/utils/tamilFoodResolver';
import { getAllTamilCategorySlugs } from '@/utils/tamilCategoryHelper';
import { getAllSpanishRecipeIds, getAllSpanishArticleIds } from '@/utils/spanishContentResolver';
import { getAllHindiRecipeIds, getAllHindiArticleIds } from '@/utils/hindiContentResolver';
import { getAllTamilRecipeIds, getAllTamilArticleIds } from '@/utils/tamilContentResolver';
import { getAllRecipeIds } from '@/utils/recipeHelper';
import articlesRaw from '@/data/articlesData.json';
import { GUIDE_ARTICLES } from '@/data/articleGuidesData';

export const dynamic = 'force-static';

const CATEGORY_SLUGS = [
  'fruits',
  'vegetables',
  'greens',
  'groceries',
  'nuts-seeds',
  'fishes',
  'meats',
  'eggs',
  'grains-cereals',
  'cooking-oils',
  'beverages',
  'sweeteners',
  'dairy',
  'seeds',
  'pulses',
  'millets',
  'spices',
  'sprouts',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: Array<{ path: string; changeFrequency: 'daily' | 'weekly' | 'monthly'; priority: number }> = [
    { path: '/', changeFrequency: 'daily', priority: 1.0 },
    { path: '/es/', changeFrequency: 'daily', priority: 0.95 },
    { path: '/hi/', changeFrequency: 'daily', priority: 0.95 },
    { path: '/ta/', changeFrequency: 'daily', priority: 0.95 },
    { path: '/healthy-foods/', changeFrequency: 'daily', priority: 0.95 },
    { path: '/es/healthy-foods/', changeFrequency: 'daily', priority: 0.92 },
    { path: '/hi/healthy-foods/', changeFrequency: 'daily', priority: 0.92 },
    { path: '/ta/healthy-foods/', changeFrequency: 'daily', priority: 0.92 },
    { path: '/healthy-tips/', changeFrequency: 'daily', priority: 0.9 },
    { path: '/es/healthy-tips/', changeFrequency: 'daily', priority: 0.88 },
    { path: '/hi/healthy-tips/', changeFrequency: 'daily', priority: 0.88 },
    { path: '/ta/healthy-tips/', changeFrequency: 'daily', priority: 0.88 },
    { path: '/recipes/', changeFrequency: 'daily', priority: 0.9 },
    { path: '/es/recipes/', changeFrequency: 'daily', priority: 0.88 },
    { path: '/hi/recipes/', changeFrequency: 'daily', priority: 0.88 },
    { path: '/ta/recipes/', changeFrequency: 'daily', priority: 0.88 },
    { path: '/seasonal-foods/', changeFrequency: 'weekly', priority: 0.85 },
    { path: '/es/seasonal-foods/', changeFrequency: 'weekly', priority: 0.82 },
    { path: '/hi/seasonal-foods/', changeFrequency: 'weekly', priority: 0.82 },
    { path: '/ta/seasonal-foods/', changeFrequency: 'weekly', priority: 0.82 },
    { path: '/articles/', changeFrequency: 'weekly', priority: 0.85 },
    { path: '/es/articles/', changeFrequency: 'weekly', priority: 0.82 },
    { path: '/hi/articles/', changeFrequency: 'weekly', priority: 0.82 },
    { path: '/ta/articles/', changeFrequency: 'weekly', priority: 0.82 },
    { path: '/compare-foods/', changeFrequency: 'weekly', priority: 0.85 },
    { path: '/es/compare-foods/', changeFrequency: 'weekly', priority: 0.82 },
    { path: '/hi/compare-foods/', changeFrequency: 'weekly', priority: 0.82 },
    { path: '/ta/compare-foods/', changeFrequency: 'weekly', priority: 0.82 },
    { path: '/faqs/', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/es/faqs/', changeFrequency: 'weekly', priority: 0.78 },
    { path: '/hi/faqs/', changeFrequency: 'weekly', priority: 0.78 },
    { path: '/ta/faqs/', changeFrequency: 'weekly', priority: 0.78 },
    { path: '/about-us/', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/es/about-us/', changeFrequency: 'monthly', priority: 0.68 },
    { path: '/hi/about-us/', changeFrequency: 'monthly', priority: 0.68 },
    { path: '/ta/about-us/', changeFrequency: 'monthly', priority: 0.68 },
    { path: '/contact-us/', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/es/contact-us/', changeFrequency: 'monthly', priority: 0.68 },
    { path: '/hi/contact-us/', changeFrequency: 'monthly', priority: 0.68 },
    { path: '/ta/contact-us/', changeFrequency: 'monthly', priority: 0.68 },
    { path: '/sitemap/', changeFrequency: 'weekly', priority: 0.6 },
    { path: '/es/sitemap/', changeFrequency: 'weekly', priority: 0.6 },
    { path: '/hi/sitemap/', changeFrequency: 'weekly', priority: 0.6 },
    { path: '/ta/sitemap/', changeFrequency: 'weekly', priority: 0.6 },
    { path: '/privacy-policy/', changeFrequency: 'monthly', priority: 0.4 },
    { path: '/es/privacy-policy/', changeFrequency: 'monthly', priority: 0.4 },
    { path: '/hi/privacy-policy/', changeFrequency: 'monthly', priority: 0.4 },
    { path: '/ta/privacy-policy/', changeFrequency: 'monthly', priority: 0.4 },
    { path: '/terms-and-conditions/', changeFrequency: 'monthly', priority: 0.4 },
    { path: '/es/terms-and-conditions/', changeFrequency: 'monthly', priority: 0.4 },
    { path: '/hi/terms-and-conditions/', changeFrequency: 'monthly', priority: 0.4 },
    { path: '/ta/terms-and-conditions/', changeFrequency: 'monthly', priority: 0.4 },
    { path: '/disclaimer/', changeFrequency: 'monthly', priority: 0.4 },
    { path: '/es/disclaimer/', changeFrequency: 'monthly', priority: 0.4 },
    { path: '/hi/disclaimer/', changeFrequency: 'monthly', priority: 0.4 },
    { path: '/ta/disclaimer/', changeFrequency: 'monthly', priority: 0.4 },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: route.path === '/' ? SITE_URL : `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const categoryEntries: MetadataRoute.Sitemap = CATEGORY_SLUGS.map((slug) => ({
    url: `${SITE_URL}/healthy-foods/${slug}/`,
    lastModified: now,
    changeFrequency: 'daily',
    priority: 0.9,
  }));

  const foodEntries: MetadataRoute.Sitemap = getAllCanonicalFoodSitemapEntries().map((entry) => ({
    url: entry.url,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const articleIds = Array.from(
    new Set([
      ...((articlesRaw.articleList || []) as Array<{ id?: string; slug?: string }>)
        .map((a) => a.id || a.slug)
        .filter((v): v is string => Boolean(v && v !== '[id]')),
      ...Object.keys(GUIDE_ARTICLES),
    ])
  );
  const articleEntries: MetadataRoute.Sitemap = articleIds.map((id) => ({
    url: `${SITE_URL}/articles/${encodeURIComponent(id)}/`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.75,
  }));

  const recipeEntries: MetadataRoute.Sitemap = getAllRecipeIds()
    .filter((id) => id && id !== '[id]')
    .map((id) => ({
      url: `${SITE_URL}/recipes/${encodeURIComponent(id)}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.75,
    }));

  const esCategoryEntries: MetadataRoute.Sitemap = getAllSpanishCategorySlugs().map((slug) => ({
    url: `${SITE_URL}/es/healthy-foods/${slug}/`,
    lastModified: now,
    changeFrequency: 'daily',
    priority: 0.85,
  }));

  const esFoodEntries: MetadataRoute.Sitemap = getSpanishFoodStaticParams().map(({ category, id }) => ({
    url: `${SITE_URL}/es/healthy-foods/${category}/${id}/`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.78,
  }));

  const esArticleEntries: MetadataRoute.Sitemap = getAllSpanishArticleIds().map((id) => ({
    url: `${SITE_URL}/es/articles/${encodeURIComponent(id)}/`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.75,
  }));

  const esRecipeEntries: MetadataRoute.Sitemap = getAllSpanishRecipeIds().map((id) => ({
    url: `${SITE_URL}/es/recipes/${encodeURIComponent(id)}/`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.75,
  }));

  const hiCategoryEntries: MetadataRoute.Sitemap = getAllHindiCategorySlugs().map((slug) => ({
    url: `${SITE_URL}/hi/healthy-foods/${slug}/`,
    lastModified: now,
    changeFrequency: 'daily',
    priority: 0.85,
  }));

  const hiFoodEntries: MetadataRoute.Sitemap = getHindiFoodStaticParams().map(({ category, id }) => ({
    url: `${SITE_URL}/hi/healthy-foods/${category}/${id}/`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.78,
  }));

  const hiArticleEntries: MetadataRoute.Sitemap = getAllHindiArticleIds().map((id) => ({
    url: `${SITE_URL}/hi/articles/${encodeURIComponent(id)}/`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.75,
  }));

  const hiRecipeEntries: MetadataRoute.Sitemap = getAllHindiRecipeIds().map((id) => ({
    url: `${SITE_URL}/hi/recipes/${encodeURIComponent(id)}/`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.75,
  }));

  const taCategoryEntries: MetadataRoute.Sitemap = getAllTamilCategorySlugs().map((slug) => ({
    url: `${SITE_URL}/ta/healthy-foods/${slug}/`,
    lastModified: now,
    changeFrequency: 'daily',
    priority: 0.85,
  }));

  const taFoodEntries: MetadataRoute.Sitemap = getTamilFoodStaticParams().map(({ category, id }) => ({
    url: `${SITE_URL}/ta/healthy-foods/${category}/${id}/`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.78,
  }));

  const taArticleEntries: MetadataRoute.Sitemap = getAllTamilArticleIds().map((id) => ({
    url: `${SITE_URL}/ta/articles/${encodeURIComponent(id)}/`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.75,
  }));

  const taRecipeEntries: MetadataRoute.Sitemap = getAllTamilRecipeIds().map((id) => ({
    url: `${SITE_URL}/ta/recipes/${encodeURIComponent(id)}/`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.75,
  }));

  return [
    ...staticEntries,
    ...categoryEntries,
    ...esCategoryEntries,
    ...hiCategoryEntries,
    ...taCategoryEntries,
    ...foodEntries,
    ...esFoodEntries,
    ...hiFoodEntries,
    ...taFoodEntries,
    ...articleEntries,
    ...esArticleEntries,
    ...hiArticleEntries,
    ...taArticleEntries,
    ...recipeEntries,
    ...esRecipeEntries,
    ...hiRecipeEntries,
    ...taRecipeEntries,
  ];
}
