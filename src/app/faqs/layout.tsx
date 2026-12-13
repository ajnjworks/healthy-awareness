import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Frequently Asked Questions (FAQs)',
  description: 'Answers on how Healthy Awareness calculates health scores, compiles nutrition reference data, and rates daily foods.',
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
