import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Compare Foods Side-by-Side — Macros, Vitamins & Health Score',
  description: 'Compare any two foods side by side by calories, protein, fiber, vitamins, minerals, glycemic profile, and overall health score.',
  path: '/compare-foods',
  image: '/images/banners/compare-foods.webp',
  keywords: ['compare foods', 'food comparison tool', 'nutrition comparison'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/compare-foods/`,
    es: `${SITE_URL}/es/compare-foods/`,
    hi: `${SITE_URL}/hi/compare-foods/`,
    ta: `${SITE_URL}/ta/compare-foods/`,
    'x-default': `${SITE_URL}/compare-foods/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
