'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { CloudRain, Moon, Snowflake, Sun } from 'lucide-react';
import { heroEscenas, RECREACION } from '@/data/escenas';

/**
 * Hero: la misma terraza con pérgola bioclimática en cuatro momentos del año.
 * Cada momento es una recreación fotorrealista (foto + vídeo corto). Las fotos se ven al
 * instante; el vídeo del momento activo se descarga solo cuando el bloque está en pantalla
 * y nunca con «reducir movimiento» o ahorro de datos.
 * Avanza solo mientras se ve; al elegir un momento, se detiene en él.
 */

const SCENES = [
  { id: 'sol', label: 'Sol', icon: Sun, caption: 'Lamas orientadas: sombra fresca y el aire circula.' },
  { id: 'lluvia', label: 'Lluvia', icon: CloudRain, caption: 'Lamas cerradas: el agua se recoge y baja por la estructura.' },
  { id: 'frio', label: 'Frío', icon: Snowflake, caption: 'Cortinas de cristal cerradas: a resguardo del viento.' },
  { id: 'noche', label: 'Noche', icon: Moon, caption: 'Lamas abiertas y luz integrada: la terraza sigue en uso.' },
] as const;

const DURATION = 5200;

export function TerraceScene({ className = '' }: { className?: string }) {
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  const [visible, setVisible] = useState(true);
  const [motionOk, setMotionOk] = useState(false);
  const [videoOk, setVideoOk] = useState(false);
  const [readyId, setReadyId] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const vids = useRef<Record<string, HTMLVideoElement | null>>({});

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    setMotionOk(!reduced);
    // El vídeo espera a que la página haya cargado para no competir con la foto principal.
    const enable = () => setVideoOk(!reduced && !saveData);
    if (document.readyState === 'complete') enable();
    else window.addEventListener('load', enable, { once: true });
    const el = root.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => {
      io.disconnect();
      window.removeEventListener('load', enable);
    };
  }, []);

  const scene = SCENES[index];
  const playing = auto && visible && motionOk;

  useEffect(() => {
    for (const s of SCENES) {
      const v = vids.current[s.id];
      if (!v) continue;
      if (s.id === scene.id && visible) {
        v.currentTime = 0;
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    }
  }, [scene.id, visible, videoOk]);

  const next = useCallback(() => setIndex((i) => (i + 1) % SCENES.length), []);
  const choose = (i: number) => {
    setAuto(false);
    setIndex(i);
  };

  return (
    <div ref={root} className={className}>
      <figure
        className="relative -mx-5 aspect-[4/3] overflow-hidden bg-graphite sm:mx-0"
        aria-label={`${RECREACION} de una terraza con pérgola bioclimática. ${scene.label}: ${scene.caption}`}
        role="img"
      >
        {SCENES.map((s, i) => {
          const e = heroEscenas[s.id];
          const active = i === index;
          return (
            <div
              key={s.id}
              aria-hidden
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${active ? 'opacity-100' : 'opacity-0'}`}
            >
              <Image
                src={e.poster}
                alt=""
                fill
                priority={i === 0}
                sizes="(min-width: 1024px) 52vw, 100vw"
                className="object-cover"
              />
              {videoOk && e.video && (active || readyId === s.id) && (
                <video
                  ref={(v) => {
                    vids.current[s.id] = v;
                  }}
                  src={e.video}
                  muted
                  playsInline
                  loop
                  preload="auto"
                  tabIndex={-1}
                  onPlaying={() => setReadyId(s.id)}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${readyId === s.id ? 'opacity-100' : 'opacity-0'}`}
                />
              )}
            </div>
          );
        })}
        <figcaption className="label pointer-events-none absolute left-3 top-3 bg-ink/75 px-2 py-1 text-[0.65rem] text-white backdrop-blur-sm sm:left-4 sm:top-4">
          {RECREACION}
        </figcaption>
      </figure>

      <div className="mt-4 grid grid-cols-4 gap-1.5" role="group" aria-label="Elige el tiempo">
        {SCENES.map((s, i) => {
          const active = i === index;
          return (
            <button
              key={s.id}
              type="button"
              aria-pressed={active}
              onClick={() => choose(i)}
              className={`relative flex min-h-12 items-center justify-center gap-2 overflow-hidden border px-2 text-sm font-semibold transition-colors duration-300 ${
                active ? 'border-white bg-white text-ink' : 'border-line-dark text-steel-light hover:border-steel-light hover:text-white'
              }`}
            >
              <s.icon aria-hidden className="size-4 shrink-0" strokeWidth={2} />
              <span>{s.label}</span>
              {active && playing && (
                <span
                  key={`${index}-${auto}`}
                  aria-hidden
                  className="ts-progress absolute bottom-0 left-0 h-[3px] w-full origin-left bg-minio"
                  style={{ animationDuration: `${DURATION}ms` }}
                  onAnimationEnd={next}
                />
              )}
            </button>
          );
        })}
      </div>
      <p className="mt-3 min-h-[3em] text-[0.95rem] text-steel-light sm:min-h-0">
        <span className="font-semibold text-white">{scene.label}.</span> {scene.caption}
      </p>
    </div>
  );
}
