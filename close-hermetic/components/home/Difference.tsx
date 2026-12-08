import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { services } from '@/data/services';
import { AluminiumProfile, ForgedScroll } from '@/components/drawings/MaterialArt';

const points = [
  {
    title: 'Taller propio en Humanes de Madrid',
    body: 'Oficina y taller con dirección física, abiertos de lunes a viernes. Puedes venir a vernos y hablar con quien va a hacer tu trabajo.',
  },
  {
    title: 'Una sola empresa para todo el espacio',
    body: 'Si tu terraza necesita estructura, cerramiento, barandilla o puerta, lo coordinamos nosotros. Un interlocutor y un presupuesto.',
  },
  {
    title: 'Te explicamos antes de presupuestar',
    body: 'Manual o motorizado, grado de apertura, combinaciones y acabados: eliges sabiendo qué compras y por qué.',
  },
  {
    title: 'Cerca después de instalar',
    body: 'Mismos teléfonos y misma dirección. Si necesitas un ajuste, sabes dónde encontrarnos.',
  },
];

const aluminio = services.filter((s) => s.slug !== 'cerrajeria-metalica');
const hierro = services.find((s) => s.slug === 'cerrajeria-metalica')!;

export function Difference() {
  return (
    <section className="bg-white py-20 md:py-28" aria-labelledby="diferencia-titulo">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <h2 id="diferencia-titulo" data-reveal className="display t-1 max-w-[14ch]">
            Aluminio y hierro, bajo el mismo techo.
          </h2>
          <p data-reveal className="lead max-w-[46ch] text-steel">
            Somos cerrajería metálica y cerramientos de aluminio. Esa combinación resuelve una terraza, un patio o un acceso completo sin que tengas que coordinar a varios gremios.
          </p>
        </div>

        {/* Dos materiales, dos oficios */}
        <div className="relative mt-12 grid gap-4 md:mt-16 md:grid-cols-2">
          <div data-reveal data-play className="mat-aluminio sheen relative flex min-h-[24rem] flex-col overflow-hidden p-7 text-ink md:min-h-[30rem] md:p-10">
            <p className="label text-[#3d4347]">Cerramientos</p>
            <AluminiumProfile className="al-float pointer-events-none absolute right-[3%] top-[5%] w-[46%] max-w-[19rem] drop-shadow-[0_20px_25px_rgb(26_29_32/0.25)]" />
            <p aria-hidden className="display relative mt-auto text-[clamp(3.2rem,2rem+5vw,6.5rem)] leading-[0.9] tracking-[-0.04em] text-ink/90 [text-shadow:0_1px_0_rgb(255_255_255/0.7)]">
              Alumi&shy;nio
            </p>
            <ul className="relative mt-6 grid gap-1 border-t border-ink/20 pt-5">
              {aluminio.map((s) => (
                <li key={s.slug}>
                  <Link href={`/servicios/${s.slug}`} className="group flex items-center justify-between gap-4 py-1.5 font-semibold">
                    {s.name}
                    <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal style={{ ['--d' as string]: 1 }} className="mat-hierro on-dark relative flex min-h-[24rem] flex-col overflow-hidden p-7 text-white md:min-h-[30rem] md:p-10">
            <p className="label text-steel-light">Cerrajería</p>
            <ForgedScroll className="pointer-events-none absolute right-[2%] top-[3%] w-[46%] max-w-[19rem]" />
            <p aria-hidden className="display relative mt-auto text-[clamp(3.2rem,2rem+5vw,6.5rem)] leading-[0.9] tracking-[-0.04em]">
              Hierro
            </p>
            <ul className="relative mt-6 grid gap-1 border-t border-white/20 pt-5">
              {hierro.applications.slice(0, 3).map((a) => (
                <li key={a}>
                  <Link href={`/servicios/${hierro.slug}`} className="group flex items-center justify-between gap-4 py-1.5 font-semibold">
                    {a}
                    <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <span
            aria-hidden
            className="display absolute left-1/2 top-1/2 hidden size-16 -translate-x-1/2 -translate-y-1/2 place-items-center bg-minio text-4xl text-white shadow-[0_10px_30px_-10px_rgb(199_42_34/0.8)] md:grid"
          >
            +
          </span>
        </div>

        <ol className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((p, i) => (
            <li key={p.title} data-reveal style={{ ['--d' as string]: i }} className="border-t-2 border-ink pt-5">
              <span className="font-mono text-sm text-minio">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 text-lg font-bold leading-snug [font-stretch:110%]">{p.title}</h3>
              <p className="mt-2 text-[0.97rem] text-steel">{p.body}</p>
            </li>
          ))}
        </ol>
        <Link data-reveal href="/nosotros" className="link-underline mt-10 inline-block font-semibold text-minio">
          Conoce cómo trabajamos
        </Link>
      </div>
    </section>
  );
}
