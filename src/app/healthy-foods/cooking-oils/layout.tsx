import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Cold-Pressed Cooking Oils & Fats — Smoke Point & Lipid Profile',
  description: 'Compare olive, coconut, mustard, sesame, groundnut, and refined oils with smoke point, MUFA/PUFA ratios, and health warnings.',
  path: '/healthy-foods/cooking-oils',
  keywords: ['cold pressed oils', 'cooking oils', 'smoke point', 'healthy fats'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
