import type { Metadata } from 'next';
import FoodsRedirectClient from './FoodsRedirectClient';
import productDetailsData from '../../../data/productDetailsData.json';
import { getFoodDetailMetadata } from '@/utils/seoMetadata';

export function generateStaticParams() {
  return Object.keys(productDetailsData).map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const base = getFoodDetailMetadata(id);
  return {
    ...base,
    robots: { index: false, follow: true },
  };
}

export default function FoodDetailPage() {
  return <FoodsRedirectClient />;
}
