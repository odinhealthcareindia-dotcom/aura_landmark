import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/utils';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/about',
    '/biolexa',
    '/strategy',
    '/offerings',
    '/news',
    '/contact',
    '/investor-portal',
    '/faq',
    '/privacy',
    '/terms'
  ];

  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : 0.7
  }));
}
