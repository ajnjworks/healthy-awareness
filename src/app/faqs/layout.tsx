import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Frequently Asked Questions (FAQs)',
  description: 'Answers on how Healthy Awareness calculates health scores, sources USDA & ICMR-NIN nutrition data, and rates daily foods.',
  path: '/faqs',
  keywords: ['nutrition faqs', 'health score explained'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
