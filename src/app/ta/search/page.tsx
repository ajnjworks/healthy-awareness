import type { Metadata } from 'next';
import SearchClient from '../../search/SearchClient';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';
import siteStats from '@/data/siteStats.json';

export const metadata: Metadata = createPageMetadata({
  title: 'உணவுகள் & ஊட்டச்சத்துகளைத் தேடுங்கள்',
  description: `${siteStats.totalFoods}+ இயற்கை உணவுகள், வைட்டமின்கள், தாதுக்கள் மற்றும் ஆரோக்கிய நன்மைகளைத் தேடுங்கள்.`,
  path: '/ta/search',
  locale: 'ta_IN',
  keywords: ['உணவுத் தேடல்', 'ஊட்டச்சத்து தேடல்', 'வைட்டமின்கள் மற்றும் தாதுக்கள்'],
  noIndex: true,
  languages: {
    en: `${SITE_URL}/search/`,
    es: `${SITE_URL}/es/search/`,
    hi: `${SITE_URL}/hi/search/`,
    ta: `${SITE_URL}/ta/search/`,
    'x-default': `${SITE_URL}/search/`,
  },
});

export default function TamilSearchPage() {
  return <SearchClient locale="ta" />;
}
