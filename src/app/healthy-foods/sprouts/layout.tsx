import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Sprouts & Microgreens — Living Enzymes & Plant Nutrition',
  description: 'Discover nutrient-dense sprouts and microgreens with enhanced enzyme bioavailability, plant protein, and sulforaphane.',
  path: '/healthy-foods/sprouts',
  keywords: ['sprouts', 'microgreens', 'living foods', 'plant protein'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
