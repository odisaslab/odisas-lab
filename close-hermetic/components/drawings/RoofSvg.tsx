/** Techo móvil de 4 módulos en sección. Con .roof-hover en un contenedor, se abre al pasar el cursor. */
const N = 4;
const X0 = 60;
const L = 520;
const l = L / N;

export function RoofSvg({ className = '', title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 640 360" className={className} fill="none" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <g className="draw" stroke="currentColor" strokeWidth="1.5">
        <rect x="24" y="40" width="32" height="290" pathLength={1} />
        <line x1="10" y1="330" x2="630" y2="330" pathLength={1} style={{ ['--d' as string]: 1 }} />
        <line x1="56" y1="128" x2="588" y2="128" strokeWidth="2.5" pathLength={1} style={{ ['--d' as string]: 2 }} />
        <rect x="566" y="132" width="22" height="198" pathLength={1} style={{ ['--d' as string]: 3 }} />
      </g>
      {Array.from({ length: N }).map((_, i) => (
        <rect
          key={i}
          className="roof-slide"
          style={{ ['--i' as string]: i, ['--l' as string]: l }}
          x={X0 + i * l + 2}
          y={120 - (N - 1 - i) * 9}
          width={l - 4}
          height="6"
          fill={i === 0 ? 'var(--color-minio-bright)' : 'currentColor'}
          fillOpacity={i === 0 ? 0.9 : 0.35}
          stroke="currentColor"
          strokeWidth="1"
        />
      ))}
    </svg>
  );
}
