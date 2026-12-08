const words = ['Pérgolas bioclimáticas', 'Techos móviles', 'Cortinas de cristal', 'Cerrajería metálica', 'Forja a medida'];

/** Cinta de especialidades en movimiento. Decorativa: los servicios se listan justo debajo. */
export function Marquee() {
  const row = (
    <div className="flex shrink-0 items-center">
      {words.map((w) => (
        <span key={w} className="flex items-center">
          <span className="display whitespace-nowrap px-6 text-[clamp(1.6rem,1rem+2.6vw,3.2rem)] md:px-10">{w}</span>
          <svg viewBox="-10 -11.5 20 23" className="h-[clamp(1.1rem,0.8rem+1.2vw,1.9rem)] w-auto shrink-0">
            <path d="M0 -10 8.66 -5 8.66 5 0 10 -8.66 5 -8.66 -5Z" fill="none" stroke="currentColor" strokeWidth="2.4" />
          </svg>
        </span>
      ))}
    </div>
  );
  return (
    <div aria-hidden className="marquee overflow-hidden border-y border-minio-dark bg-minio py-5 text-white md:py-7">
      <div className="marquee-track flex w-max">
        {row}
        {row}
      </div>
    </div>
  );
}
