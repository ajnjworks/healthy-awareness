import type { Metadata } from 'next';
import SitemapClient from '../../sitemap/SitemapClient';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'தள வரைபடம் & முழு வழிகாட்டி',
  description:
    'Healthy Awareness தளத்தில் உள்ள அனைத்து உணவு வகைகள், சத்தான சமையல் குறிப்புகள், ஊட்டச்சத்து கட்டுரைகள் மற்றும் சட்டப் பிரிவுகளை ஒரே இடத்தில் காண்க.',
  path: '/ta/sitemap',
  locale: 'ta_IN',
  keywords: ['தள வரைபடம்', 'ஊட்டச்சத்து வழிகாட்டி', 'Healthy Awareness'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/sitemap/`,
    es: `${SITE_URL}/es/sitemap/`,
    hi: `${SITE_URL}/hi/sitemap/`,
    ta: `${SITE_URL}/ta/sitemap/`,
    'x-default': `${SITE_URL}/sitemap/`,
  },
});

export default function TamilSitemapPage() {
  return <SitemapClient locale="ta" />;
}
