'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Blinds, Check, Columns3, Fence, Hammer, Loader2, Lock, Phone, SquareStack } from 'lucide-react';
import {
  aluminiumColors,
  contactPrefs,
  projectQuestions,
  steps,
  timeSlots,
  timelines,
  wizardServices,
  type Option,
  type Question,
  type WizardService,
} from '@/data/wizard';
import { contact, telLink, whatsappLink } from '@/data/site';
import { hasErrors, validateLead, type LeadErrors, type LeadInput } from '@/lib/lead';
import { leadToWhatsApp, submitLead } from '@/lib/submit';
import { Consent, Fallback, Field, Honeypot, aria } from './parts';
import { FileDrop } from './FileDrop';

const icons: Record<WizardService, typeof Blinds> = {
  'pergolas-bioclimaticas': Blinds,
  'techos-moviles': SquareStack,
  'cortinas-de-cristal': Columns3,
  'cerrajeria-metalica': Fence,
  otro: Hammer,
};

const DRAFT_KEY = 'ch-wizard';

interface State {
  service: WizardService | '';
  answers: Record<string, string[]>;
  width: string;
  depth: string;
  unknownSize: boolean;
  color: string;
  timeline: string;
  name: string;
  phone: string;
  email: string;
  town: string;
  contactPref: string;
  timeSlot: string;
  message: string;
  consent: boolean;
  company: string;
}

const initial: State = {
  service: '',
  answers: {},
  width: '',
  depth: '',
  unknownSize: false,
  color: '',
  timeline: '',
  name: '',
  phone: '',
  email: '',
  town: '',
  contactPref: 'Llamada',
  timeSlot: 'Cualquier momento',
  message: '',
  consent: false,
  company: '',
};

const isAluminium = (s: string) => ['pergolas-bioclimaticas', 'techos-moviles', 'cortinas-de-cristal'].includes(s);
const sizeLabels = (s: string) =>
  s === 'cortinas-de-cristal'
    ? ['Largo total (m)', 'Altura (m)']
    : s === 'cerrajeria-metalica' || s === 'otro'
      ? ['Ancho (m)', 'Alto o largo (m)']
      : ['Ancho (m)', 'Fondo o salida (m)'];

/** Tarjetas seleccionables (radio o casillas) accesibles con teclado. */
function Choices({
  name,
  options,
  value,
  multi,
  onChange,
  columns = 'sm:grid-cols-2 lg:grid-cols-3',
  invalid,
}: {
  name: string;
  options: Option[];
  value: string[];
  multi?: boolean;
  onChange: (v: string[]) => void;
  columns?: string;
  invalid?: boolean;
}) {
  return (
    <div role={multi ? 'group' : 'radiogroup'} aria-labelledby={`${name}-label`} aria-invalid={invalid || undefined} className={`grid grid-cols-1 gap-2.5 xs:grid-cols-2 ${columns}`}>
      {options.map((o) => {
        const checked = value.includes(o.value);
        return (
          <button
            key={o.value}
            type="button"
            role={multi ? 'checkbox' : 'radio'}
            aria-checked={checked}
            onClick={() => onChange(multi ? (checked ? value.filter((v) => v !== o.value) : [...value, o.value]) : [o.value])}
            className="choice min-h-[3.5rem] justify-center"
          >
            <span className="flex items-center justify-between gap-3 font-semibold">
              {o.label}
              <span aria-hidden className={`grid size-5 shrink-0 place-items-center border ${checked ? 'border-minio bg-minio text-white' : 'border-[#b9bdb9]'} ${multi ? '' : 'rounded-full'}`}>
                {checked && <Check className="size-3.5" strokeWidth={3} />}
              </span>
            </span>
            {o.hint && <span className="text-sm text-steel">{o.hint}</span>}
          </button>
        );
      })}
    </div>
  );
}

export function QuoteWizard() {
  const [s, setS] = useState<State>(initial);
  const [step, setStep] = useState(0);
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<LeadErrors & Record<string, string | undefined>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'failed'>('idle');
  const [failCode, setFailCode] = useState('');
  const [ref, setRef] = useState('');
  const heading = useRef<HTMLHeadingElement>(null);
  const loaded = useRef(false);
  /** Solo se mueve el foco cuando el visitante navega (Continuar, Atrás, Editar), nunca al cargar. */
  const userNav = useRef(false);
  const goTo = (i: number) => {
    userNav.current = true;
    setStep(i);
  };

  const set = <K extends keyof State>(k: K, v: State[K]) => setS((p) => ({ ...p, [k]: v }));

  // Arranque: servicio y apertura desde la URL (CTA de cada página) o borrador guardado
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const svc = params.get('servicio') as WizardService | null;
    const valid = svc && wizardServices.some((w) => w.id === svc);
    let draft: Partial<State> | null = null;
    try {
      draft = JSON.parse(sessionStorage.getItem(DRAFT_KEY) || 'null');
    } catch {}
    if (valid) {
      const answers: Record<string, string[]> = {};
      const ap = params.get('apertura');
      if (svc === 'techos-moviles' && ap) {
        const opt = projectQuestions['techos-moviles'].find((q) => q.id === 'apertura')?.options.find((o) => o.value.startsWith(`${ap} %`));
        if (opt) answers.apertura = [opt.value];
      }
      setS((p) => ({ ...p, ...(draft?.service === svc ? draft : {}), service: svc, answers: { ...(draft?.service === svc ? draft.answers : {}), ...answers } }));
      setStep(1);
    } else if (draft?.service) {
      setS((p) => ({ ...p, ...draft, consent: false, company: '' }));
    }
    loaded.current = true;
  }, []);

  // Guarda el borrador (sin archivos ni consentimiento) por si el visitante recarga o vuelve atrás
  useEffect(() => {
    if (!loaded.current || status === 'done') return;
    const { consent, company, ...rest } = s;
    void consent;
    void company;
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(rest));
    } catch {}
  }, [s, status]);

  // Lleva el foco al título solo cuando el visitante cambia de paso (no al cargar la página)
  useEffect(() => {
    if (!userNav.current) return;
    userNav.current = false;
    heading.current?.focus({ preventScroll: true });
  }, [step]);

  const questions: Question[] = s.service ? projectQuestions[s.service] : [];
  const serviceLabel = wizardServices.find((w) => w.id === s.service)?.label ?? '';
  const [wLabel, dLabel] = sizeLabels(s.service);

  const details = (): { label: string; value: string }[] => {
    const d: { label: string; value: string }[] = [];
    questions.forEach((q) => {
      const v = s.answers[q.id];
      if (v?.length) d.push({ label: q.label.replace(/[¿?]/g, ''), value: v.join(', ') });
    });
    if (s.unknownSize) d.push({ label: 'Medidas', value: 'No las conoce: necesita que las tomemos' });
    else if (s.width || s.depth) d.push({ label: 'Medidas aproximadas', value: `${wLabel.replace(' (m)', '')}: ${s.width || '?'} m · ${dLabel.replace(' (m)', '')}: ${s.depth || '?'} m` });
    if (s.color) d.push({ label: 'Color del aluminio', value: s.color });
    if (files.length) d.push({ label: 'Adjuntos', value: `${files.length} archivo(s)` });
    return d;
  };

  const lead = (): LeadInput => ({
    kind: 'presupuesto',
    service: s.service,
    details: details(),
    timeline: s.timeline,
    name: s.name,
    phone: s.phone,
    email: s.email,
    town: s.town,
    message: s.message,
    contactPref: s.contactPref,
    timeSlot: s.contactPref === 'Llamada' ? s.timeSlot : '',
    consent: s.consent,
    source: '/presupuesto',
    company: s.company,
  });

  const validateStep = (i: number): Record<string, string> => {
    const e: Record<string, string> = {};
    if (i === 0 && !s.service) e.service = 'Elige una opción para continuar.';
    if (i === 1) questions.forEach((q) => q.required && !s.answers[q.id]?.length && (e[`q-${q.id}`] = 'Elige una opción.'));
    if (i === 2) {
      const num = (v: string) => !v || /^\d{1,3}([.,]\d{1,2})?$/.test(v.trim());
      if (!s.unknownSize && !num(s.width)) e.width = 'Escribe solo el número, por ejemplo 4,5.';
      if (!s.unknownSize && !num(s.depth)) e.depth = 'Escribe solo el número, por ejemplo 3.';
    }
    if (i === 3 && !s.timeline) e.timeline = 'Elige un plazo orientativo.';
    if (i === 4) Object.assign(e, validateLead(lead()));
    return e;
  };

  const next = () => {
    const e = validateStep(step);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(first === 'service' ? 'w-service-label' : `w-${first}`)?.focus();
      return;
    }
    goTo(Math.min(step + 1, steps.length - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const back = () => {
    setErrors({});
    goTo(Math.max(0, step - 1));
  };

  const send = async () => {
    for (let i = 0; i < 5; i++) {
      const e = validateStep(i);
      if (Object.keys(e).length) {
        setErrors(e);
        goTo(i);
        return;
      }
    }
    setStatus('sending');
    const r = await submitLead(lead(), files);
    if (r.ok) {
      setRef(r.ref);
      setStatus('done');
      try {
        sessionStorage.removeItem(DRAFT_KEY);
      } catch {}
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (r.code === 'invalid') {
      setErrors(r.errors);
      setStatus('idle');
      goTo(r.errors.files ? 2 : 4);
    } else {
      setFailCode(r.code);
      setStatus('failed');
    }
  };

  if (status === 'done') {
    return (
      <div className="step-in mx-auto max-w-2xl py-8" role="status">
        <span className="grid size-14 place-items-center bg-minio text-white">
          <Check aria-hidden className="size-8" strokeWidth={2.5} />
        </span>
        <h2 className="display t-2 mt-6">Solicitud recibida, {s.name.split(' ')[0]}.</h2>
        <p className="lead mt-4 text-steel">
          Tenemos todo lo necesario para preparar una primera valoración de tu {serviceLabel.toLowerCase()}.
        </p>
        <p className="label mt-4 text-steel">Referencia: {ref}</p>
        <ol className="mt-8 grid gap-4">
          {[
            'Revisamos tu solicitud y las fotos que nos has enviado.',
            s.contactPref === 'Llamada'
              ? `Te llamamos al ${s.phone} en la franja que has elegido.`
              : s.contactPref === 'WhatsApp'
                ? `Te escribimos por WhatsApp al ${s.phone}.`
                : `Te escribimos a ${s.email}.`,
            'Si hace falta, concretamos una visita para tomar medidas exactas.',
          ].map((t, i) => (
            <li key={t} className="flex gap-4">
              <span className="grid size-8 shrink-0 place-items-center border border-ink font-mono text-sm">{i + 1}</span>
              <span className="pt-1">{t}</span>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={whatsappLink(`Hola, acabo de enviar la solicitud ${ref} y quiero añadir información.`)} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
            Añadir más fotos por WhatsApp
          </a>
          <Link href="/" className="btn btn-outline">Volver al inicio</Link>
        </div>
      </div>
    );
  }

  const progress = ((step + 1) / steps.length) * 100;

  return (
    <div className="grid gap-10 lg:grid-cols-[17rem_1fr] lg:gap-16">
      {/* Indicador de progreso */}
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="lg:hidden">
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold">Paso {step + 1} de {steps.length}: {steps[step]}</span>
            <span className="text-steel">{Math.round(progress)} %</span>
          </div>
          <div className="mt-2 h-1.5 bg-line" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)} aria-label="Progreso de la solicitud">
            <div className="h-full bg-minio transition-[width] duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>
        <ol className="hidden lg:block" aria-label="Pasos">
          {steps.map((label, i) => (
            <li key={label} className="relative flex items-center gap-4 pb-6 last:pb-0">
              {i < steps.length - 1 && <span aria-hidden className={`absolute left-[0.95rem] top-8 h-[calc(100%-2rem)] w-px ${i < step ? 'bg-minio' : 'bg-line'}`} />}
              <span
                className={`grid size-8 shrink-0 place-items-center border font-mono text-sm transition-colors ${
                  i < step ? 'border-minio bg-minio text-white' : i === step ? 'border-ink bg-ink text-white' : 'border-line text-steel'
                }`}
              >
                {i < step ? <Check aria-hidden className="size-4" strokeWidth={3} /> : i + 1}
              </span>
              <span className={i === step ? 'font-semibold' : 'text-steel'} aria-current={i === step ? 'step' : undefined}>
                {label}
              </span>
            </li>
          ))}
        </ol>
        <div className="mt-10 hidden border-t border-line pt-6 text-sm lg:block">
          <p className="flex items-start gap-2 text-steel">
            <Lock aria-hidden className="mt-0.5 size-4 shrink-0" /> Sin compromiso. Tus datos solo se usan para responderte.
          </p>
          <a href={telLink()} className="mt-4 flex items-center gap-2 font-semibold">
            <Phone aria-hidden className="size-4 text-minio" /> ¿Prefieres llamar? {contact.phones[0].display}
          </a>
        </div>
      </aside>

      <div className="min-w-0">
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            if (step < steps.length - 1) next();
            else send();
          }}
          className="relative"
        >
          <Honeypot value={s.company} onChange={(v) => set('company', v)} />
          <div key={step} className="step-in">
            {step === 0 && (
              <fieldset>
                <h2 ref={heading} tabIndex={-1} id="w-service-label" className="display t-2 outline-none">¿Qué necesitas?</h2>
                <p className="mt-3 text-steel">Elige lo que más se acerque. Si no lo tienes claro, elige «Otro proyecto» y te asesoramos.</p>
                <div role="radiogroup" aria-labelledby="w-service-label" className="mt-8 grid gap-3 sm:grid-cols-2">
                  {wizardServices.map((w) => {
                    const Icon = icons[w.id];
                    const checked = s.service === w.id;
                    return (
                      <button
                        key={w.id}
                        type="button"
                        role="radio"
                        aria-checked={checked}
                        onClick={() => {
                          setS((p) => ({ ...p, service: w.id, answers: p.service === w.id ? p.answers : {}, color: p.service === w.id ? p.color : '' }));
                          setErrors({});
                        }}
                        className="choice flex-row items-center gap-4 p-5"
                      >
                        <Icon aria-hidden className={`size-8 shrink-0 ${checked ? 'text-minio' : 'text-steel'}`} strokeWidth={1.5} />
                        <span>
                          <span className="block text-lg font-semibold [font-stretch:108%]">{w.label}</span>
                          <span className="block text-sm text-steel">{w.hint}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
                {errors.service && <p className="field-error" role="alert">{errors.service}</p>}
              </fieldset>
            )}

            {step === 1 && (
              <div>
                <h2 ref={heading} tabIndex={-1} className="display t-2 outline-none">Cuéntanos cómo es tu proyecto</h2>
                <p className="mt-3 text-steel">{serviceLabel}. Marca lo que sepas; lo que no, lo vemos juntos.</p>
                <div className="mt-8 grid gap-9">
                  {questions.map((q) => (
                    <fieldset key={q.id}>
                      <legend id={`q-${q.id}-label`} className="text-lg font-semibold">
                        <span id={`w-q-${q.id}`} tabIndex={-1} className="outline-none">{q.label}</span>{' '}
                        {!q.required && <span className="text-base font-normal text-steel">(opcional)</span>}
                      </legend>
                      {q.help && <p className="field-help mb-3 mt-0">{q.help}</p>}
                      <div className={q.help ? '' : 'mt-3'}>
                        <Choices
                          name={`q-${q.id}`}
                          options={q.options}
                          multi={q.multi}
                          value={s.answers[q.id] ?? []}
                          invalid={Boolean(errors[`q-${q.id}`])}
                          onChange={(v) => {
                            setS((p) => ({ ...p, answers: { ...p.answers, [q.id]: v } }));
                            setErrors((e) => ({ ...e, [`q-${q.id}`]: undefined }));
                          }}
                        />
                      </div>
                      {errors[`q-${q.id}`] && <p className="field-error" role="alert">{errors[`q-${q.id}`]}</p>}
                    </fieldset>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2 ref={heading} tabIndex={-1} className="display t-2 outline-none">Medidas y fotos</h2>
                <p className="mt-3 text-steel">Con medidas aproximadas y un par de fotos podemos orientarte mucho mejor. Nada de esto es obligatorio.</p>
                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  <Field id="w-width" label={wLabel} error={errors.width} optional>
                    <input {...aria('w-width', errors.width)} className="field" inputMode="decimal" placeholder="Ej.: 4,5" disabled={s.unknownSize} value={s.width} onChange={(e) => set('width', e.target.value)} />
                  </Field>
                  <Field id="w-depth" label={dLabel} error={errors.depth} optional>
                    <input {...aria('w-depth', errors.depth)} className="field" inputMode="decimal" placeholder="Ej.: 3" disabled={s.unknownSize} value={s.depth} onChange={(e) => set('depth', e.target.value)} />
                  </Field>
                </div>
                <label className="mt-4 flex cursor-pointer items-center gap-3">
                  <input type="checkbox" className="size-5 accent-[var(--color-minio)]" checked={s.unknownSize} onChange={(e) => set('unknownSize', e.target.checked)} />
                  No sé las medidas, necesito que las toméis
                </label>

                {isAluminium(s.service) && (
                  <fieldset className="mt-9">
                    <legend id="color-label" className="text-lg font-semibold">
                      Color del aluminio <span className="text-base font-normal text-steel">(opcional)</span>
                    </legend>
                    <div className="mt-3">
                      <Choices name="color" options={aluminiumColors} value={s.color ? [s.color] : []} onChange={(v) => set('color', v[0] ?? '')} columns="sm:grid-cols-3 lg:grid-cols-5" />
                    </div>
                  </fieldset>
                )}

                <div className="mt-9">
                  <p className="mb-3 text-lg font-semibold">
                    Fotos o planos <span className="text-base font-normal text-steel">(opcional)</span>
                  </p>
                  <FileDrop id="w-files" files={files} onChange={setFiles} error={errors.files} onError={(m) => setErrors((e) => ({ ...e, files: m }))} />
                </div>
              </div>
            )}

            {step === 3 && (
              <fieldset>
                <h2 ref={heading} tabIndex={-1} id="timeline-label" className="display t-2 outline-none">¿Cuándo te gustaría tenerlo?</h2>
                <p className="mt-3 text-steel">Es orientativo. Nos ayuda a planificar la visita y el taller.</p>
                <div className="mt-8" id="w-timeline" tabIndex={-1}>
                  <Choices name="timeline" options={timelines} value={s.timeline ? [s.timeline] : []} onChange={(v) => set('timeline', v[0] ?? '')} columns="sm:grid-cols-2" invalid={Boolean(errors.timeline)} />
                </div>
                {errors.timeline && <p className="field-error" role="alert">{errors.timeline}</p>}
              </fieldset>
            )}

            {step === 4 && (
              <div>
                <h2 ref={heading} tabIndex={-1} className="display t-2 outline-none">¿Cómo te contactamos?</h2>
                <p className="mt-3 text-steel">Solo lo usamos para responder a esta solicitud.</p>
                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  <Field id="w-name" label="Nombre" error={errors.name}>
                    <input {...aria('w-name', errors.name)} className="field" autoComplete="name" value={s.name} onChange={(e) => set('name', e.target.value)} />
                  </Field>
                  <Field id="w-phone" label="Teléfono" error={errors.phone}>
                    <input {...aria('w-phone', errors.phone)} className="field" type="tel" inputMode="tel" autoComplete="tel" value={s.phone} onChange={(e) => set('phone', e.target.value)} />
                  </Field>
                  <Field id="w-email" label="Email" error={errors.email}>
                    <input {...aria('w-email', errors.email)} className="field" type="email" inputMode="email" autoComplete="email" value={s.email} onChange={(e) => set('email', e.target.value)} />
                  </Field>
                  <Field id="w-town" label="Localidad del proyecto" error={errors.town} help="Por ejemplo: Humanes de Madrid">
                    <input {...aria('w-town', errors.town, 'help')} aria-describedby={errors.town ? 'w-town-error' : 'w-town-help'} className="field" autoComplete="address-level2" value={s.town} onChange={(e) => set('town', e.target.value)} />
                  </Field>
                </div>
                <fieldset className="mt-7">
                  <legend id="pref-label" className="font-semibold">Prefiero que me contactéis por</legend>
                  <div className="mt-3">
                    <Choices name="pref" options={contactPrefs.map((p) => ({ value: p, label: p }))} value={[s.contactPref]} onChange={(v) => set('contactPref', v[0] ?? 'Llamada')} columns="sm:grid-cols-3" />
                  </div>
                </fieldset>
                {s.contactPref === 'Llamada' && (
                  <div className="mt-5 max-w-sm">
                    <Field id="w-slot" label="Mejor momento para llamarte">
                      <select id="w-slot" className="field" value={s.timeSlot} onChange={(e) => set('timeSlot', e.target.value)}>
                        {timeSlots.map((t) => <option key={t}>{t}</option>)}
                      </select>
                    </Field>
                  </div>
                )}
                <div className="mt-5">
                  <Field id="w-message" label="¿Algo más que debamos saber?" optional>
                    <textarea id="w-message" className="field min-h-28" value={s.message} onChange={(e) => set('message', e.target.value)} placeholder="Acceso, altura, si hay comunidad de vecinos, ideas que tengas…" />
                  </Field>
                </div>
                <div className="mt-6">
                  <Consent id="w-consent" checked={s.consent} onChange={(v) => set('consent', v)} error={errors.consent} />
                </div>
              </div>
            )}

            {step === 5 && (
              <div>
                <h2 ref={heading} tabIndex={-1} className="display t-2 outline-none">Revisa y envía</h2>
                <p className="mt-3 text-steel">Comprueba que todo está bien. Puedes cambiar cualquier dato.</p>
                <dl className="mt-8 divide-y divide-line border-y border-line">
                  {[
                    { label: 'Servicio', value: serviceLabel, step: 0 },
                    ...details().map((d) => ({ ...d, step: d.label === 'Adjuntos' || d.label.startsWith('Medidas') || d.label.startsWith('Color') ? 2 : 1 })),
                    { label: 'Plazo', value: s.timeline, step: 3 },
                    { label: 'Contacto', value: `${s.name} · ${s.phone} · ${s.email}`, step: 4 },
                    { label: 'Localidad', value: s.town, step: 4 },
                    { label: 'Preferencia', value: s.contactPref === 'Llamada' ? `Llamada, ${s.timeSlot.toLowerCase()}` : s.contactPref, step: 4 },
                    ...(s.message ? [{ label: 'Comentarios', value: s.message, step: 4 }] : []),
                  ].map((r) => (
                    <div key={r.label} className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 py-4 sm:grid-cols-[12rem_1fr_auto]">
                      <dt className="col-start-1 row-start-1 text-sm text-steel sm:text-base">{r.label}</dt>
                      <dd className="col-span-2 col-start-1 row-start-2 font-semibold sm:col-span-1 sm:col-start-2 sm:row-start-1">{r.value}</dd>
                      <dd className="col-start-2 row-start-1 text-right sm:col-start-3">
                        <button type="button" className="text-sm font-semibold text-minio underline" onClick={() => goTo(r.step)}>
                          Editar<span className="sr-only"> {r.label}</span>
                        </button>
                      </dd>
                    </div>
                  ))}
                </dl>
                {status === 'failed' && (
                  <div className="mt-6">
                    <Fallback code={failCode} whatsappText={leadToWhatsApp(lead(), serviceLabel)} />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Navegación del asistente */}
          <div className="sticky bottom-0 z-10 -mx-5 mt-10 flex items-center justify-between gap-3 border-t border-line bg-white/95 px-5 py-4 backdrop-blur md:static md:mx-0 md:bg-transparent md:px-0 md:backdrop-blur-none">
            {step > 0 ? (
              <button type="button" onClick={back} className="btn btn-outline">
                <ArrowLeft aria-hidden className="size-4" /> Atrás
              </button>
            ) : (
              <span />
            )}
            {step < steps.length - 1 ? (
              <button type="submit" className="btn btn-primary">
                {step === 4 ? 'Revisar solicitud' : 'Continuar'} <ArrowRight aria-hidden className="btn-arrow size-4" />
              </button>
            ) : (
              <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                {status === 'sending' ? (
                  <>
                    <Loader2 aria-hidden className="size-4 animate-spin" /> Enviando…
                  </>
                ) : (
                  <>
                    Enviar solicitud <ArrowRight aria-hidden className="btn-arrow size-4" />
                  </>
                )}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
