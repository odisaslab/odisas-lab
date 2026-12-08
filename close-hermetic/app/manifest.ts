import type { MetadataRoute } from 'next';
import { site } from '@/data/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name}: cerramientos y cerrajería`,
    short_name: site.name,
    description: site.description,
    start_url: '/',
    display: 'browser',
    background_color: '#f6f6f3',
    theme_color: '#1a1d20',
    lang: 'es',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/brand/close-hermetic-logo-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
