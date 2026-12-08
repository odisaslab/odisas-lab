import { Plus } from 'lucide-react';
import type { Faq } from '@/data/services';

/** FAQ accesible con <details>: funciona sin JavaScript y con teclado. */
export function Accordion({ items, dark = false }: { items: Faq[]; dark?: boolean }) {
  return (
    <div className={`border-t ${dark ? 'border-line-dark' : 'border-line'}`}>
      {items.map((f) => (
        <details key={f.q} className={`group border-b ${dark ? 'border-line-dark' : 'border-line'}`}>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left text-lg font-semibold [&::-webkit-details-marker]:hidden md:py-6 md:text-xl">
            <span>{f.q}</span>
            <Plus
              aria-hidden
              className={`mt-1 size-5 shrink-0 transition-transform duration-300 group-open:rotate-45 ${dark ? 'text-minio-bright' : 'text-minio'}`}
              strokeWidth={2}
            />
          </summary>
          <p className={`max-w-[68ch] pb-6 pr-10 ${dark ? 'text-steel-light' : 'text-steel'}`}>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
