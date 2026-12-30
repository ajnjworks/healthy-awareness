import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Dry Fruits, Nuts & Seeds — Healthy Fats & Omega Nutrition',
  description: 'Explore almonds, walnuts, pistachios, dried berries, dates, and seeds with omega profiles, soaking guidance, and daily portions.',
  path: '/healthy-foods/nuts-seeds',
  keywords: ['nuts', 'dry fruits', 'healthy fats', 'omega 3'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/healthy-foods/nuts-seeds/`,
    es: `${SITE_URL}/es/healthy-foods/nuts-seeds/`,
    hi: `${SITE_URL}/hi/healthy-foods/nuts-seeds/`,
    ta: `${SITE_URL}/ta/healthy-foods/nuts-seeds/`,
    'x-default': `${SITE_URL}/healthy-foods/nuts-seeds/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
