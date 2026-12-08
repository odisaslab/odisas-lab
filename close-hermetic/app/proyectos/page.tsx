import type { Metadata } from 'next';
import { projects } from '@/data/projects';
import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ProjectGallery } from '@/components/projects/ProjectGallery';
import { EmptyWork } from '@/components/sections/EmptyWork';
import { FinalCta } from '@/components/sections/FinalCta';

export const metadata: Metadata = pageMetadata({
  title: 'Proyectos: trabajos de cerramientos y cerrajería realizados',
  description:
    'Pérgolas bioclimáticas, techos móviles, cortinas de cristal y cerrajería metálica instalados por Close Hermetic en Humanes de Madrid y Madrid.',
  path: '/proyectos',
});

export default function ProjectsPage() {
  return (
    <>
      <section className="on-dark blueprint bg-ink text-white">
        <div className="wrap py-14 md:py-20">
          <Breadcrumbs dark items={[{ name: 'Proyectos', path: '/proyectos' }]} />
          <h1 className="display t-1 mt-6 max-w-[16ch]">Trabajos reales, sin fotos de catálogo</h1>
          <p className="lead mt-6 max-w-[52ch] text-steel-light">
            Cada proyecto que enseñamos lo hemos medido, preparado e instalado nosotros. Así puedes ver cómo queda de verdad.
          </p>
        </div>
      </section>
      <section className="bg-paper py-16 md:py-24">
        <div className="wrap">{projects.length ? <ProjectGallery projects={projects} /> : <EmptyWork />}</div>
      </section>
      <FinalCta title="¿Quieres un trabajo parecido?" />
    </>
  );
}
