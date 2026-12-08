'use client';

import { useEffect, useRef } from 'react';
import { process } from '@/data/process';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { ProcessScene } from '@/components/drawings/ProcessScene';

/**
 * Proceso de trabajo. Al avanzar el scroll, la línea se rellena, cada paso se ilumina y la
 * ilustración de la terraza cambia al paso activo: de la foto que nos mandas a la pérgola montada.
 * En móvil la ilustración se queda fija arriba mientras pasan los pasos.
 * GSAP se carga solo aquí y bajo demanda.
 */
export function Process({ compact = false }: { compact?: boolean }) {
  const list = useRef<HTMLOListElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (cancelled || !list.current || !fill.current) return;
      gsap.registerPlugin(ScrollTrigger);
      const steps = Array.from(list.current.querySelectorAll<HTMLElement>('[data-step]'));
      const sync = () => {
        const active = steps.filter((s) => s.classList.contains('is-active')).length;
        if (scene.current) scene.current.dataset.step = String(Math.max(1, active));
      };
      ctx = gsap.context(() => {
        gsap.fromTo(
          fill.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: list.current, start: 'top 62%', end: 'bottom 60%', scrub: 0.6 },
          },
        );
        steps.forEach((step) => {
          step.classList.remove('is-active');
          ScrollTrigger.create({
            trigger: step,
            start: 'top 62%',
            onEnter: () => {
              step.classList.add('is-active');
              sync();
            },
            onLeaveBack: () => {
              step.classList.remove('is-active');
              sync();
            },
          });
        });
        sync();
      }, list);
    })();
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <section className="on-dark grain relative isolate bg-ink py-20 text-white md:py-28" aria-labelledby="proceso-titulo">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <h2 id="proceso-titulo" className="display t-1 max-w-[14ch]">
            De la primera llamada al montaje
          </h2>
          <p className="lead max-w-[44ch] text-steel-light">
            Sin sorpresas: sabes en cada momento qué toca, quién se encarga y qué necesitamos de ti.
          </p>
        </div>

        <div className="mt-12 flex flex-col gap-10 md:mt-16 lg:grid lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          {/* Ilustración: fija arriba en móvil, a la derecha en escritorio */}
          <div className="sticky top-[4.5rem] z-10 -mx-5 sm:mx-0 lg:order-2 lg:top-28 lg:self-start">
            <div ref={scene} data-step="6" className="ps-scene overflow-hidden border-y border-line-dark bg-graphite sm:border">
              <ProcessScene className="block aspect-[16/10] h-auto w-full sm:aspect-[16/11]" />
            </div>
          </div>

          <ol ref={list} className="relative lg:order-1">
            <span aria-hidden className="absolute bottom-6 left-[1.1rem] top-6 w-px bg-line-dark" />
            <span ref={fill} aria-hidden className="absolute bottom-6 left-[1.1rem] top-6 w-px origin-top bg-minio-bright" />
            {process.map((p, i) => (
              <li key={p.title} data-step className="group is-active relative grid grid-cols-[2.25rem_1fr] gap-6 pb-12 last:pb-0 lg:pb-16">
                <span className="relative z-10 grid size-[2.25rem] place-items-center border border-line-dark bg-ink font-mono text-sm text-steel-light transition-colors duration-500 group-[.is-active]:border-minio-bright group-[.is-active]:bg-minio group-[.is-active]:text-white">
                  {i + 1}
                </span>
                <div className="pt-1">
                  <h3 className="display t-3">{p.title}</h3>
                  <p className="mt-2 max-w-[52ch] text-steel-light">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {!compact && (
          <div className="mt-12">
            <ButtonLink href="/presupuesto">Solicitar presupuesto</ButtonLink>
          </div>
        )}
      </div>
    </section>
  );
}
