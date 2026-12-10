'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

/**
 * Foto + vídeo en bucle. La foto se ve siempre (carga rápida y sirve de respaldo);
 * el vídeo solo se descarga cuando el bloque entra en pantalla, y no se descarga nunca con
 * «reducir movimiento» o con el ahorro de datos activado. Fuera de pantalla se pausa.
 */
export function LoopVideo({
  poster,
  video,
  alt,
  sizes,
  className = '',
  priority = false,
  active = true,
  loop = true,
  onEnded,
}: {
  poster: string;
  video?: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  /** Permite a un componente padre decidir qué vídeo reproduce (p. ej. el hero). */
  active?: boolean;
  loop?: boolean;
  onEnded?: () => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [allowed, setAllowed] = useState(false);
  const [inView, setInView] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    setAllowed(Boolean(video) && !reduced && !saveData);
    const el = box.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: '200px 0px', threshold: 0.01 });
    io.observe(el);
    return () => io.disconnect();
  }, [video]);

  const shouldLoad = allowed && (inView || ready);
  const shouldPlay = allowed && inView && active;

  useEffect(() => {
    const v = vid.current;
    if (!v || !shouldLoad) return;
    if (shouldPlay) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [shouldLoad, shouldPlay]);

  return (
    <div ref={box} className={`relative overflow-hidden ${className}`}>
      <Image src={poster} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      {shouldLoad && (
        <video
          ref={vid}
          src={video}
          muted
          playsInline
          loop={loop}
          preload="auto"
          aria-hidden
          tabIndex={-1}
          onPlaying={() => setReady(true)}
          onEnded={onEnded}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${ready && active ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  );
}
