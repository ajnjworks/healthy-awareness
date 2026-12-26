import type { Metadata } from 'next';
import ArticleDetailClient from '../../../articles/[id]/ArticleDetailClient';
import {
  getAllHindiArticleIds,
  getHindiArticleById,
  getHindiArticleMetadata,
} from '@/utils/hindiContentResolver';
import hiArticlesData from '@/data/locales/hi/articlesData.json';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllHindiArticleIds().map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return getHindiArticleMetadata(id);
}

export default async function HindiArticleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const article = getHindiArticleById(decodeURIComponent(id || ''));

  return (
    <ArticleDetailClient
      locale="hi"
      initialArticle={article || undefined}
      popularSidebarOverride={hiArticlesData.popularSidebar}
    />
  );
}
