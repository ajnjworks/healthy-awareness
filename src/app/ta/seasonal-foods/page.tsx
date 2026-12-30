import type { Metadata } from 'next';
import SeasonalFoodsClient from '../../seasonal-foods/SeasonalFoodsClient';
import taSeasonalData from '../../../data/locales/ta/seasonalData.json';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'பருவகால உணவுகள் — கோடை, மழை மற்றும் குளிர்காலப் பழங்கள் & காய்கறிகள்',
  description:
    'கோடை, மழை மற்றும் குளிர்காலப் பருவங்களுக்கு ஏற்ப புதிய பழங்கள், காய்கறிகள் மற்றும் சத்தான உணவுகளைத் தேர்ந்தெடுக்க உதவும் எமது முழுமையான பருவகால வழிகாட்டி.',
  path: '/ta/seasonal-foods',
  locale: 'ta_IN',
  keywords: [
    'பருவகால உணவுகள்',
    'பருவகாலப் பழங்கள் மற்றும் காய்கறிகள்',
    'பருவத்திற்கேற்ற உணவு முறை',
    'Healthy Awareness',
  ],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/seasonal-foods/`,
    es: `${SITE_URL}/es/seasonal-foods/`,
    hi: `${SITE_URL}/hi/seasonal-foods/`,
    ta: `${SITE_URL}/ta/seasonal-foods/`,
    'x-default': `${SITE_URL}/seasonal-foods/`,
  },
});

export default function TamilSeasonalFoodsPage() {
  return <SeasonalFoodsClient seasonalRaw={taSeasonalData} locale="ta" />;
}
