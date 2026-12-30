import type { Metadata } from 'next';
import SitemapClient from '../../sitemap/SitemapClient';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Mapa del Sitio y Directorio',
  description:
    'Explora cada categoría de alimentos, recetas saludables, artículos nutricionales y secciones legales en Healthy Awareness.',
  path: '/es/sitemap',
  locale: 'es_ES',
  keywords: ['mapa del sitio', 'directorio nutricional'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/sitemap/`,
    es: `${SITE_URL}/es/sitemap/`,
    hi: `${SITE_URL}/hi/sitemap/`,
    ta: `${SITE_URL}/ta/sitemap/`,
    'x-default': `${SITE_URL}/sitemap/`,
  },
});

export default function SpanishSitemapPage() {
  return <SitemapClient locale="es" />;
}
