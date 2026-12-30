import type { Metadata } from 'next';
import SearchClient from '../../search/SearchClient';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';
import siteStats from '@/data/siteStats.json';

export const metadata: Metadata = createPageMetadata({
  title: 'Buscar Alimentos y Nutrientes',
  description: `Busca entre más de ${siteStats.totalFoods} alimentos, vitaminas, minerales y beneficios saludables.`,
  path: '/es/search',
  locale: 'es_ES',
  keywords: ['buscar alimentos', 'buscador nutricional', 'vitaminas y minerales'],
  noIndex: true,
  languages: {
    en: `${SITE_URL}/search/`,
    es: `${SITE_URL}/es/search/`,
    hi: `${SITE_URL}/hi/search/`,
    ta: `${SITE_URL}/ta/search/`,
    'x-default': `${SITE_URL}/search/`,
  },
});

export default function SpanishSearchPage() {
  return <SearchClient locale="es" />;
}
