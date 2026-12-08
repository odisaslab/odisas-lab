import Link from 'next/link';
import type { Metadata } from 'next';
import { services } from '@/data/services';
import { contact, telLink } from '@/data/site';

export const metadata: Metadata = {
  title: 'Página no encontrada',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="on-dark blueprint bg-ink text-white">
      <div className="wrap grid gap-12 py-20 md:py-28 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <div>
          <p className="label text-minio-bright">Error 404 · medida fuera de plano</p>
          <h1 className="display t-1 mt-5 max-w-[16ch]">Esta página no existe o ha cambiado de sitio.</h1>
          <p className="lead mt-5 max-w-[48ch] text-steel-light">
            Hemos renovado la web y algunas direcciones son nuevas. Desde aquí puedes seguir a lo que buscabas.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/" className="btn btn-primary">Ir al inicio</Link>
            <Link href="/presupuesto" className="btn btn-outline">Solicitar presupuesto</Link>
          </div>
        </div>
        <nav aria-label="Servicios">
          <p className="label text-steel-light">Servicios</p>
          <ul className="mt-4 divide-y divide-line-dark border-y border-line-dark">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/servicios/${s.slug}`} className="flex items-center justify-between py-4 font-semibold hover:text-minio-bright">
                  {s.name} <span aria-hidden>→</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-steel-light">
            ¿Prefieres hablar? <a href={telLink()} className="font-semibold text-white underline">{contact.phones[0].display}</a>
          </p>
        </nav>
      </div>
    </section>
  );
}
