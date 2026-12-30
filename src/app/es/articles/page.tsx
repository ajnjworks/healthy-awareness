import type { Metadata } from 'next';
import ArticlesClient from '../../articles/ArticlesClient';
import esArticlesData from '../../../data/locales/es/articlesData.json';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Artículos de Salud y Nutrición — Guías Basadas en Ciencia',
  description:
    'Lee guías prácticas sobre control glucémico, salud cardíaca, fibra, hidratación, descanso y alimentos naturales para fortalecer tus defensas.',
  path: '/es/articles',
  locale: 'es_ES',
  keywords: [
    'artículos de nutrición',
    'guías de alimentación',
    'superalimentos',
    'salud digestiva',
    'Healthy Awareness',
  ],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/articles/`,
    es: `${SITE_URL}/es/articles/`,
    hi: `${SITE_URL}/hi/articles/`,
    ta: `${SITE_URL}/ta/articles/`,
    'x-default': `${SITE_URL}/articles/`,
  },
});

export default function SpanishArticlesPage() {
  return <ArticlesClient articlesRaw={esArticlesData} locale="es" />;
}
