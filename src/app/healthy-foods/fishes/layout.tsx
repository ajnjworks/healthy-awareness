import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Fishes & Seafood — Marine Omega-3 EPA/DHA & Mercury Awareness',
  description: 'Explore freshwater and ocean fish, shellfish, and roe rated for Omega-3 fatty acids, selenium, protein, and safe intake.',
  path: '/healthy-foods/fishes',
  keywords: ['fishes', 'seafood', 'omega 3', 'lean protein'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/healthy-foods/fishes/`,
    es: `${SITE_URL}/es/healthy-foods/fishes/`,
    hi: `${SITE_URL}/hi/healthy-foods/fishes/`,
    ta: `${SITE_URL}/ta/healthy-foods/fishes/`,
    'x-default': `${SITE_URL}/healthy-foods/fishes/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
