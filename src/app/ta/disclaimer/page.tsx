import type { Metadata } from 'next';
import DisclaimerClient from '../../disclaimer/DisclaimerClient';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'மருத்துவ & ஊட்டச்சத்து பொறுப்புத் துறப்பு',
  description:
    'Healthy Awareness தளத்தில் வெளியிடப்படும் ஊட்டச்சத்து வழிகாட்டுதல்கள், மருத்துவ ஆலோசனை மற்றும் குறிப்பு மதிப்புகளின் கல்வி வரம்புகளைப் படியுங்கள்.',
  path: '/ta/disclaimer',
  locale: 'ta_IN',
  keywords: ['பொறுப்புத் துறப்பு', 'மருத்துவத் தகவல்', 'ஊட்டச்சத்து பொறுப்புத் துறப்பு'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/disclaimer/`,
    es: `${SITE_URL}/es/disclaimer/`,
    hi: `${SITE_URL}/hi/disclaimer/`,
    ta: `${SITE_URL}/ta/disclaimer/`,
    'x-default': `${SITE_URL}/disclaimer/`,
  },
});

export default function TamilDisclaimerPage() {
  return <DisclaimerClient locale="ta" />;
}
