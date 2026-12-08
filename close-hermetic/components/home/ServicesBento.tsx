import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { services, type ServiceSlug } from '@/data/services';
import { ServiceDrawing, hoverClass } from '@/components/drawings/ServiceDrawing';

/**
 * Servicios como fichas que se apilan al hacer scroll (en tablet y escritorio).
 * Cada ficha tiene su color y su dibujo, que se anima al entrar en pantalla o al pasar el cursor.
 * En móvil se muestran una tras otra, sin apilado, para no tapar contenido.
 */
const tone: Record<ServiceSlug, { card: string; panel: string; drawing: string; muted: string; chip: string; dark: boolean }> = {
  'pergolas-bioclimaticas': {
    card: 'bg-graphite text-white',
    panel: 'bg-ink blueprint',
    drawing: 'text-steel-light',
    muted: 'text-steel-light',
    chip: 'border-line-dark text-white',
    dark: true,
  },
  'techos-moviles': {
    card: 'bg-paper text-ink',
    panel: 'mat-aluminio',
    drawing: 'text-ink',
    muted: 'text-steel',
    chip: 'border-[#b9bdb9] text-ink',
    dark: false,
  },
  'cortinas-de-cristal': {
    card: 'bg-[#dfe6ea] text-ink',
    panel: 'bg-[linear-gradient(160deg,#f4f8fa,#c9d8e1)]',
    drawing: 'text-ink',
    muted: 'text-[#4c5459]',
    chip: 'border-[#a9b6bd] text-ink',
    dark: false,
  },
  'cerrajeria-metalica': {
    card: 'bg-minio text-white',
    panel: 'mat-hierro',
    drawing: 'text-white/85 [--color-minio-bright:#f47a70] [--draw-bg:#1d2125]',
    muted: 'text-white',
    chip: 'border-white/50 text-white',
    dark: true,
  },
};

export function ServicesBento() {
  return (
    <section className="bg-white py-20 md:py-28" aria-labelledby="servicios-titulo">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end">
          <h2 id="servicios-titulo" data-reveal className="display t-1 max-w-[15ch]">
            Qué podemos hacer en tu casa o tu local
          </h2>
          <p data-reveal className="lead max-w-[44ch] text-steel md:justify-self-end">
            Cuatro especialidades que se combinan entre sí, con un mismo equipo y un único presupuesto.
          </p>
        </div>

        <ol className="mt-12 md:mt-16">
          {services.map((s, i) => {
            const t = tone[s.slug];
            return (
              <li
                key={s.slug}
                className="mb-5 md:sticky md:mb-8"
                style={{ top: `calc(5.5rem + ${i * 1.25}rem)` }}
              >
                <article
                  className={`${t.card} ${t.dark ? 'on-dark' : ''} grid overflow-hidden shadow-[0_-12px_40px_-20px_rgb(26_29_32/0.45)] md:min-h-[min(34rem,72vh)] md:grid-cols-[1fr_1.05fr]`}
                >
                  <div className="flex flex-col p-6 sm:p-8 lg:p-12">
                    <p className={`label flex items-center gap-3 ${t.muted}`}>
                      <span className="font-mono text-base">{String(i + 1).padStart(2, '0')}</span>
                      <span aria-hidden className="h-px w-10 bg-current opacity-50" />
                      {s.slug === 'cerrajeria-metalica' ? 'Cerrajería' : 'Cerramientos'}
                    </p>
                    <h3 className="display t-2 mt-5">{s.name}</h3>
                    <p className="lead mt-4 max-w-[30ch]">{s.promise}</p>
                    <ul className="mt-6 flex flex-wrap gap-2" aria-label={s.applicationsTitle}>
                      {s.applications.slice(0, 4).map((a) => (
                        <li key={a} className={`border px-3 py-1.5 text-sm ${t.chip}`}>{a}</li>
                      ))}
                    </ul>
                    <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-8">
                      <Link
                        href={`/servicios/${s.slug}`}
                        className={`btn ${t.dark ? (s.slug === 'cerrajeria-metalica' ? 'bg-white text-minio-dark hover:bg-paper' : 'btn-primary') : 'btn-dark'}`}
                      >
                        <span>Ver {s.short.toLowerCase()}</span>
                        <ArrowRight aria-hidden className="btn-arrow size-[1.1em]" />
                      </Link>
                      <Link
                        href={`/presupuesto?servicio=${s.slug}`}
                        className="link-underline inline-flex items-center gap-1.5 font-semibold"
                      >
                        Pedir presupuesto <ArrowUpRight aria-hidden className="size-4" />
                      </Link>
                    </div>
                  </div>
                  <div
                    data-play
                    className={`${t.panel} ${hoverClass[s.slug]} sheen relative grid min-h-64 place-items-center p-6 sm:p-10`}
                  >
                    <ServiceDrawing slug={s.slug} className={`w-full max-w-[34rem] ${t.drawing}`} />
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
