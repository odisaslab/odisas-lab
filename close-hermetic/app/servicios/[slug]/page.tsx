import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Check } from 'lucide-react';
import { getService, services, type ServiceSlug } from '@/data/services';
import { projects } from '@/data/projects';
import { pageMetadata, faqSchema, serviceSchema } from '@/lib/seo';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { Accordion } from '@/components/ui/Accordion';
import { JsonLd } from '@/components/ui/JsonLd';
import { PergolaInteractive } from '@/components/drawings/PergolaInteractive';
import { RoofConfigurator } from '@/components/drawings/RoofConfigurator';
import { ServiceDrawing, hoverClass } from '@/components/drawings/ServiceDrawing';
import { ProjectCard } from '@/components/sections/ProjectCard';
import { EmptyWork } from '@/components/sections/EmptyWork';
import { Process } from '@/components/home/Process';
import { FinalCta } from '@/components/sections/FinalCta';

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMetadata({ title: s.seoTitle, description: s.metaDescription, path: `/servicios/${s.slug}` });
}

function HeroVisual({ slug, name }: { slug: ServiceSlug; name: string }) {
  if (slug === 'pergolas-bioclimaticas') return <PergolaInteractive className="w-full" />;
  if (slug === 'techos-moviles') return <RoofConfigurator />;
  return (
    <div data-play className={`${hoverClass[slug]} cursor-default`} role="img" aria-label={`Dibujo técnico: ${name}`}>
      <ServiceDrawing slug={slug} className="w-full text-steel-light" />
      {slug === 'cortinas-de-cristal' && <p className="label mt-3 text-steel-light">Pasa el cursor para recoger los paneles</p>}
    </div>
  );
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const related = projects.filter((p) => p.category === s.slug);
  const others = services.filter((o) => o.slug !== s.slug);

  return (
    <>
      <section data-pergola-scope className="on-dark blueprint bg-ink text-white">
        <div className="wrap grid gap-12 py-12 md:py-16 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16 lg:py-20">
          <div className="hero-in">
            <Breadcrumbs dark items={[{ name: 'Servicios', path: '/servicios' }, { name: s.name, path: `/servicios/${s.slug}` }]} />
            <h1 className="display t-1 mt-6">{s.h1}</h1>
            <p className="lead mt-6 max-w-[40rem] text-steel-light">{s.lead}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={`/presupuesto?servicio=${s.slug}`}>Solicitar presupuesto</ButtonLink>
              <ButtonLink href="#dudas" variant="outline" arrow={false}>Resolver mis dudas</ButtonLink>
            </div>
          </div>
          <HeroVisual slug={s.slug} name={s.name} />
        </div>
      </section>

      {/* Problema que resuelve */}
      <section className="bg-white py-20 md:py-28">
        <div className="wrap max-w-[60rem]">
          <h2 data-reveal className="display t-1">{s.problem.title}</h2>
          <p data-reveal className="lead mt-7 text-steel">{s.problem.body}</p>
        </div>
      </section>

      {/* Beneficios */}
      <section className="bg-paper py-20 md:py-28" aria-labelledby="beneficios">
        <div className="wrap">
          <h2 id="beneficios" data-reveal className="display t-2 max-w-[20ch]">Qué ganas con {s.name.toLowerCase()}</h2>
          <ul className="mt-12 grid gap-px bg-line md:grid-cols-2">
            {s.benefits.map((b, i) => (
              <li key={b.title} data-reveal style={{ ['--d' as string]: i }} className="flex gap-5 bg-paper p-7 md:p-9">
                <Check aria-hidden className="mt-1 size-6 shrink-0 text-minio" strokeWidth={2.25} />
                <div>
                  <h3 className="display t-3">{b.title}</h3>
                  <p className="mt-3 text-steel">{b.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Trabajos reales de esta categoría */}
      <section className="bg-white py-20 md:py-28" aria-labelledby="trabajos">
        <div className="wrap">
          <h2 id="trabajos" data-reveal className="display t-2">Trabajos de {s.name.toLowerCase()}</h2>
          <div className="mt-10">
            {related.length ? (
              <div className="grid gap-x-6 gap-y-12 md:grid-cols-2">
                {related.slice(0, 4).map((p) => (
                  <ProjectCard key={p.slug} project={p} sizes="(min-width: 768px) 50vw, 100vw" />
                ))}
              </div>
            ) : (
              <EmptyWork />
            )}
          </div>
        </div>
      </section>

      {/* Aplicaciones */}
      <section className="on-dark bg-graphite py-20 text-white md:py-24" aria-labelledby="aplicaciones">
        <div className="wrap">
          <h2 id="aplicaciones" className="label text-minio-bright">{s.applicationsTitle}</h2>
          <ul className="mt-8 flex flex-wrap gap-x-10 gap-y-5">
            {s.applications.map((a, i) => (
              <li key={a} data-reveal style={{ ['--d' as string]: i }} className="display t-3 flex items-center gap-4">
                <span aria-hidden className="size-2 bg-minio-bright" />
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Process compact />

      {/* Preguntas frecuentes del servicio */}
      <section id="dudas" className="bg-white py-20 md:py-28" aria-labelledby="faq-servicio">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 id="faq-servicio" data-reveal className="display t-2">Dudas sobre {s.name.toLowerCase()}</h2>
            <p data-reveal className="mt-5 max-w-[40ch] text-steel">
              Si quieres que lo veamos con tu caso concreto, prepara tu presupuesto y adjunta unas fotos.
            </p>
            <div data-reveal className="mt-7">
              <ButtonLink href={`/presupuesto?servicio=${s.slug}`} variant="dark">Preparar mi presupuesto</ButtonLink>
            </div>
          </div>
          <div data-reveal>
            <Accordion items={s.faqs} />
          </div>
        </div>
      </section>

      {/* Otros servicios: enlazado interno */}
      <section className="border-t border-line bg-paper py-16" aria-labelledby="otros">
        <div className="wrap">
          <h2 id="otros" className="font-semibold">También hacemos</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/servicios/${o.slug}`} className="group flex items-center justify-between gap-4 border border-line bg-white p-5 transition-colors hover:border-ink">
                  <span>
                    <span className="block font-semibold [font-stretch:108%]">{o.name}</span>
                    <span className="mt-1 block text-sm text-steel">{o.promise}</span>
                  </span>
                  <ArrowRight aria-hidden className="size-5 shrink-0 text-minio transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta title={s.ctaTitle} service={s.slug} />
      <JsonLd data={[serviceSchema(s), faqSchema(s.faqs)]} />
    </>
  );
}
