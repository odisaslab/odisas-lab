'use client';

import Link from 'next/link';
import { CheckCircle2, Mail, Phone } from 'lucide-react';
import type { ReactNode } from 'react';
import { contact, telLink, whatsappLink } from '@/data/site';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

export function Field({
  id,
  label,
  error,
  help,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  help?: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label} {optional && <span className="font-normal text-steel">(opcional)</span>}
      </label>
      {children}
      {help && !error && <p id={`${id}-help`} className="field-help">{help}</p>}
      {error && <p id={`${id}-error`} className="field-error" role="alert">{error}</p>}
    </div>
  );
}

/** Atributos ARIA de un campo según su estado de error. */
export const aria = (id: string, error?: string, help?: string) => ({
  id,
  'aria-invalid': error ? (true as const) : undefined,
  'aria-describedby': error ? `${id}-error` : help ? `${id}-help` : undefined,
});

export function Consent({ id, checked, onChange, error }: { id: string; checked: boolean; onChange: (v: boolean) => void; error?: string }) {
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-sm">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-0.5 size-5 shrink-0 accent-[var(--color-minio)]"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        <span>
          He leído la{' '}
          <Link href="/politica-de-privacidad" className="underline" target="_blank">
            política de privacidad
          </Link>{' '}
          y acepto que Close Hermetic use mis datos solo para responder a esta solicitud.
        </span>
      </label>
      {error && <p id={`${id}-error`} className="field-error" role="alert">{error}</p>}
    </div>
  );
}

/** Campo trampa: invisible para personas, los bots lo rellenan. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden">
      <label>
        Empresa
        <input tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} name="company" />
      </label>
    </div>
  );
}

export function Success({ title, children, reference }: { title: string; children: ReactNode; reference?: string }) {
  return (
    <div role="status" className="step-in">
      <CheckCircle2 aria-hidden className="size-10 text-minio" strokeWidth={1.75} />
      <p className="display t-3 mt-4">{title}</p>
      <div className="mt-3 text-steel">{children}</div>
      {reference && <p className="label mt-4 text-steel">Referencia: {reference}</p>}
    </div>
  );
}

/** Cuando el envío no es posible, el visitante no se queda sin salida: tres vías directas. */
export function Fallback({ code, whatsappText }: { code: string; whatsappText: string }) {
  const msg =
    code === 'rate_limited'
      ? 'Has enviado varias solicitudes seguidas.'
      : code === 'network'
        ? 'No hemos podido conectar con el servidor.'
        : 'Ahora mismo no podemos recibir el formulario.';
  return (
    <div role="alert" className="border-l-4 border-minio bg-[#fcf0ef] p-5">
      <p className="font-semibold">{msg} No pierdas tu solicitud:</p>
      <p className="mt-1 text-sm text-steel">Envíala por WhatsApp con todo lo que has escrito o llámanos directamente.</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <a href={whatsappLink(whatsappText)} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
          <WhatsAppIcon className="size-4" /> Enviar por WhatsApp
        </a>
        <a href={telLink()} className="btn btn-outline btn-sm">
          <Phone aria-hidden className="size-4" /> {contact.phones[0].display}
        </a>
        <a href={`mailto:${contact.email}`} className="btn btn-outline btn-sm">
          <Mail aria-hidden className="size-4" /> Email
        </a>
      </div>
    </div>
  );
}
