import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Natural Sweeteners & Sugars — Glycemic Impact & Awareness',
  description: 'Compare date syrup, palm jaggery, raw honey, stevia, monk fruit, and refined white sugar with glycemic load warnings.',
  path: '/healthy-foods/sweeteners',
  keywords: ['natural sweeteners', 'jaggery', 'honey', 'sugar awareness'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/healthy-foods/sweeteners/`,
    es: `${SITE_URL}/es/healthy-foods/sweeteners/`,
    hi: `${SITE_URL}/hi/healthy-foods/sweeteners/`,
    ta: `${SITE_URL}/ta/healthy-foods/sweeteners/`,
    'x-default': `${SITE_URL}/healthy-foods/sweeteners/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
