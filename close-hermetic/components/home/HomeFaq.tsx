import { Accordion } from '@/components/ui/Accordion';
import { JsonLd } from '@/components/ui/JsonLd';
import { homeFaqs } from '@/data/faq';
import { contact, telLink } from '@/data/site';
import { faqSchema } from '@/lib/seo';

export function HomeFaq() {
  return (
    <section id="dudas" className="bg-white py-20 md:py-28" aria-labelledby="faq-titulo">
      <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <h2 id="faq-titulo" data-reveal className="display t-1">Antes de pedir presupuesto</h2>
          <p data-reveal className="lead mt-5 max-w-[40ch] text-steel">
            Las dudas que más nos plantean. Si la tuya no está, llámanos al{' '}
            <a href={telLink()} className="font-semibold text-ink underline">{contact.phones[0].display}</a>.
          </p>
        </div>
        <div data-reveal>
          <Accordion items={homeFaqs} />
        </div>
      </div>
      <JsonLd data={faqSchema(homeFaqs)} />
    </section>
  );
}
