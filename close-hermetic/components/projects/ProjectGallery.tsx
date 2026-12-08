'use client';

import { useMemo, useState } from 'react';
import type { Project } from '@/data/projects';
import { services } from '@/data/services';
import { ProjectCard } from '@/components/sections/ProjectCard';

/** Galería asimétrica. Los filtros aparecen solos cuando hay 6 proyectos o más. */
export function ProjectGallery({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<string>('todos');
  const cats = useMemo(() => services.filter((s) => projects.some((p) => p.category === s.slug)), [projects]);
  const list = filter === 'todos' ? projects : projects.filter((p) => p.category === filter);
  const pattern = ['md:col-span-7', 'md:col-span-5 md:mt-20', 'md:col-span-5', 'md:col-span-7 md:-mt-20', 'md:col-span-6', 'md:col-span-6 md:mt-12'];

  return (
    <div>
      {projects.length >= 6 && cats.length > 1 && (
        <div role="group" aria-label="Filtrar por servicio" className="mb-10 flex flex-wrap gap-2">
          {[{ slug: 'todos', name: 'Todos' }, ...cats].map((c) => (
            <button
              key={c.slug}
              type="button"
              aria-pressed={filter === c.slug}
              onClick={() => setFilter(c.slug)}
              className={`border px-4 py-2 text-sm font-semibold transition-colors ${
                filter === c.slug ? 'border-ink bg-ink text-white' : 'border-line hover:border-ink'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      )}
      <div key={filter} className="step-in grid gap-x-6 gap-y-14 md:grid-cols-12">
        {list.map((p, i) => (
          <ProjectCard
            key={p.slug}
            project={p}
            tall={i % 6 === 0}
            sizes="(min-width: 768px) 58vw, 100vw"
            className={pattern[i % pattern.length]}
          />
        ))}
      </div>
    </div>
  );
}
