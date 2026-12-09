import type { Metadata } from 'next';
import ArticleDetailClient from './ArticleDetailClient';
import articlesRaw from '../../../data/articlesData.json';
import { GUIDE_ARTICLES } from '../../../data/articleGuidesData';
import { getArticleMetadata } from '@/utils/seoMetadata';

export const dynamicParams = false;

export function generateStaticParams() {
  const articleList = (articlesRaw.articleList || []) as Array<{ id?: string; slug?: string }>;
  const idsFromList = articleList
    .map((a) => a.slug || a.id)
    .filter(Boolean) as string[];

  const popularIds = ((articlesRaw.popularSidebar || []) as Array<{ id?: string }>).map((p) => p.id).filter(Boolean) as string[];

  const guideIds = Object.keys(GUIDE_ARTICLES);

  const categoryGuideSlugs = [
    'how-to-eat-fruits',
    'vegetable-cooking-guide',
    'nuts-soaking-intake-guide',
    'healthy-eggs-guide',
    'healthy-seafood-guide',
    'healthy-meats-guide',
    'plant-protein-guide',
    'ancient-millets-guide',
    'staple-grains-cereals-guide',
    'healing-spices-guide',
    'pantry-storage-guide',
    'clean-eating-schedule',
    'calcium-rich-foods',
    'foods-that-support-healthy-heart',
    'herbal-teas-immunity',
    '12-nuts-seeds',
    'diabetes-management-foods',
    '10-superfoods',
    'healthy-heart-foods',
    'high-fiber-weight-loss',
    'sleep-health-weight',
    'antioxidant-foods-aging',
    'morning-drinks',
    'omega-3-benefits',
    'superfoods-for-immune-system',
  ];

  const allIds = Array.from(
    new Set([
      '[id]',
      '%5Bid%5D',
      ...idsFromList,
      ...popularIds,
      ...guideIds,
      ...categoryGuideSlugs,
    ])
  );

  return allIds.map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return getArticleMetadata(id);
}

export default function ArticleDetailPage() {
  return <ArticleDetailClient />;
}
