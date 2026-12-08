import ProductDetailPage from '../../[id]/page';
import { getCategoryStaticParams } from '@/utils/generateCategoryStaticParams';

export function generateStaticParams() {
  return getCategoryStaticParams('spices');
}

export default ProductDetailPage;
