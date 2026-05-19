import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/utils';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: 'Aura Landmark',
    description: siteConfig.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#FBF7EE',
    theme_color: '#0f1419',
    icons: [
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml'
      }
    ]
  };
}
