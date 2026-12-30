import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';
import siteStats from '@/data/siteStats.json';

export const metadata: Metadata = createPageMetadata({
  title: `All Healthy Foods — Explore ${siteStats.categoriesCount} Nutrient-Rich Categories`,
  description: `Browse ${siteStats.totalFoods}+ fruits, vegetables, leafy greens, millets, pulses, seeds, seafood, and whole foods with trusted nutrition scores.`,
  path: '/healthy-foods',
  keywords: ['healthy foods', 'nutrition guide', 'food categories', 'superfoods'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/healthy-foods/`,
    es: `${SITE_URL}/es/healthy-foods/`,
    hi: `${SITE_URL}/hi/healthy-foods/`,
    ta: `${SITE_URL}/ta/healthy-foods/`,
    'x-default': `${SITE_URL}/healthy-foods/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
