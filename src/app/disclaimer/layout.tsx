import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Medical & Nutritional Disclaimer',
  description: 'Read important educational boundaries regarding dietary information, medical guidance, and nutritional reference values.',
  path: '/disclaimer',
  keywords: ['medical disclaimer', 'nutrition disclaimer'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/disclaimer/`,
    es: `${SITE_URL}/es/disclaimer/`,
    hi: `${SITE_URL}/hi/disclaimer/`,
    ta: `${SITE_URL}/ta/disclaimer/`,
    'x-default': `${SITE_URL}/disclaimer/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
