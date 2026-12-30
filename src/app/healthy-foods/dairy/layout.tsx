import type { Metadata } from 'next';
import { createPageMetadata, SITE_URL } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Milk, Curd, Paneer & Cultured Dairy — Calcium & Probiotics',
  description: 'Explore A2 milk, probiotic kefir, yogurt, paneer, buttermilk, and clarified ghee with lactose and calcium guidance.',
  path: '/healthy-foods/dairy',
  keywords: ['dairy nutrition', 'probiotics', 'A2 milk', 'calcium'],
  noIndex: false,
  languages: {
    en: `${SITE_URL}/healthy-foods/dairy/`,
    es: `${SITE_URL}/es/healthy-foods/dairy/`,
    hi: `${SITE_URL}/hi/healthy-foods/dairy/`,
    ta: `${SITE_URL}/ta/healthy-foods/dairy/`,
    'x-default': `${SITE_URL}/healthy-foods/dairy/`,
  },
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
