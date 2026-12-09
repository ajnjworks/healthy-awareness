import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Natural Sweeteners & Sugars — Glycemic Impact & Awareness',
  description: 'Compare date syrup, palm jaggery, raw honey, stevia, monk fruit, and refined white sugar with glycemic load warnings.',
  path: '/healthy-foods/sweeteners',
  keywords: ['natural sweeteners', 'jaggery', 'honey', 'sugar awareness'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
