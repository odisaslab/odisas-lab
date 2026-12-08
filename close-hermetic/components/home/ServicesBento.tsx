import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { services, type ServiceSlug } from '@/data/services';
import { ServiceDrawing, hoverClass } from '@/components/drawings/ServiceDrawing';

/** Cada celda tiene su propio tratamiento: la jerarquía refleja la demanda de cada producto. */
const layout: Record<ServiceSlug, { cell: string; tone: string; drawing: string; muted: string }> = {
  'pergolas-bioclimaticas': {
    cell: 'lg:col-span-4 lg:row-span-2',
    tone: 'on-dark bg-graphite text-white',
    drawing: 'text-steel-light lg:mt-auto',
    muted: 'text-steel-light',
  },
  'techos-moviles': {
    cell: 'lg:col-span-2',
    tone: 'bg-paper text-ink',
    drawing: 'text-steel',
    muted: 'text-steel',
  },
  'cortinas-de-cristal': {
    cell: 'lg:col-span-2',
    tone: 'bg-white text-ink border border-line',
    drawing: 'text-steel',
    muted: 'text-steel',
  },
  'cerrajeria-metalica': {
    cell: 'lg:col-span-6',
    tone: 'on-dark bg-minio text-white',
    drawing: 'text-white/80 [--color-minio-bright:#f6f6f3]',
    muted: 'text-white',
  },
};

export function ServicesBento() {
  return (
    <section className="bg-white py-20 md:py-28" aria-labelledby="servicios-titulo">
      <div className="wrap">
        <h2 id="servicios-titulo" data-reveal className="display t-1 max-w-[16ch]">
          Qué podemos hacer en tu casa o tu local
        </h2>
        <p data-reveal className="lead mt-5 max-w-[56ch] text-steel">
          Cuatro especialidades que se combinan entre sí. Pasa por encima de cada dibujo para ver cómo funciona.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-6 lg:grid-rows-[auto_auto]">
          {services.map((s, i) => {
            const l = layout[s.slug];
            const wide = s.slug === 'cerrajeria-metalica';
            return (
              <Link
                key={s.slug}
                href={`/servicios/${s.slug}`}
                data-reveal
                style={{ ['--d' as string]: i }}
                className={`group relative flex flex-col p-6 transition-transform duration-500 hover:-translate-y-1 md:p-8 ${l.cell} ${l.tone} ${hoverClass[s.slug]} ${
                  wide ? 'lg:grid lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-10' : ''
                }`}
              >
                <div>
                  <h3 className="display t-3">{s.name}</h3>
                  <p className={`mt-2 max-w-[38ch] ${l.muted}`}>{s.promise}</p>
                  <span className="mt-5 inline-flex items-center gap-2 font-semibold">
                    Ver {s.short.toLowerCase()}
                    <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
                <div className={`mt-6 ${s.slug === 'pergolas-bioclimaticas' ? 'min-h-0 flex-1' : ''} ${wide ? 'lg:mt-0' : ''}`}>
                  <ServiceDrawing
                    slug={s.slug}
                    className={`w-full ${l.drawing} ${s.slug === 'pergolas-bioclimaticas' ? 'h-full max-h-[30rem]' : 'max-h-56'}`}
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
