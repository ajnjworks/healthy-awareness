import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'About Us — Our Evidence-Based Nutrition Mission',
  description: 'Learn how Healthy Awareness compiles trusted nutrition profiles, health scores, and preventive dietary education.',
  path: '/about-us',
  keywords: ['about healthy awareness', 'nutrition mission', 'health scores', 'dietary education'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/about-us/`,
    es: `${SITE_URL}/es/about-us/`,
    hi: `${SITE_URL}/hi/about-us/`,
    ta: `${SITE_URL}/ta/about-us/`,
    'x-default': `${SITE_URL}/about-us/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
