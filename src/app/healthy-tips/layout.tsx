import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Daily Healthy Tips — Practical Habits for Longevity',
  description: 'Actionable, science-backed daily nutrition, hydration, sleep, and food pairing habits for energy, digestion, and longevity.',
  path: '/healthy-tips',
  keywords: ['healthy tips', 'nutrition habits', 'food pairing'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/healthy-tips/`,
    es: `${SITE_URL}/es/healthy-tips/`,
    hi: `${SITE_URL}/hi/healthy-tips/`,
    ta: `${SITE_URL}/ta/healthy-tips/`,
    'x-default': `${SITE_URL}/healthy-tips/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
