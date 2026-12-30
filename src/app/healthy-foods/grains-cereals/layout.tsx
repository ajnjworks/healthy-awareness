import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Grains & Cereals — Whole Grains, Heritage Rice & Flours',
  description: 'Compare unpolished rice varieties, ancient wheat grains, oats, quinoa, and flours with glycemic and fiber ratings.',
  path: '/healthy-foods/grains-cereals',
  keywords: ['whole grains', 'heritage rice', 'oats', 'quinoa'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/healthy-foods/grains-cereals/`,
    es: `${SITE_URL}/es/healthy-foods/grains-cereals/`,
    hi: `${SITE_URL}/hi/healthy-foods/grains-cereals/`,
    ta: `${SITE_URL}/ta/healthy-foods/grains-cereals/`,
    'x-default': `${SITE_URL}/healthy-foods/grains-cereals/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
