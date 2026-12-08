/** Piezas ilustradas para la sección «Aluminio + Hierro»: un perfil de lama extruido y una voluta de forja. */
export function AluminiumProfile({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 190" className={className} aria-hidden>
      <defs>
        <linearGradient id="al-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.5" stopColor="#d5dade" />
          <stop offset="1" stopColor="#f4f6f7" />
        </linearGradient>
        <linearGradient id="al-side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9aa3a9" />
          <stop offset="1" stopColor="#c3c9cd" />
        </linearGradient>
        <linearGradient id="al-face" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e9ecee" />
          <stop offset="1" stopColor="#a3abb1" />
        </linearGradient>
      </defs>
      <ellipse cx="150" cy="168" rx="130" ry="12" fill="#1a1d20" opacity="0.18" />
      {/* Cuerpo extruido */}
      <path d="M38 96 L196 20 L262 20 Q280 20 280 38 L122 114 Q104 114 104 96 Z" fill="url(#al-top)" />
      <path d="M122 114 L280 38 L280 52 Q280 70 262 70 L104 146 Q122 146 122 128 Z" fill="url(#al-side)" />
      {/* Cara de corte: lama con cámara interior */}
      <rect x="20" y="96" width="102" height="50" rx="25" fill="url(#al-face)" stroke="#7d868c" strokeWidth="1.5" />
      <rect x="34" y="108" width="74" height="26" rx="13" fill="#5d666c" />
      <rect x="40" y="113" width="62" height="5" rx="2.5" fill="#fff" opacity="0.25" />
      <path d="M70 92 L228 18" stroke="#fff" strokeWidth="3" opacity="0.9" />
    </svg>
  );
}

export function ForgedScroll({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 220" className={className} aria-hidden>
      <defs>
        <linearGradient id="fe-hot" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#15181b" />
          <stop offset="0.55" stopColor="#3a3e43" />
          <stop offset="0.82" stopColor="#c5462a" />
          <stop offset="1" stopColor="#ffb347" />
        </linearGradient>
        <radialGradient id="fe-glow">
          <stop offset="0" stopColor="#ffb347" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ff5a2a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="196" cy="122" r="70" fill="url(#fe-glow)" className="fe-pulse" />
      <path
        d="M30 200 C 30 90, 120 40, 200 50 C 270 60, 280 150, 220 168 C 170 182, 140 140, 168 116 C 186 100, 212 112, 204 130"
        fill="none"
        stroke="url(#fe-hot)"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <path d="M44 190 C 46 110, 120 62, 196 66" fill="none" stroke="#fff" strokeOpacity="0.12" strokeWidth="3" strokeLinecap="round" />
      <g className="fe-sparks" fill="#ffcf6b">
        {[
          [204, 126, -40, -60],
          [206, 128, 30, -70],
          [200, 124, 60, -30],
          [204, 130, -60, -20],
          [208, 126, 10, -90],
          [202, 128, 70, -60],
        ].map(([x, y, dx, dy], i) => (
          <circle key={i} cx={x} cy={y} r={i % 2 ? 2.2 : 3} style={{ ['--sx' as string]: `${dx}px`, ['--sy' as string]: `${dy}px`, animationDelay: `${i * 0.27}s` }} />
        ))}
      </g>
    </svg>
  );
}
