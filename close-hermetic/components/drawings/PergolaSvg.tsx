/**
 * Sección técnica de una pérgola bioclimática adosada a fachada.
 * Las lamas giran según la variable CSS --a (grados) que se define en un contenedor superior.
 * Sin JavaScript se ve con las lamas a 55°.
 */
const SLATS = 11;
const X0 = 92;
const STEP = 46;
const BEAM_Y = 132;

export function PergolaSvg({ className = '', labels = true, title }: { className?: string; labels?: boolean; title?: string }) {
  return (
    <svg
      viewBox="0 0 640 470"
      className={className}
      fill="none"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {/* Rayos de sol: más intensos cuanto más abiertas las lamas */}
      <g className="pergola-sun" stroke="var(--color-minio-bright)" strokeWidth="1.25" strokeDasharray="3 7">
        {Array.from({ length: 7 }).map((_, i) => (
          <line key={i} x1={150 + i * 62} y1={20} x2={60 + i * 62} y2={410} />
        ))}
      </g>

      <g className="draw" stroke="currentColor" strokeWidth="1.5">
        {/* Fachada con rayado de sección */}
        <rect x="24" y="40" width="32" height="380" pathLength={1} style={{ ['--d' as string]: 0 }} />
        {Array.from({ length: 16 }).map((_, i) => (
          <line key={i} x1="24" y1={60 + i * 24} x2="56" y2={36 + i * 24} strokeWidth="0.75" opacity="0.5" pathLength={1} />
        ))}
        {/* Suelo */}
        <line x1="10" y1="420" x2="630" y2="420" pathLength={1} style={{ ['--d' as string]: 1 }} />
        {/* Viga perimetral y pilar */}
        <rect x="56" y={BEAM_Y - 24} width="532" height="48" pathLength={1} style={{ ['--d' as string]: 2 }} />
        <rect x="566" y={BEAM_Y + 24} width="22" height={420 - BEAM_Y - 24} pathLength={1} style={{ ['--d' as string]: 3 }} />
        <line x1="577" y1={BEAM_Y + 24} x2="577" y2="420" strokeWidth="0.75" strokeDasharray="6 5" opacity="0.6" pathLength={1} />
      </g>

      {/* Lamas orientables */}
      <g fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.5">
        {Array.from({ length: SLATS }).map((_, i) => (
          <rect
            key={i}
            className="pergola-slat"
            x={X0 + i * STEP - 20}
            y={BEAM_Y - 4}
            width="40"
            height="8"
            rx="4"
          />
        ))}
      </g>

      {labels && (
        <g className="label" fill="currentColor" fontSize="12" style={{ fontFamily: 'var(--font-mono)' }}>
          {/* Cota de ancho */}
          <g stroke="var(--color-minio-bright)" strokeWidth="1">
            <line x1="56" y1="78" x2="588" y2="78" />
            <line x1="56" y1="70" x2="56" y2="86" />
            <line x1="588" y1="70" x2="588" y2="86" />
          </g>
          <rect x="262" y="68" width="120" height="20" fill="var(--color-ink)" />
          <text x="322" y="82" textAnchor="middle" fill="var(--color-minio-bright)">ANCHO A MEDIDA</text>
          {/* Cota de altura */}
          <g stroke="var(--color-minio-bright)" strokeWidth="1">
            <line x1="612" y1={BEAM_Y + 24} x2="612" y2="420" />
            <line x1="604" y1={BEAM_Y + 24} x2="620" y2={BEAM_Y + 24} />
            <line x1="604" y1="420" x2="620" y2="420" />
          </g>
          {/* Llamada a la lama */}
          <g stroke="currentColor" strokeWidth="1" opacity="0.8">
            <line x1={X0 + 5 * STEP} y1={BEAM_Y + 10} x2={X0 + 5 * STEP + 40} y2={BEAM_Y + 72} />
            <line x1={X0 + 5 * STEP + 40} y1={BEAM_Y + 72} x2={X0 + 5 * STEP + 150} y2={BEAM_Y + 72} />
          </g>
          <text x={X0 + 5 * STEP + 46} y={BEAM_Y + 66}>LAMA ORIENTABLE</text>
          <text x={X0 + 5 * STEP + 46} y={BEAM_Y + 90} fill="var(--color-minio-bright)" fontSize="15">
            <tspan className="pergola-angle">55</tspan>°
          </text>
          {/* Motor */}
          <g stroke="currentColor" strokeWidth="1" opacity="0.8">
            <rect x="62" y={BEAM_Y + 32} width="26" height="14" />
            <line x1="88" y1={BEAM_Y + 39} x2="140" y2={BEAM_Y + 39} />
          </g>
          <text x="146" y={BEAM_Y + 43}>MOTOR</text>
        </g>
      )}
    </svg>
  );
}
