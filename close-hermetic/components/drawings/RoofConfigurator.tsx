'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const OPTIONS = [
  { modules: 2, pct: 50 },
  { modules: 3, pct: 66 },
  { modules: 4, pct: 75 },
  { modules: 5, pct: 80 },
] as const;

const X0 = 72;
const X1 = 580;
const L = X1 - X0;
const RAIL_Y = 120;

/**
 * Techo móvil en sección. Los módulos se recogen unos sobre otros junto a la fachada:
 * con N módulos queda cubierto 1/N y se descubre (N-1)/N. Es exactamente la lógica de las
 * aperturas que ofrece Close Hermetic (50, 66, 75 y 80 %).
 */
export function RoofConfigurator({ dark = true }: { dark?: boolean }) {
  const [modules, setModules] = useState(4);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Al entrar en pantalla, el techo se abre solo una vez para enseñar el movimiento
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOpen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          window.setTimeout(() => setOpen(true), 350);
          io.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const pct = OPTIONS.find((o) => o.modules === modules)!.pct;
  const l = L / modules;

  return (
    <div ref={ref}>
      <div className="overflow-hidden border border-line-dark">
      <svg
        viewBox="0 0 640 380"
        className="block h-auto w-full"
        role="img"
        aria-label={`Ilustración de un techo móvil de ${modules} módulos ${open ? `abierto: ${pct} % de la superficie descubierta` : 'cerrado'}`}
      >
        <defs>
          <linearGradient id="rc-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2f7fc9" />
            <stop offset="1" stopColor="#c6e5f7" />
          </linearGradient>
          <linearGradient id="rc-mod" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#eef0f2" />
            <stop offset="1" stopColor="#9aa2a8" />
          </linearGradient>
          <linearGradient id="rc-light" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff1c4" stopOpacity="0.6" />
            <stop offset="1" stopColor="#fff1c4" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        <rect width="640" height="380" fill="url(#rc-sky)" />
        <circle cx="500" cy="62" r="52" fill="#fff4c9" opacity="0.4" />
        <circle cx="500" cy="62" r="22" fill="#fffbec" />
        <g fill="#fff" opacity="0.85">
          <ellipse cx="200" cy="56" rx="54" ry="12" />
          <ellipse cx="236" cy="46" rx="30" ry="12" />
        </g>
        <g fill="#97a9b6" opacity="0.75">
          <rect x="360" y="214" width="40" height="80" />
          <rect x="410" y="186" width="34" height="108" />
          <rect x="454" y="226" width="56" height="68" />
          <rect x="604" y="200" width="36" height="94" />
        </g>
        <rect x="0" y="276" width="640" height="20" fill="#6a8256" />
        {/* Fachada */}
        <rect x="0" y="30" width={X0} height="270" fill="#dfdeda" />
        <rect x="14" y="150" width="32" height="146" fill="#2b3035" />
        <rect x="18" y="154" width="24" height="138" fill="#a9c9dd" />
        {/* Suelo */}
        <rect x="0" y="296" width="640" height="84" fill="#bdb7ad" />
        <g stroke="#000" strokeOpacity="0.1" strokeWidth="1.5">
          {Array.from({ length: 13 }).map((_, i) => (
            <line key={i} x1={320 + (i - 6) * 28} y1="296" x2={320 + (i - 6) * 110} y2="380" />
          ))}
        </g>
        {/* Sombra bajo la parte cubierta y luz bajo la parte abierta */}
        <rect x={X0} y="296" width={X1 - X0} height="84" fill="#1a1d20" opacity="0.16" />
        <path
          d={`M${X0 + l} ${RAIL_Y + 6}H${X1}L${X1 - 54} 380H${X0 + l - 54}Z`}
          fill="url(#rc-light)"
          style={{ opacity: open ? 1 : 0, transition: 'opacity 1s, d 1s' }}
        />
        {/* Sofá */}
        <rect x="200" y="262" width="180" height="32" rx="6" fill="#3a4047" />
        <rect x="210" y="242" width="160" height="28" rx="7" fill="#e7e5df" />
        <rect x="200" y="270" width="180" height="26" rx="6" fill="#d9d6ce" />
        <rect x="234" y="248" width="32" height="24" rx="5" fill="var(--color-minio)" />
        {/* Guía y pilar */}
        <rect x={X0} y={RAIL_Y} width={X1 - X0 + 20} height="8" fill="#2b3035" />
        <rect x={X1} y={RAIL_Y} width="20" height={300 - RAIL_Y} fill="#2b3035" />
        <rect x={X1 + 4} y={RAIL_Y} width="3" height={300 - RAIL_Y} fill="#4a5157" />
        {/* Módulos telescópicos: cada uno en su propio nivel de guía */}
        {Array.from({ length: modules }).map((_, i) => (
          <g key={`${modules}-${i}`} className="roof-module" style={{ transform: `translateX(${open ? -i * l : 0}px)` }}>
            <rect
              x={X0 + i * l + 2}
              y={RAIL_Y - 10 - (modules - 1 - i) * 5}
              width={l + 4}
              height="10"
              fill={i === 0 ? 'var(--color-minio)' : 'url(#rc-mod)'}
              stroke="#2b3035"
            />
          </g>
        ))}
        {/* Etiqueta de superficie descubierta */}
        <g style={{ opacity: open ? 1 : 0, transition: 'opacity .6s .6s' }}>
          <g stroke="#fff" strokeWidth="1.5">
            <line x1={X0 + l} y1="74" x2={X1} y2="74" />
            <line x1={X0 + l} y1="66" x2={X0 + l} y2="82" />
            <line x1={X1} y1="66" x2={X1} y2="82" />
          </g>
          <rect x={(X0 + l + X1) / 2 - 78} y="61" width="156" height="26" fill="#1a1d20" />
          <text x={(X0 + l + X1) / 2} y="79" textAnchor="middle" fontSize="14" fontWeight="600" fill="#fff" style={{ fontFamily: 'var(--font-mono)' }}>
            {pct} % DESCUBIERTO
          </text>
        </g>
      </svg>
      </div>

      <div className="mt-6 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <fieldset>
          <legend className={`label mb-3 ${dark ? 'text-steel-light' : 'text-steel'}`}>Número de módulos</legend>
          <div role="radiogroup" className="grid grid-cols-4 gap-2" aria-label="Número de módulos y apertura">
            {OPTIONS.map((o) => (
              <button
                key={o.modules}
                type="button"
                role="radio"
                aria-checked={modules === o.modules}
                onClick={() => {
                  setModules(o.modules);
                  setOpen(true);
                }}
                className={`flex min-w-[4.5rem] flex-col items-center border px-3 py-2.5 transition-colors ${
                  modules === o.modules
                    ? 'border-minio bg-minio text-white'
                    : dark
                      ? 'border-line-dark hover:border-steel-light'
                      : 'border-line hover:border-ink'
                }`}
              >
                <span className="text-lg font-bold tabular-nums">{o.pct} %</span>
                <span className={`text-xs ${modules === o.modules ? 'text-white' : dark ? 'text-steel-light' : 'text-steel'}`}>{o.modules} módulos</span>
              </button>
            ))}
          </div>
        </fieldset>
        <div className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={open} onClick={() => setOpen((v) => !v)} className="btn btn-outline btn-sm">
            {open ? 'Cerrar el techo' : 'Abrir el techo'}
          </button>
          <Link href={`/presupuesto?servicio=techos-moviles&apertura=${pct}`} className="btn btn-primary btn-sm">
            Presupuesto con {pct} % <ArrowRight aria-hidden className="btn-arrow size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
