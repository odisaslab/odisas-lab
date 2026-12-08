import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileBar } from '@/components/layout/MobileBar';
import { CookieConsent } from '@/components/cookies/CookieConsent';
import { RevealObserver } from '@/components/ui/RevealObserver';
import { JsonLd } from '@/components/ui/JsonLd';
import { site } from '@/data/site';
import { businessSchema, websiteSchema } from '@/lib/seo';

const archivo = localFont({
  src: './fonts/archivo-var.woff2',
  variable: '--font-archivo',
  weight: '100 900',
  display: 'swap',
  declarations: [{ prop: 'font-stretch', value: '62% 125%' }],
});

const plex = localFont({
  src: [
    { path: './fonts/plex-mono-400.woff2', weight: '400' },
    { path: './fonts/plex-mono-500.woff2', weight: '500' },
  ],
  variable: '--font-plex',
  display: 'swap',
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Cerramientos de terraza y cerrajería metálica en Madrid | Close Hermetic',
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: site.locale,
    siteName: site.name,
    url: site.url,
    title: 'Close Hermetic · Cerramientos de terraza y cerrajería metálica en Madrid',
    description: site.description,
  },
  robots: site.indexable ? { index: true, follow: true } : { index: false, follow: false },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#1a1d20',
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${archivo.variable} ${plex.variable}`} suppressHydrationWarning>
      <head>
        {/* Activa los revelados solo si hay JavaScript: sin JS el contenido se ve completo */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-minio focus:px-5 focus:py-3 focus:text-white"
        >
          Saltar al contenido
        </a>
        <Header />
        <main id="contenido" className="page-in">
          {children}
        </main>
        <Footer />
        <MobileBar />
        <CookieConsent />
        <RevealObserver />
        <JsonLd data={[businessSchema(), websiteSchema()]} />
      </body>
    </html>
  );
}
