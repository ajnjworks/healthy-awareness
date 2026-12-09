import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Healthy Awareness — Food Nutrition & Health Encyclopedia',
    short_name: 'Healthy Awareness',
    description:
      'Discover research-backed nutritional facts, health scores, glycemic awareness, and dietary benefits of whole foods.',
    start_url: '/',
    display: 'standalone',
    background_color: '#eef2f6',
    theme_color: '#16a34a',
    lang: 'en',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  };
}
