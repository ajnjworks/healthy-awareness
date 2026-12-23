import type { Metadata } from 'next';
import esRecipeDetailsRaw from '../data/locales/es/recipeDetailsEs.json';
import esArticleGuidesRaw from '../data/locales/es/articleGuidesEs.json';
import type { EnrichedRecipe } from './recipeHelper';
import type { ArticleDetailData } from '../data/articleGuidesData';
import { createPageMetadata, DEFAULT_OG_IMAGE, SITE_URL } from './seoBase';

const ES_RECIPES = esRecipeDetailsRaw as EnrichedRecipe[];
const ES_ARTICLES = esArticleGuidesRaw as Record<string, ArticleDetailData>;

export function getAllSpanishRecipeIds(): string[] {
  return ES_RECIPES.map((r) => r.id);
}

export function getSpanishRecipeById(rawId: string): EnrichedRecipe | null {
  const id = decodeURIComponent(rawId || '').toLowerCase().trim();
  return ES_RECIPES.find((r) => r.id.toLowerCase() === id) || null;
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
      'x-default': `${SITE_URL}/articles/${article.id}/`,
    },
  });
}
