import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Contact Us — Suggestions, Data Corrections & Collaborations',
  description: 'Reach out to the Healthy Awareness editorial team for nutritional data feedback, corrections, or wellness partnerships.',
  path: '/contact-us',
  keywords: ['contact healthy awareness', 'nutrition feedback'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
