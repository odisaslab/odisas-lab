/**
 * Símbolo de Grupo Close Hermetic: hexágono (tuerca), «C» y llave en rojo.
 * Vectorizado a partir del logotipo del perfil de Instagram del cliente. Las versiones en
 * archivo están en /public/brand/. PENDIENTE (cliente): si existe un archivo original
 * (AI, EPS, SVG o PDF), sustituir estos trazados por los del original.
 */
export const BRAND_RED = '#d12e26';

const hex =
  'M252.5 -71V-145.8L0 -291.6L-252.5 -145.8V145.8L0 291.6L252.5 145.8V71H223V128.8L0 257.5L-223 128.8V-128.8L0 -257.5L223 -128.8V-71Z';
const ring = 'M163.4 -68A177 177 0 1 0 163.4 68H91.5A114 114 0 1 1 91.5 -68Z';
const head = 'M-32 -72Q0 -88 32 -72V72Q0 88 -32 72Z';
const stem = 'M30 -32H170A6 6 0 0 1 176 -26V26A6 6 0 0 1 170 32H30Z';

/** El gris del símbolo toma el color del texto (currentColor): antracita sobre claro, blanco sobre oscuro. */
export function LogoMark({ className = '', title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="-260 -300 520 600" className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <g fill="currentColor">
        <path d={hex} />
        <path d={ring} />
      </g>
      <g fill={BRAND_RED}>
        <path d={head} />
        <path d={stem} />
        <rect x="223" y="-32" width="30" height="64" />
      </g>
    </svg>
  );
}

export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark className="h-9 w-auto shrink-0 xs:h-10" />
      <span className="flex flex-col leading-none">
        <span className="text-[0.92rem] font-[800] tracking-[0.02em] [font-stretch:115%] xs:text-[1.05rem] xs:[font-stretch:125%]">CLOSE HERMETIC</span>
        <span className="label mt-1 text-[0.58rem] tracking-[0.12em] opacity-70 xs:text-[0.62rem] xs:tracking-[0.2em]">Grupo · Humanes de Madrid</span>
      </span>
    </span>
  );
}
