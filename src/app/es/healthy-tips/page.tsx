import type { Metadata } from 'next';
import HealthyTipsClient from '../../healthy-tips/HealthyTipsClient';
import esHealthyTipsData from '../../../data/locales/es/healthyTipsData.json';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Consejos Saludables Diarios — Hábitos Prácticos para tu Bienestar',
  description:
    'Hábitos diarios claros y respaldados por la ciencia sobre nutrición, hidratación, sueño y combinación de alimentos para mejorar tu digestión y energía.',
  path: '/es/healthy-tips',
  locale: 'es_ES',
  keywords: [
    'consejos saludables',
    'hábitos de nutrición',
    'alimentación sana',
    'hidratación y sueño',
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

export default function SpanishHealthyTipsPage() {
  return <HealthyTipsClient tipsData={esHealthyTipsData} locale="es" />;
}
