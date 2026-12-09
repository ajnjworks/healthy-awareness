import type { Metadata } from 'next';
import ProductDetailPage from '../../[id]/page';
import { getCategoryStaticParams } from '@/utils/generateCategoryStaticParams';
import { getFoodDetailMetadata } from '@/utils/seoMetadata';

export function generateStaticParams() {
  return getCategoryStaticParams('greens');
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const meta = getFoodDetailMetadata(id, 'greens');
  return { ...meta, robots: { index: false, follow: true } };
}

export default ProductDetailPage;
