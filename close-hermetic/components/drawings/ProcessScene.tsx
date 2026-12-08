/**
 * Ilustración del proceso de trabajo. La misma terraza cambia según el paso activo
 * (atributo data-step, 1-6): la foto que nos mandas, las opciones, la medición, el presupuesto,
 * la preparación en taller y la pérgola instalada. Sin JavaScript se ve el paso final.
 * Las capas llevan clases on-N con los pasos en los que se ven (ver globals.css).
 */
const METAL = '#2b3035';

function MiniPergola({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="6" y="14" width="48" height="4" fill={METAL} />
      <rect x="6" y="14" width="4" height="30" fill={METAL} />
      <rect x="50" y="14" width="4" height="30" fill={METAL} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={12 + i * 8} y="9" width="6" height="3" rx="1.5" fill="#9aa2a8" transform={`rotate(35 ${15 + i * 8} 10.5)`} />
      ))}
    </g>
  );
}

function MiniRoof({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="6" y="12" width="4" height="32" fill={METAL} />
      <rect x="50" y="18" width="4" height="26" fill={METAL} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={8 + i * 3} y={10 + i * 3} width="18" height="3" fill={i === 0 ? 'var(--color-minio)' : '#9aa2a8'} />
      ))}
      <rect x="6" y="18" width="48" height="2" fill={METAL} />
    </g>
  );
}

function MiniGlass({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="6" y="10" width="48" height="3" fill={METAL} />
      <rect x="6" y="42" width="48" height="2" fill={METAL} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={7 + i * 12} y="13" width="11" height="29" fill="#bfe2f5" fillOpacity="0.6" stroke="#8fb3c7" />
      ))}
    </g>
  );
}

export function ProcessScene({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 440" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <defs>
        <linearGradient id="ps-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4f8fcf" />
          <stop offset="0.7" stopColor="#bcdcf0" />
          <stop offset="1" stopColor="#f3dcb5" />
        </linearGradient>
        <linearGradient id="ps-slat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef0f1" />
          <stop offset="1" stopColor="#8f979d" />
        </linearGradient>
        <linearGradient id="ps-ray" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff1c4" stopOpacity="0.6" />
          <stop offset="1" stopColor="#fff1c4" stopOpacity="0.08" />
        </linearGradient>
      </defs>

      {/* Base: la terraza vacía */}
      <rect width="640" height="440" fill="url(#ps-sky)" />
      <circle cx="520" cy="70" r="50" fill="#fff4c9" opacity="0.4" />
      <circle cx="520" cy="70" r="20" fill="#fffbec" />
      <g fill="#97a9b6" opacity="0.7">
        <rect x="330" y="236" width="40" height="80" />
        <rect x="380" y="210" width="34" height="106" />
        <rect x="424" y="246" width="56" height="70" />
        <rect x="590" y="226" width="50" height="90" />
      </g>
      <rect x="0" y="312" width="640" height="20" fill="#6a8256" />
      <rect x="0" y="40" width="90" height="290" fill="#dfdeda" />
      <rect x="20" y="180" width="50" height="150" fill={METAL} />
      <rect x="25" y="185" width="40" height="140" fill="#a9c9dd" />
      <rect x="0" y="330" width="640" height="110" fill="#bdb7ad" />
      <g stroke="#000" strokeOpacity="0.1" strokeWidth="1.5">
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={i} x1={320 + (i - 6) * 28} y1="330" x2={320 + (i - 6) * 120} y2="440" />
        ))}
      </g>
      <path d="M104 330 L110 296 H140 L146 330 Z" fill="#3b4045" />
      <g fill="#5f7d52">
        <ellipse cx="116" cy="276" rx="9" ry="26" transform="rotate(-22 116 276)" />
        <ellipse cx="136" cy="272" rx="9" ry="28" transform="rotate(20 136 272)" />
        <ellipse cx="126" cy="266" rx="8" ry="32" />
      </g>

      {/* 6 · Instalada */}
      <g className="ps-l on-6">
        <rect x="90" y="150" width="470" height="8" fill={METAL} />
        <rect x="90" y="176" width="470" height="8" fill={METAL} />
        <rect x="540" y="150" width="20" height="186" fill={METAL} />
        {Array.from({ length: 10 }).map((_, i) => (
          <rect key={i} x={104 + i * 45} y="162.5" width="40" height="9" rx="4.5" fill="url(#ps-slat)" stroke={METAL} transform={`rotate(40 ${124 + i * 45} 167)`} />
        ))}
        <g style={{ mixBlendMode: 'screen' }}>
          {Array.from({ length: 10 }).map((_, i) => (
            <path key={i} d={`M${132 + i * 45} 184H${148 + i * 45}L${100 + i * 45} 400H${84 + i * 45}Z`} fill="url(#ps-ray)" />
          ))}
        </g>
        <rect x="220" y="290" width="190" height="34" rx="6" fill="#3a4047" />
        <rect x="230" y="270" width="170" height="28" rx="7" fill="#e7e5df" />
        <rect x="220" y="298" width="190" height="26" rx="6" fill="#d9d6ce" />
        <rect x="256" y="276" width="32" height="24" rx="5" fill="var(--color-minio)" />
        <g transform="translate(580 96)">
          <circle r="26" fill="var(--color-minio)" />
          <path d="M-11 0 L-3 8 L12 -8" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>

      {/* 5 · Preparación en taller: piezas listas y atadas */}
      <g className="ps-l on-5">
        <rect x="90" y="150" width="20" height="186" fill={METAL} opacity="0.25" />
        <rect x="540" y="150" width="20" height="186" fill={METAL} opacity="0.25" />
        <rect x="90" y="150" width="470" height="8" fill={METAL} opacity="0.25" />
        <g transform="translate(200 300)">
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={i * 3} y={-i * 10} width="260" height="9" rx="4.5" fill="url(#ps-slat)" stroke={METAL} />
          ))}
          <rect x="-10" y="12" width="290" height="14" fill={METAL} />
          <rect x="60" y="-46" width="10" height="74" fill="var(--color-minio)" />
          <rect x="200" y="-46" width="10" height="74" fill="var(--color-minio)" />
        </g>
        <g className="ps-spark" fill="#ffcf6b">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle key={i} cx={470 + i * 6} cy={300 - (i % 3) * 8} r={2 + (i % 2)} />
          ))}
        </g>
        <rect x="456" y="300" width="60" height="30" fill="#3a4047" />
        <circle cx="486" cy="296" r="14" fill="#9aa2a8" stroke={METAL} strokeWidth="3" />
      </g>

      {/* 4 · Presupuesto detallado */}
      <g className="ps-l on-4">
        <g transform="rotate(-4 320 220)">
          <rect x="200" y="70" width="240" height="300" fill="#fff" stroke="#d3d6d2" />
          <rect x="200" y="70" width="240" height="40" fill="var(--color-minio)" />
          <rect x="220" y="86" width="90" height="8" fill="#fff" />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(220 ${134 + i * 36})`}>
              <path d="M0 6 L5 11 L14 0" stroke="#3f8f5a" strokeWidth="3" fill="none" strokeLinecap="round" />
              <rect x="24" y="0" width={110 + (i % 3) * 20} height="7" fill="#c9ccc8" />
              <rect x="24" y="12" width={70 + (i % 2) * 30} height="5" fill="#e1e3e0" />
              <rect x="168" y="0" width="32" height="7" fill="#a9b0b5" />
            </g>
          ))}
          <rect x="220" y="330" width="200" height="2" fill="#1a1d20" />
          <rect x="220" y="342" width="70" height="9" fill="#1a1d20" />
          <rect x="360" y="342" width="60" height="9" fill="#1a1d20" />
        </g>
      </g>

      {/* 3 · Visita y medición */}
      <g className="ps-l on-3 on-4">
        <g stroke="var(--color-minio)" strokeWidth="2.5">
          <line x1="90" y1="128" x2="560" y2="128" />
          <line x1="90" y1="118" x2="90" y2="138" />
          <line x1="560" y1="118" x2="560" y2="138" />
          <line x1="590" y1="150" x2="590" y2="330" />
          <line x1="580" y1="150" x2="600" y2="150" />
          <line x1="580" y1="330" x2="600" y2="330" />
        </g>
        <g stroke="var(--color-minio)" strokeWidth="1.5" strokeDasharray="5 6" opacity="0.8">
          <line x1="90" y1="138" x2="90" y2="330" />
          <line x1="560" y1="138" x2="560" y2="330" />
        </g>
        <rect x="285" y="114" width="80" height="28" fill="var(--color-minio)" />
        <text x="325" y="133" textAnchor="middle" fontSize="13" fontWeight="600" fill="#fff" style={{ fontFamily: 'var(--font-mono)' }}>ANCHO</text>
        <rect x="560" y="226" width="60" height="28" fill="var(--color-minio)" />
        <text x="590" y="245" textAnchor="middle" fontSize="13" fontWeight="600" fill="#fff" style={{ fontFamily: 'var(--font-mono)' }}>ALTO</text>
        <g transform="translate(300 360)">
          <rect x="0" y="0" width="44" height="40" rx="6" fill="#f2c230" stroke="#1a1d20" strokeWidth="2" />
          <circle cx="22" cy="20" r="10" fill="#1a1d20" />
          <rect x="44" y="30" width="160" height="7" fill="#f6e08a" stroke="#1a1d20" strokeWidth="1" />
        </g>
      </g>

      {/* 2 · Te orientamos: opciones */}
      <g className="ps-l on-2">
        {[
          { x: 130, C: MiniPergola, on: true },
          { x: 262, C: MiniRoof, on: false },
          { x: 394, C: MiniGlass, on: false },
        ].map(({ x, C, on }) => (
          <g key={x}>
            <rect x={x} y="110" width="116" height="104" fill="#fff" stroke={on ? 'var(--color-minio)' : '#d3d6d2'} strokeWidth={on ? 3 : 1.5} />
            <C x={x + 28} y={124} />
            <rect x={x + 18} y="182" width="80" height="7" fill={on ? '#1a1d20' : '#c9ccc8'} />
            <rect x={x + 30} y="195" width="56" height="5" fill="#e1e3e0" />
            {on && (
              <g transform={`translate(${x + 112} 110)`}>
                <circle r="15" fill="var(--color-minio)" />
                <path d="M-6 0 L-1 5 L7 -5" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            )}
          </g>
        ))}
      </g>

      {/* 1 · Nos cuentas tu proyecto: foto por WhatsApp */}
      <g className="ps-l on-1">
        <g transform="translate(372 56)">
          <rect x="0" y="0" width="180" height="340" rx="26" fill="#1a1d20" />
          <rect x="10" y="14" width="160" height="312" rx="18" fill="#eceae4" />
          <rect x="10" y="14" width="160" height="40" rx="18" fill="#2b3035" />
          <rect x="10" y="38" width="160" height="16" fill="#2b3035" />
          <circle cx="34" cy="34" r="10" fill="var(--color-minio)" />
          <rect x="52" y="28" width="70" height="6" fill="#fff" />
          <rect x="52" y="38" width="40" height="4" fill="#a9b0b5" />
          {/* Foto enviada */}
          <g transform="translate(58 70)">
            <rect x="0" y="0" width="102" height="96" fill="#d9f1d0" />
            <rect x="4" y="4" width="94" height="70" fill="#9fcbe8" />
            <rect x="4" y="54" width="94" height="20" fill="#bdb7ad" />
            <rect x="4" y="16" width="16" height="58" fill="#dfdeda" />
            <rect x="8" y="80" width="60" height="5" fill="#8aa37a" />
          </g>
          <rect x="58" y="176" width="102" height="34" fill="#d9f1d0" />
          <rect x="66" y="185" width="80" height="5" fill="#6f8f5e" />
          <rect x="66" y="195" width="50" height="5" fill="#6f8f5e" />
          <rect x="20" y="222" width="110" height="44" fill="#fff" />
          <rect x="28" y="232" width="86" height="5" fill="#a9b0b5" />
          <rect x="28" y="242" width="70" height="5" fill="#a9b0b5" />
          <rect x="28" y="252" width="40" height="5" fill="#a9b0b5" />
          <rect x="20" y="290" width="120" height="24" rx="12" fill="#fff" />
          <circle cx="155" cy="302" r="12" fill="var(--color-minio)" />
        </g>
        <g transform="translate(250 240)" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round">
          <path d="M0 0 C 40 -10, 80 -40, 110 -70" strokeDasharray="6 8" />
          <path d="M100 -76 L112 -72 L106 -60" />
        </g>
      </g>
    </svg>
  );
}
