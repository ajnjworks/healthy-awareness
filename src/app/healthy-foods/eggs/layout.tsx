import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Eggs — Whole Protein, Choline & Avian Varieties',
  description: 'Compare chicken, duck, quail, pasture-raised, and omega-3 eggs with complete amino acid, choline, and selenium scores.',
  path: '/healthy-foods/eggs',
  keywords: ['eggs nutrition', 'choline', 'complete protein'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
