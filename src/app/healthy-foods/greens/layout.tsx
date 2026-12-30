import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Spinach & Leafy Greens — Nutrition & Health Benefits',
  description: 'Explore traditional leafy greens, spinach, moringa leaves, and salad greens rich in iron, folate, vitamin K, and chlorophyll.',
  path: '/healthy-foods/greens',
  keywords: ['spinach', 'leafy greens', 'moringa leaves', 'iron rich foods'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/healthy-foods/greens/`,
    es: `${SITE_URL}/es/healthy-foods/greens/`,
    hi: `${SITE_URL}/hi/healthy-foods/greens/`,
    ta: `${SITE_URL}/ta/healthy-foods/greens/`,
    'x-default': `${SITE_URL}/healthy-foods/greens/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
