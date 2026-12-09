import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Milk, Curd, Paneer & Cultured Dairy — Calcium & Probiotics',
  description: 'Explore A2 milk, probiotic kefir, yogurt, paneer, buttermilk, and clarified ghee with lactose and calcium guidance.',
  path: '/healthy-foods/dairy',
  keywords: ['dairy nutrition', 'probiotics', 'A2 milk', 'calcium'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
