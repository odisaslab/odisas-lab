'use client';

import { useEffect, useRef } from 'react';
import { PergolaSvg } from './PergolaSvg';

/**
 * Pérgola del hero. Explica el producto en un segundo: las lamas se orientan
 * al mover el cursor por el hero o con el control deslizante (teclado y táctil).
 * Se actualiza una variable CSS directamente, sin re-renderizar React.
 */
export function PergolaInteractive({ className = '' }: { className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const label = el.querySelector<SVGTSpanElement>('.pergola-angle');
    const set = (deg: number) => {
      const a = Math.round(Math.max(0, Math.min(90, deg)));
      el.style.setProperty('--a', String(a));
      if (label) label.textContent = String(a);
      if (range.current) {
        if (range.current.value !== String(a)) range.current.value = String(a);
        range.current.setAttribute('aria-valuetext', `${a} grados`);
      }
    };

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    // Apertura inicial: de cerrada a abierta, para mostrar el movimiento
    set(0);
    const t = window.setTimeout(() => set(62), reduce ? 0 : 500);

    const hero = el.closest('[data-pergola-scope]') as HTMLElement | null;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      if (!hero) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = hero.getBoundingClientRect();
        set(((e.clientX - r.left) / r.width) * 90);
      });
    };
    if (finePointer && !reduce && hero) hero.addEventListener('pointermove', onMove);

    const onInput = () => range.current && set(Number(range.current.value));
    range.current?.addEventListener('input', onInput);

    return () => {
      window.clearTimeout(t);
      cancelAnimationFrame(frame);
      hero?.removeEventListener('pointermove', onMove);
      range.current?.removeEventListener('input', onInput);
    };
  }, []);

  return (
    <div ref={root} className={className}>
      <PergolaSvg className="w-full text-steel-light" title="Dibujo técnico de una pérgola bioclimática adosada a la fachada, con lamas orientables y motor" />
      <label className="mt-2 flex items-center gap-4">
        <span className="label shrink-0 text-steel-light">Orienta las lamas</span>
        <input ref={range} type="range" min={0} max={90} defaultValue={55} className="slider" />
      </label>
    </div>
  );
}
