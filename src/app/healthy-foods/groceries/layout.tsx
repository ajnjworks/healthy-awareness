import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Groceries & Everyday Pantry — Staples, Flours, Salts & Warnings',
  description: 'Audit everyday kitchen staples—whole grains, pulses, oils, spices, and flagged refined pantry items with negative-point warnings.',
  path: '/healthy-foods/groceries',
  keywords: ['pantry staples', 'healthy groceries', 'nutrition labels'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/healthy-foods/groceries/`,
    es: `${SITE_URL}/es/healthy-foods/groceries/`,
    hi: `${SITE_URL}/hi/healthy-foods/groceries/`,
    ta: `${SITE_URL}/ta/healthy-foods/groceries/`,
    'x-default': `${SITE_URL}/healthy-foods/groceries/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
