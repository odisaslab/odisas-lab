import type { MetadataRoute } from 'next';
import { site } from '@/data/site';
import { services } from '@/data/services';
import { projects } from '@/data/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: 'monthly' | 'yearly' | 'weekly' = 'monthly') => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });
  return [
    page('', 1, 'weekly'),
    page('/servicios', 0.8),
    ...services.map((s) => page(`/servicios/${s.slug}`, 0.9)),
    page('/proyectos', 0.7, 'weekly'),
    ...projects.map((p) => page(`/proyectos/${p.slug}`, 0.6)),
    page('/presupuesto', 0.8),
    page('/nosotros', 0.6),
    page('/contacto', 0.7),
    page('/aviso-legal', 0.1, 'yearly'),
    page('/politica-de-privacidad', 0.1, 'yearly'),
    page('/politica-de-cookies', 0.1, 'yearly'),
  ];
}
