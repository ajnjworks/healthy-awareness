import type { Metadata } from 'next';
import PrivacyPolicyClient from '../../privacy-policy/PrivacyPolicyClient';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Política de Privacidad',
  description:
    'Conoce cómo Healthy Awareness protege tu privacidad, preferencias de navegación y analítica con mínima recopilación de datos.',
  path: '/es/privacy-policy',
  locale: 'es_ES',
  keywords: ['política de privacidad', 'privacidad healthy awareness'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/privacy-policy/`,
    es: `${SITE_URL}/es/privacy-policy/`,
    hi: `${SITE_URL}/hi/privacy-policy/`,
    ta: `${SITE_URL}/ta/privacy-policy/`,
    'x-default': `${SITE_URL}/privacy-policy/`,
  },
});

export default function SpanishPrivacyPolicyPage() {
  return <PrivacyPolicyClient locale="es" />;
}
