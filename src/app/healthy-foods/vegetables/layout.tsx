import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Vegetables — Minerals, Phytonutrients & Nutrition Facts',
  description: 'Discover 100+ whole vegetables including roots, gourds, brassicas, and culinary fungi with calories, fiber, and preparation tips.',
  path: '/healthy-foods/vegetables',
  keywords: ['vegetables nutrition', 'phytonutrients', 'dietary fiber'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/healthy-foods/vegetables/`,
    es: `${SITE_URL}/es/healthy-foods/vegetables/`,
    hi: `${SITE_URL}/hi/healthy-foods/vegetables/`,
    ta: `${SITE_URL}/ta/healthy-foods/vegetables/`,
    'x-default': `${SITE_URL}/healthy-foods/vegetables/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
