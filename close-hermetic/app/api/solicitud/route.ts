import { NextResponse } from 'next/server';
import { contact, fullAddress, site } from '@/data/site';
import { getService } from '@/data/services';
import { env } from '@/lib/env';
import {
  FILE_RULES,
  hasErrors,
  kindLabel,
  sanitizeLead,
  validateFiles,
  validateLead,
  type LeadInput,
} from '@/lib/lead';
import { mailProvider, sendMail, type MailAttachment } from '@/lib/mail';
import { clientIp, createLimiter } from '@/lib/rate-limit';

export const runtime = 'nodejs';

/** 6 solicitudes por IP cada 10 minutos. */
const allowed = createLimiter(6, 10 * 60 * 1000);

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

function reference() {
  const d = new Date();
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  return `CH-${ymd}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}

function serviceName(slug: string) {
  if (!slug) return '';
  if (slug === 'otro') return 'Otro proyecto';
  return getService(slug)?.name ?? slug;
}

/** Filas legibles de la solicitud, en el mismo orden para email, texto y webhook. */
function rows(d: LeadInput): [string, string][] {
  const r: [string, string][] = [
    ['Nombre', d.name],
    ['Teléfono', d.phone],
    ['Email', d.email],
    ['Localidad', d.town],
    ['Servicio', serviceName(d.service)],
    ...d.details.map((x) => [x.label, x.value] as [string, string]),
    ['Plazo', d.timeline],
    ['Prefiere contacto por', d.contactPref],
    ['Franja horaria', d.timeSlot],
    ['Mensaje', d.message],
    ['Enviado desde', d.source],
  ];
  return r.filter(([, v]) => v);
}

function teamEmail(d: LeadInput, ref: string, files: MailAttachment[]) {
  const list = rows(d);
  const text = [
    `${kindLabel[d.kind]} · ${ref}`,
    '',
    ...list.map(([k, v]) => `${k}: ${v}`),
    files.length ? `\nAdjuntos: ${files.map((f) => f.filename).join(', ')}` : '',
    '',
    'Responde a este correo para escribir directamente al cliente.',
  ].join('\n');

  const html = `<!doctype html><html lang="es"><body style="margin:0;background:#edeeeb;font-family:Arial,Helvetica,sans-serif;color:#1a1d20">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="padding:24px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;margin:0 auto;background:#ffffff">
<tr><td style="background:#1a1d20;color:#f6f6f3;padding:22px 26px">
<div style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#a9b0b5">${esc(kindLabel[d.kind])} · ${esc(ref)}</div>
<div style="font-size:22px;font-weight:bold;margin-top:6px">${esc(d.name)}${d.service ? ` · ${esc(serviceName(d.service))}` : ''}</div>
</td></tr>
<tr><td style="padding:8px 26px 4px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:15px;line-height:1.5">
${list
  .map(
    ([k, v]) =>
      `<tr><td style="padding:10px 12px 10px 0;border-bottom:1px solid #e3e5e2;color:#565c61;width:38%;vertical-align:top">${esc(k)}</td><td style="padding:10px 0;border-bottom:1px solid #e3e5e2;vertical-align:top;white-space:pre-wrap">${esc(v)}</td></tr>`,
  )
  .join('')}
</table></td></tr>
${files.length ? `<tr><td style="padding:14px 26px;font-size:14px;color:#565c61">Adjuntos (${files.length}): ${files.map((f) => esc(f.filename)).join(', ')}</td></tr>` : ''}
<tr><td style="padding:18px 26px 26px">
${d.phone ? `<a href="tel:${esc(d.phone.replace(/[^\d+]/g, ''))}" style="display:inline-block;background:#c72a22;color:#ffffff;text-decoration:none;padding:12px 18px;font-weight:bold;margin-right:8px">Llamar a ${esc(d.name.split(' ')[0])}</a>` : ''}
${d.phone ? `<a href="https://wa.me/${esc(d.phone.replace(/\D/g, '').replace(/^(?!34)(\d{9})$/, '34$1'))}" style="display:inline-block;border:2px solid #1a1d20;color:#1a1d20;text-decoration:none;padding:10px 16px;font-weight:bold">WhatsApp</a>` : ''}
<p style="font-size:13px;color:#565c61;margin:18px 0 0">Responde a este correo para escribir directamente al cliente.</p>
</td></tr></table></td></tr></table></body></html>`;
  return { text, html };
}

function customerEmail(d: LeadInput, ref: string) {
  const first = d.name.split(' ')[0];
  const what =
    d.kind === 'llamada'
      ? 'Te llamaremos en la franja que nos has indicado.'
      : 'Revisamos tu solicitud y te contactamos para darte una primera valoración.';
  const text = [
    `Hola, ${first}:`,
    '',
    `Hemos recibido tu solicitud (referencia ${ref}). ${what}`,
    '',
    `Si quieres añadir fotos o información, responde a este correo o escríbenos por WhatsApp al ${contact.phones[0].display}.`,
    '',
    `${site.name}`,
    `${fullAddress}`,
    `${contact.phones.map((p) => p.display).join(' · ')} · ${contact.email}`,
  ].join('\n');
  const html = `<!doctype html><html lang="es"><body style="margin:0;background:#edeeeb;font-family:Arial,Helvetica,sans-serif;color:#1a1d20">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="padding:24px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:#ffffff">
<tr><td style="background:#1a1d20;color:#f6f6f3;padding:22px 26px;font-size:20px;font-weight:bold;letter-spacing:.02em">CLOSE HERMETIC</td></tr>
<tr><td style="padding:26px;font-size:16px;line-height:1.6">
<p style="margin:0 0 14px">Hola, ${esc(first)}:</p>
<p style="margin:0 0 14px">Hemos recibido tu solicitud <strong>${esc(ref)}</strong>. ${esc(what)}</p>
<p style="margin:0 0 14px">Si quieres añadir fotos o información, responde a este correo o escríbenos por WhatsApp al ${esc(contact.phones[0].display)}.</p>
<p style="margin:22px 0 0;font-size:14px;color:#565c61">${esc(site.name)} · ${esc(fullAddress)}<br>${esc(contact.phones.map((p) => p.display).join(' · '))} · ${esc(contact.email)}</p>
</td></tr></table></td></tr></table></body></html>`;
  return { text, html };
}

async function readFiles(form: FormData): Promise<{ files: MailAttachment[]; error?: string }> {
  const entries = form.getAll('files').filter((f): f is File => typeof f === 'object' && 'arrayBuffer' in f && f.size > 0);
  const error = validateFiles(entries.map((f) => ({ size: f.size, type: f.type, name: f.name })));
  if (error) return { files: [], error };
  const files = await Promise.all(
    entries.map(async (f) => ({
      filename: f.name.replace(/[^\w.\- ]+/g, '_').slice(0, 80) || 'adjunto',
      content: Buffer.from(await f.arrayBuffer()),
      contentType: f.type || 'application/octet-stream',
    })),
  );
  return { files };
}

export async function POST(request: Request) {
  if (!allowed(clientIp(request))) {
    return NextResponse.json(
      { ok: false, code: 'rate_limited', message: 'Has enviado varias solicitudes seguidas. Inténtalo en unos minutos o llámanos.' },
      { status: 429 },
    );
  }

  const length = Number(request.headers.get('content-length') || 0);
  if (length > FILE_RULES.maxTotalBytes + 512 * 1024) {
    return NextResponse.json({ ok: false, code: 'too_large', errors: { files: 'Los archivos superan 4 MB en total.' } }, { status: 413 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ ok: false, code: 'bad_request' }, { status: 400 });
  }

  let raw: unknown = {};
  try {
    raw = JSON.parse(String(form.get('data') || '{}'));
  } catch {
    return NextResponse.json({ ok: false, code: 'bad_request' }, { status: 400 });
  }

  const data = sanitizeLead(raw);
  // Campo trampa relleno: bot. Respuesta neutra, no se entrega.
  if (data.company) return NextResponse.json({ ok: true, ref: reference() });

  const errors = validateLead(data);
  const { files, error: fileError } = await readFiles(form);
  if (fileError) errors.files = fileError;
  if (hasErrors(errors)) return NextResponse.json({ ok: false, code: 'invalid', errors }, { status: 422 });

  const ref = reference();
  const subject = `${kindLabel[data.kind]}${data.service ? ` · ${serviceName(data.service)}` : ''} · ${data.name} · ${ref}`;
  const team = teamEmail(data, ref, files);

  const webhook = env('LEADS_WEBHOOK_URL');
  const provider = mailProvider();
  if (!webhook && !provider) {
    // Sin canal configurado: no fingimos el envío. El visitante ve las alternativas directas.
    console.warn(`[solicitud] Sin canal de entrega configurado. ${subject}\n${team.text}`);
    return NextResponse.json({ ok: false, code: 'not_configured' }, { status: 503 });
  }

  const deliveries: Promise<unknown>[] = [];
  if (provider) {
    deliveries.push(
      sendMail({
        to: env('LEADS_TO_EMAIL') || contact.email,
        subject,
        text: team.text,
        html: team.html,
        replyTo: data.email || undefined,
        attachments: files,
      }),
    );
  }
  if (webhook) {
    deliveries.push(
      fetch(webhook, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(env('LEADS_WEBHOOK_SECRET') ? { Authorization: `Bearer ${env('LEADS_WEBHOOK_SECRET')}` } : {}),
        },
        signal: AbortSignal.timeout(10_000),
        body: JSON.stringify({
          ref,
          receivedAt: new Date().toISOString(),
          serviceName: serviceName(data.service),
          ...data,
          company: undefined,
          attachments: files.map((f) => ({ filename: f.filename, contentType: f.contentType, bytes: f.content.length })),
        }),
      }).then((r) => {
        if (!r.ok) throw new Error(`Webhook respondió ${r.status}`);
      }),
    );
  }

  const results = await Promise.allSettled(deliveries);
  const delivered = results.some((r) => r.status === 'fulfilled');
  results.forEach((r) => r.status === 'rejected' && console.error('[solicitud] Fallo de entrega:', r.reason));

  if (!delivered) {
    console.error(`[solicitud] No se pudo entregar ${ref}:\n${team.text}`);
    return NextResponse.json({ ok: false, code: 'delivery_failed' }, { status: 502 });
  }

  // Acuse de recibo al cliente: si falla, la solicitud ya está entregada al equipo.
  if (provider && data.email) {
    const c = customerEmail(data, ref);
    await sendMail({
      to: data.email,
      subject: `Hemos recibido tu solicitud · ${site.name}`,
      text: c.text,
      html: c.html,
      replyTo: env('LEADS_TO_EMAIL') || contact.email,
    }).catch((err) => console.error('[solicitud] No se pudo enviar el acuse:', err));
  }

  return NextResponse.json({ ok: true, ref });
}
