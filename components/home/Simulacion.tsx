"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  FileText,
  FolderOpen,
  MessageSquare,
  Minus,
  Plus,
  type LucideIcon,
} from "lucide-react";
import { PREFILL_EVENT } from "@/components/home/CtaButton";
import { Magnetic } from "@/components/motion/Magnetic";
import { Split } from "@/components/motion/Split";
import {
  FATE_LABEL,
  processes,
  simulation,
  suggestedShare,
  WORK_DAY_HOURS,
  WORK_WEEKS,
  type SimProcess,
} from "@/data/simulacion";
import { scrollToId } from "@/lib/lenis";

const icons: Record<string, LucideIcon> = { FileText, MessageSquare, FolderOpen, BarChart3 };

/**
 * Minutos a un texto legible: "45 min", "3 h 20 min", "287 h".
 * A partir de 10 horas los minutos sobran y solo añaden ruido.
 */
function formatMinutes(total: number) {
  const minutes = Math.round(total);
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (hours < 10 && rest) return `${hours} h ${rest} min`;
  return `${Math.round(minutes / 60)} h`;
}

const decimal = new Intl.NumberFormat("es-ES", { maximumFractionDigits: 1 });

/** Campo numérico con − y +: preciso, y en móvil abre el teclado numérico. */
function Stepper({
  id,
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  /** Sin espacios: es el id del campo */
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}) {
  const clamp = (next: number) => Math.min(max, Math.max(min, next));
  return (
    <div className="sim-field">
      <label className="mono muted block text-[0.64rem] tracking-[0.16em] uppercase" htmlFor={id}>
        {label}
      </label>
      <div className="mt-2.5 flex items-center gap-1">
        <button
          type="button"
          aria-label={`Bajar ${label.toLowerCase()}`}
          onClick={() => onChange(clamp(value - step))}
          className="sim-step"
        >
          <Minus aria-hidden="true" className="size-3.5" strokeWidth={2.5} />
        </button>
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => {
            const next = Number(event.target.value);
            onChange(Number.isFinite(next) ? clamp(next) : min);
          }}
          className="sim-number"
        />
        <button
          type="button"
          aria-label={`Subir ${label.toLowerCase()}`}
          onClick={() => onChange(clamp(value + step))}
          className="sim-step"
        >
          <Plus aria-hidden="true" className="size-3.5" strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}

/** Número grande que cuenta hasta su valor (y se queda quieto si se pide menos movimiento). */
function Counted({ minutes, className }: { minutes: number; className?: string }) {
  const [shown, setShown] = useState(minutes);
  const from = useRef(minutes);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      from.current = minutes;
      setShown(minutes);
      return;
    }
    const start = performance.now();
    const origin = from.current;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 420);
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(origin + (minutes - origin) * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
      else from.current = minutes;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [minutes]);

  return <span className={className}>{formatMinutes(shown)}</span>;
}

export function Simulacion() {
  const [activeId, setActiveId] = useState(processes[0].id);
  const process = useMemo<SimProcess>(
    () => processes.find((item) => item.id === activeId) ?? processes[0],
    [activeId],
  );

  const [times, setTimes] = useState(process.times);
  const [minutes, setMinutes] = useState(process.minutes);
  const [share, setShare] = useState(Math.round(suggestedShare(process) * 100));
  /** Si el visitante ya ha movido el reparto, no se lo volvemos a cambiar al elegir otro proceso */
  const touched = useRef(false);

  const pick = (next: SimProcess) => {
    setActiveId(next.id);
    setTimes(next.times);
    setMinutes(next.minutes);
    if (!touched.current) setShare(Math.round(suggestedShare(next) * 100));
  };

  const weekNow = times * minutes;
  const weekSaved = (weekNow * share) / 100;
  const weekAfter = weekNow - weekSaved;
  const yearSaved = weekSaved * WORK_WEEKS;
  const daysSaved = yearSaved / 60 / WORK_DAY_HOURS;

  const gone = process.steps.filter((step) => step.fate === "desaparece").length;

  const onCta = (event: React.MouseEvent<HTMLAnchorElement>) => {
    window.dispatchEvent(
      new CustomEvent(PREFILL_EVENT, {
        detail: {
          need: "Automatizar un proceso",
          message:
            `Proceso: ${process.name}. ` +
            `Lo hacemos unas ${times} veces por semana y nos cuesta unos ${minutes} minutos cada vez ` +
            `(${formatMinutes(weekNow)} a la semana). ` +
            `Me gustaría saber qué parte se puede automatizar de verdad en nuestro caso.`,
        },
      }),
    );
    if (scrollToId("contacto")) event.preventDefault();
  };

  return (
    <section id="demostracion" aria-labelledby="demostracion-titulo" className="sec tone-light">
      <div className="wrap">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="max-w-3xl">
            <p className="eyebrow accent mb-6" data-reveal>
              {simulation.eyebrow}
            </p>
            <Split as="h2" id="demostracion-titulo" className="t-h2" text={simulation.title} />
          </div>
          <p className="muted max-w-sm text-[0.95rem]" data-reveal>
            {simulation.text}
          </p>
        </div>

        {/* El instrumento */}
        <div
          data-reveal
          className="tone-dark mt-12 overflow-hidden rounded-[24px] border border-ink shadow-[0_40px_90px_-34px_rgba(10,10,11,0.55)] md:mt-16"
        >
          {/* Cabecera: etiqueta de simulación y selector de proceso */}
          <div className="border-b border-hair bg-ink-2/70 p-5 md:p-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="mono flex items-center gap-2 text-[0.68rem] tracking-[0.18em] text-cream uppercase">
                <span aria-hidden="true" className="live-dot size-1.5 rounded-full bg-primary" />
                {simulation.badge}
              </p>
              <p className="mono muted text-[0.66rem] tracking-[0.14em] uppercase">
                {simulation.pickLabel}
              </p>
            </div>
            <div role="tablist" aria-label={simulation.pickLabel} className="flex flex-wrap gap-2">
              {processes.map((item) => {
                const Icon = icons[item.icon] ?? FileText;
                const on = item.id === process.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => pick(item)}
                    className={`flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-[0.9rem] transition-colors ${
                      on
                        ? "border-primary bg-primary text-ink"
                        : "border-hair text-mute hover:border-cream/30 hover:text-cream"
                    }`}
                  >
                    <Icon aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.8} />
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Las dos columnas de pasos */}
          <div className="p-5 md:p-7">
            <p className="mono muted mb-6 text-[0.72rem]">
              <span className="text-primary">▸</span> {process.trigger}
            </p>

            <div key={process.id} className="grid gap-px overflow-hidden rounded-2xl bg-hair md:grid-cols-2">
              <div className="bg-ink p-5 md:p-6">
                <p className="mono muted mb-5 text-[0.66rem] tracking-[0.16em] uppercase">
                  {simulation.columns.before}
                </p>
                <ol className="flex flex-col">
                  {process.steps.map((step, index) => (
                    <li
                      key={step.text}
                      className="sim-row flex gap-3 py-3 first:pt-0 last:pb-0"
                      style={{ ["--i" as string]: index }}
                    >
                      <span className="mono mt-[0.15rem] w-5 shrink-0 text-[0.7rem] text-mute">
                        {index + 1}
                      </span>
                      <span className="text-[0.95rem] text-cream">{step.text}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="bg-ink-2 p-5 md:p-6">
                <p className="mono mb-5 text-[0.66rem] tracking-[0.16em] text-primary uppercase">
                  {simulation.columns.after}
                </p>
                <ol className="flex flex-col">
                  {process.steps.map((step, index) => (
                    <li
                      key={step.text}
                      className="sim-row flex gap-3 py-3 first:pt-0 last:pb-0"
                      style={{ ["--i" as string]: index }}
                    >
                      <span className="mono mt-[0.15rem] w-5 shrink-0 text-[0.7rem] text-mute">
                        {index + 1}
                      </span>
                      <div className="min-w-0">
                        <p
                          className={
                            step.fate === "desaparece"
                              ? "text-[0.95rem] text-mute line-through decoration-primary/70 decoration-2"
                              : "text-[0.95rem] text-cream"
                          }
                        >
                          {step.text}
                        </p>
                        <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span
                            className={`mono rounded px-1.5 py-0.5 text-[0.6rem] tracking-[0.12em] uppercase ${
                              step.fate === "desaparece"
                                ? "bg-primary text-ink"
                                : step.fate === "simplifica"
                                  ? "border border-primary/60 text-primary"
                                  : "border border-hair text-mute"
                            }`}
                          >
                            {FATE_LABEL[step.fate]}
                          </span>
                          {step.after ? (
                            <span className="muted text-[0.85rem]">{step.after}</span>
                          ) : null}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Mandos: los números los pone el visitante */}
            <div className="mt-7 rounded-2xl border border-hair bg-ink p-5 md:p-6">
              <div className="grid gap-6 md:grid-cols-[auto_auto_1fr] md:gap-8">
                <Stepper
                  id="sim-veces"
                  label={simulation.inputs.times}
                  value={times}
                  min={1}
                  max={200}
                  step={1}
                  onChange={setTimes}
                />
                <Stepper
                  id="sim-minutos"
                  label={simulation.inputs.minutes}
                  value={minutes}
                  min={1}
                  max={480}
                  step={5}
                  onChange={setMinutes}
                />
                <div className="sim-field">
                  <div className="flex items-baseline justify-between gap-3">
                    <label
                      htmlFor="sim-share"
                      className="mono muted text-[0.64rem] tracking-[0.16em] uppercase"
                    >
                      {simulation.inputs.share}
                    </label>
                    <output
                      htmlFor="sim-share"
                      className="mono text-[1.05rem] font-medium text-primary"
                    >
                      {share}%
                    </output>
                  </div>
                  <input
                    id="sim-share"
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={share}
                    onChange={(event) => {
                      touched.current = true;
                      setShare(Number(event.target.value));
                    }}
                    className="sim-range mt-3.5 w-full"
                  />
                  <p className="muted mt-3 text-[0.78rem]">
                    {gone} de {process.steps.length} pasos desaparecen. {simulation.shareNote}
                  </p>
                </div>
              </div>
              <p className="muted mt-6 border-t border-hair pt-5 text-[0.85rem]">
                {simulation.inputs.help}
              </p>
            </div>

            {/* Resultado: aritmética sobre lo que ha escrito */}
            <div className="mt-7 grid gap-px overflow-hidden rounded-2xl bg-hair sm:grid-cols-3">
              <div className="bg-ink p-5 md:p-6">
                <p className="mono muted text-[0.64rem] tracking-[0.16em] uppercase">
                  {simulation.resultLabels.now}
                </p>
                <Counted
                  minutes={weekNow}
                  className="mt-3 block font-[family-name:var(--font-display)] text-[clamp(1.6rem,3vw,2.2rem)] leading-none text-cream"
                />
                <p className="muted mt-2 text-[0.8rem]">{simulation.resultLabels.week}</p>
              </div>
              <div className="bg-ink p-5 md:p-6">
                <p className="mono muted text-[0.64rem] tracking-[0.16em] uppercase">
                  {simulation.resultLabels.after}
                </p>
                <Counted
                  minutes={weekAfter}
                  className="mt-3 block font-[family-name:var(--font-display)] text-[clamp(1.6rem,3vw,2.2rem)] leading-none text-cream"
                />
                <p className="muted mt-2 text-[0.8rem]">{simulation.resultLabels.week}</p>
              </div>
              <div className="bg-primary p-5 text-ink md:p-6">
                <p className="mono text-[0.64rem] tracking-[0.16em] text-ink/80 uppercase">
                  {simulation.resultLabels.saved}
                </p>
                <Counted
                  minutes={weekSaved}
                  className="mt-3 block font-[family-name:var(--font-display)] text-[clamp(1.6rem,3vw,2.2rem)] leading-none"
                />
                <p className="mt-2 text-[0.8rem] text-ink/80">
                  {simulation.resultLabels.week} · {formatMinutes(yearSaved)}{" "}
                  {simulation.resultLabels.year}
                </p>
                <p className="mono mt-3 border-t border-ink/20 pt-3 text-[0.78rem]">
                  ≈ {decimal.format(daysSaved)} {simulation.resultLabels.days}
                </p>
              </div>
            </div>

            {/* Qué construiríamos + honestidad + CTA */}
            <div className="mt-7 grid gap-6 rounded-2xl border border-hair bg-ink p-5 md:grid-cols-2 md:p-6">
              <div>
                <p className="mono muted mb-3 text-[0.64rem] tracking-[0.16em] uppercase">
                  {simulation.buildLabel}
                </p>
                <p className="text-[0.95rem] text-cream">{process.build}</p>
              </div>
              <div className="md:border-l md:border-hair md:pl-6">
                <p className="muted text-[0.88rem]">{simulation.honesty}</p>
                <Magnetic>
                  <a href="#contacto" onClick={onCta} data-cta="simulacion" className="btn btn-primary mt-5">
                    {simulation.cta}
                    <ArrowRight aria-hidden="true" className="arrow size-[1.05em]" />
                  </a>
                </Magnetic>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
