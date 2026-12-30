import type { Metadata } from 'next';
import AboutUsClient from '../../about-us/AboutUsClient';
import esAboutData from '../../../data/locales/es/aboutUsData.json';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Sobre Nosotros — Nuestra Misión en Nutrición y Bienestar',
  description:
    'Conoce cómo Healthy Awareness reúne perfiles nutricionales confiables, puntuaciones de salud y educación alimentaria clara para toda la familia.',
  path: '/es/about-us',
  locale: 'es_ES',
  keywords: [
    'sobre healthy awareness',
    'misión nutricional',
    'educación alimentaria',
    'hábitos saludables',
  ],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/about-us/`,
    es: `${SITE_URL}/es/about-us/`,
    hi: `${SITE_URL}/hi/about-us/`,
    ta: `${SITE_URL}/ta/about-us/`,
    'x-default': `${SITE_URL}/about-us/`,
  },
});

export default function SpanishAboutUsPage() {
  return <AboutUsClient aboutData={esAboutData} locale="es" />;
}
