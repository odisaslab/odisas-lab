import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CtaButton } from "@/components/home/CtaButton";
import { marketing } from "@/data/home";
import { results } from "@/data/results";

/**
 * Pilar 04: marketing digital, con peso deliberadamente reducido.
 * Sección compacta, sin titular a toda página: va después de que el negocio
 * funcione por dentro. La única cifra que aparece es real y va con su fuente.
 */
export function Marketing() {
  return (
    <section id="marketing" aria-labelledby="marketing-titulo" className="sec tone-light">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <p className="eyebrow accent mb-5" data-reveal>
              {marketing.eyebrow}
            </p>
            <h2 id="marketing-titulo" className="text-h3 md:text-h2" data-reveal>
              {marketing.title}
            </h2>
            <p className="muted mt-5 max-w-md" data-reveal>
              {marketing.text}
            </p>

            {/* Único dato numérico de la sección: real y con su origen */}
            <div data-reveal className="mt-8 border-l-2 border-primary pl-5">
              <ul className="flex flex-col gap-3">
                {results.headline.map((metric) => (
                  <li key={metric.label} className="flex items-baseline gap-3">
                    <span className="font-[family-name:var(--font-display)] text-[1.6rem] leading-none whitespace-nowrap">
                      {metric.prefix}
                      {metric.counter}
                      {metric.suffix}
                    </span>
                    <span className="text-[0.95rem]">{metric.label}</span>
                  </li>
                ))}
              </ul>
              <p className="mono mt-3 text-[0.68rem] tracking-[0.12em] text-mute-ink uppercase">
                {results.source}
              </p>
            </div>
            <p className="muted mt-5 max-w-md text-[0.88rem]" data-reveal>
              {results.honesty}
            </p>

            <div className="mt-8" data-reveal>
              <CtaButton variant="ink" need="Conseguir más clientes" source="marketing">
                {marketing.cta}
              </CtaButton>
            </div>
          </div>

          <ul data-reveal-stagger className="flex flex-col self-start">
            {marketing.items.map((item) => (
              <li key={item.slug} className="border-t border-hair-ink first:border-t-0">
                <Link
                  href={`/servicios/${item.slug}`}
                  className="group flex items-start justify-between gap-6 py-6 transition-colors hover:bg-light md:px-2"
                >
                  <div>
                    <p className="font-[family-name:var(--font-display)] text-[1.15rem]">{item.name}</p>
                    <p className="muted mt-1.5 text-[0.95rem]">{item.text}</p>
                  </div>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mt-1 size-5 shrink-0 text-mute-ink transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary-ink"
                    strokeWidth={1.6}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
