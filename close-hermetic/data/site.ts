/**
 * Datos de la empresa. FUENTE: páginas indexadas de closehermetic.es (contacto, aviso legal,
 * portada) e Instagram @grupo_closehermetic, consultadas el 08/12/2026.
 *
 * Todo lo marcado como PENDIENTE debe confirmarlo el cliente antes de publicar.
 * No añadas aquí años de experiencia, garantías, certificaciones ni cifras que no estén confirmados.
 */

export const site = {
  name: 'Close Hermetic',
  legalBrand: 'Grupo Close Hermetic',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://closehermetic.es').replace(/\/$/, ''),
  locale: 'es_ES',
  /**
   * Solo se indexa si se activa a propósito (SITE_INDEXABLE=true) al publicar en el dominio definitivo.
   * La maqueta en vercel.app y las vistas previas quedan fuera de Google.
   */
  indexable: process.env.SITE_INDEXABLE === 'true',
  tagline: 'Cerramientos de aluminio y cerrajería metálica en Humanes de Madrid',
  description:
    'Pérgolas bioclimáticas, techos móviles, cortinas de cristal y cerrajería metálica a medida. Oficina y taller en Humanes de Madrid. Pide tu presupuesto.',
} as const;

export const company = {
  /** Titular según el aviso legal actual (autónomo). */
  holder: 'Francisco Gutiérrez García',
  /** PENDIENTE: el NIF no aparece en las páginas consultadas. */
  taxId: '',
};

export const contact = {
  phones: [
    { display: '635 474 582', e164: '+34635474582' },
    { display: '638 012 904', e164: '+34638012904' },
  ],
  email: 'info@closehermetic.es',
  /**
   * La web actual ofrece contacto por WhatsApp pero no indica en qué número.
   * PENDIENTE confirmar. Se puede cambiar sin tocar código con NEXT_PUBLIC_WHATSAPP (formato 34XXXXXXXXX).
   */
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP || '34635474582').replace(/\D/g, ''),
  address: {
    /**
     * Así figura en la web actual. En directorios del Polígono Los Llanos la calle aparece
     * como «Calle Gran Canaria». PENDIENTE: usar exactamente el nombre de Google Business Profile.
     */
    street: 'C/ Gran Canarias, 7',
    postalCode: '28970',
    locality: 'Humanes de Madrid',
    region: 'Madrid',
    country: 'ES',
  },
  /** Enlace de Google Maps (se abre fuera de la web: no carga cookies de terceros). */
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Calle Gran Canaria 7, 28970 Humanes de Madrid'),
  instagram: 'https://www.instagram.com/grupo_closehermetic/',
  instagramHandle: '@grupo_closehermetic',
  /** Calendario de llamadas (Cal.com, Calendly…). Si está vacío, se ofrece «Quiero que me llaméis». */
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || '',
};

/** Horario publicado en la web actual. */
export const hours = {
  office: [
    { days: 'Lunes a jueves', time: '8:00 a 18:00', schema: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '08:00', closes: '18:00' } },
    { days: 'Viernes', time: '7:30 a 15:00', schema: { days: ['Friday'], opens: '07:30', closes: '15:00' } },
  ],
  workshop: [
    { days: 'Lunes a jueves', time: '7:30 a 18:00' },
    { days: 'Viernes', time: '7:30 a 15:00' },
  ],
};

/**
 * Zonas de servicio. Solo las confirmadas por la web actual (sede en Humanes y «Madrid»).
 * PENDIENTE: el cliente debe confirmar a qué municipios se desplaza antes de añadir más.
 */
export const serviceAreas = ['Humanes de Madrid', 'Madrid'];

export const whatsappLink = (text?: string) =>
  `https://wa.me/${contact.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const telLink = (i = 0) => `tel:${contact.phones[i].e164}`;

export const fullAddress = `${contact.address.street}, ${contact.address.postalCode} ${contact.address.locality} (${contact.address.region})`;
