import type { Metadata } from 'next';
import HealthyTipsClient from '../../healthy-tips/HealthyTipsClient';
import taHealthyTipsData from '../../../data/locales/ta/healthyTipsData.json';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'தினசரி ஆரோக்கிய குறிப்புகள் — செரிமானம், நோய் எதிர்ப்பு & ஆற்றலுக்கான எளிய பழக்கங்கள்',
  description:
    'செரிமானத்தை மேம்படுத்தவும், நோய் எதிர்ப்பு சக்தியை வலுப்படுத்தவும், தினசரி ஆற்றலைப் பராமரிக்கவும் ஊட்டச்சத்து, நீரேற்றம், தூக்கம் மற்றும் ஆரோக்கிய உணவு முறைகள்.',
  path: '/ta/healthy-tips',
  locale: 'ta_IN',
  keywords: [
    'ஆரோக்கிய குறிப்புகள்',
    'ஊட்டச்சத்து பழக்கங்கள்',
    'நலவாழ்வு',
    'செரிமானம் மற்றும் நோய் எதிர்ப்பு',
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

export default function TamilHealthyTipsPage() {
  return <HealthyTipsClient tipsData={taHealthyTipsData} locale="ta" />;
}
