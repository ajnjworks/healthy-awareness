import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Meats & Poultry — Lean Cuts, Organ Meats & Bioavailable Iron',
  description: 'Compare lean poultry, pasture-raised cuts, and organ meats with protein quality, B12, heme iron, and portion guidance.',
  path: '/healthy-foods/meats',
  keywords: ['lean meats', 'poultry nutrition', 'vitamin B12', 'heme iron'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/healthy-foods/meats/`,
    es: `${SITE_URL}/es/healthy-foods/meats/`,
    hi: `${SITE_URL}/hi/healthy-foods/meats/`,
    ta: `${SITE_URL}/ta/healthy-foods/meats/`,
    'x-default': `${SITE_URL}/healthy-foods/meats/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
