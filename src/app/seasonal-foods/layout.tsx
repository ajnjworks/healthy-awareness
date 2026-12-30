import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Seasonal Foods Calendar — Summer, Monsoon, Autumn & Winter Produce',
  description: 'Eat in sync with nature using our seasonal produce calendar highlighting peak flavor, local availability, and immunity benefits.',
  path: '/seasonal-foods',
  keywords: ['seasonal foods', 'seasonal produce calendar'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/seasonal-foods/`,
    es: `${SITE_URL}/es/seasonal-foods/`,
    hi: `${SITE_URL}/hi/seasonal-foods/`,
    ta: `${SITE_URL}/ta/seasonal-foods/`,
    'x-default': `${SITE_URL}/seasonal-foods/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
