import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Meats & Poultry — Lean Cuts, Organ Meats & Bioavailable Iron',
  description: 'Compare lean poultry, pasture-raised cuts, and organ meats with protein quality, B12, heme iron, and portion guidance.',
  path: '/healthy-foods/meats',
  keywords: ['lean meats', 'poultry nutrition', 'vitamin B12', 'heme iron'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
