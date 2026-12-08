import { ButtonLink } from '@/components/ui/ButtonLink';
import { TerraceScene } from '@/components/drawings/TerraceScene';
import { LogoMark } from '@/components/layout/Logo';

export function Hero() {
  return (
    <section className="on-dark grain relative isolate overflow-hidden bg-ink text-white">
      {/* Fondo: resplandor del color de marca y el símbolo del logotipo a gran escala */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-[20%] top-[-30%] h-[80vmax] w-[80vmax] rounded-full bg-[radial-gradient(closest-side,rgb(199_42_34/0.28),transparent)]" />
        <LogoMark className="absolute -bottom-[18%] -left-[8%] h-[70%] w-auto text-white opacity-[0.035]" />
      </div>

      <div className="wrap grid items-center gap-10 pb-14 pt-9 md:pt-14 lg:min-h-[calc(100dvh-4.5rem)] lg:grid-cols-[1fr_1.12fr] lg:gap-14 lg:py-14 2xl:gap-20">
        <div className="hero-in">
          <p className="label flex items-center gap-3 text-steel-light">
            <span aria-hidden className="inline-block h-px w-8 bg-minio-bright" />
            Humanes de Madrid · Taller propio
          </p>
          <h1 className="display t-hero mt-5">
            Terrazas y patios que se disfrutan{' '}
            <span className="relative inline-block text-minio-display">
              todo el año.
              <svg aria-hidden viewBox="0 0 300 16" preserveAspectRatio="none" className="hero-underline absolute -bottom-[0.12em] left-0 h-[0.2em] w-full">
                <path d="M3 11 C 80 3, 200 3, 297 9" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" pathLength={1} />
              </svg>
            </span>
          </h1>
          <p className="lead mt-7 max-w-[34rem] text-steel-light">
            Pérgolas bioclimáticas, techos móviles, cortinas de cristal y cerrajería metálica a medida. Te asesoramos, lo preparamos en nuestro taller y lo instalamos.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/presupuesto">Solicitar presupuesto</ButtonLink>
            <ButtonLink href="/servicios" variant="outline" arrow={false}>
              Ver servicios
            </ButtonLink>
          </div>
        </div>
        <TerraceScene className="relative" />
      </div>
    </section>
  );
}
