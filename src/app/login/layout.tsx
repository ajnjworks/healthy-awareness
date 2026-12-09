import type { Metadata } from 'next';
import { createPageMetadata } from '@/utils/seoMetadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Sign In — Personal Nutrition Workspace',
  description: 'Sign in to save favorite foods and track personalized dietary preferences.',
  path: '/login',
  keywords: ['login', 'sign in'],
  noIndex: true,
});

export default function RouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
