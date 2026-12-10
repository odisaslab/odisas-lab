import type { ServiceSlug } from '@/data/services';
import { RECREACION, servicioEscenas } from '@/data/escenas';
import { LoopVideo } from '@/components/media/LoopVideo';

/**
 * Recreación fotorrealista de cada servicio: foto fija y, al entrar en pantalla, el vídeo del
 * producto en movimiento. Siempre lleva la etiqueta «Recreación orientativa».
 */
export function ServiceDrawing({ slug, className = '', title }: { slug: ServiceSlug; className?: string; title?: string }) {
  const e = servicioEscenas[slug];
  return (
    <div className={`relative ${className}`}>
      <LoopVideo
        poster={e.poster}
        video={e.video}
        alt={title ?? e.alt}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="absolute inset-0 h-full w-full bg-graphite"
      />
      <span className="label pointer-events-none absolute left-3 top-3 bg-ink/75 px-2 py-1 text-[0.62rem] text-white backdrop-blur-sm">
        {RECREACION}
      </span>
    </div>
  );
}
