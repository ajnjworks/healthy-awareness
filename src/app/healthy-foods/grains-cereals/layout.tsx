import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Grains & Cereals — Whole Grains, Heritage Rice & Flours',
  description: 'Compare unpolished rice varieties, ancient wheat grains, oats, quinoa, and flours with glycemic and fiber ratings.',
  path: '/healthy-foods/grains-cereals',
  keywords: ['whole grains', 'heritage rice', 'oats', 'quinoa'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
