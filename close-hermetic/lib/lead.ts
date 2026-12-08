/**
 * Modelo y validación de solicitudes. Se usa igual en el navegador (feedback inmediato)
 * y en el servidor (la validación que cuenta).
 */

export type LeadKind = 'presupuesto' | 'contacto' | 'llamada';

export interface LeadDetail {
  label: string;
  value: string;
}

export interface LeadInput {
  kind: LeadKind;
  /** Servicio principal (slug) o «otro» */
  service: string;
  /** Respuestas del asistente ya en lenguaje legible: «Tipo de espacio: Ático» */
  details: LeadDetail[];
  timeline: string;
  name: string;
  phone: string;
  email: string;
  town: string;
  message: string;
  contactPref: string;
  timeSlot: string;
  consent: boolean;
  /** Página desde la que se envía */
  source: string;
  /** Campo trampa para bots: debe llegar vacío */
  company: string;
}

export type LeadErrors = Partial<Record<keyof LeadInput | 'files', string>>;

export const FILE_RULES = {
  maxFiles: 4,
  /** Vercel admite ~4,5 MB por petición: dejamos margen para el resto de datos. */
  maxTotalBytes: 4 * 1024 * 1024,
  accept: ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif', 'application/pdf'],
  acceptAttr: 'image/jpeg,image/png,image/webp,image/heic,image/heif,application/pdf,.heic,.heif',
};

const str = (v: unknown, max: number) =>
  typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max) : '';

export function sanitizeLead(raw: unknown): LeadInput {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const kind = (['presupuesto', 'contacto', 'llamada'] as const).includes(r.kind as LeadKind)
    ? (r.kind as LeadKind)
    : 'contacto';
  const details = Array.isArray(r.details)
    ? r.details
        .slice(0, 24)
        .map((d) => ({
          label: str((d as LeadDetail)?.label, 80),
          value: str((d as LeadDetail)?.value, 400),
        }))
        .filter((d) => d.label && d.value)
    : [];
  return {
    kind,
    service: str(r.service, 60),
    details,
    timeline: str(r.timeline, 80),
    name: str(r.name, 80),
    phone: str(r.phone, 30),
    email: str(r.email, 120).toLowerCase(),
    town: str(r.town, 80),
    message: str(r.message, 2000),
    contactPref: str(r.contactPref, 40),
    timeSlot: str(r.timeSlot, 40),
    consent: r.consent === true || r.consent === 'true',
    source: str(r.source, 200),
    company: str(r.company, 200),
  };
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

/** Teléfono español (9 cifras que empiezan por 6, 7, 8 o 9, con o sin +34) o internacional con prefijo. */
export function isPhone(v: string) {
  const digits = v.replace(/[\s.\-()]/g, '');
  if (/^(\+34|0034)?[6789]\d{8}$/.test(digits)) return true;
  return /^\+\d{8,15}$/.test(digits);
}

export function validateLead(d: LeadInput): LeadErrors {
  const e: LeadErrors = {};
  if (d.name.length < 2) e.name = 'Indica tu nombre.';

  const needsPhone = d.kind !== 'contacto' || !d.email;
  if (needsPhone && !d.phone) e.phone = 'Indica un teléfono para poder llamarte.';
  else if (d.phone && !isPhone(d.phone)) e.phone = 'Revisa el teléfono: por ejemplo, 600 123 456.';

  const needsEmail = d.kind !== 'llamada';
  if (needsEmail && !d.email) e.email = 'Indica tu email para enviarte la confirmación.';
  else if (d.email && !isEmail(d.email)) e.email = 'Revisa el email: parece incompleto.';

  if (d.kind === 'presupuesto') {
    if (!d.service) e.service = 'Elige qué necesitas.';
    if (d.town.length < 2) e.town = 'Indica la localidad del proyecto.';
  }
  if (d.kind === 'contacto' && d.message.length < 10) e.message = 'Cuéntanos un poco más (mínimo 10 caracteres).';
  if (!d.consent) e.consent = 'Necesitamos tu consentimiento para responder a tu solicitud.';
  return e;
}

export const hasErrors = (e: LeadErrors) => Object.keys(e).length > 0;

export function validateFiles(files: { size: number; type: string; name: string }[]): string | undefined {
  if (files.length > FILE_RULES.maxFiles) return `Puedes adjuntar hasta ${FILE_RULES.maxFiles} archivos.`;
  const total = files.reduce((acc, f) => acc + f.size, 0);
  if (total > FILE_RULES.maxTotalBytes) return 'Los archivos superan 4 MB en total. Quita alguno o envía fotos más ligeras.';
  const bad = files.find((f) => !FILE_RULES.accept.includes(f.type) && !/\.(heic|heif)$/i.test(f.name));
  if (bad) return `«${bad.name}» no es una imagen ni un PDF.`;
  return undefined;
}

export const kindLabel: Record<LeadKind, string> = {
  presupuesto: 'Solicitud de presupuesto',
  contacto: 'Mensaje de contacto',
  llamada: 'Petición de llamada',
};
