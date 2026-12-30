import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Pulses, Dals & Legumes — Plant Protein & Fiber Guide',
  description: 'Compare lentils, chickpeas, kidney beans, green moong, and heirloom legumes with protein, iron, and gut-friendly fiber profiles.',
  path: '/healthy-foods/pulses',
  keywords: ['pulses', 'dals', 'legumes', 'plant protein'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/healthy-foods/pulses/`,
    es: `${SITE_URL}/es/healthy-foods/pulses/`,
    hi: `${SITE_URL}/hi/healthy-foods/pulses/`,
    ta: `${SITE_URL}/ta/healthy-foods/pulses/`,
    'x-default': `${SITE_URL}/healthy-foods/pulses/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
