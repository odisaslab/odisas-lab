import { RoofConfigurator } from '@/components/drawings/RoofConfigurator';

export function RoofSection() {
  return (
    <section className="on-dark grain relative isolate bg-graphite py-20 text-white md:py-28" aria-labelledby="techo-titulo">
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.4fr] lg:items-center lg:gap-16">
        <div>
          <p className="label text-minio-bright">Techos móviles</p>
          <h2 id="techo-titulo" data-reveal className="display t-2 mt-4">
            ¿Cuánto se abre un techo móvil?
          </h2>
          <p data-reveal className="lead mt-5 text-steel-light">
            Los módulos se recogen unos sobre otros junto a la fachada. Cuantos más módulos, más cielo: con dos se descubre la mitad; con cinco, el 80 %.
          </p>
          <p data-reveal className="mt-4 text-steel-light">
            Apertura manual o motorizada y aluminio en el color que elijas. Prueba las opciones y pide presupuesto con la que te encaje.
          </p>
        </div>
        <div data-reveal>
          <RoofConfigurator />
        </div>
      </div>
    </section>
  );
}
