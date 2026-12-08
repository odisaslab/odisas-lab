'use client';

import { useState } from 'react';
import { ArrowRight, Loader2 } from 'lucide-react';
import { services } from '@/data/services';
import { hasErrors, validateLead, type LeadErrors, type LeadInput } from '@/lib/lead';
import { leadToWhatsApp, submitLead } from '@/lib/submit';
import { Consent, Fallback, Field, Honeypot, Success, aria } from './parts';

const slots = ['Primera hora (7:30 a 10:00)', 'Media mañana (10:00 a 14:00)', 'Tarde (14:00 a 18:00)', 'Cuando os venga bien'];

/** «Quiero que me llaméis»: lo mínimo para devolver la llamada. */
export function CallbackForm({ dark = false, idPrefix = 'cb' }: { dark?: boolean; idPrefix?: string }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('');
  const [slot, setSlot] = useState(slots[3]);
  const [consent, setConsent] = useState(false);
  const [company, setCompany] = useState('');
  const [errors, setErrors] = useState<LeadErrors>({});
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'failed'>('idle');
  const [code, setCode] = useState('');
  const [ref, setRef] = useState('');

  const data = (): LeadInput => ({
    kind: 'llamada',
    service,
    details: [],
    timeline: '',
    name,
    phone,
    email: '',
    town: '',
    message: '',
    contactPref: 'Llamada',
    timeSlot: slot,
    consent,
    source: typeof window !== 'undefined' ? window.location.pathname : '',
    company,
  });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const d = data();
    const errs = validateLead(d);
    setErrors(errs);
    if (hasErrors(errs)) {
      document.getElementById(`${idPrefix}-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setState('sending');
    const r = await submitLead(d);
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
      <Success title="Te llamamos pronto" reference={ref}>
        <p className={dark ? 'text-steel-light' : ''}>Hemos recibido tu petición. Te llamaremos en la franja que has elegido, en horario de lunes a viernes.</p>
      </Success>
    );
  }

  const svcName = services.find((s) => s.slug === service)?.name;

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-4">
      <Honeypot value={company} onChange={setCompany} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={`${idPrefix}-name`} label="Nombre" error={errors.name}>
          <input {...aria(`${idPrefix}-name`, errors.name)} className="field" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
        </Field>
        <Field id={`${idPrefix}-phone`} label="Teléfono" error={errors.phone}>
          <input {...aria(`${idPrefix}-phone`, errors.phone)} className="field" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={`${idPrefix}-service`} label="Sobre qué" optional>
          <select id={`${idPrefix}-service`} className="field" value={service} onChange={(e) => setService(e.target.value)}>
            <option value="">Todavía no lo sé</option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>{s.name}</option>
            ))}
          </select>
        </Field>
        <Field id={`${idPrefix}-slot`} label="Mejor momento">
          <select id={`${idPrefix}-slot`} className="field" value={slot} onChange={(e) => setSlot(e.target.value)}>
            {slots.map((s) => <option key={s}>{s}</option>)}
          </select>
        </Field>
      </div>
      <Consent id={`${idPrefix}-consent`} checked={consent} onChange={setConsent} error={errors.consent} />
      {state === 'failed' && (
        <Fallback code={code} whatsappText={leadToWhatsApp(data(), svcName) + `\nMejor momento para llamar: ${slot}\nTeléfono: ${phone}`} />
      )}
      <div>
        <button type="submit" className="btn btn-primary" disabled={state === 'sending'}>
          {state === 'sending' ? <Loader2 aria-hidden className="size-4 animate-spin" /> : null}
          {state === 'sending' ? 'Enviando…' : 'Quiero que me llaméis'}
          {state !== 'sending' && <ArrowRight aria-hidden className="btn-arrow size-4" />}
        </button>
      </div>
    </form>
  );
}
