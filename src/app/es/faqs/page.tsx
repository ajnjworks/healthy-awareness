import type { Metadata } from 'next';
import FaqsClient from '../../faqs/FaqsClient';
import esFaqsData from '../../../data/locales/es/faqsData.json';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Preguntas Frecuentes (FAQs) — Nutrición y Puntuación de Salud',
  description:
    'Respuestas claras sobre cómo Healthy Awareness calcula las puntuaciones de salud, recopila datos nutricionales y compara alimentos naturales.',
  path: '/es/faqs',
  locale: 'es_ES',
  keywords: [
    'preguntas frecuentes nutrición',
    'puntuación de salud',
    'comparar alimentos',
    'Healthy Awareness',
  ],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/faqs/`,
    es: `${SITE_URL}/es/faqs/`,
    hi: `${SITE_URL}/hi/faqs/`,
    ta: `${SITE_URL}/ta/faqs/`,
    'x-default': `${SITE_URL}/faqs/`,
  },
});

export default function SpanishFaqsPage() {
  return <FaqsClient faqsData={esFaqsData} locale="es" />;
}
