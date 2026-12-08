import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/data/projects';
import { getService } from '@/data/services';

export function ProjectCard({ project, sizes, className = '', tall = false }: { project: Project; sizes: string; className?: string; tall?: boolean }) {
  return (
    <Link href={`/proyectos/${project.slug}`} className={`group block ${className}`}>
      <div className={`relative overflow-hidden bg-paper ${tall ? 'aspect-[4/5]' : 'aspect-[4/3]'}`}>
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-quint)] group-hover:scale-[1.04]"
        />
        <span className="absolute right-4 top-4 grid size-11 translate-y-2 place-items-center bg-white text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight aria-hidden className="size-5" />
        </span>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="text-lg font-semibold [font-stretch:108%]">{project.title}</h3>
        <span className="shrink-0 text-sm text-steel">{project.location}</span>
      </div>
      <p className="mt-1 text-sm text-steel">{getService(project.category)?.name}</p>
    </Link>
  );
}
