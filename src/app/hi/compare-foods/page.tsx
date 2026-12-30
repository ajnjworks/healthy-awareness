import type { Metadata } from 'next';
import CompareFoodsClient from '../../compare-foods/CompareFoodsClient';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'आहार तुलना — कैलोरी, प्रोटीन, फाइबर और स्वास्थ्य स्कोर देखें',
  description:
    'किन्हीं दो खाद्य पदार्थों की कैलोरी, प्रोटीन, फाइबर, स्वस्थ वसा, खनिज और समग्र स्वास्थ्य स्कोर की एक साथ सीधी तुलना करें।',
  path: '/hi/compare-foods',
  locale: 'hi_IN',
  image: '/images/banners/compare-foods.webp',
  keywords: [
    'आहार तुलना',
    'कैलोरी और प्रोटीन',
    'पोषण तुलना',
    'Healthy Awareness',
  ],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/compare-foods/`,
    es: `${SITE_URL}/es/compare-foods/`,
    hi: `${SITE_URL}/hi/compare-foods/`,
    ta: `${SITE_URL}/ta/compare-foods/`,
    'x-default': `${SITE_URL}/compare-foods/`,
  },
});

export default function HindiCompareFoodsPage() {
  return <CompareFoodsClient locale="hi" />;
}
