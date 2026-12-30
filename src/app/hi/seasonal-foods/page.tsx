import type { Metadata } from 'next';
import SeasonalFoodsClient from '../../seasonal-foods/SeasonalFoodsClient';
import hiSeasonalData from '../../../data/locales/hi/seasonalData.json';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'मौसमी आहार — गर्मी, बरसात और सर्दी के अनुसार फल व सब्ज़ियाँ',
  description:
    'गर्मी, मानसून और सर्दी के मौसम के अनुसार ताज़े फल, सब्ज़ियाँ और पौष्टिक आहार चुनने की हमारी संपूर्ण मौसमी मार्गदर्शिका देखें।',
  path: '/hi/seasonal-foods',
  locale: 'hi_IN',
  keywords: [
    'मौसमी आहार',
    'मौसमी फल और सब्ज़ियाँ',
    'मौसम के अनुसार खानपान',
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

export default function HindiSeasonalFoodsPage() {
  return <SeasonalFoodsClient seasonalRaw={hiSeasonalData} locale="hi" />;
}
