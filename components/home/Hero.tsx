import { ArrowRight, Check, ScanSearch } from "lucide-react";
import { AnchorLink } from "@/components/home/AnchorLink";
import { CtaButton } from "@/components/home/CtaButton";
import { HeroGL } from "@/components/home/HeroGL";
import { hero, heroCompare } from "@/data/home";

/** Palabras del H1 con su acento: se animan con CSS desde el primer pintado. */
function HeroTitle() {
  const parts = hero.title.split("*");
  let index = 0;
  return (
    <h1 data-hero-title className="t-h1 max-w-[14ch] md:max-w-[17ch] lg:max-w-[16ch]">
      {parts.map((part, partIndex) =>
        part
          .split(/(\s+)/)
          .filter(Boolean)
          .map((chunk) => {
            if (/^\s+$/.test(chunk)) return " ";
            const i = index++;
            return (
              <span key={`${partIndex}-${i}`} className="w word-in" style={{ ["--i" as string]: i }}>
                <span className={partIndex % 2 === 1 ? "accent" : undefined}>{chunk}</span>
              </span>
            );
          }),
      )}
    </h1>
  );
}

export function Hero() {
  return (
    <section
      aria-label="Presentación"
      className="tone-dark relative isolate overflow-hidden pt-28 pb-14 md:pt-36 md:pb-20 lg:pt-40"
    >
      {/* Capas de fondo: rejilla técnica con máscara y un único foco de luz */}
      <div
        aria-hidden="true"
        className="grid-bg pointer-events-none absolute inset-0 -z-10"
        style={{ maskImage: "radial-gradient(75% 65% at 50% 25%, black, transparent)" }}
      />
      <div
        aria-hidden="true"
        data-parallax="0.12"
        className="pointer-events-none absolute -top-48 right-[-12%] -z-10 size-[44rem] rounded-full opacity-40"
        style={{ background: "radial-gradient(closest-side, rgba(255,107,0,0.45), transparent)" }}
      />

      {/* Póster de la marca en 3D: móvil, tablet y "reducir movimiento" (la imagen solo se descarga ahí) */}
      {/* React 19 sube este preload al <head>: el póster empieza a bajar antes de que el CSS lo pida */}
      <link rel="preload" as="image" href="/brand/hero-mark.webp" media="(max-width: 1023px)" fetchPriority="low" />
      <div aria-hidden="true" className="hero-poster pointer-events-none absolute -z-10" />

      {/* Escena 3D (solo escritorio con puntero fino): la marca y un campo de puntos que reacciona al cursor */}
      <div
        aria-hidden="true"
        data-hero-gl
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[min(100%,56rem)]"
        style={{ maskImage: "linear-gradient(to bottom, black 78%, transparent)" }}
      >
        <HeroGL />
      </div>

      <div className="wrap">
        <div data-hero-text>
          <p className="eyebrow rise accent mb-7" style={{ ["--d" as string]: 0.05 }}>
            {hero.eyebrow}
          </p>

          <HeroTitle />

          <div className="mt-8 flex flex-col gap-8 lg:mt-10">
            <p className="t-lead muted max-w-xl rise" style={{ ["--d" as string]: 0.7 }}>
              {hero.subtitle}
            </p>

            <div className="rise flex flex-col gap-3 sm:flex-row" style={{ ["--d" as string]: 0.85 }}>
              <CtaButton need="Automatizar un proceso" source="hero-principal" className="w-full sm:w-auto">
                {hero.primary}
              </CtaButton>
              <CtaButton
                to="demostracion"
                variant="ghost-light"
                arrow="down"
                source="hero-demostracion"
                className="w-full sm:w-auto"
              >
                {hero.secondary}
              </CtaButton>
            </div>
          </div>

          <p className="rise mt-7 text-[0.98rem]" style={{ ["--d" as string]: 0.95 }}>
            <span className="muted">{hero.auditLink.lead} </span>
            <AnchorLink
              to="analiza-tu-web"
              source="hero-auditoria"
              className="link-underline inline-flex items-center gap-1.5 font-medium text-cream"
            >
              <ScanSearch aria-hidden="true" className="size-4 text-primary" />
              {hero.auditLink.cta}
            </AnchorLink>
          </p>

          <ul
            className="rise muted mt-6 flex flex-col gap-2 text-[0.92rem] sm:flex-row sm:flex-wrap sm:gap-x-7"
            style={{ ["--d" as string]: 1 }}
          >
            {hero.assurances.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check aria-hidden="true" className="size-4 shrink-0 text-primary" strokeWidth={2.25} />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/*
          El mismo trabajo, antes y después. Es el motivo visual de toda la web:
          una lista de pasos de la que desaparecen filas. Sin cifras: los números
          los pone el visitante en la demostración (#demostracion).
        */}
        <div
          data-hero-panel
          className="rise mt-14 rounded-[20px] border border-hair bg-ink-2/60 p-5 backdrop-blur-sm md:mt-20 md:p-8"
          style={{ ["--d" as string]: 1.1 }}
        >
          <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <p className="eyebrow muted">
              <span aria-hidden="true" className="live-dot size-1.5 rounded-full bg-primary" />
              {heroCompare.label}
            </p>
            <p className="mono muted text-[0.68rem] tracking-wider uppercase">{heroCompare.note}</p>
          </div>

          <p className="mono mb-6 text-[0.78rem] text-cream">
            <span className="text-primary">▸</span> {heroCompare.task}
          </p>

          <div className="grid gap-px overflow-hidden rounded-xl bg-hair md:grid-cols-[1fr_auto_1fr]">
            <div className="bg-ink/80 p-5">
              <p className="mono muted mb-4 text-[0.64rem] tracking-[0.16em] uppercase">
                {heroCompare.before.title}
              </p>
              <ol className="flex flex-col gap-2.5">
                {heroCompare.before.steps.map((step, index) => (
                  <li key={step} className="flex gap-3 text-[0.92rem] text-cream">
                    <span className="mono w-4 shrink-0 text-[0.68rem] text-mute">{index + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex items-center justify-center bg-ink/80 px-5 py-2 md:px-4">
              <ArrowRight
                aria-hidden="true"
                className="size-5 rotate-90 text-primary md:rotate-0"
                strokeWidth={1.8}
              />
            </div>

            <div className="bg-ink/80 p-5">
              <p className="mono mb-4 text-[0.64rem] tracking-[0.16em] text-primary uppercase">
                {heroCompare.after.title}
              </p>
              <ol className="flex flex-col gap-2.5">
                {heroCompare.after.steps.map((step, index) => (
                  <li key={step.text} className="flex gap-3 text-[0.92rem]">
                    <span className="mono w-4 shrink-0 text-[0.68rem] text-mute">{index + 1}</span>
                    <span
                      className={
                        step.gone
                          ? "text-mute line-through decoration-primary/70 decoration-2"
                          : "text-cream"
                      }
                    >
                      {step.text}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <p className="mt-6 font-[family-name:var(--font-display)] text-[1.05rem] text-cream">
            {heroCompare.outcome}
          </p>
        </div>
      </div>
    </section>
  );
}
