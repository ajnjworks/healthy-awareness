import type { Metadata } from 'next';
import ProductDetailPage from '../../[id]/page';
import { getCategoryStaticParams } from '@/utils/generateCategoryStaticParams';
import { getFoodDetailMetadata } from '@/utils/seoMetadata';

export function generateStaticParams() {
  return getCategoryStaticParams('vegetables');
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const meta = getFoodDetailMetadata(id, 'vegetables');
  return meta;
}

export default ProductDetailPage;
