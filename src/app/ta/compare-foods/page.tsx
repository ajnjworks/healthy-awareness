import type { Metadata } from 'next';
import CompareFoodsClient from '../../compare-foods/CompareFoodsClient';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'உணவுகளை நேருக்கு நேர் ஒப்பிடுக — கலோரி, புரதம் மற்றும் ஆரோக்கிய மதிப்பெண்',
  description:
    'இரண்டு உணவுகளின் கலோரி, புரதம், நார்ச்சத்து, ஆரோக்கிய கொழுப்பு, தாதுக்கள் மற்றும் முழு ஆரோக்கிய மதிப்பெண்ணை நேருக்கு நேர் ஒப்பிட்டுத் தேர்ந்தெடுக்கவும்.',
  path: '/ta/compare-foods',
  locale: 'ta_IN',
  image: '/images/banners/compare-foods.webp',
  keywords: [
    'உணவு ஒப்பீடு',
    'கலோரி மற்றும் புரதம்',
    'ஊட்டச்சத்து ஒப்பீட்டு கருவி',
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

export default function TamilCompareFoodsPage() {
  return <CompareFoodsClient locale="ta" />;
}
