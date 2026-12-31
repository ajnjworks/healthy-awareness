import type { Metadata } from 'next';
import ogImageDimsRaw from '@/data/ogImageDims.json';

const isGithubActions = process.env.GITHUB_ACTIONS === 'true';
const repoFullName = process.env.GITHUB_REPOSITORY || 'ajnjworks/healthy-awareness';
const [repoOwner = 'ajnjworks', repoName = 'healthy-awareness'] = repoFullName.split('/');
const deployBasePath = process.env.NEXT_PUBLIC_BASE_PATH || (isGithubActions ? `/${repoName}` : '');

const serverSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (isGithubActions
    ? `https://${repoOwner}.github.io${deployBasePath}`
    : `http://localhost:${process.env.PORT || '3000'}`);

export const SERVER_SITE_URL = serverSiteUrl;

export const SITE_URL =
  typeof window !== 'undefined'
    ? `${window.location.origin}${deployBasePath}`
    : serverSiteUrl;
export const SITE_NAME = 'Healthy Awareness';
export const DEFAULT_OG_IMAGE = '/images/hero-banner.webp';

const OG_IMAGE_DIMS = ogImageDimsRaw as Record<string, number[]>;

/**
 * Resolves a page or food asset path to a WhatsApp/Meta-compatible JPEG Open Graph image
 * with explicit dimensions and MIME type.
 */
export function resolveOgImageInfo(image = DEFAULT_OG_IMAGE): {
  url: string;
  width?: number;
  height?: number;
  type?: string;
} {
  const clean = (image || DEFAULT_OG_IMAGE).trim();
  if (/^https?:\/\//i.test(clean)) {
    return { url: clean };
  }
  const normalized = clean.startsWith('/') ? clean : `/${clean}`;
  if (/\.webp$/i.test(normalized) && !normalized.startsWith('/og/')) {
    const dims = OG_IMAGE_DIMS[normalized] ?? [800, 800];
    const ogPath = `/og${normalized.replace(/\.webp$/i, '.jpg')}`;
    return {
      url: `${SITE_URL}${ogPath}`,
      width: dims[0],
      height: dims[1],
      type: 'image/jpeg',
    };
  }
  return {
    url: `${SITE_URL}${normalized}`,
  };
}

/**
 * Builds a deterministic absolute URL using the configured build-time site URL
 * so SSR and client hydration always match byte-for-byte in JSON-LD and metadata.
 */
export function buildAbsoluteSiteUrl(path = '/'): string {
  if (!path) return serverSiteUrl;
  if (/^https?:\/\//i.test(path)) return path;
  const [pathnamePart, queryPart] = path.split('?');
  const normalized = pathnamePart.startsWith('/') ? pathnamePart : `/${pathnamePart}`;
  const hasExtension = /\.[a-z0-9]+$/i.test(normalized);
  const routePath =
    normalized === '/'
      ? '/'
      : hasExtension
      ? normalized
      : `${normalized.replace(/\/$/, '')}/`;
  const base = serverSiteUrl.replace(/\/$/, '');
  const full = routePath === '/' && !queryPart ? serverSiteUrl : `${base}${routePath}`;
  return queryPart ? `${full}?${queryPart}` : full;
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildAbsoluteSiteUrl(item.path),
    })),
  };
}

export interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  type?: 'website' | 'article';
  noIndex?: boolean;
  locale?: string;
  languages?: Record<string, string>;
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords,
  image = DEFAULT_OG_IMAGE,
  type = 'website',
  noIndex = false,
  locale = 'en_US',
  languages,
}: PageSeoInput): Metadata {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl =
    normalizedPath === '/'
      ? SITE_URL
      : `${SITE_URL}${normalizedPath.replace(/\/$/, '')}/`;
  const ogImage = resolveOgImageInfo(image);

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
      ...(languages ? { languages } : {}),
    },
    robots: noIndex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale,
      type,
      images: [
        {
          url: ogImage.url,
          ...(ogImage.width ? { width: ogImage.width } : {}),
          ...(ogImage.height ? { height: ogImage.height } : {}),
          ...(ogImage.type ? { type: ogImage.type } : {}),
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [ogImage.url],
    },
  };
}
