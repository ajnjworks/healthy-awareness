import type { Metadata } from 'next';
import ArticleDetailClient from '../../../articles/[id]/ArticleDetailClient';
import {
  getAllTamilArticleIds,
  getTamilArticleById,
  getTamilArticleMetadata,
} from '@/utils/tamilContentResolver';
import taArticlesData from '@/data/locales/ta/articlesData.json';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllTamilArticleIds().map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return getTamilArticleMetadata(id);
}

export default async function TamilArticleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const article = getTamilArticleById(decodeURIComponent(id || ''));

  return (
    <ArticleDetailClient
      locale="ta"
      initialArticle={article || undefined}
      popularSidebarOverride={taArticlesData.popularSidebar}
    />
  );
}
