import Link from 'next/link';

const points = [
  {
    title: 'Taller propio en Humanes de Madrid',
    body: 'Tenemos oficina y taller con dirección física, abiertos de lunes a viernes. Puedes venir a vernos y hablar con quien va a hacer tu trabajo.',
  },
  {
    title: 'Una sola empresa para todo el espacio',
    body: 'Si tu terraza necesita estructura, cerramiento, barandilla o puerta, lo coordinamos nosotros. Un interlocutor y un presupuesto.',
  },
  {
    title: 'Te explicamos antes de presupuestar',
    body: 'Manual o motorizado, grado de apertura, combinaciones y acabados: eliges sabiendo qué compras y por qué.',
  },
  {
    title: 'Cerca después de instalar',
    body: 'Mismos teléfonos y misma dirección. Si necesitas un ajuste, sabes dónde encontrarnos.',
  },
];

export function Difference() {
  return (
    <section className="bg-white py-20 md:py-28" aria-labelledby="diferencia-titulo">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="diferencia-titulo" data-reveal className="display t-1">
            Aluminio y hierro, bajo el mismo techo.
          </h2>
          <p data-reveal className="lead mt-6 max-w-[46ch] text-steel">
            Somos una empresa de cerrajería metálica y cerramientos de aluminio. Esa combinación nos permite resolver una terraza, un patio o un acceso completo sin que tengas que coordinar a varios gremios.
          </p>
          <Link data-reveal href="/nosotros" className="link-underline mt-7 inline-block font-semibold text-minio">
            Conoce cómo trabajamos
          </Link>
        </div>
        <ol className="grid gap-px bg-line sm:grid-cols-2">
          {points.map((p, i) => (
            <li key={p.title} data-reveal style={{ ['--d' as string]: i }} className="bg-white p-7 md:p-8">
              <span aria-hidden className="block h-1 w-10 bg-minio" />
              <h3 className="display t-3 mt-6">{p.title}</h3>
              <p className="mt-3 text-steel">{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
