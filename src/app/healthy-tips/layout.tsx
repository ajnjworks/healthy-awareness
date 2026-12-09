import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Daily Healthy Tips — Practical Habits for Longevity',
  description: 'Actionable, science-backed daily nutrition, hydration, sleep, and food pairing habits for energy, digestion, and longevity.',
  path: '/healthy-tips',
  keywords: ['healthy tips', 'nutrition habits', 'food pairing'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
