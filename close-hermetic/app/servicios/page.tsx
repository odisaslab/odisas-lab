import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { services } from '@/data/services';
import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ServiceDrawing } from '@/components/drawings/ServiceDrawing';
import { FinalCta } from '@/components/sections/FinalCta';

export const metadata: Metadata = pageMetadata({
  title: 'Servicios: pérgolas, techos móviles, cortinas de cristal y cerrajería',
  description:
    'Pérgolas bioclimáticas, techos móviles, cortinas de cristal y cerrajería metálica a medida en Humanes de Madrid y Madrid. Elige tu solución y pide presupuesto.',
  path: '/servicios',
});

export default function ServicesPage() {
  return (
    <>
      <section className="on-dark blueprint bg-ink text-white">
        <div className="wrap py-14 md:py-20">
          <Breadcrumbs dark items={[{ name: 'Servicios', path: '/servicios' }]} />
          <h1 className="display t-1 mt-6 max-w-[18ch]">Soluciones a medida para cerrar, cubrir y proteger</h1>
          <p className="lead mt-6 max-w-[52ch] text-steel-light">
            Cerramientos de aluminio para usar el exterior todo el año y cerrajería metálica para accesos, seguridad y estructuras.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <ul className="wrap grid gap-16 md:gap-24">
          {services.map((s, i) => (
            <li key={s.slug} data-reveal>
              <Link
                href={`/servicios/${s.slug}`}
                data-play
                className="group grid items-center gap-8 md:grid-cols-2 md:gap-16"
              >
                <div className={`overflow-hidden transition-transform duration-500 group-hover:-translate-y-1 ${i % 2 ? 'md:order-2' : ''}`}>
                  <ServiceDrawing slug={s.slug} className="aspect-[3/2] w-full" />
                </div>
                <div>
                  <h2 className="display t-2">{s.name}</h2>
                  <p className="lead mt-4 text-steel">{s.lead}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold text-minio">
                    Ver {s.short.toLowerCase()}
                    <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <FinalCta />
    </>
  );
}
