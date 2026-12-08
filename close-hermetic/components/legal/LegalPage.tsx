import type { ReactNode } from 'react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';

/** Plantilla común de las páginas legales: lectura cómoda, índice claro y fecha de revisión. */
export function LegalPage({ title, path, updated, children }: { title: string; path: string; updated: string; children: ReactNode }) {
  return (
    <>
      <section className="border-b border-line bg-paper">
        <div className="wrap py-10 md:py-14">
          <Breadcrumbs items={[{ name: title, path }]} />
          <h1 className="display t-1 mt-5">{title}</h1>
          <p className="label mt-4 text-steel">Última revisión: {updated}</p>
        </div>
      </section>
      <section className="bg-white py-12 md:py-16">
        <div className="wrap">
          <div className="legal max-w-[72ch]">{children}</div>
        </div>
      </section>
    </>
  );
}

/** Dato que el cliente debe completar. Se ve a propósito para que no se publique sin revisar. */
export function Pending({ children }: { children: ReactNode }) {
  return <mark className="bg-[#fbe2df] px-1 text-ink">[PENDIENTE: {children}]</mark>;
}
