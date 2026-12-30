import type { Metadata } from 'next';
import SitemapClient from '../../sitemap/SitemapClient';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'साइटमैप और संपूर्ण निर्देशिका',
  description:
    'Healthy Awareness पर हर खाद्य श्रेणी, पौष्टिक व्यंजन, पोषण लेख और कानूनी अनुभाग एक स्थान पर देखें।',
  path: '/hi/sitemap',
  locale: 'hi_IN',
  keywords: ['साइटमैप', 'पोषण निर्देशिका', 'Healthy Awareness'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/sitemap/`,
    es: `${SITE_URL}/es/sitemap/`,
    hi: `${SITE_URL}/hi/sitemap/`,
    ta: `${SITE_URL}/ta/sitemap/`,
    'x-default': `${SITE_URL}/sitemap/`,
  },
});

export default function HindiSitemapPage() {
  return <SitemapClient locale="hi" />;
}
