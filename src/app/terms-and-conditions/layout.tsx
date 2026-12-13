import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoBase';

export const metadata: Metadata = createPageMetadata({
  title: 'Terms and Conditions',
  description: 'Review terms governing the educational use of Healthy Awareness nutrition data and calculators.',
  path: '/terms-and-conditions',
  keywords: ['terms and conditions'],
  noIndex: false,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
