/** Alzado de cortina de cristal. Con la clase .glass-hover en un contenedor, los paneles se recogen al pasar el cursor. */
const PANELS = 7;
const W = 80;

export function GlassCurtainSvg({ className = '', title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 640 420" className={className} fill="none" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <g className="draw" stroke="currentColor" strokeWidth="1.5">
        <rect x="34" y="40" width="572" height="12" pathLength={1} />
        <rect x="34" y="368" width="572" height="10" pathLength={1} style={{ ['--d' as string]: 1 }} />
        <line x1="10" y1="390" x2="630" y2="390" pathLength={1} style={{ ['--d' as string]: 2 }} />
      </g>
      <g style={{ ['--step' as string]: W - 12 }}>
        {Array.from({ length: PANELS }).map((_, i) => (
          <g key={i} className="glass-panel" style={{ ['--i' as string]: i }}>
            <rect x={40 + i * W + 2} y="56" width={W - 4} height="308" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.06" />
            <line x1={40 + i * W + 14} y1="120" x2={40 + i * W + 44} y2="80" stroke="currentColor" strokeWidth="1" opacity="0.45" />
            <line x1={40 + i * W + 14} y1="150" x2={40 + i * W + 60} y2="88" stroke="currentColor" strokeWidth="1" opacity="0.3" />
          </g>
        ))}
      </g>
      <g stroke="var(--color-minio-bright)" strokeWidth="1">
        <line x1="34" y1="404" x2="606" y2="404" />
        <line x1="34" y1="398" x2="34" y2="410" />
        <line x1="606" y1="398" x2="606" y2="410" />
      </g>
    </svg>
  );
}
