import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Privacy Policy',
  description: 'Learn how Healthy Awareness handles privacy, theme preferences, and analytics with minimal data collection.',
  path: '/privacy-policy',
  keywords: ['privacy policy'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/privacy-policy/`,
    es: `${SITE_URL}/es/privacy-policy/`,
    hi: `${SITE_URL}/hi/privacy-policy/`,
    ta: `${SITE_URL}/ta/privacy-policy/`,
    'x-default': `${SITE_URL}/privacy-policy/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
