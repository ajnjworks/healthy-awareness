import type { Metadata } from 'next';
import HealthyFoodsClient from '../../healthy-foods/HealthyFoodsClient';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';
import siteStats from '@/data/siteStats.json';

export const metadata: Metadata = createPageMetadata({
  title: `ஆரோக்கிய உணவுகள் — ${siteStats.categoriesCount} சத்தான வகைகளை ஆராயுங்கள்`,
  description: `${siteStats.totalFoods}+ பழங்கள், காய்கறிகள், கீரைகள், சிறுதானியங்கள், பருப்புகள், விதைகள், கொட்டைகள் மற்றும் இயற்கை உணவுகளின் ஊட்டச்சத்து மதிப்பை அறிந்துகொள்ளுங்கள்.`,
  path: '/ta/healthy-foods',
  locale: 'ta_IN',
  keywords: [
    'ஆரோக்கிய உணவுகள்',
    'உணவு வகைகள்',
    'ஊட்டச்சத்து விவரங்கள்',
    'சூப்பர் உணவுகள்',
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

export default function TamilHealthyFoodsPage() {
  return <HealthyFoodsClient locale="ta" />;
}
