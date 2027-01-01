import { MetadataRoute } from 'next';
import { SITE_URL } from '@/utils/seoBase';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/private/', '/maintenance.html', '/maintenance/', '/404/', '/thank-you/'],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
