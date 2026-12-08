'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { CloudRain, Moon, Snowflake, Sun } from 'lucide-react';

/**
 * Escena ilustrada del hero: una terraza con pérgola bioclimática a lo largo del año.
 * Cada «tiempo» cambia la orientación de las lamas, el cielo y, en frío, cierra las cortinas
 * de cristal. Es una ilustración (no una foto de obra) y solo muestra cómo funciona el producto.
 *
 * El cambio de escena se hace con un atributo data-scene y CSS: React no vuelve a pintar el SVG.
 * Las escenas avanzan solas mientras la escena está en pantalla; al elegir una, se detienen.
 */

const SCENES = [
  { id: 'sol', label: 'Sol', icon: Sun, caption: 'Lamas orientadas: sombra fresca y el aire circula.' },
  { id: 'lluvia', label: 'Lluvia', icon: CloudRain, caption: 'Lamas cerradas: el agua se recoge y baja por la estructura.' },
  { id: 'frio', label: 'Frío', icon: Snowflake, caption: 'Cortinas de cristal cerradas: a resguardo del viento.' },
  { id: 'noche', label: 'Noche', icon: Moon, caption: 'Lamas abiertas: la terraza sigue en uso bajo las estrellas.' },
] as const;

const DURATION = 5200;

/* Geometría (viewBox 800 × 600) */
const WALL = 112;
const POST = 676;
const BEAM_TOP = 196;
const BEAM_BOTTOM = 236;
const FLOOR = 470;
const SLATS = 12;
const STEP = (POST - WALL) / SLATS;
const PANELS = 7;
const PANEL_W = (POST - WALL) / PANELS;

/** Pseudoaleatorio determinista: mismo resultado en servidor y cliente. */
const rand = (i: number, s: number) => {
  const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const drops = Array.from({ length: 70 }, (_, i) => ({ x: rand(i, 1) * 820 - 10, y: rand(i, 2) * 600, l: 14 + rand(i, 3) * 14 }));
const flakes = Array.from({ length: 46 }, (_, i) => ({ x: rand(i, 4) * 820, y: rand(i, 5) * 600, r: 1.4 + rand(i, 6) * 2 }));
const stars = Array.from({ length: 34 }, (_, i) => ({ x: rand(i, 7) * 800, y: rand(i, 8) * 330, r: 0.6 + rand(i, 9) * 1.3, d: rand(i, 10) * 3 }));

export function SceneSvg() {
  return (
    <svg viewBox="0 0 800 600" className="block h-auto w-full" aria-hidden preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="ts-sky-sol" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f7fc9" />
          <stop offset="0.62" stopColor="#9fd0ef" />
          <stop offset="1" stopColor="#f6dfb4" />
        </linearGradient>
        <linearGradient id="ts-sky-lluvia" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4b555d" />
          <stop offset="1" stopColor="#9aa4aa" />
        </linearGradient>
        <linearGradient id="ts-sky-frio" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fa9bc" />
          <stop offset="1" stopColor="#e3ebf0" />
        </linearGradient>
        <linearGradient id="ts-sky-noche" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#070f1c" />
          <stop offset="0.7" stopColor="#1b2c45" />
          <stop offset="1" stopColor="#3a3550" />
        </linearGradient>
        <linearGradient id="ts-slat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e6e9eb" />
          <stop offset="1" stopColor="#8c949a" />
        </linearGradient>
        <linearGradient id="ts-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3d434a" />
          <stop offset="1" stopColor="#24282d" />
        </linearGradient>
        <linearGradient id="ts-ray" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff3c9" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ffe7a3" stopOpacity="0.15" />
        </linearGradient>
        <linearGradient id="ts-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e9f7ff" stopOpacity="0.5" />
          <stop offset="0.5" stopColor="#bfe2f5" stopOpacity="0.22" />
          <stop offset="1" stopColor="#e9f7ff" stopOpacity="0.4" />
        </linearGradient>
        <radialGradient id="ts-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff8dc" />
          <stop offset="0.35" stopColor="#ffe9a6" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffe08a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ts-lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffd88f" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffb85c" stopOpacity="0" />
        </radialGradient>
        <mask id="ts-moon">
          <rect width="800" height="600" fill="#000" />
          <circle cx="612" cy="104" r="26" fill="#fff" />
          <circle cx="624" cy="96" r="23" fill="#000" />
        </mask>
        <clipPath id="ts-outside">
          <path d={`M0 0H800V600H${POST + 24}V${BEAM_TOP}H0Z`} />
        </clipPath>
        <clipPath id="ts-deck">
          <rect x="0" y={FLOOR} width="800" height={600 - FLOOR} />
        </clipPath>
      </defs>

      {/* Cielos: se funden entre escenas */}
      <rect className="ts-layer ts-sol" width="800" height="600" fill="url(#ts-sky-sol)" />
      <rect className="ts-layer ts-lluvia" width="800" height="600" fill="url(#ts-sky-lluvia)" />
      <rect className="ts-layer ts-frio" width="800" height="600" fill="url(#ts-sky-frio)" />
      <rect className="ts-layer ts-noche" width="800" height="600" fill="url(#ts-sky-noche)" />

      {/* Sol, luna y estrellas */}
      <g className="ts-layer ts-sol">
        <circle cx="640" cy="104" r="110" fill="url(#ts-sun)" className="ts-pulse" />
        <circle cx="640" cy="104" r="34" fill="#fffaf0" />
      </g>
      <g className="ts-layer ts-noche">
        {stars.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" className="ts-twinkle" style={{ animationDelay: `${s.d}s` }} />
        ))}
        <rect width="800" height="600" fill="#f4ecd6" mask="url(#ts-moon)" />
      </g>

      {/* Nubes */}
      <g className="ts-layer ts-lluvia ts-drift" fill="#6f7a82">
        <ellipse cx="160" cy="90" rx="120" ry="34" />
        <ellipse cx="230" cy="66" rx="80" ry="36" />
        <ellipse cx="560" cy="120" rx="150" ry="36" />
        <ellipse cx="640" cy="92" rx="90" ry="38" />
      </g>
      <g className="ts-layer ts-frio ts-drift" fill="#f3f7fa" fillOpacity="0.8">
        <ellipse cx="200" cy="110" rx="110" ry="26" />
        <ellipse cx="600" cy="80" rx="130" ry="28" />
      </g>

      {/* Ciudad al fondo */}
      <g className="ts-tint" style={{ fill: 'var(--ts-city)' }}>
        {[
          [300, 380, 46],
          [350, 352, 30],
          [384, 392, 54],
          [442, 364, 36],
          [482, 398, 60],
          [546, 340, 28],
          [578, 376, 50],
          [632, 360, 40],
          [676, 390, 70],
          [750, 350, 50],
        ].map(([x, y, w], i) => (
          <rect key={i} x={x} y={y} width={w} height={FLOOR - y} />
        ))}
      </g>
      <g className="ts-layer ts-noche" fill="#ffcf7a">
        {[
          [312, 396],
          [396, 410],
          [404, 430],
          [456, 380],
          [498, 420],
          [590, 396],
          [646, 384],
          [690, 410],
          [762, 372],
        ].map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="6" height="8" opacity="0.85" />
        ))}
      </g>
      <rect className="ts-tint" x="0" y={FLOOR - 26} width="800" height="26" style={{ fill: 'var(--ts-hedge)' }} />

      {/* Fachada con puerta acristalada */}
      <rect className="ts-tint" x="0" y="60" width={WALL} height={FLOOR - 60} style={{ fill: 'var(--ts-wall)' }} />
      <rect x={WALL - 6} y="60" width="6" height={FLOOR - 60} fill="#000" opacity="0.12" />
      <rect x="20" y="250" width="72" height={FLOOR - 250} fill="#2a2f34" />
      <rect className="ts-tint" x="26" y="256" width="60" height={FLOOR - 262} style={{ fill: 'var(--ts-door)' }} />
      <line x1="56" y1="256" x2="56" y2={FLOOR} stroke="#2a2f34" strokeWidth="3" />
      <path d="M32 270 L48 262 M32 290 L60 276" stroke="#fff" strokeOpacity="0.35" strokeWidth="2" />

      {/* Suelo de la terraza con fuga */}
      <rect className="ts-tint" x="0" y={FLOOR} width="800" height={600 - FLOOR} style={{ fill: 'var(--ts-deck)' }} />
      <g clipPath="url(#ts-deck)" stroke="#000" strokeOpacity="0.12" strokeWidth="1.5">
        {Array.from({ length: 15 }).map((_, i) => (
          <line key={i} x1={400 + (i - 7) * 30} y1={FLOOR} x2={400 + (i - 7) * 150} y2="600" />
        ))}
        {[494, 524, 562].map((y) => (
          <line key={y} x1="0" y1={y} x2="800" y2={y} />
        ))}
      </g>

      {/* Sombra de la pérgola sobre el suelo y franjas de sol entre lamas */}
      <path className="ts-layer ts-sol" d={`M${WALL} ${FLOOR}H${POST - 30}L${POST - 120} 600H${WALL - 60}Z`} fill="#1a1d20" fillOpacity="0.2" />
      <g className="ts-layer ts-sol ts-rays">
        {Array.from({ length: SLATS - 1 }).map((_, i) => {
          const x = WALL + (i + 1) * STEP;
          return (
            <path
              key={i}
              d={`M${x - 6} ${BEAM_BOTTOM}H${x + 12}L${x - 92} ${FLOOR + 40}H${x - 116}Z`}
              fill="url(#ts-ray)"
            />
          );
        })}
      </g>

      {/* Mobiliario */}
      <g className="ts-tint">
        {/* Maceta */}
        <path d="M128 470 L134 430 H170 L176 470 Z" fill="#3b4045" />
        <g fill="#5f7d52">
          <ellipse cx="140" cy="404" rx="10" ry="30" transform="rotate(-24 140 404)" />
          <ellipse cx="164" cy="400" rx="10" ry="32" transform="rotate(20 164 400)" />
          <ellipse cx="152" cy="392" rx="9" ry="36" />
        </g>
        {/* Sofá */}
        <rect x="236" y="396" width="236" height="44" rx="6" fill="#3a4047" />
        <rect x="248" y="372" width="212" height="34" rx="8" fill="#e7e5df" />
        <rect x="236" y="410" width="236" height="34" rx="6" fill="#d9d6ce" />
        <rect x="226" y="398" width="22" height="50" rx="6" fill="#3a4047" />
        <rect x="460" y="398" width="22" height="50" rx="6" fill="#3a4047" />
        <rect x="244" y="446" width="8" height="24" fill="#2b3035" />
        <rect x="456" y="446" width="8" height="24" fill="#2b3035" />
        <rect x="280" y="380" width="44" height="30" rx="6" fill="var(--color-minio)" />
        {/* Mesa baja */}
        <rect x="508" y="430" width="96" height="8" fill="#2b3035" />
        <rect x="516" y="438" width="5" height="32" fill="#2b3035" />
        <rect x="591" y="438" width="5" height="32" fill="#2b3035" />
        <rect x="548" y="418" width="16" height="12" rx="2" fill="#e7e5df" />
        {/* Lámpara de pie */}
        <rect x="636" y="310" width="4" height="160" fill="#2b3035" />
        <path d="M620 312 H656 L648 290 H628 Z" fill="#e7e5df" />
        <rect x="626" y="466" width="24" height="4" fill="#2b3035" />
      </g>

      {/* Pérgola: viga, pilar y lamas */}
      <rect x={WALL} y={BEAM_TOP} width={POST + 24 - WALL} height={BEAM_BOTTOM - BEAM_TOP} fill="#1d2125" opacity="0.18" />
      <rect x={WALL} y={BEAM_BOTTOM - 8} width={POST + 24 - WALL} height="8" fill="url(#ts-beam)" />
      <rect x={WALL} y={BEAM_TOP - 6} width={POST + 24 - WALL} height="6" fill="url(#ts-beam)" />
      <rect x={POST} y={BEAM_TOP - 6} width="24" height={FLOOR - BEAM_TOP + 6} fill="url(#ts-beam)" />
      <rect x={POST + 2} y={BEAM_TOP} width="3" height={FLOOR - BEAM_TOP} fill="#fff" opacity="0.12" />
      <g className="ts-layer ts-lluvia">
        <line x1={POST + 12} y1={BEAM_BOTTOM} x2={POST + 12} y2={FLOOR - 4} stroke="#8fd0ff" strokeWidth="3" strokeLinecap="round" className="ts-flow" pathLength={100} />
        <ellipse cx={POST + 12} cy={FLOOR + 3} rx="16" ry="3" fill="#8fd0ff" opacity="0.5" />
      </g>
      <g>
        {Array.from({ length: SLATS }).map((_, i) => (
          <rect
            key={i}
            className="ts-slat"
            x={WALL + i * STEP + STEP / 2 - 22}
            y={(BEAM_TOP + BEAM_BOTTOM) / 2 - 4.5}
            width="44"
            height="9"
            rx="4.5"
            fill="url(#ts-slat)"
            stroke="#2b3035"
            strokeWidth="1"
          />
        ))}
      </g>

      {/* Cortinas de cristal: recogidas junto al pilar salvo en frío */}
      <g>
        {Array.from({ length: PANELS }).map((_, i) => {
          const x = WALL + i * PANEL_W;
          const dx = POST - 6 * (PANELS - 1 - i) - (x + PANEL_W);
          return (
            <g key={i} className="ts-panel" style={{ ['--dx' as string]: `${dx}px`, ['--i' as string]: PANELS - 1 - i }}>
              <rect x={x + 1} y={BEAM_BOTTOM + 2} width={PANEL_W - 2} height={FLOOR - BEAM_BOTTOM - 4} fill="url(#ts-glass)" stroke="#dff3ff" strokeOpacity="0.85" strokeWidth="1.5" />
              <path d={`M${x + 14} ${BEAM_BOTTOM + 70} L${x + 44} ${BEAM_BOTTOM + 30} M${x + 14} ${BEAM_BOTTOM + 104} L${x + 62} ${BEAM_BOTTOM + 40}`} stroke="#fff" strokeOpacity="0.55" strokeWidth="2" />
            </g>
          );
        })}
      </g>

      {/* Luz de noche: penumbra general y focos cálidos */}
      <rect className="ts-shade" width="800" height="600" fill="#08111f" />
      <g className="ts-layer ts-noche">
        <circle cx="638" cy="318" r="120" fill="url(#ts-lamp)" />
        <ellipse cx="560" cy={FLOOR + 22} rx="170" ry="26" fill="url(#ts-lamp)" />
        <path d="M620 312 H656 L648 290 H628 Z" fill="#fff1cf" />
        <rect x="26" y="256" width="60" height={FLOOR - 262} fill="#ffcf85" opacity="0.85" />
        <path d={`M86 ${FLOOR} L200 600 H0 V${FLOOR} Z`} fill="#ffcf85" opacity="0.12" />
      </g>

      {/* Lluvia y nieve: solo fuera de la cubierta */}
      <g clipPath="url(#ts-outside)">
        <g className="ts-layer ts-lluvia">
          <g className="ts-fall ts-fall-rain">
            {[0, -600].map((oy) =>
              drops.map((d, i) => (
                <line key={`${oy}-${i}`} x1={d.x} y1={d.y + oy} x2={d.x - 4} y2={d.y + oy + d.l} stroke="#dbeeff" strokeOpacity="0.75" strokeWidth="1.6" strokeLinecap="round" />
              )),
            )}
          </g>
        </g>
        <g className="ts-layer ts-frio">
          <g className="ts-fall ts-fall-snow">
            {[0, -600].map((oy) =>
              flakes.map((f, i) => <circle key={`${oy}-${i}`} cx={f.x} cy={f.y + oy} r={f.r} fill="#fff" opacity="0.9" />),
            )}
          </g>
        </g>
      </g>
      {/* Salpicaduras sobre las lamas cerradas */}
      <g className="ts-layer ts-lluvia" fill="#dbeeff">
        {Array.from({ length: 9 }).map((_, i) => (
          <circle key={i} cx={WALL + 40 + i * 64} cy={BEAM_TOP - 10} r="2" className="ts-splash" style={{ animationDelay: `${(i % 4) * 0.22}s` }} />
        ))}
      </g>
    </svg>
  );
}

export function TerraceScene({ className = '' }: { className?: string }) {
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  const [visible, setVisible] = useState(true);
  const [reduced, setReduced] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const el = root.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playing = auto && visible && !reduced;
  const next = useCallback(() => setIndex((i) => (i + 1) % SCENES.length), []);

  const choose = (i: number) => {
    setAuto(false);
    setIndex(i);
  };

  const scene = SCENES[index];

  return (
    <div ref={root} className={className}>
      <figure
        className="ts-scene relative -mx-5 overflow-hidden bg-graphite sm:mx-0"
        data-scene={scene.id}
        aria-label={`Ilustración de una terraza con pérgola bioclimática. ${scene.label}: ${scene.caption}`}
        role="img"
      >
        <SceneSvg />
        <figcaption className="label pointer-events-none absolute left-3 top-3 bg-ink/75 px-2 py-1 text-[0.65rem] text-white backdrop-blur-sm sm:left-4 sm:top-4">
          Ilustración · así funciona
        </figcaption>
      </figure>

      <div className="mt-4 grid grid-cols-4 gap-1.5" role="group" aria-label="Elige el tiempo">
        {SCENES.map((s, i) => {
          const active = i === index;
          return (
            <button
              key={s.id}
              type="button"
              aria-pressed={active}
              onClick={() => choose(i)}
              className={`relative flex min-h-12 items-center justify-center gap-2 overflow-hidden border px-2 text-sm font-semibold transition-colors duration-300 ${
                active ? 'border-white bg-white text-ink' : 'border-line-dark text-steel-light hover:border-steel-light hover:text-white'
              }`}
            >
              <s.icon aria-hidden className="size-4 shrink-0" strokeWidth={2} />
              <span>{s.label}</span>
              {active && playing && (
                <span
                  key={`${index}-${auto}`}
                  aria-hidden
                  className="ts-progress absolute bottom-0 left-0 h-[3px] w-full origin-left bg-minio"
                  style={{ animationDuration: `${DURATION}ms` }}
                  onAnimationEnd={next}
                />
              )}
            </button>
          );
        })}
      </div>
      <p className="mt-3 min-h-[3em] text-[0.95rem] text-steel-light sm:min-h-0">
        <span className="font-semibold text-white">{scene.label}.</span> {scene.caption}
      </p>
    </div>
  );
}
