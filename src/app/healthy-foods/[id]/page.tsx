import type { Metadata } from 'next';
import ProductDetailClient from './ProductDetailClient';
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
  return getFoodDetailMetadata(id);
}

export default function HealthyFoodDetailPage() {
  return <ProductDetailClient />;
}
