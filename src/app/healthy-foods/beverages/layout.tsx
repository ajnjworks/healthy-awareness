import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Healthy Beverages & Cold-Pressed Juices — Teas, Tonics & Juices',
  description: 'Explore cold-pressed fruit/vegetable juices, herbal infusions, green teas, chaas, and hydrating tonics with vitamin & sugar balance.',
  path: '/healthy-foods/beverages',
  keywords: ['cold pressed juice', 'herbal tea', 'healthy drinks', 'hydrating tonics'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/healthy-foods/beverages/`,
    es: `${SITE_URL}/es/healthy-foods/beverages/`,
    hi: `${SITE_URL}/hi/healthy-foods/beverages/`,
    ta: `${SITE_URL}/ta/healthy-foods/beverages/`,
    'x-default': `${SITE_URL}/healthy-foods/beverages/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
