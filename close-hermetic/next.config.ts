import path from 'node:path';
import type { NextConfig } from 'next';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  {
    key: 'Content-Security-Policy',
    value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'",
  },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // El proyecto vive dentro de otro repositorio con su propio package-lock.json
  turbopack: { root: path.resolve(__dirname) },
  outputFileTracingRoot: path.resolve(__dirname),
  serverExternalPackages: ['nodemailer'],
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async headers() {
    // Vistas previas de Vercel: fuera de Google para no competir con el dominio real
    const preview = process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production';
    const headers = preview ? [...securityHeaders, { key: 'X-Robots-Tag', value: 'noindex, nofollow' }] : securityHeaders;
    return [{ source: '/(.*)', headers }];
  },
  async redirects() {
    // URLs de la web anterior que Google tiene indexadas: se conservan con 301.
    return [
      { source: '/cortina-cristal', destination: '/servicios/cortinas-de-cristal', permanent: true },
      { source: '/techo-movil', destination: '/servicios/techos-moviles', permanent: true },
      { source: '/pergola-bioclimatica', destination: '/servicios/pergolas-bioclimaticas', permanent: true },
    ];
  },
};

export default nextConfig;
