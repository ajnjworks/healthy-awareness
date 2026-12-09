import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Pulses, Dals & Legumes — Plant Protein & Fiber Guide',
  description: 'Compare lentils, chickpeas, kidney beans, green moong, and heirloom legumes with protein, iron, and gut-friendly fiber profiles.',
  path: '/healthy-foods/pulses',
  keywords: ['pulses', 'dals', 'legumes', 'plant protein'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
