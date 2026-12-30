import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Terms and Conditions',
  description: 'Review terms governing the educational use of Healthy Awareness nutrition data and calculators.',
  path: '/terms-and-conditions',
  keywords: ['terms and conditions'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/terms-and-conditions/`,
    es: `${SITE_URL}/es/terms-and-conditions/`,
    hi: `${SITE_URL}/hi/terms-and-conditions/`,
    ta: `${SITE_URL}/ta/terms-and-conditions/`,
    'x-default': `${SITE_URL}/terms-and-conditions/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
