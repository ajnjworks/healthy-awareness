import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Cold-Pressed Cooking Oils & Fats — Smoke Point & Lipid Profile',
  description: 'Compare olive, coconut, mustard, sesame, groundnut, and refined oils with smoke point, MUFA/PUFA ratios, and health warnings.',
  path: '/healthy-foods/cooking-oils',
  keywords: ['cold pressed oils', 'cooking oils', 'smoke point', 'healthy fats'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/healthy-foods/cooking-oils/`,
    es: `${SITE_URL}/es/healthy-foods/cooking-oils/`,
    hi: `${SITE_URL}/hi/healthy-foods/cooking-oils/`,
    ta: `${SITE_URL}/ta/healthy-foods/cooking-oils/`,
    'x-default': `${SITE_URL}/healthy-foods/cooking-oils/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
