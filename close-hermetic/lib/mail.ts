/**
 * Envío de correo. Proveedores, por orden: SMTP (cualquier buzón, p. ej. el de info@closehermetic.es
 * o Gmail con contraseña de aplicación) o Resend (API). Ver .env.example.
 */
import { env } from '@/lib/env';

export interface MailAttachment {
  filename: string;
  content: Buffer;
  contentType: string;
}

export interface Mail {
  to: string;
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
  attachments?: MailAttachment[];
}

export type MailProvider = 'smtp' | 'resend' | null;

export function mailProvider(): MailProvider {
  if (env('SMTP_HOST') && env('SMTP_USER') && env('SMTP_PASS')) return 'smtp';
  if (env('SMTP_HOST') && env('SMTP_ALLOW_NO_AUTH') === 'true') return 'smtp';
  if (env('RESEND_API_KEY')) return 'resend';
  return null;
}

function fromAddress() {
  return env('MAIL_FROM') || `Web Close Hermetic <${env('SMTP_USER') || 'no-reply@closehermetic.es'}>`;
}

export async function sendMail(mail: Mail): Promise<void> {
  const provider = mailProvider();
  if (provider === 'smtp') {
    const nodemailer = (await import('nodemailer')).default;
    const port = Number(env('SMTP_PORT') || 587);
    const transporter = nodemailer.createTransport({
      host: env('SMTP_HOST'),
      port,
      secure: env('SMTP_SECURE') ? env('SMTP_SECURE') === 'true' : port === 465,
      auth: env('SMTP_USER') ? { user: env('SMTP_USER'), pass: env('SMTP_PASS') } : undefined,
    });
    await transporter.sendMail({
      from: fromAddress(),
      to: mail.to,
      subject: mail.subject,
      text: mail.text,
      html: mail.html,
      replyTo: mail.replyTo,
      attachments: mail.attachments,
    });
    return;
  }
  if (provider === 'resend') {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env('RESEND_API_KEY')}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: fromAddress(),
        to: [mail.to],
        subject: mail.subject,
        text: mail.text,
        html: mail.html,
        reply_to: mail.replyTo,
        attachments: mail.attachments?.map((a) => ({ filename: a.filename, content: a.content.toString('base64') })),
      }),
    });
    if (!res.ok) throw new Error(`Resend respondió ${res.status}: ${await res.text()}`);
    return;
  }
  throw new Error('No hay proveedor de correo configurado');
}
