'use client';

import { useEffect, useRef } from 'react';
import { process } from '@/data/process';
import { ButtonLink } from '@/components/ui/ButtonLink';

/**
 * Proceso de trabajo. La línea se rellena al avanzar el scroll y cada paso se ilumina al llegar:
 * cuenta qué pasa desde la primera llamada hasta el montaje. GSAP se carga solo aquí y bajo demanda.
 */
export function Process({ compact = false }: { compact?: boolean }) {
  const list = useRef<HTMLOListElement>(null);
  const fill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (cancelled || !list.current || !fill.current) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        gsap.fromTo(
          fill.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: list.current, start: 'top 70%', end: 'bottom 65%', scrub: 0.6 },
          },
        );
        list.current!.querySelectorAll<HTMLElement>('[data-step]').forEach((step) => {
          step.classList.remove('is-active');
          ScrollTrigger.create({
            trigger: step,
            start: 'top 68%',
            onEnter: () => step.classList.add('is-active'),
            onLeaveBack: () => step.classList.remove('is-active'),
          });
        });
      }, list);
    })();
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <section className="on-dark grain relative isolate bg-ink py-20 text-white md:py-28" aria-labelledby="proceso-titulo">
      <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="proceso-titulo" className="display t-1">
            De la primera llamada al montaje
          </h2>
          <p className="lead mt-6 max-w-[44ch] text-steel-light">
            Sin sorpresas: sabes en cada momento qué toca, quién se encarga y qué necesitamos de ti.
          </p>
          {!compact && (
            <div className="mt-8">
              <ButtonLink href="/presupuesto">Solicitar presupuesto</ButtonLink>
            </div>
          )}
        </div>
        <ol ref={list} className="relative">
          <span aria-hidden className="absolute bottom-6 left-[1.1rem] top-6 w-px bg-line-dark" />
          <span ref={fill} aria-hidden className="absolute bottom-6 left-[1.1rem] top-6 w-px origin-top bg-minio-bright" />
          {process.map((p, i) => (
            <li key={p.title} data-step className="group is-active relative grid grid-cols-[2.25rem_1fr] gap-6 pb-10 last:pb-0">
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
    </section>
  );
}
