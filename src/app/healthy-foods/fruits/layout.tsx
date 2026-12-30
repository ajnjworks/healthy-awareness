import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Fruits — Vitamins, Antioxidants & Nutrition Facts',
  description: 'Explore 116 whole fruits with vitamin profiles, fiber content, health scores, glycemic awareness, and best eating times.',
  path: '/healthy-foods/fruits',
  keywords: ['fruits nutrition', 'antioxidants', 'vitamins', 'fresh fruits'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/healthy-foods/fruits/`,
    es: `${SITE_URL}/es/healthy-foods/fruits/`,
    hi: `${SITE_URL}/hi/healthy-foods/fruits/`,
    ta: `${SITE_URL}/ta/healthy-foods/fruits/`,
    'x-default': `${SITE_URL}/healthy-foods/fruits/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
