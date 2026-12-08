import { ButtonLink } from '@/components/ui/ButtonLink';
import { PergolaInteractive } from '@/components/drawings/PergolaInteractive';

export function Hero() {
  return (
    <section data-pergola-scope className="on-dark blueprint relative overflow-hidden bg-ink text-white">
      <div className="wrap grid items-center gap-10 pb-14 pt-10 md:pt-14 lg:min-h-[calc(100dvh-4.5rem)] lg:grid-cols-[1.2fr_1fr] lg:gap-14 lg:py-16">
        <div className="hero-in max-w-[46rem]">
          <p className="label text-steel-light">Cerramientos y cerrajería metálica · Humanes de Madrid</p>
          <h1 className="display t-hero mt-5">
            Terrazas y patios que se disfrutan <span className="text-minio-display">todo el año.</span>
          </h1>
          <p className="lead mt-6 max-w-[34rem] text-steel-light">
            Pérgolas bioclimáticas, techos móviles, cortinas de cristal y cerrajería a medida, desde nuestro taller en Humanes de Madrid.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/presupuesto">Solicitar presupuesto</ButtonLink>
            <ButtonLink href="/proyectos" variant="outline" arrow={false}>
              Conocer nuestros trabajos
            </ButtonLink>
          </div>
        </div>
        <PergolaInteractive className="relative mx-auto w-full max-w-[40rem] lg:max-w-none" />
      </div>
    </section>
  );
}
