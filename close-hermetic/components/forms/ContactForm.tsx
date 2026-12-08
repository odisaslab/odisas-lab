'use client';

import { useState } from 'react';
import { ArrowRight, Loader2 } from 'lucide-react';
import { services } from '@/data/services';
import { hasErrors, validateLead, type LeadErrors, type LeadInput } from '@/lib/lead';
import { leadToWhatsApp, submitLead } from '@/lib/submit';
import { Consent, Fallback, Field, Honeypot, Success, aria } from './parts';
import { FileDrop } from './FileDrop';

/** Formulario de contacto general, con adjuntos (fotos o planos). */
export function ContactForm() {
  const [f, setF] = useState({ name: '', phone: '', email: '', town: '', service: '', message: '', consent: false, company: '' });
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<LeadErrors>({});
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'failed'>('idle');
  const [code, setCode] = useState('');
  const [ref, setRef] = useState('');
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((p) => ({ ...p, [k]: v }));

  const data = (): LeadInput => ({
    kind: 'contacto',
    service: f.service,
    details: files.length ? [{ label: 'Adjuntos', value: `${files.length} archivo(s)` }] : [],
    timeline: '',
    name: f.name,
    phone: f.phone,
    email: f.email,
    town: f.town,
    message: f.message,
    contactPref: '',
    timeSlot: '',
    consent: f.consent,
    source: '/contacto',
    company: f.company,
  });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const d = data();
    const errs = validateLead(d);
    if (errors.files) errs.files = errors.files;
    setErrors(errs);
    if (hasErrors(errs)) {
      document.getElementById(`c-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setState('sending');
    const r = await submitLead(d, files);
    if (r.ok) {
      setRef(r.ref);
      setState('done');
    } else if (r.code === 'invalid') {
      setErrors(r.errors);
      setState('idle');
    } else {
      setCode(r.code);
      setState('failed');
    }
  };

  if (state === 'done') {
    return (
      <Success title={`Gracias, ${f.name.split(' ')[0]}. Mensaje recibido.`} reference={ref}>
        <p>Te respondemos en horario de oficina. Si has dejado email, te hemos enviado una copia.</p>
      </Success>
    );
  }

  const svcName = services.find((s) => s.slug === f.service)?.name;

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-5">
      <Honeypot value={f.company} onChange={(v) => set('company', v)} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="c-name" label="Nombre" error={errors.name}>
          <input {...aria('c-name', errors.name)} className="field" autoComplete="name" value={f.name} onChange={(e) => set('name', e.target.value)} />
        </Field>
        <Field id="c-phone" label="Teléfono" error={errors.phone} help="Obligatorio si no dejas email.">
          <input {...aria('c-phone', errors.phone, 'help')} className="field" type="tel" inputMode="tel" autoComplete="tel" value={f.phone} onChange={(e) => set('phone', e.target.value)} />
        </Field>
        <Field id="c-email" label="Email" error={errors.email}>
          <input {...aria('c-email', errors.email)} className="field" type="email" inputMode="email" autoComplete="email" value={f.email} onChange={(e) => set('email', e.target.value)} />
        </Field>
        <Field id="c-town" label="Localidad" optional>
          <input id="c-town" className="field" autoComplete="address-level2" value={f.town} onChange={(e) => set('town', e.target.value)} />
        </Field>
      </div>
      <Field id="c-service" label="Sobre qué nos escribes" optional>
        <select id="c-service" className="field" value={f.service} onChange={(e) => set('service', e.target.value)}>
          <option value="">Consulta general</option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>{s.name}</option>
          ))}
          <option value="otro">Otro proyecto</option>
        </select>
      </Field>
      <Field id="c-message" label="Mensaje" error={errors.message}>
        <textarea {...aria('c-message', errors.message)} className="field min-h-36" value={f.message} onChange={(e) => set('message', e.target.value)} />
      </Field>
      <div>
        <p className="field-label">
          Fotos o planos <span className="font-normal text-steel">(opcional)</span>
        </p>
        <FileDrop id="c-files" files={files} onChange={setFiles} error={errors.files} onError={(m) => setErrors((e) => ({ ...e, files: m }))} />
      </div>
      <Consent id="c-consent" checked={f.consent} onChange={(v) => set('consent', v)} error={errors.consent} />
      {state === 'failed' && <Fallback code={code} whatsappText={leadToWhatsApp(data(), svcName)} />}
      <div>
        <button type="submit" className="btn btn-primary" disabled={state === 'sending'}>
          {state === 'sending' ? (
            <>
              <Loader2 aria-hidden className="size-4 animate-spin" /> Enviando…
            </>
          ) : (
            <>
              Enviar mensaje <ArrowRight aria-hidden className="btn-arrow size-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
