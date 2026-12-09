import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Seeds — Chia, Flax, Pumpkin, Sesame & Superfood Seeds',
  description: 'Browse lignan-rich flax, omega-3 chia, zinc-packed pumpkin, and sproutable wellness seeds with complete nutrition data.',
  path: '/healthy-foods/seeds',
  keywords: ['superfood seeds', 'chia seeds', 'flax seeds', 'pumpkin seeds'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
