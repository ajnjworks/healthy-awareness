import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';
import siteStats from '@/data/siteStats.json';

export const metadata: Metadata = createPageMetadata({
  title: 'Search Foods & Nutrients',
  description: `Search across ${siteStats.totalFoods}+ foods, vitamins, minerals, and health benefits.`,
  path: '/search',
  keywords: ['search foods'],
  noIndex: true,
  languages: {
    en: `${SITE_URL}/search/`,
    es: `${SITE_URL}/es/search/`,
    hi: `${SITE_URL}/hi/search/`,
    ta: `${SITE_URL}/ta/search/`,
    'x-default': `${SITE_URL}/search/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
