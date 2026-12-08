import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getProject, projects } from '@/data/projects';
import { getService } from '@/data/services';
import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { FinalCta } from '@/components/sections/FinalCta';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    ...pageMetadata({ title: `${p.title} en ${p.location}`, description: p.summary, path: `/proyectos/${p.slug}` }),
    openGraph: { images: [{ url: p.cover.src, width: p.cover.width, height: p.cover.height, alt: p.cover.alt }] },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const service = getService(p.category);

  return (
    <>
      <section className="bg-white">
        <div className="wrap py-12 md:py-16">
          <Breadcrumbs items={[{ name: 'Proyectos', path: '/proyectos' }, { name: p.title, path: `/proyectos/${p.slug}` }]} />
          <div className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <h1 className="display t-1">{p.title}</h1>
            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div><dt className="label text-steel">Servicio</dt><dd className="mt-1 font-semibold">{service?.name}</dd></div>
              <div><dt className="label text-steel">Localidad</dt><dd className="mt-1 font-semibold">{p.location}</dd></div>
              {p.year && <div><dt className="label text-steel">Año</dt><dd className="mt-1 font-semibold">{p.year}</dd></div>}
            </dl>
          </div>
          <div className="relative mt-10 aspect-[16/9] overflow-hidden bg-paper">
            <Image src={p.cover.src} alt={p.cover.alt} fill priority sizes="100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-white pb-20">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <p className="lead text-steel">{p.summary}</p>
          <div className="space-y-5">{p.work.map((w) => <p key={w}>{w}</p>)}</div>
        </div>

        {p.before && p.after && (
          <div className="wrap mt-16 grid gap-4 md:grid-cols-2">
            {[{ img: p.before, label: 'Antes' }, { img: p.after, label: 'Después' }].map(({ img, label }) => (
              <figure key={label}>
                <div className="relative aspect-[4/3] overflow-hidden bg-paper">
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                </div>
                <figcaption className="label mt-3 text-steel">{label}</figcaption>
              </figure>
            ))}
          </div>
        )}

        {p.gallery.length > 0 && (
          <div className="wrap mt-16 grid gap-4 md:grid-cols-2">
            {p.gallery.map((img, i) => (
              <div key={img.src} className={`relative overflow-hidden bg-paper ${i % 3 === 0 ? 'aspect-[16/9] md:col-span-2' : 'aspect-[4/3]'}`}>
                <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
            ))}
          </div>
        )}

        {service && (
          <div className="wrap mt-16">
            <ButtonLink href={`/servicios/${service.slug}`} variant="dark">Ver {service.short.toLowerCase()}</ButtonLink>
          </div>
        )}
      </section>
      <FinalCta title="¿Quieres algo parecido?" service={p.category} />
    </>
  );
}
