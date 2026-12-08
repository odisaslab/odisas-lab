/**
 * Escenas ilustradas de cada servicio, en el mismo lenguaje que la terraza del hero.
 * Cada una cuenta en bucle lo que hace el producto. Se animan solo cuando un contenedor
 * [data-play] entra en pantalla (RevealObserver añade .is-play); con «reducir movimiento»
 * se quedan quietas en un fotograma representativo.
 * Los id de los degradados llevan prefijo por escena: cada escena aparece una vez por página.
 */

type SceneProps = { className?: string; title?: string };

const METAL = '#2b3035';
const METAL_HI = '#4a5157';

function Svg({ className = '', title, children }: SceneProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 640 420"
      preserveAspectRatio="xMidYMid slice"
      className={`svc-scene ${className}`}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {children}
    </svg>
  );
}

const rand = (i: number, s: number) => {
  const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/* ───────────── Pérgola bioclimática: el sol recorre el cielo y las lamas lo siguen ───────────── */
export function PergolaScene(props: SceneProps) {
  const slats = 10;
  const x0 = 64;
  const step = (576 - x0) / slats;
  return (
    <Svg {...props}>
      <defs>
        <linearGradient id="pg-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a6db3" />
          <stop offset="0.55" stopColor="#f0a36b" />
          <stop offset="1" stopColor="#ffd8a1" />
        </linearGradient>
        <radialGradient id="pg-sun">
          <stop offset="0" stopColor="#fffbe6" />
          <stop offset="0.3" stopColor="#ffe3a0" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffc56b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pg-slat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef0f1" />
          <stop offset="1" stopColor="#8f979d" />
        </linearGradient>
        <linearGradient id="pg-ray" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff1c4" stopOpacity="0.7" />
          <stop offset="1" stopColor="#ffe09a" stopOpacity="0.1" />
        </linearGradient>
        <clipPath id="pg-under">
          <rect x="40" y="176" width="560" height="244" />
        </clipPath>
      </defs>
      <rect width="640" height="420" fill="url(#pg-sky)" />
      {/* Sol en arco */}
      <g className="svc-anim pg-sun">
        <circle cx="320" cy="96" r="70" fill="url(#pg-sun)" />
        <circle cx="320" cy="96" r="22" fill="#fffdf3" />
      </g>
      {/* Jardín al fondo */}
      <g fill="#7a8f62">
        <circle cx="70" cy="300" r="46" />
        <circle cx="120" cy="290" r="36" />
        <circle cx="560" cy="296" r="50" />
        <circle cx="612" cy="306" r="38" />
      </g>
      <rect x="0" y="300" width="640" height="34" fill="#6a8256" />
      {/* Suelo */}
      <rect x="0" y="334" width="640" height="86" fill="#c9bfb0" />
      <g stroke="#000" strokeOpacity="0.1" strokeWidth="1.5">
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={i} x1={320 + (i - 6) * 28} y1="334" x2={320 + (i - 6) * 120} y2="420" />
        ))}
        <line x1="0" y1="360" x2="640" y2="360" />
        <line x1="0" y1="392" x2="640" y2="392" />
      </g>
      {/* Sombra y franjas de sol que se desplazan con el sol */}
      <rect x="40" y="334" width="560" height="86" fill="#3b2f2a" opacity="0.22" />
      <g clipPath="url(#pg-under)">
        <g className="svc-anim pg-rays" style={{ mixBlendMode: 'screen' }}>
          {Array.from({ length: slats + 1 }).map((_, i) => {
            const x = x0 + i * step;
            return <path key={i} d={`M${x - 8} 180H${x + 10}L${x + 14} 420H${x - 14}Z`} fill="url(#pg-ray)" />;
          })}
        </g>
      </g>
      {/* Mobiliario */}
      <g>
        <rect x="236" y="306" width="168" height="10" fill={METAL} />
        <rect x="250" y="316" width="6" height="40" fill={METAL} />
        <rect x="384" y="316" width="6" height="40" fill={METAL} />
        <rect x="296" y="290" width="16" height="16" rx="3" fill="#f6f6f3" />
        <path d="M318 306 q8 -22 22 -4" fill="#6f8f5e" />
        {[176, 432].map((x, i) => (
          <g key={x}>
            <rect x={x} y="300" width="40" height="8" rx="2" fill="#e7e3da" />
            <rect x={i ? x + 34 : x} y="262" width="6" height="46" fill={METAL} />
            <rect x={x + 4} y="308" width="4" height="48" fill={METAL} />
            <rect x={x + 32} y="308" width="4" height="48" fill={METAL} />
          </g>
        ))}
        <rect x="312" y="290" width="10" height="16" fill="var(--color-minio)" />
      </g>
      {/* Estructura */}
      <rect x="40" y="160" width="560" height="10" fill={METAL} />
      <rect x="40" y="186" width="560" height="10" fill={METAL} />
      <rect x="40" y="160" width="20" height="200" fill={METAL} />
      <rect x="580" y="160" width="20" height="200" fill={METAL} />
      <rect x="44" y="160" width="3" height="200" fill={METAL_HI} />
      <rect x="584" y="160" width="3" height="200" fill={METAL_HI} />
      {Array.from({ length: slats }).map((_, i) => (
        <rect
          key={i}
          className="svc-anim pg-slat"
          x={x0 + i * step + step / 2 - 22}
          y="173.5"
          width="44"
          height="9"
          rx="4.5"
          fill="url(#pg-slat)"
          stroke={METAL}
        />
      ))}
    </Svg>
  );
}

/* ───────────── Techo móvil: llueve con el techo cerrado y se abre cuando sale el sol ───────────── */
export function RoofScene(props: SceneProps) {
  const n = 4;
  const x0 = 96;
  const x1 = 580;
  const l = (x1 - x0) / n;
  const drops = Array.from({ length: 48 }, (_, i) => ({ x: rand(i, 1) * 660 - 10, y: rand(i, 2) * 420, len: 12 + rand(i, 3) * 12 }));
  return (
    <Svg {...props}>
      <defs>
        <linearGradient id="rf-blue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f7fc9" />
          <stop offset="1" stopColor="#bfe2f6" />
        </linearGradient>
        <linearGradient id="rf-grey" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a545c" />
          <stop offset="1" stopColor="#9ba5ab" />
        </linearGradient>
        <linearGradient id="rf-mod" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eceff1" />
          <stop offset="1" stopColor="#9aa2a8" />
        </linearGradient>
        <linearGradient id="rf-light" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff1c4" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff1c4" stopOpacity="0.05" />
        </linearGradient>
        <clipPath id="rf-out">
          <path d="M0 0H640V420H600V128H0Z" />
        </clipPath>
      </defs>
      <rect width="640" height="420" fill="url(#rf-blue)" />
      <g className="svc-anim rf-sun">
        <circle cx="470" cy="70" r="56" fill="#fff4c9" opacity="0.45" />
        <circle cx="470" cy="70" r="24" fill="#fffbec" />
      </g>
      <rect className="svc-anim rf-grey" width="640" height="420" fill="url(#rf-grey)" />
      <g className="svc-anim rf-grey" fill="#6c767d">
        <ellipse cx="180" cy="60" rx="120" ry="30" />
        <ellipse cx="250" cy="40" rx="70" ry="30" />
        <ellipse cx="500" cy="80" rx="130" ry="30" />
      </g>
      {/* Fondo */}
      <g fill="#97a9b6" opacity="0.7">
        <rect x="380" y="240" width="40" height="80" />
        <rect x="430" y="210" width="34" height="110" />
        <rect x="474" y="250" width="56" height="70" />
        <rect x="600" y="226" width="40" height="94" />
      </g>
      <rect x="0" y="300" width="640" height="20" fill="#6a8256" />
      {/* Fachada */}
      <rect x="0" y="40" width="80" height="300" fill="#dfdeda" />
      <rect x="18" y="170" width="46" height="150" fill={METAL} />
      <rect x="23" y="175" width="36" height="140" fill="#a9c9dd" />
      {/* Suelo */}
      <rect x="0" y="320" width="640" height="100" fill="#bdb7ad" />
      <g stroke="#000" strokeOpacity="0.1" strokeWidth="1.5">
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={i} x1={320 + (i - 6) * 28} y1="320" x2={320 + (i - 6) * 110} y2="420" />
        ))}
      </g>
      {/* Luz que entra cuando se abre */}
      <path className="svc-anim rf-light" d={`M${x0 + l} 136H${x1}L${x1 - 60} 420H${x0 + l - 60}Z`} fill="url(#rf-light)" />
      {/* Sofá */}
      <rect x="200" y="282" width="190" height="34" rx="6" fill="#3a4047" />
      <rect x="210" y="262" width="170" height="28" rx="7" fill="#e7e5df" />
      <rect x="200" y="292" width="190" height="26" rx="6" fill="#d9d6ce" />
      <rect x="236" y="268" width="34" height="24" rx="5" fill="var(--color-minio)" />
      <rect x="208" y="316" width="6" height="18" fill={METAL} />
      <rect x="376" y="316" width="6" height="18" fill={METAL} />
      {/* Guía y pilar */}
      <rect x="80" y="128" width="520" height="8" fill={METAL} />
      <rect x="580" y="128" width="20" height="206" fill={METAL} />
      <rect x="584" y="128" width="3" height="206" fill={METAL_HI} />
      {Array.from({ length: n }).map((_, i) => (
        <rect
          key={i}
          className="svc-anim rf-mod"
          style={{ ['--dx' as string]: `${-i * l}px` }}
          x={x0 + i * l + 2}
          y={118 - (n - 1 - i) * 5}
          width={l + 6}
          height="10"
          fill={i === 0 ? 'var(--color-minio)' : 'url(#rf-mod)'}
          stroke={METAL}
        />
      ))}
      {/* Lluvia: fuera de la cubierta */}
      <g className="svc-anim rf-rain" clipPath="url(#rf-out)">
        <g className="svc-fall">
          {[0, -420].map((oy) =>
            drops.map((d, i) => (
              <line key={`${oy}-${i}`} x1={d.x} y1={d.y + oy} x2={d.x - 3} y2={d.y + oy + d.len} stroke="#e1f0ff" strokeOpacity="0.8" strokeWidth="1.6" strokeLinecap="round" />
            )),
          )}
        </g>
      </g>
    </Svg>
  );
}

/* ───────────── Cortinas de cristal: se cierran frente a la ciudad y el viento deja de entrar ───────────── */
export function GlassScene(props: SceneProps) {
  const panels = 6;
  const x0 = 60;
  const x1 = 580;
  const w = (x1 - x0) / panels;
  return (
    <Svg {...props}>
      <defs>
        <linearGradient id="gl-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3f4f86" />
          <stop offset="0.6" stopColor="#e48a6c" />
          <stop offset="1" stopColor="#f8c98d" />
        </linearGradient>
        <linearGradient id="gl-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eaf7ff" stopOpacity="0.45" />
          <stop offset="0.5" stopColor="#bfe2f5" stopOpacity="0.16" />
          <stop offset="1" stopColor="#eaf7ff" stopOpacity="0.38" />
        </linearGradient>
      </defs>
      <rect width="640" height="420" fill="url(#gl-sky)" />
      <circle cx="430" cy="236" r="40" fill="#ffe3a8" opacity="0.9" />
      <circle cx="430" cy="236" r="80" fill="#ffd38a" opacity="0.25" />
      {/* Ciudad en dos planos */}
      <g fill="#8c6f83" opacity="0.8">
        {[
          [60, 210, 40],
          [110, 190, 30],
          [150, 220, 50],
          [220, 200, 34],
          [268, 230, 60],
          [340, 196, 30],
          [380, 216, 44],
          [470, 200, 36],
          [516, 224, 52],
          [576, 206, 40],
        ].map(([x, y, wd], i) => (
          <rect key={i} x={x} y={y} width={wd} height={290 - y} />
        ))}
      </g>
      <g fill="#5a4a63">
        {[
          [40, 250, 60],
          [120, 236, 44],
          [176, 262, 70],
          [262, 244, 40],
          [318, 258, 80],
          [410, 240, 50],
          [470, 256, 70],
          [550, 238, 60],
        ].map(([x, y, wd], i) => (
          <rect key={i} x={x} y={y} width={wd} height={290 - y} />
        ))}
      </g>
      {/* Viento */}
      <g className="svc-anim gl-wind" stroke="#fff" strokeOpacity="0.7" strokeWidth="2.5" fill="none" strokeLinecap="round">
        <path d="M660 120 C 560 110, 520 140, 420 130" pathLength={1} />
        <path d="M680 170 C 600 160, 540 190, 460 176" pathLength={1} />
        <path d="M660 80 C 600 74, 560 96, 500 90" pathLength={1} />
      </g>
      {/* Antepecho y suelo de la terraza */}
      <rect x="0" y="290" width="640" height="30" fill="#e3e1dc" />
      <rect x="0" y="286" width="640" height="6" fill={METAL} />
      <rect x="0" y="320" width="640" height="100" fill="#cfc8bd" />
      <g stroke="#000" strokeOpacity="0.1" strokeWidth="1.5">
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={i} x1={320 + (i - 6) * 30} y1="320" x2={320 + (i - 6) * 120} y2="420" />
        ))}
      </g>
      {/* Planta que se mueve con el viento mientras está abierto */}
      <g>
        <path d="M486 404 L492 360 H536 L542 404 Z" fill="#3b4045" />
        <g className="svc-anim gl-plant" fill="#5f7d52">
          <ellipse cx="500" cy="330" rx="11" ry="34" transform="rotate(-22 500 330)" />
          <ellipse cx="528" cy="326" rx="11" ry="36" transform="rotate(20 528 326)" />
          <ellipse cx="514" cy="318" rx="10" ry="40" />
        </g>
      </g>
      <g>
        <rect x="120" y="344" width="80" height="8" fill={METAL} />
        <rect x="126" y="352" width="5" height="40" fill={METAL} />
        <rect x="189" y="352" width="5" height="40" fill={METAL} />
        <rect x="150" y="330" width="14" height="14" rx="3" fill="#f6f6f3" />
      </g>
      {/* Paneles de vidrio */}
      {Array.from({ length: panels }).map((_, i) => {
        const x = x0 + i * w;
        return (
          <g key={i} className="svc-anim gl-panel" style={{ ['--dx' as string]: `${x0 + i * 6 - x}px` }}>
            <rect x={x + 1} y="52" width={w - 2} height="268" fill="url(#gl-glass)" stroke="#f1fbff" strokeOpacity="0.9" strokeWidth="1.5" />
            <path d={`M${x + 14} 130 L${x + 48} 84 M${x + 14} 168 L${x + 66} 98`} stroke="#fff" strokeOpacity="0.6" strokeWidth="2" />
          </g>
        );
      })}
      {/* Marco: techo, carril superior e inferior, paredes */}
      <rect x="0" y="0" width="640" height="42" fill="#e3e1dc" />
      <rect x="0" y="42" width="640" height="10" fill={METAL} />
      <rect x="0" y="316" width="640" height="6" fill={METAL} />
      <rect x="0" y="0" width="56" height="420" fill="#d6d4cf" />
      <rect x="584" y="0" width="56" height="420" fill="#d6d4cf" />
      <rect x="50" y="0" width="6" height="420" fill="#000" opacity="0.08" />
      <rect x="584" y="0" width="6" height="420" fill="#000" opacity="0.08" />
    </Svg>
  );
}

/* ───────────── Cerrajería: una cancela de forja a medida que se abre ───────────── */
function GateLeaf({ x, mirror }: { x: number; mirror?: boolean }) {
  const w = 156;
  const bars = 9;
  return (
    <g className={`svc-anim gt-leaf ${mirror ? 'gt-right' : 'gt-left'}`}>
      <path d={mirror ? `M${x} 112 Q${x + w * 0.45} 126 ${x + w} 150 V350 H${x} Z` : `M${x} 150 Q${x + w * 0.55} 126 ${x + w} 112 V350 H${x} Z`} fill="none" stroke={METAL} strokeWidth="7" strokeLinejoin="round" />
      <rect x={x} y="304" width={w} height="7" fill={METAL} />
      {Array.from({ length: bars }).map((_, i) => {
        const bx = x + (w / (bars + 1)) * (i + 1);
        const t = (bx - x) / w;
        const top = mirror ? 112 + 38 * t - 8 * Math.sin(Math.PI * t) : 150 - 38 * t - 8 * Math.sin(Math.PI * t);
        return (
          <g key={i}>
            <line x1={bx} y1={top} x2={bx} y2="350" stroke={METAL} strokeWidth="4" />
            <path d={`M${bx - 5} ${top + 2} L${bx} ${top - 12} L${bx + 5} ${top + 2} Z`} fill={METAL} />
          </g>
        );
      })}
      {/* Volutas de forja */}
      {[0.22, 0.5, 0.78].map((t) => {
        const cx = x + w * t;
        return (
          <path
            key={t}
            d={`M${cx - 16} 284 c 0 -14 16 -14 16 0 c 0 12 -14 12 -10 2 M${cx + 16} 284 c 0 -14 -16 -14 -16 0`}
            fill="none"
            stroke={METAL}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        );
      })}
      {mirror && <rect x={x + 6} y="226" width="7" height="22" rx="2" fill="var(--color-minio)" />}
    </g>
  );
}

export function GateScene(props: SceneProps) {
  return (
    <Svg {...props}>
      <defs>
        <linearGradient id="gt-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5f9fd8" />
          <stop offset="1" stopColor="#dbeef8" />
        </linearGradient>
        <linearGradient id="gt-stone" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#d9d5ce" />
          <stop offset="1" stopColor="#b9b4ab" />
        </linearGradient>
      </defs>
      <rect width="640" height="420" fill="url(#gt-sky)" />
      <g fill="#fff" opacity="0.8">
        <ellipse cx="140" cy="70" rx="60" ry="14" />
        <ellipse cx="500" cy="50" rx="80" ry="16" />
      </g>
      {/* Casa al fondo */}
      <path d="M220 200 L320 140 L420 200 Z" fill="#7d4a3c" />
      <rect x="236" y="198" width="168" height="120" fill="#ece8df" />
      <rect x="300" y="250" width="40" height="68" fill="#5a4038" />
      <rect x="252" y="222" width="30" height="28" fill="#a9c9dd" stroke="#fff" strokeWidth="3" />
      <rect x="358" y="222" width="30" height="28" fill="#a9c9dd" stroke="#fff" strokeWidth="3" />
      {/* Jardín y camino */}
      <rect x="0" y="300" width="640" height="120" fill="#7c9a63" />
      <path d="M300 318 H340 L410 420 H230 Z" fill="#d8cfbf" />
      <g fill="#5d7a4b">
        <circle cx="160" cy="290" r="34" />
        <circle cx="200" cy="300" r="26" />
        <circle cx="470" cy="292" r="32" />
        <circle cx="440" cy="302" r="22" />
      </g>
      {/* Muro y pilares */}
      <rect x="0" y="260" width="146" height="100" fill="url(#gt-stone)" />
      <rect x="494" y="260" width="146" height="100" fill="url(#gt-stone)" />
      <g stroke="#000" strokeOpacity="0.08">
        {[280, 300, 320, 340].map((y) => (
          <g key={y}>
            <line x1="0" y1={y} x2="146" y2={y} />
            <line x1="494" y1={y} x2="640" y2={y} />
          </g>
        ))}
      </g>
      <rect x="126" y="96" width="34" height="270" fill="url(#gt-stone)" />
      <rect x="480" y="96" width="34" height="270" fill="url(#gt-stone)" />
      <rect x="120" y="86" width="46" height="14" fill="#c8c3ba" />
      <rect x="474" y="86" width="46" height="14" fill="#c8c3ba" />
      {/* Suelo delantero */}
      <rect x="0" y="360" width="640" height="60" fill="#cfc6b6" />
      {/* Hojas de la cancela */}
      <GateLeaf x={164} />
      <GateLeaf x={320} mirror />
      <g className="svc-anim gt-spark" fill="#ffcf6b">
        {Array.from({ length: 7 }).map((_, i) => (
          <circle key={i} cx={316 + rand(i, 4) * 10} cy={230 + rand(i, 5) * 10} r={1.4 + rand(i, 6) * 1.6} style={{ ['--sx' as string]: `${(rand(i, 7) - 0.5) * 60}px`, ['--sy' as string]: `${-10 - rand(i, 8) * 40}px` }} />
        ))}
      </g>
    </Svg>
  );
}
