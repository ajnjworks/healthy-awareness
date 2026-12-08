import ProductDetailPage from '../../[id]/page';
import { getCategoryStaticParams } from '@/utils/generateCategoryStaticParams';

export function generateStaticParams() {
  return getCategoryStaticParams('nuts-seeds');
}

export default ProductDetailPage;
