import type { ServiceSlug } from '@/data/services';

/**
 * Recreaciones fotorrealistas generadas con IA para explicar cómo funciona cada producto.
 * NO son obras de Close Hermetic: en la web siempre van con la etiqueta «Recreación orientativa».
 * Los trabajos reales están en data/projects.ts.
 */

export type Escena = { poster: string; video?: string; alt: string };

export const RECREACION = 'Recreación orientativa';

export const heroEscenas: Record<'sol' | 'lluvia' | 'frio' | 'noche', Escena> = {
  sol: { poster: '/escenas/hero-sol.jpg', video: '/escenas/hero-sol.mp4', alt: 'Terraza con pérgola bioclimática al sol, con las lamas orientadas' },
  lluvia: { poster: '/escenas/hero-lluvia.jpg', video: '/escenas/hero-lluvia.mp4', alt: 'La misma terraza bajo la lluvia, con las lamas cerradas' },
  frio: { poster: '/escenas/hero-frio.jpg', video: '/escenas/hero-frio.mp4', alt: 'La misma terraza en invierno, con las cortinas de cristal cerradas' },
  noche: { poster: '/escenas/hero-noche.jpg', video: '/escenas/hero-noche.mp4', alt: 'La misma terraza de noche, con la iluminación de la pérgola encendida' },
};

export const servicioEscenas: Record<ServiceSlug, Escena> = {
  'pergolas-bioclimaticas': { poster: '/escenas/pergola.jpg', video: '/escenas/pergola.mp4', alt: 'Pérgola bioclimática de aluminio con las lamas girando' },
  'techos-moviles': { poster: '/escenas/techo.jpg', video: '/escenas/techo.mp4', alt: 'Techo móvil de cristal deslizándose sobre un patio' },
  'cortinas-de-cristal': { poster: '/escenas/cortina.jpg', video: '/escenas/cortina.mp4', alt: 'Terraza acristalada con cortinas de cristal' },
  'cerrajeria-metalica': { poster: '/escenas/puerta.jpg', video: '/escenas/puerta.mp4', alt: 'Puerta de forja de doble hoja abriéndose' },
};
