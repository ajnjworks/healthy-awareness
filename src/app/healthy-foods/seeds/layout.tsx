import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Seeds — Chia, Flax, Pumpkin, Sesame & Superfood Seeds',
  description: 'Browse lignan-rich flax, omega-3 chia, zinc-packed pumpkin, and sproutable wellness seeds with complete nutrition data.',
  path: '/healthy-foods/seeds',
  keywords: ['superfood seeds', 'chia seeds', 'flax seeds', 'pumpkin seeds'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/healthy-foods/seeds/`,
    es: `${SITE_URL}/es/healthy-foods/seeds/`,
    hi: `${SITE_URL}/hi/healthy-foods/seeds/`,
    ta: `${SITE_URL}/ta/healthy-foods/seeds/`,
    'x-default': `${SITE_URL}/healthy-foods/seeds/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
