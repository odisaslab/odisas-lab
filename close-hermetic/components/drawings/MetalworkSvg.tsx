/** Alzado de una cancela de dos hojas a medida, con cotas. */
export function MetalworkSvg({ className = '', title }: { className?: string; title?: string }) {
  const bars = Array.from({ length: 11 });
  return (
    <svg viewBox="0 0 640 420" className={className} fill="none" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <g className="draw" stroke="currentColor" strokeWidth="1.5">
        <rect x="40" y="60" width="22" height="320" pathLength={1} />
        <rect x="578" y="60" width="22" height="320" pathLength={1} />
        <line x1="10" y1="380" x2="630" y2="380" pathLength={1} style={{ ['--d' as string]: 1 }} />
        {[0, 1].map((leaf) => {
          const x = 66 + leaf * 256;
          return (
            <g key={leaf}>
              <rect x={x} y="86" width="252" height="284" pathLength={1} style={{ ['--d' as string]: 2 + leaf }} />
              <line x1={x} y1="130" x2={x + 252} y2="130" pathLength={1} style={{ ['--d' as string]: 3 }} />
              <line x1={x} y1="330" x2={x + 252} y2="330" pathLength={1} style={{ ['--d' as string]: 3 }} />
              {bars.map((_, i) => (
                <line key={i} x1={x + 21 * (i + 1)} y1="130" x2={x + 21 * (i + 1)} y2="330" strokeWidth="1.25" pathLength={1} style={{ ['--d' as string]: 4 + i * 0.3 }} />
              ))}
              {Array.from({ length: 5 }).map((_, i) => (
                <circle key={i} cx={x + 42 * (i + 1)} cy="108" r="12" strokeWidth="1.25" />
              ))}
            </g>
          );
        })}
      </g>
      <g stroke="var(--color-minio-bright)" strokeWidth="1">
        <line x1="66" y1="40" x2="574" y2="40" />
        <line x1="66" y1="32" x2="66" y2="48" />
        <line x1="574" y1="32" x2="574" y2="48" />
        <line x1="616" y1="86" x2="616" y2="370" />
        <line x1="608" y1="86" x2="624" y2="86" />
        <line x1="608" y1="370" x2="624" y2="370" />
      </g>
      <rect x="250" y="30" width="140" height="20" fill="var(--draw-bg, transparent)" />
      <text x="320" y="44" textAnchor="middle" fontSize="12" fill="var(--color-minio-bright)" style={{ fontFamily: 'var(--font-mono)' }}>
        HUECO A MEDIDA
      </text>
    </svg>
  );
}
