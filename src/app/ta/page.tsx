import type { Metadata } from 'next';
import HomeClient from '../HomeClient';
import {
  formatFoodForDailyPick,
  getInitialTrendingFoods,
  getShowcaseFood,
} from '../../utils/dynamicHomeData';
import taSpotlightRaw from '../../data/locales/ta/homeSpotlightData.json';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Healthy Awareness — இயற்கை உணவுகளின் ஊட்டச்சத்து, கலோரிகள் மற்றும் ஆரோக்கியப் பயன்கள்',
  description:
    'பழங்கள், காய்கறிகள், கொட்டைகள், சிறுதானியங்கள் மற்றும் ஆரோக்கிய உணவுகளின் ஆய்வு சார்ந்த ஊட்டச்சத்து தகவல்கள், ஆரோக்கிய மதிப்பெண் மற்றும் உணவு ஒப்பீடுகளை அறியுங்கள்.',
  path: '/ta',
  locale: 'ta_IN',
  keywords: [
    'ஆரோக்கிய உணவுகள்',
    'ஊட்டச்சத்து தகவல்கள்',
    'பழங்கள் காய்கறிகள் பயன்கள்',
    'உணவு ஒப்பீடு',
    'சிறுதானியங்கள்',
    'Healthy Awareness',
  ],
  languages: {
    en: SITE_URL,
    es: `${SITE_URL}/es/`,
    hi: `${SITE_URL}/hi/`,
    ta: `${SITE_URL}/ta/`,
    'x-default': SITE_URL,
  },
});

export default function TamilHomePage() {
  const spotlightMap = taSpotlightRaw as Record<string, any>;
  const initialDailyPick = formatFoodForDailyPick('almonds', 'ta', spotlightMap);
  const initialTrendingFoods = getInitialTrendingFoods(initialDailyPick.id, false, 'ta', spotlightMap);
  const initialSpotlightFood = getShowcaseFood(
    initialDailyPick.id === 'almonds' ? 'avocado' : 'almonds',
    'ta',
    spotlightMap
  );

  return (
    <HomeClient
      locale="ta"
      initialDailyPick={initialDailyPick}
      initialTrendingFoods={initialTrendingFoods}
      initialSpotlightFood={initialSpotlightFood}
    />
  );
}
