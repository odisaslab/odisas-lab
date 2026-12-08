import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { QuoteWizard } from '@/components/forms/QuoteWizard';

export const metadata: Metadata = pageMetadata({
  title: 'Preparar mi presupuesto',
  description:
    'Cuéntanos tu proyecto en 6 pasos cortos: pérgola bioclimática, techo móvil, cortinas de cristal o cerrajería. Añade fotos y te respondemos con una valoración personalizada.',
  path: '/presupuesto',
});

export default function QuotePage() {
  return (
    <>
      <section className="border-b border-line bg-paper">
        <div className="wrap py-10 md:py-14">
          <Breadcrumbs items={[{ name: 'Preparar mi presupuesto', path: '/presupuesto' }]} />
          <h1 className="display t-1 mt-5 max-w-[18ch]">Preparar mi presupuesto</h1>
          <p className="lead mt-4 max-w-[56ch] text-steel">
            Seis pasos cortos para que podamos darte una valoración personalizada. Sin compromiso y sin precios de catálogo: cada proyecto se calcula a medida.
          </p>
        </div>
      </section>
      <section className="bg-white py-12 md:py-16">
        <div className="wrap">
          <QuoteWizard />
        </div>
      </section>
    </>
  );
}
