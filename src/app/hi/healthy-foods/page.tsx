import type { Metadata } from 'next';
import HealthyFoodsClient from '../../healthy-foods/HealthyFoodsClient';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';
import siteStats from '@/data/siteStats.json';

export const metadata: Metadata = createPageMetadata({
  title: `स्वस्थ आहार निर्देशिका — ${siteStats.categoriesCount} पोषक श्रेणियाँ जानें`,
  description: `${siteStats.totalFoods}+ फलों, सब्ज़ियों, हरी पत्तियों, दालों, बीजों, मेवों, मछलियों और प्राकृतिक खाद्य पदार्थों का पोषण मूल्य जानें।`,
  path: '/hi/healthy-foods',
  locale: 'hi_IN',
  keywords: [
    'स्वस्थ आहार',
    'आहार श्रेणियाँ',
    'पोषण तथ्य',
    'सुपरफूड्स',
    'Healthy Awareness',
  ],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/healthy-foods/`,
    es: `${SITE_URL}/es/healthy-foods/`,
    hi: `${SITE_URL}/hi/healthy-foods/`,
    ta: `${SITE_URL}/ta/healthy-foods/`,
    'x-default': `${SITE_URL}/healthy-foods/`,
  },
});

export default function HindiHealthyFoodsPage() {
  return <HealthyFoodsClient locale="hi" />;
}
