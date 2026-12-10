'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { RECREACION } from '@/data/escenas';

const OPTIONS = [
  { modules: 2, pct: 50 },
  { modules: 3, pct: 66 },
  { modules: 4, pct: 75 },
  { modules: 5, pct: 80 },
] as const;

/** Fotos del mismo patio: techo cerrado y abierto según el número de módulos (recreaciones). */
const CLOSED = '/escenas/techo-cerrado.jpg';
const PHOTO: Record<(typeof OPTIONS)[number]['modules'], string> = {
  2: '/escenas/techo-50.jpg',
  3: '/escenas/techo-66.jpg',
  4: '/escenas/techo-75.jpg',
  5: '/escenas/techo-80.jpg',
};

/**
 * Techo móvil: los módulos se recogen unos sobre otros junto a la fachada. Con N módulos queda
 * cubierto 1/N y se descubre (N-1)/N: las aperturas de 50, 66, 75 y 80 % que ofrece Close Hermetic.
 * Cada opción se muestra con una foto realista del mismo patio, con fundido entre estados.
 */
export function RoofConfigurator({ dark = true }: { dark?: boolean }) {
  const [modules, setModules] = useState<(typeof OPTIONS)[number]['modules']>(4);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Al entrar en pantalla, el techo se abre solo una vez para enseñar el cambio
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
          window.setTimeout(() => setOpen(true), 600);
          io.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const pct = OPTIONS.find((o) => o.modules === modules)!.pct;
  const current = open ? PHOTO[modules] : CLOSED;
  const layers = [CLOSED, ...OPTIONS.map((o) => PHOTO[o.modules])];

  return (
    <div ref={ref}>
      <figure
        className="relative aspect-[3/2] overflow-hidden border border-line-dark bg-graphite"
        role="img"
        aria-label={`${RECREACION} de un techo móvil de ${modules} módulos ${open ? `abierto: ${pct} % de la superficie descubierta` : 'cerrado'}`}
      >
        {layers.map((src) => (
          <Image
            key={src}
            src={src}
            alt=""
            fill
            sizes="(min-width: 1024px) 55vw, 100vw"
            className={`object-cover transition-opacity duration-1000 ease-out ${src === current ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
        <figcaption className="label pointer-events-none absolute left-3 top-3 bg-ink/75 px-2 py-1 text-[0.65rem] text-white backdrop-blur-sm sm:left-4 sm:top-4">
          {RECREACION}
        </figcaption>
        <p
          aria-hidden
          className="pointer-events-none absolute bottom-3 left-3 bg-ink/85 px-3 py-1.5 font-mono text-sm font-semibold text-white backdrop-blur-sm sm:bottom-4 sm:left-4"
        >
          {open ? `${pct} % DESCUBIERTO` : 'TECHO CERRADO'}
        </p>
      </figure>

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
