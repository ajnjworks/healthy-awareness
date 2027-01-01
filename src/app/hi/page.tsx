import type { Metadata } from 'next';
import HomeClient from '../HomeClient';
import {
  formatFoodForDailyPick,
  getInitialTrendingFoods,
  getShowcaseFood,
} from '../../utils/dynamicHomeData';
import hiSpotlightRaw from '../../data/locales/hi/homeSpotlightData.json';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Healthy Awareness — प्राकृतिक खाद्य पदार्थों का पोषण, कैलोरी और स्वास्थ्य लाभ',
  description:
    'फलों, सब्ज़ियों, मेवों, मोटे अनाजों और सुपरफूड्स के शोध-आधारित पोषण तथ्य, स्वास्थ्य स्कोर, आहार तुलना और स्वास्थ्य लाभ जानें।',
  path: '/hi',
  locale: 'hi_IN',
  keywords: [
    'स्वस्थ आहार',
    'पोषण जानकारी',
    'फल और सब्ज़ियों के फायदे',
    'आहार तुलना',
    'कैलोरी और प्रोटीन',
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

export default function HindiHomePage() {
  const spotlightMap = hiSpotlightRaw as Record<string, any>;
  const initialDailyPick = formatFoodForDailyPick('almonds', 'hi', spotlightMap);
  const initialTrendingFoods = getInitialTrendingFoods(initialDailyPick.id, false, 'hi', spotlightMap);
  const initialSpotlightFood = getShowcaseFood(
    initialDailyPick.id === 'almonds' ? 'avocado' : 'almonds',
    'hi',
    spotlightMap
  );

  return (
    <HomeClient
      locale="hi"
      initialDailyPick={initialDailyPick}
      initialTrendingFoods={initialTrendingFoods}
      initialSpotlightFood={initialSpotlightFood}
    />
  );
}
