import { testimonials } from '@/data/testimonials';

/** Solo se muestra con testimonios reales en data/testimonials.ts. */
export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section className="bg-paper py-20 md:py-28" aria-labelledby="opiniones-titulo">
      <div className="wrap">
        <h2 id="opiniones-titulo" data-reveal className="display t-1">Lo que dicen nuestros clientes</h2>
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <li key={t.name + i} data-reveal style={{ ['--d' as string]: i }} className="border-t-2 border-minio bg-white p-8">
              <blockquote className="text-xl leading-snug [font-stretch:105%]">“{t.quote}”</blockquote>
              <p className="mt-6 font-semibold">{t.name}</p>
              <p className="text-sm text-steel">{t.context} · {t.source}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
