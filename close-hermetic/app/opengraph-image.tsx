import { ImageResponse } from 'next/og';
import { BRAND_RED } from '@/components/layout/Logo';

export const alt = 'Close Hermetic · Cerramientos de aluminio y cerrajería metálica en Humanes de Madrid';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Imagen para compartir en redes y WhatsApp: plano técnico + mensaje principal. */
export default function OgImage() {
  const slats = Array.from({ length: 9 }, (_, i) => i);
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: '#1a1d20',
          backgroundImage: 'linear-gradient(#262a2e 1px, transparent 1px), linear-gradient(90deg, #262a2e 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          color: '#f6f6f3',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <svg width="56" height="64" viewBox="-260 -300 520 600">
            <path fill="#f6f6f3" d="M252.5 -71V-145.8L0 -291.6L-252.5 -145.8V145.8L0 291.6L252.5 145.8V71H223V128.8L0 257.5L-223 128.8V-128.8L0 -257.5L223 -128.8V-71Z" />
            <path fill="#f6f6f3" d="M163.4 -68A177 177 0 1 0 163.4 68H91.5A114 114 0 1 1 91.5 -68Z" />
            <path fill={BRAND_RED} d="M-32 -72Q0 -88 32 -72V72Q0 88 -32 72Z" />
            <path fill={BRAND_RED} d="M30 -32H170A6 6 0 0 1 176 -26V26A6 6 0 0 1 170 32H30Z" />
            <path fill={BRAND_RED} d="M223 -32H253V32H223Z" />
          </svg>
          <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: 4 }}>CLOSE HERMETIC</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 700 }}>
            <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.04, letterSpacing: -1 }}>Terrazas y patios que se disfrutan todo el año.</div>
            <div style={{ marginTop: 26, fontSize: 28, color: '#a9b0b5' }}>
              Pérgolas bioclimáticas · Techos móviles · Cortinas de cristal · Cerrajería
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: 300, borderTop: '10px solid #a9b0b5', paddingTop: 16 }}>
            {slats.map((i) => (
              <div key={i} style={{ height: 12, background: i % 3 === 0 ? BRAND_RED : '#565c61', transform: 'skewY(-8deg)', display: 'flex' }} />
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 24, color: '#a9b0b5' }}>Oficina y taller en Humanes de Madrid · closehermetic.es</div>
      </div>
    ),
    size,
  );
}
