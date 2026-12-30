import type { Metadata } from 'next';
import HealthyTipsClient from '../../healthy-tips/HealthyTipsClient';
import hiHealthyTipsData from '../../../data/locales/hi/healthyTipsData.json';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'दैनिक स्वास्थ्य टिप्स — बेहतर पाचन, प्रतिरक्षा और ऊर्जा के आसान नियम',
  description:
    'पाचन सुधारने, रोग प्रतिरोधक क्षमता मज़बूत करने और दैनिक ऊर्जा बनाए रखने के लिए पोषण, जल सेवन, नींद और सही खान-पान की व्यावहारिक आदतें।',
  path: '/hi/healthy-tips',
  locale: 'hi_IN',
  keywords: [
    'स्वास्थ्य टिप्स',
    'पोषण आदतें',
    'स्वस्थ जीवनशैली',
    'पाचन और प्रतिरक्षा',
    'Healthy Awareness',
  ],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/healthy-tips/`,
    es: `${SITE_URL}/es/healthy-tips/`,
    hi: `${SITE_URL}/hi/healthy-tips/`,
    ta: `${SITE_URL}/ta/healthy-tips/`,
    'x-default': `${SITE_URL}/healthy-tips/`,
  },
});

export default function HindiHealthyTipsPage() {
  return <HealthyTipsClient tipsData={hiHealthyTipsData} locale="hi" />;
}
