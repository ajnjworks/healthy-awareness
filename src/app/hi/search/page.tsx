import type { Metadata } from 'next';
import SearchClient from '../../search/SearchClient';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';
import siteStats from '@/data/siteStats.json';

export const metadata: Metadata = createPageMetadata({
  title: 'आहार और पोषक तत्व खोजें',
  description: `${siteStats.totalFoods}+ प्राकृतिक खाद्य पदार्थों, विटामिन, खनिजों और स्वास्थ्य लाभों के बीच खोजें।`,
  path: '/hi/search',
  locale: 'hi_IN',
  keywords: ['आहार खोजें', 'पोषण खोज', 'विटामिन और खनिज'],
  noIndex: true,
  languages: {
    en: `${SITE_URL}/search/`,
    es: `${SITE_URL}/es/search/`,
    hi: `${SITE_URL}/hi/search/`,
    ta: `${SITE_URL}/ta/search/`,
    'x-default': `${SITE_URL}/search/`,
  },
});

export default function HindiSearchPage() {
  return <SearchClient locale="hi" />;
}
