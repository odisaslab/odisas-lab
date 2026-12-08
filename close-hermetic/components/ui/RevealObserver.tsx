'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * - [data-reveal]: entrada suave cuando el bloque llega a pantalla. Lo que ya quedó por encima
 *   (salto a un ancla, recarga a media página) se muestra sin esperar.
 * - [data-play]: dibujos que en escritorio se animan al pasar el cursor. En móvil no hay cursor,
 *   así que se animan solos al entrar en pantalla y vuelven a su estado al salir.
 * Sin JavaScript o con "reducir movimiento", el contenido ya está visible (ver globals.css).
 */
export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    const reveal = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)'));
    const play = Array.from(document.querySelectorAll<HTMLElement>('[data-play]'));
    if (!('IntersectionObserver' in window)) {
      reveal.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting || e.boundingClientRect.bottom < 0) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
    );
    reveal.forEach((el) => io.observe(el));

    const timers = new Map<Element, number>();
    const playIo = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          window.clearTimeout(timers.get(e.target));
          if (e.isIntersecting) {
            timers.set(e.target, window.setTimeout(() => e.target.classList.add('is-play'), 450));
          } else {
            e.target.classList.remove('is-play');
          }
        }
      },
      { threshold: 0.55 },
    );
    play.forEach((el) => playIo.observe(el));

    return () => {
      io.disconnect();
      playIo.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [pathname]);
  return null;
}
