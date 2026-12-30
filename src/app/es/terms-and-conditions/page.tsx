import type { Metadata } from 'next';
import TermsClient from '../../terms-and-conditions/TermsClient';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Términos y Condiciones',
  description:
    'Consulta los términos y condiciones que rigen el uso educativo de los datos nutricionales y herramientas de Healthy Awareness.',
  path: '/es/terms-and-conditions',
  locale: 'es_ES',
  keywords: ['términos y condiciones', 'condiciones de uso'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/terms-and-conditions/`,
    es: `${SITE_URL}/es/terms-and-conditions/`,
    hi: `${SITE_URL}/hi/terms-and-conditions/`,
    ta: `${SITE_URL}/ta/terms-and-conditions/`,
    'x-default': `${SITE_URL}/terms-and-conditions/`,
  },
});

export default function SpanishTermsPage() {
  return <TermsClient locale="es" />;
}
