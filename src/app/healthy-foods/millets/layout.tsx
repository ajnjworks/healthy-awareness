import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Millets & Sorghums — Ragi, Foxtail, Little & Ancient Grains',
  description: 'Discover gluten-free ancient Indian & global millets with low glycemic impact, mineral density, and traditional soaking tips.',
  path: '/healthy-foods/millets',
  keywords: ['millets', 'ragi', 'foxtail millet', 'low glycemic grains'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/healthy-foods/millets/`,
    es: `${SITE_URL}/es/healthy-foods/millets/`,
    hi: `${SITE_URL}/hi/healthy-foods/millets/`,
    ta: `${SITE_URL}/ta/healthy-foods/millets/`,
    'x-default': `${SITE_URL}/healthy-foods/millets/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
