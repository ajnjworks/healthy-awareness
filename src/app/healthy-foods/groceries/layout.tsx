import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Groceries & Everyday Pantry — Staples, Flours, Salts & Warnings',
  description: 'Audit everyday kitchen staples—whole grains, pulses, oils, spices, and flagged refined pantry items with negative-point warnings.',
  path: '/healthy-foods/groceries',
  keywords: ['pantry staples', 'healthy groceries', 'nutrition labels'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
