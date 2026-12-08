import { Layers, PhoneCall, Ruler, Warehouse } from 'lucide-react';

/** Hechos verificables: dirección real, dos oficios, trabajo a medida, horario de taller. */
const facts = [
  { icon: Warehouse, title: 'Oficina y taller propios', body: 'En Humanes de Madrid, con dirección y horario a la vista.' },
  { icon: Layers, title: 'Aluminio y hierro', body: 'Cerramientos y cerrajería metálica con el mismo equipo.' },
  { icon: Ruler, title: 'Todo a medida', body: 'Diseñado para tu espacio, no adaptado de catálogo.' },
  { icon: PhoneCall, title: 'Trato directo', body: 'Teléfono y WhatsApp. El taller abre a las 7:30.' },
];

export function Facts() {
  return (
    <section aria-label="Por qué Close Hermetic" className="border-b border-line bg-paper">
      <ul className="wrap grid grid-cols-1 gap-x-8 gap-y-7 py-10 sm:grid-cols-2 lg:grid-cols-4 lg:py-12">
        {facts.map((f, i) => (
          <li key={f.title} data-reveal style={{ ['--d' as string]: i }} className="flex gap-4">
            <f.icon aria-hidden className="mt-0.5 size-6 shrink-0 text-minio" strokeWidth={1.75} />
            <div>
              <p className="font-semibold [font-stretch:108%]">{f.title}</p>
              <p className="mt-1 text-[0.95rem] text-steel">{f.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
