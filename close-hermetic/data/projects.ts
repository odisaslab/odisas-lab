import type { ServiceSlug } from './services';

/**
 * Proyectos reales. Para publicar uno:
 *  1. Copia las fotos (JPG o WebP, mínimo 1600 px de ancho) en /public/proyectos/<slug>/
 *  2. Añade una entrada a `projects` con published: true.
 * La galería, la ficha individual, el sitemap y los filtros (a partir de 6 proyectos) se generan solos.
 *
 * PENDIENTE (cliente): fotografías originales de trabajos realizados. No usar fotos de catálogo.
 */
export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  title: string;
  category: ServiceSlug;
  /** Municipio (sin dirección exacta del cliente) */
  location: string;
  year?: number;
  summary: string;
  /** Qué se hizo, en 2-4 párrafos */
  work: string[];
  cover: ProjectImage;
  gallery: ProjectImage[];
  before?: ProjectImage;
  after?: ProjectImage;
  published: boolean;
}

/*
Ejemplo de entrada (rellenar con datos reales):
{
  slug: 'pergola-bioclimatica-patio-humanes',
  title: 'Pérgola bioclimática en un patio',
  category: 'pergolas-bioclimaticas',
  location: 'Humanes de Madrid',
  year: 2026,
  summary: 'Qué quería el cliente y qué solución instalamos, en una frase.',
  work: ['Párrafo 1', 'Párrafo 2'],
  cover: { src: '/proyectos/pergola-bioclimatica-patio-humanes/portada.jpg', alt: 'Descripción real de la foto', width: 1600, height: 1067 },
  gallery: [],
  published: true,
}
*/
const all: Project[] = [];

export const projects = all.filter((p) => p.published);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
