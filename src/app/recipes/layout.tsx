import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Healthy Recipes — Whole-Food Meals, Smoothies & Bowls',
  description: 'Browse nourishing recipes filtered by meal type, dietary preference, prep time, and wellness goals.',
  path: '/recipes',
  keywords: ['healthy recipes', 'whole food meals', 'nutritious bowls'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/recipes/`,
    es: `${SITE_URL}/es/recipes/`,
    hi: `${SITE_URL}/hi/recipes/`,
    ta: `${SITE_URL}/ta/recipes/`,
    'x-default': `${SITE_URL}/recipes/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
