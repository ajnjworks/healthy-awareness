import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'About Us — Our Evidence-Based Nutrition Mission',
  description: 'Learn how Healthy Awareness compiles trusted nutrition profiles, health scores, and preventive dietary education.',
  path: '/about-us',
  keywords: ['about healthy awareness', 'nutrition mission', 'health scores', 'dietary education'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
