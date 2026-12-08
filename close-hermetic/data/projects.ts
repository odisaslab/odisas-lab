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
const all: Project[] = [
  {
    slug: 'cerramiento-curvo-atico-getafe',
    title: 'Cerramiento a medida bajo una estructura curva',
    category: 'cerrajeria-metalica',
    location: 'Getafe',
    year: 2026,
    summary:
      'Cerramiento acristalado diseñado y fabricado a medida para adaptarse a una estructura curva en un ático, ganando un espacio luminoso y usable todo el año sin perder las vistas.',
    work: [
      'La terraza del ático quedaba bajo una estructura con forma de arco. Diseñamos y fabricamos el cerramiento completamente a medida para que siguiera esa curva.',
      'El resultado es un espacio más luminoso y funcional que se puede disfrutar durante todo el año, sin renunciar a las vistas ni al diseño. Incluye una puerta practicable para salir a la terraza.',
    ],
    cover: {
      src: '/proyectos/cerramiento-curvo-atico-getafe/portada.jpg',
      alt: 'Cerramiento acristalado con perfilería negra que sigue la curva del techo, visto desde el interior del ático hacia la terraza',
      width: 965,
      height: 505,
    },
    gallery: [
      {
        src: '/proyectos/cerramiento-curvo-atico-getafe/01.jpg',
        alt: 'Vista exterior del cerramiento curvo desde la terraza, con la puerta abierta',
        width: 877,
        height: 460,
      },
    ],
    published: true,
  },
  {
    slug: 'lucernario-transitable-fuenlabrada',
    title: 'Lucernario de vidrio transitable con ventilación',
    category: 'cerrajeria-metalica',
    location: 'Fuenlabrada',
    year: 2024,
    summary:
      'Lucernario con vidrio transitable y rejilla lateral perforada para que entren la luz y el aire en una habitación de planta baja.',
    work: [
      'En esta vivienda no entraba la luz en una habitación de la planta baja y además había un problema de ventilación.',
      'Montamos un lucernario con vidrio transitable y una rejilla lateral de chapa perforada: así entra la luz natural y la estancia se ventila.',
      'Para que no entre suciedad por las perforaciones fabricamos una especie de malla bajo la rejilla; la suciedad queda entre ambas y se limpia fácilmente levantando la rejilla.',
    ],
    cover: {
      src: '/proyectos/lucernario-transitable-fuenlabrada/portada.jpg',
      alt: 'Lucernario de vidrio transitable con marco blanco y rejilla perforada, instalado en el suelo de madera junto a un ventanal',
      width: 1440,
      height: 1440,
    },
    gallery: [
      {
        src: '/proyectos/lucernario-transitable-fuenlabrada/01.jpg',
        alt: 'Lucernario de vidrio y rejilla perforada recién colocado, con la pistola de silicona junto al marco',
        width: 1440,
        height: 1440,
      },
    ],
    published: true,
  },
  {
    slug: 'cerramiento-cocina-salon-madrid',
    title: 'Cerramiento de hierro y vidrio entre cocina y salón',
    category: 'cerrajeria-metalica',
    location: 'Madrid',
    year: 2024,
    summary: 'Cerramiento interior de hierro lacado y vidrio que separa la cocina del salón y se abre en varias posiciones.',
    work: [
      'Separamos la cocina del salón con un cerramiento interior fabricado en hierro lacado y vidrio.',
      'Las hojas permiten abrir el cerramiento en varias posiciones, de modo que la cocina puede quedar cerrada o integrada con el salón sin perder luz.',
    ],
    cover: {
      src: '/proyectos/cerramiento-cocina-salon-madrid/portada.jpg',
      alt: 'Cerramiento de hierro lacado en blanco y vidrio con cuarterones que rodea una cocina con isla de mármol',
      width: 1196,
      height: 1196,
    },
    gallery: [],
    published: true,
  },
];

export const projects = all.filter((p) => p.published);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
