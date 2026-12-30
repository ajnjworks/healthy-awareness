import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Eggs — Whole Protein, Choline & Avian Varieties',
  description: 'Compare chicken, duck, quail, pasture-raised, and omega-3 eggs with complete amino acid, choline, and selenium scores.',
  path: '/healthy-foods/eggs',
  keywords: ['eggs nutrition', 'choline', 'complete protein'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/healthy-foods/eggs/`,
    es: `${SITE_URL}/es/healthy-foods/eggs/`,
    hi: `${SITE_URL}/hi/healthy-foods/eggs/`,
    ta: `${SITE_URL}/ta/healthy-foods/eggs/`,
    'x-default': `${SITE_URL}/healthy-foods/eggs/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
