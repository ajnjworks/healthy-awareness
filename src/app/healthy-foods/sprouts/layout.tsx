import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Sprouts & Microgreens — Living Enzymes & Plant Nutrition',
  description: 'Discover nutrient-dense sprouts and microgreens with enhanced enzyme bioavailability, plant protein, and sulforaphane.',
  path: '/healthy-foods/sprouts',
  keywords: ['sprouts', 'microgreens', 'living foods', 'plant protein'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/healthy-foods/sprouts/`,
    es: `${SITE_URL}/es/healthy-foods/sprouts/`,
    hi: `${SITE_URL}/hi/healthy-foods/sprouts/`,
    ta: `${SITE_URL}/ta/healthy-foods/sprouts/`,
    'x-default': `${SITE_URL}/healthy-foods/sprouts/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
