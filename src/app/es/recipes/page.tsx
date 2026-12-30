import type { Metadata } from 'next';
import RecipesClient, { type RecipeItem } from '../../recipes/RecipesClient';
import esAllRecipesData from '../../../data/locales/es/allRecipesIndexEs.json';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Recetas Saludables — Platos Naturales, Batidos y Bowls',
  description:
    'Explora recetas nutritivas, rápidas y equilibradas filtradas por tipo de comida, preferencias y objetivos de bienestar.',
  path: '/es/recipes',
  locale: 'es_ES',
  keywords: [
    'recetas saludables',
    'recetas nutritivas',
    'comidas sanas',
    'batidos verdes',
    'Healthy Awareness',
  ],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/recipes/`,
    es: `${SITE_URL}/es/recipes/`,
    hi: `${SITE_URL}/hi/recipes/`,
    ta: `${SITE_URL}/ta/recipes/`,
    'x-default': `${SITE_URL}/recipes/`,
  },
});

export default function SpanishRecipesPage() {
  return <RecipesClient recipesRaw={esAllRecipesData as RecipeItem[]} locale="es" />;
}
