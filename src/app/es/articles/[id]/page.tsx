import type { Metadata } from 'next';
import ArticleDetailClient from '../../../articles/[id]/ArticleDetailClient';
import {
  getAllSpanishArticleIds,
  getSpanishArticleById,
  getSpanishArticleMetadata,
} from '@/utils/spanishContentResolver';
import esArticlesData from '@/data/locales/es/articlesData.json';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSpanishArticleIds().map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return getSpanishArticleMetadata(id);
}

export default async function SpanishArticleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const article = getSpanishArticleById(decodeURIComponent(id || ''));

  return (
    <ArticleDetailClient
      locale="es"
      initialArticle={article || undefined}
      popularSidebarOverride={esArticlesData.popularSidebar}
    />
  );
}
