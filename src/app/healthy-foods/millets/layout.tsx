import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Millets & Sorghums — Ragi, Foxtail, Little & Ancient Grains',
  description: 'Discover gluten-free ancient Indian & global millets with low glycemic impact, mineral density, and traditional soaking tips.',
  path: '/healthy-foods/millets',
  keywords: ['millets', 'ragi', 'foxtail millet', 'low glycemic grains'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
