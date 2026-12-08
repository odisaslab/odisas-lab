/**
 * Testimonios REALES y verificables. La sección de la home solo se muestra si hay al menos uno.
 *
 * La web anterior tenía un testimonio de un cliente que instaló una pérgola bioclimática en su patio
 * y destacaba el cumplimiento de plazos, pero no se ha podido leer el texto literal ni el nombre.
 * PENDIENTE (cliente): aportar el texto exacto con permiso del cliente, o reseñas de Google.
 */
export interface Testimonial {
  quote: string;
  name: string;
  /** Qué se instaló y dónde, p. ej. «Pérgola bioclimática en un patio, Humanes de Madrid» */
  context: string;
  source: 'Google' | 'Cliente directo';
}

export const testimonials: Testimonial[] = [];
