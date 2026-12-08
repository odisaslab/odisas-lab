import type { Metadata } from 'next';
import { Clock, MapPin } from 'lucide-react';
import { contact, fullAddress, hours, serviceAreas } from '@/data/site';
import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { GateScene } from '@/components/drawings/ServiceScenes';
import { Process } from '@/components/home/Process';
import { FinalCta } from '@/components/sections/FinalCta';

export const metadata: Metadata = pageMetadata({
  title: 'Nosotros: cerrajería y cerramientos con taller en Humanes de Madrid',
  description:
    'Grupo Close Hermetic: empresa de cerrajería metálica y cerramientos de aluminio con oficina y taller en Humanes de Madrid. Quiénes somos y cómo trabajamos.',
  path: '/nosotros',
});

const values = [
  {
    title: 'Medimos antes de prometer',
    body: 'Un cerramiento bien hecho empieza por unas medidas bien tomadas. Por eso confirmamos cada presupuesto sobre el terreno.',
  },
  {
    title: 'Hablamos claro',
    body: 'Te explicamos las opciones, lo que incluye cada una y lo que no, sin tecnicismos innecesarios.',
  },
  {
    title: 'Cuidamos el remate',
    body: 'Uniones, anclajes, ajustes y limpieza final. Son los detalles que hacen que un trabajo dure y se vea bien.',
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="on-dark blueprint bg-ink text-white">
        <div className="wrap grid gap-12 py-14 md:py-20 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div className="hero-in">
            <Breadcrumbs dark items={[{ name: 'Nosotros', path: '/nosotros' }]} />
            <h1 className="display t-1 mt-6">Un taller de Humanes de Madrid que trabaja el aluminio y el hierro.</h1>
            <p className="lead mt-6 max-w-[50ch] text-steel-light">
              Somos Grupo Close Hermetic: una empresa especializada en cerrajería metálica y cerramientos de aluminio. Acondicionamos espacios abiertos para que se puedan usar todo el año y fabricamos a medida lo que tu casa o tu local necesitan.
            </p>
          </div>
          <div data-play className="overflow-hidden border border-line-dark">
            <GateScene className="h-auto w-full" title="Ilustración de una cancela de forja a medida" />
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 data-reveal className="display t-2">Qué hacemos</h2>
            <p data-reveal className="mt-5 text-steel">
              Pérgolas bioclimáticas, techos móviles y cortinas de cristal para terrazas, patios, porches y áticos. Y, como cerrajeros, puertas, rejas, barandillas, vallados, estructuras y piezas de forja a medida.
            </p>
            <p data-reveal className="mt-4 text-steel">
              Trabajamos para viviendas y locales en {serviceAreas.join(' y ')}. Tener los dos oficios en la misma empresa nos permite resolver un espacio completo con un solo interlocutor.
            </p>
          </div>
          <div>
            <h2 data-reveal className="display t-2">Cómo lo hacemos</h2>
            <ul className="mt-6 grid gap-6">
              {values.map((v, i) => (
                <li key={v.title} data-reveal style={{ ['--d' as string]: i }} className="border-l-2 border-minio pl-5">
                  <h3 className="font-semibold [font-stretch:108%]">{v.title}</h3>
                  <p className="mt-1 text-steel">{v.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Visita: dirección y horarios reales */}
      <section className="bg-paper py-20 md:py-24" aria-labelledby="visitanos">
        <div className="wrap grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <h2 id="visitanos" data-reveal className="display t-2">Ven a vernos</h2>
            <p data-reveal className="mt-4 max-w-[40ch] text-steel">
              Puedes pasar por la oficina para contarnos tu proyecto en persona. Te recomendamos llamar antes para que te atienda quien va a llevar tu trabajo.
            </p>
            <a data-reveal href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-start gap-3 font-semibold">
              <MapPin aria-hidden className="mt-1 size-5 shrink-0 text-minio" />
              <span className="link-underline">{fullAddress}</span>
            </a>
          </div>
          {[
            { title: 'Oficina', rows: hours.office },
            { title: 'Taller', rows: hours.workshop },
          ].map((b) => (
            <div key={b.title} data-reveal className="border-t-2 border-ink pt-5">
              <h3 className="flex items-center gap-2 font-semibold">
                <Clock aria-hidden className="size-4 text-minio" /> {b.title}
              </h3>
              <dl className="mt-3 space-y-2">
                {b.rows.map((r) => (
                  <div key={r.days} className="flex justify-between gap-4">
                    <dt className="text-steel">{r.days}</dt>
                    <dd className="font-semibold tabular-nums">{r.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>

      <Process compact />

      <section className="bg-white py-16">
        <div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="display t-3 max-w-[30ch]">¿Quieres ver trabajos parecidos al tuyo antes de decidir?</p>
          <ButtonLink href="/proyectos" variant="dark">Conocer nuestros trabajos</ButtonLink>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
