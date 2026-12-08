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

const X0 = 60;
const X1 = 580;
const L = X1 - X0;
const RAIL_Y = 128;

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
  const stroke = dark ? 'text-steel-light' : 'text-steel';

  return (
    <div ref={ref}>
      <svg viewBox="0 0 640 360" className={`w-full ${stroke}`} fill="none" role="img" aria-label={`Techo móvil de ${modules} módulos ${open ? `abierto: ${pct} % de la superficie descubierta` : 'cerrado'}`}>
        {/* Luz que entra por la parte descubierta */}
        <polygon
          points={`${X0 + l},${RAIL_Y} ${X1},${RAIL_Y} ${X1 - 40},330 ${X0 + l - 40},330`}
          fill="var(--color-minio-bright)"
          style={{ opacity: open ? 0.09 : 0, transition: 'opacity 1s' }}
        />
        <g stroke="currentColor" strokeWidth="1.5">
          <rect x="24" y="40" width="32" height="290" />
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={i} x1="24" y1={60 + i * 24} x2="56" y2={36 + i * 24} strokeWidth="0.75" opacity="0.5" />
          ))}
          <line x1="10" y1="330" x2="630" y2="330" />
          <line x1={X0 - 4} y1={RAIL_Y} x2={X1 + 8} y2={RAIL_Y} strokeWidth="2.5" />
          <rect x="566" y={RAIL_Y + 4} width="22" height={330 - RAIL_Y - 4} />
        </g>
        {/* Módulos telescópicos: cada uno en su propio nivel de guía */}
        {Array.from({ length: modules }).map((_, i) => {
          const y = RAIL_Y - 8 - (modules - 1 - i) * 9;
          return (
            <g
              key={`${modules}-${i}`}
              className="roof-module"
              style={{ transform: `translateX(${open ? -i * l : 0}px)` }}
            >
              <rect
                x={X0 + i * l + 2}
                y={y}
                width={l - 4}
                height="6"
                fill={i === 0 ? 'var(--color-minio-bright)' : 'currentColor'}
                fillOpacity={i === 0 ? 0.9 : 0.35}
                stroke="currentColor"
                strokeWidth="1"
              />
            </g>
          );
        })}
        {/* Cota de superficie descubierta */}
        <g style={{ opacity: open ? 1 : 0, transition: 'opacity .6s .6s' }}>
          <g stroke="var(--color-minio-bright)" strokeWidth="1">
            <line x1={X0 + l} y1="54" x2={X1} y2="54" />
            <line x1={X0 + l} y1="46" x2={X0 + l} y2="62" />
            <line x1={X1} y1="46" x2={X1} y2="62" />
          </g>
          <rect x={(X0 + l + X1) / 2 - 92} y="44" width="184" height="20" fill={dark ? 'var(--color-graphite)' : 'var(--color-paper)'} />
          <text x={(X0 + l + X1) / 2} y="58" textAnchor="middle" fontSize="13" fill="var(--color-minio-bright)" style={{ fontFamily: 'var(--font-mono)' }}>
            {pct} % DESCUBIERTO
          </text>
        </g>
      </svg>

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
