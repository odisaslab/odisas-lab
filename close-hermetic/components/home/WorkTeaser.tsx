import { projects } from '@/data/projects';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { ProjectCard } from '@/components/sections/ProjectCard';
import { EmptyWork } from '@/components/sections/EmptyWork';

export function WorkTeaser() {
  const featured = projects.slice(0, 4);
  return (
    <section className="bg-paper py-20 md:py-28" aria-labelledby="trabajos-titulo">
      <div className="wrap">
        <h2 id="trabajos-titulo" data-reveal className="display t-1 max-w-[18ch]">
          Trabajos reales, sin fotos de catálogo
        </h2>
        <p data-reveal className="lead mt-5 max-w-[58ch] text-steel">
          Cada proyecto que enseñamos lo hemos medido, preparado e instalado nosotros.
        </p>
        <div className="mt-12">
          {featured.length === 0 ? (
            <EmptyWork />
          ) : (
            <>
              <div className="grid gap-x-6 gap-y-12 md:grid-cols-12">
                {featured.map((p, i) => (
                  <ProjectCard
                    key={p.slug}
                    project={p}
                    tall={i === 0}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className={['md:col-span-7', 'md:col-span-5 md:mt-24', 'md:col-span-5', 'md:col-span-7 md:-mt-24'][i]}
                  />
                ))}
              </div>
              <div className="mt-12">
                <ButtonLink href="/proyectos" variant="dark">Conocer nuestros trabajos</ButtonLink>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
