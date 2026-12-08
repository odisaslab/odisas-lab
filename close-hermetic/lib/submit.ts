'use client';

import type { LeadErrors, LeadInput } from '@/lib/lead';

export type SubmitResult =
  | { ok: true; ref: string }
  | { ok: false; code: 'invalid'; errors: LeadErrors }
  | { ok: false; code: 'not_configured' | 'delivery_failed' | 'rate_limited' | 'too_large' | 'network' | 'bad_request'; message?: string };

/**
 * Reduce las fotos del móvil (a menudo 4-8 MB) a JPEG de 1800 px. Así caben varias en una
 * solicitud y llegan nítidas. HEIC y PDF se envían tal cual si el navegador no puede decodificarlos.
 */
export async function compressImage(file: File, maxSide = 1800, quality = 0.82): Promise<File> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size < 450 * 1024) return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext('2d');
    if (!ctx) return file;
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, 'image/jpeg', quality));
    if (!blob || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg' });
  } catch {
    return file;
  }
}

export async function submitLead(data: LeadInput, files: File[] = []): Promise<SubmitResult> {
  const form = new FormData();
  form.append('data', JSON.stringify(data));
  files.forEach((f) => form.append('files', f, f.name));
  try {
    const res = await fetch('/api/solicitud', { method: 'POST', body: form });
    const json = await res.json().catch(() => ({}));
    if (res.ok && json.ok) return { ok: true, ref: json.ref };
    if (json.code === 'invalid') return { ok: false, code: 'invalid', errors: json.errors ?? {} };
    if (json.code === 'too_large') return { ok: false, code: 'invalid', errors: json.errors ?? {} };
    return { ok: false, code: json.code ?? 'network', message: json.message };
  } catch {
    return { ok: false, code: 'network' };
  }
}

/** Resumen en texto plano para enviar la misma solicitud por WhatsApp si el envío falla. */
export function leadToWhatsApp(data: LeadInput, serviceName?: string) {
  const lines = [
    `Hola, quiero ${data.kind === 'llamada' ? 'que me llaméis' : 'pedir presupuesto'}.`,
    serviceName ? `Servicio: ${serviceName}` : '',
    ...data.details.map((d) => `${d.label}: ${d.value}`),
    data.timeline ? `Plazo: ${data.timeline}` : '',
    data.town ? `Localidad: ${data.town}` : '',
    data.message ? `Comentarios: ${data.message}` : '',
    `Nombre: ${data.name}`,
  ];
  return lines.filter(Boolean).join('\n');
}
