import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'About Us — Our Evidence-Based Nutrition Mission',
  description: 'Learn how Healthy Awareness compiles USDA and ICMR-NIN nutrition profiles, health scores, and preventive dietary education.',
  path: '/about-us',
  keywords: ['about healthy awareness', 'nutrition mission', 'USDA', 'ICMR-NIN'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
