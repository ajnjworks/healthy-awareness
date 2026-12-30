import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Spices & Culinary Herbs — Curcumin, Antioxidants & Medicinal Spices',
  description: 'Discover turmeric, black pepper, Ceylon cinnamon, cardamom, cloves, and sacred culinary herbs rich in bioactive polyphenols.',
  path: '/healthy-foods/spices',
  keywords: ['indian spices', 'herbs', 'curcumin', 'antioxidant spices'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/healthy-foods/spices/`,
    es: `${SITE_URL}/es/healthy-foods/spices/`,
    hi: `${SITE_URL}/hi/healthy-foods/spices/`,
    ta: `${SITE_URL}/ta/healthy-foods/spices/`,
    'x-default': `${SITE_URL}/healthy-foods/spices/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
