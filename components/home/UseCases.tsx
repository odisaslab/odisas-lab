import { ArrowDownRight, Check, Clock } from "lucide-react";
import { CtaButton } from "@/components/home/CtaButton";
import { Split } from "@/components/motion/Split";
import { useCases } from "@/data/home";

/**
 * Proyectos y casos de uso.
 *
 * No hay clientes, premios, testimonios ni resultados: son ejemplos del tipo
 * de proceso que automatizamos, etiquetados como tales en la propia sección.
 */
export function UseCases() {
  return (
    <section id="casos" aria-labelledby="casos-titulo" className="sec tone-light">
      <div className="wrap">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="max-w-2xl">
            <p className="eyebrow accent mb-6" data-reveal>
              {useCases.eyebrow}
            </p>
            <Split as="h2" id="casos-titulo" className="t-h2" text={useCases.title} />
          </div>
          <p className="muted max-w-sm text-[0.95rem]" data-reveal>
            {useCases.text}
          </p>
        </div>

        <p
          data-reveal
          className="mono mt-10 inline-flex items-center gap-2 rounded-md border border-hair-ink px-3 py-2 text-[0.68rem] tracking-[0.12em] text-mute-ink uppercase"
        >
          <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
          {useCases.disclaimer}
        </p>

        <div data-reveal-stagger className="mt-8 grid gap-5 lg:grid-cols-2">
          {useCases.items.map((item, index) => (
            <article
              key={item.sector}
              className="flex flex-col rounded-2xl border border-hair-ink bg-white p-6 md:p-8"
            >
              <div className="flex items-baseline justify-between gap-4">
                <p className="mono text-[0.68rem] tracking-[0.14em] text-primary-ink uppercase">
                  {item.sector}
                </p>
                <span className="mono text-[0.68rem] tracking-[0.14em] text-mute-ink">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="t-h3 mt-4">{item.process}</h3>

              <dl className="mt-6 flex flex-col gap-5">
                <div className="flex gap-4">
                  <Clock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-mute-ink" strokeWidth={1.8} />
                  <div>
                    <dt className="mono text-[0.64rem] tracking-[0.14em] text-mute-ink uppercase">
                      Hoy, a mano
                    </dt>
                    <dd className="muted mt-1.5 text-[0.95rem]">{item.manual}</dd>
                  </div>
                </div>
                <div className="flex gap-4">
                  <ArrowDownRight aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" strokeWidth={2} />
                  <div>
                    <dt className="mono text-[0.64rem] tracking-[0.14em] text-primary-ink uppercase">
                      Automatizado
                    </dt>
                    <dd className="mt-1.5 text-[0.95rem]">{item.automated}</dd>
                  </div>
                </div>
                <div className="flex gap-4 border-t border-hair-ink pt-5">
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" strokeWidth={2.25} />
                  <div>
                    <dt className="mono text-[0.64rem] tracking-[0.14em] text-mute-ink uppercase">
                      Sigue siendo tuyo
                    </dt>
                    <dd className="muted mt-1.5 text-[0.95rem]">{item.stays}</dd>
                  </div>
                </div>
              </dl>
            </article>
          ))}
        </div>

        <div className="mt-12" data-reveal>
          <CtaButton variant="ink" need="Automatizar un proceso" source="casos-de-uso">
            {useCases.cta}
          </CtaButton>
        </div>
      </div>
    </section>
  );
}
