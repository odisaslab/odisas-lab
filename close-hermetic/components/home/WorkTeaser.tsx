import { ArrowUpRight } from 'lucide-react';
import { projects } from '@/data/projects';
import { contact, whatsappLink } from '@/data/site';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { ProjectCard } from '@/components/sections/ProjectCard';
import { InstagramIcon } from '@/components/ui/InstagramIcon';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

function InstagramCard({ className = '' }: { className?: string }) {
  return (
    <a
      data-reveal
      href={contact.instagram}
      target="_blank"
      rel="noopener noreferrer"
      className={`on-dark group relative block overflow-hidden border border-ink bg-ink p-7 text-white transition-colors duration-500 hover:border-minio-bright md:p-10 ${className}`}
    >
      <span aria-hidden className="absolute -right-16 -top-16 size-64 rounded-full bg-[radial-gradient(closest-side,rgb(199_42_34/0.45),transparent)] transition-transform duration-700 group-hover:scale-125" />
      <InstagramIcon className="relative size-10 text-minio-bright" />
      <span className="display relative mt-10 block break-words text-[clamp(1.7rem,1.1rem+2.4vw,2.9rem)] leading-[1.02]">
        {contact.instagramHandle.replace('_', '_\u200B')}
      </span>
      <span className="relative mt-4 flex items-center justify-between gap-4 text-steel-light">
        Proyectos y piezas a medida
        <span aria-hidden className="grid size-11 shrink-0 place-items-center bg-white text-ink transition-transform duration-500 group-hover:rotate-45">
          <ArrowUpRight className="size-5" />
        </span>
      </span>
      <span className="sr-only">(se abre en una pestaña nueva)</span>
    </a>
  );
}

export function WorkTeaser() {
  const featured = projects.slice(0, 4);

  if (featured.length === 0) {
    // Sin fotos propias publicadas todavía: se remite a Instagram, nunca a fotos de catálogo.
    return (
      <section className="bg-paper py-20 md:py-28" aria-labelledby="trabajos-titulo">
        <div className="wrap grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16">
          <div>
            <p data-reveal className="label text-minio">Nuestros trabajos</p>
            <h2 id="trabajos-titulo" data-reveal className="display t-1 mt-4 max-w-[16ch]">
              Trabajos reales, sin fotos de catálogo
            </h2>
            <p data-reveal className="lead mt-5 max-w-[46ch] text-steel">
              Estamos preparando la galería de la web con fotos de nuestros proyectos. Mientras tanto, los publicamos en Instagram, y por WhatsApp te enseñamos trabajos parecidos al tuyo.
            </p>
            <div data-reveal className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <InstagramIcon className="size-4" /> Ver Instagram
              </a>
              <a
                href={whatsappLink('Hola, ¿me podéis enseñar algún trabajo parecido al que necesito?')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <WhatsAppIcon className="size-4" /> Pedir ejemplos por WhatsApp
              </a>
            </div>
          </div>

          <InstagramCard />
        </div>
      </section>
    );
  }

  return (
    <section className="bg-paper py-20 md:py-28" aria-labelledby="trabajos-titulo">
      <div className="wrap">
        <h2 id="trabajos-titulo" data-reveal className="display t-1 max-w-[18ch]">
          Trabajos reales, sin fotos de catálogo
        </h2>
        <p data-reveal className="lead mt-5 max-w-[58ch] text-steel">
          Cada proyecto que enseñamos lo hemos medido, preparado e instalado nosotros.
        </p>
        <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-12">
          {featured.map((p, i) => (
            <ProjectCard
              key={p.slug}
              project={p}
              tall={i === 0}
              sizes="(min-width: 768px) 50vw, 100vw"
              className={
                featured.length === 3
                  ? ['md:col-span-7 md:row-span-2', 'md:col-span-5', 'md:col-span-5'][i]
                  : ['md:col-span-7', 'md:col-span-5 md:mt-24', 'md:col-span-5', 'md:col-span-7 md:-mt-24'][i]
              }
            />
          ))}
          {featured.length === 3 && <InstagramCard className="md:col-span-12" />}
        </div>
        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/proyectos" variant="dark">Ver todos los proyectos</ButtonLink>
          <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            <InstagramIcon className="size-4" /> Más en Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
