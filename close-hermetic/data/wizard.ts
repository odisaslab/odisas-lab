/**
 * Preguntas del asistente «Preparar mi presupuesto». Están pensadas para que la empresa reciba
 * lo necesario para una primera valoración sin tener que llamar para preguntar lo básico.
 * PENDIENTE (cliente): revisar opciones (p. ej. colores de aluminio habituales).
 */
import type { ServiceSlug } from './services';

export type WizardService = ServiceSlug | 'otro';

export interface Option {
  value: string;
  label: string;
  hint?: string;
}

export interface Question {
  id: string;
  label: string;
  help?: string;
  options: Option[];
  multi?: boolean;
  required?: boolean;
}

export const wizardServices: { id: WizardService; label: string; hint: string }[] = [
  { id: 'pergolas-bioclimaticas', label: 'Pérgola bioclimática', hint: 'Lamas orientables para sol y lluvia' },
  { id: 'techos-moviles', label: 'Techo móvil', hint: 'Cubierta que se abre del 50 al 80 %' },
  { id: 'cortinas-de-cristal', label: 'Cortinas de cristal', hint: 'Cerrar la terraza sin perder vistas' },
  { id: 'cerrajeria-metalica', label: 'Cerrajería o forja', hint: 'Puertas, rejas, barandillas, estructuras' },
  { id: 'otro', label: 'Otro proyecto', hint: 'Reforma, combinación o no lo tengo claro' },
];

const spaceExterior: Question = {
  id: 'espacio',
  label: '¿Dónde va?',
  required: true,
  options: [
    { value: 'Terraza', label: 'Terraza' },
    { value: 'Ático', label: 'Ático' },
    { value: 'Patio', label: 'Patio' },
    { value: 'Jardín o zona de piscina', label: 'Jardín o piscina' },
    { value: 'Porche', label: 'Porche' },
    { value: 'Local de hostelería', label: 'Hostelería' },
  ],
};

const unsure = { value: 'No lo sé, quiero que me asesoréis', label: 'Asesoradme' };

export const projectQuestions: Record<WizardService, Question[]> = {
  'pergolas-bioclimaticas': [
    spaceExterior,
    {
      id: 'montaje',
      label: '¿Cómo la imaginas?',
      required: true,
      options: [
        { value: 'Adosada a la fachada', label: 'Adosada a la fachada', hint: 'Apoyada en la pared de la casa' },
        { value: 'Independiente', label: 'Independiente', hint: 'Con pilares en todo el perímetro' },
        unsure,
      ],
    },
    {
      id: 'laterales',
      label: '¿Quieres cerrar también los laterales?',
      options: [
        { value: 'Sí, con cortinas de cristal', label: 'Sí, con cristal' },
        { value: 'No, solo la cubierta', label: 'Solo la cubierta' },
        unsure,
      ],
    },
  ],
  'techos-moviles': [
    spaceExterior,
    {
      id: 'apertura',
      label: '¿Qué apertura te interesa?',
      help: 'Con 2 módulos se descubre el 50 %; con 5, el 80 %.',
      required: true,
      options: [
        { value: '50 % (2 módulos)', label: '50 %', hint: '2 módulos' },
        { value: '66 % (3 módulos)', label: '66 %', hint: '3 módulos' },
        { value: '75 % (4 módulos)', label: '75 %', hint: '4 módulos' },
        { value: '80 % (5 módulos)', label: '80 %', hint: '5 módulos' },
        unsure,
      ],
    },
    {
      id: 'accionamiento',
      label: '¿Manual o motorizado?',
      required: true,
      options: [
        { value: 'Manual', label: 'Manual', hint: 'Más sencillo y económico' },
        { value: 'Motorizado', label: 'Motorizado', hint: 'Más cómodo para uso diario' },
        unsure,
      ],
    },
  ],
  'cortinas-de-cristal': [
    {
      id: 'espacio',
      label: '¿Qué quieres cerrar?',
      required: true,
      options: [
        { value: 'Terraza o balcón', label: 'Terraza o balcón' },
        { value: 'Ático', label: 'Ático' },
        { value: 'Porche', label: 'Porche' },
        { value: 'Local o terraza de hostelería', label: 'Hostelería' },
      ],
    },
    {
      id: 'techo',
      label: '¿El espacio tiene techo?',
      help: 'Las cortinas necesitan un apoyo superior donde fijar la guía.',
      required: true,
      options: [
        { value: 'Sí, tiene techo o pérgola', label: 'Sí, tiene techo' },
        { value: 'No tiene techo', label: 'No tiene techo' },
        { value: 'No lo sé', label: 'No lo sé' },
      ],
    },
    {
      id: 'forma',
      label: '¿Qué forma tiene?',
      options: [
        { value: 'Recta', label: 'Recta' },
        { value: 'En esquina (L)', label: 'En esquina' },
        { value: 'En U', label: 'En U' },
        { value: 'No lo sé', label: 'No lo sé' },
      ],
    },
  ],
  'cerrajeria-metalica': [
    {
      id: 'tipo',
      label: '¿Qué necesitas?',
      help: 'Puedes elegir varias.',
      multi: true,
      required: true,
      options: [
        { value: 'Puerta o cancela', label: 'Puerta o cancela' },
        { value: 'Reja de seguridad', label: 'Rejas' },
        { value: 'Barandilla o pasamanos', label: 'Barandilla' },
        { value: 'Vallado de parcela', label: 'Vallado' },
        { value: 'Escalera o estructura', label: 'Escalera o estructura' },
        { value: 'Mueble o pieza de forja', label: 'Forja o mueble' },
        { value: 'Otro trabajo de cerrajería', label: 'Otro' },
      ],
    },
    {
      id: 'lugar',
      label: '¿Para dónde es?',
      required: true,
      options: [
        { value: 'Vivienda', label: 'Vivienda' },
        { value: 'Comunidad de vecinos', label: 'Comunidad' },
        { value: 'Local, nave o negocio', label: 'Local o negocio' },
      ],
    },
  ],
  otro: [
    {
      id: 'tipo',
      label: '¿Qué tienes en mente?',
      required: true,
      options: [
        { value: 'Combinar varios cerramientos', label: 'Combinar varias soluciones' },
        { value: 'Reforma de vivienda o local', label: 'Reforma' },
        { value: 'No lo tengo claro todavía', label: 'No lo tengo claro' },
      ],
    },
    {
      id: 'lugar',
      label: '¿Para dónde es?',
      required: true,
      options: [
        { value: 'Vivienda', label: 'Vivienda' },
        { value: 'Comunidad de vecinos', label: 'Comunidad' },
        { value: 'Local o negocio', label: 'Local o negocio' },
      ],
    },
  ],
};

/** Colores de aluminio para los servicios de cerramiento. */
export const aluminiumColors: Option[] = [
  { value: 'Blanco', label: 'Blanco' },
  { value: 'Antracita', label: 'Antracita' },
  { value: 'Negro', label: 'Negro' },
  { value: 'Otro color', label: 'Otro' },
  { value: 'Sin decidir', label: 'Sin decidir' },
];

export const timelines: Option[] = [
  { value: 'Lo antes posible', label: 'Lo antes posible' },
  { value: 'En 1 a 3 meses', label: 'En 1 a 3 meses' },
  { value: 'En más de 3 meses', label: 'En más de 3 meses' },
  { value: 'Solo me estoy informando', label: 'Solo me estoy informando', hint: 'Sin problema: también te orientamos' },
];

export const contactPrefs = ['Llamada', 'WhatsApp', 'Email'];
export const timeSlots = ['Primera hora (7:30 a 10:00)', 'Media mañana (10:00 a 14:00)', 'Tarde (14:00 a 18:00)', 'Cualquier momento'];

export const steps = ['Servicio', 'Proyecto', 'Detalles', 'Plazo', 'Contacto', 'Enviar'] as const;
