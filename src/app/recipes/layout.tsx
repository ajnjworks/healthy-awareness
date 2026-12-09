import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Healthy Recipes — Whole-Food Meals, Smoothies & Bowls',
  description: 'Browse nourishing recipes filtered by meal type, dietary preference, prep time, and wellness goals.',
  path: '/recipes',
  keywords: ['healthy recipes', 'whole food meals', 'nutritious bowls'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
