import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Logo } from './Logo';
import { services } from '@/data/services';
import { contact, fullAddress, hours, site, telLink, whatsappLink } from '@/data/site';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { InstagramIcon } from '@/components/ui/InstagramIcon';
import { CookieSettingsButton } from '@/components/cookies/CookieSettingsButton';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark border-t border-line-dark bg-ink pb-24 text-white md:pb-0">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] lg:py-20">
        <div>
          <Logo />
          <p className="mt-6 max-w-sm text-steel-light">
            Cerramientos de aluminio y cerrajería metálica a medida, con oficina y taller en Humanes de Madrid.
          </p>
          <Link href="/presupuesto" className="btn btn-primary btn-sm mt-7">
            Solicitar presupuesto
          </Link>
        </div>

        <nav aria-label="Servicios">
          <h2 className="label text-steel-light">Servicios</h2>
          <ul className="mt-4 space-y-2.5">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/servicios/${s.slug}`} className="link-underline">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Empresa">
          <h2 className="label text-steel-light">Empresa</h2>
          <ul className="mt-4 space-y-2.5">
            <li><Link href="/proyectos" className="link-underline">Proyectos</Link></li>
            <li><Link href="/nosotros" className="link-underline">Nosotros</Link></li>
            <li><Link href="/contacto" className="link-underline">Contacto</Link></li>
            <li><Link href="/presupuesto" className="link-underline">Preparar mi presupuesto</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="label text-steel-light">Contacto</h2>
          <ul className="mt-4 space-y-3">
            {contact.phones.map((p, i) => (
              <li key={p.e164}>
                <a href={telLink(i)} className="flex items-center gap-3 tabular-nums hover:text-minio-bright">
                  <Phone aria-hidden className="size-4 text-minio-bright" /> {p.display}
                </a>
              </li>
            ))}
            <li>
              <a href={whatsappLink('Hola, os escribo desde la web.')} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-minio-bright">
                <WhatsAppIcon className="size-4 text-minio-bright" /> WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="flex items-center gap-3 hover:text-minio-bright">
                <Mail aria-hidden className="size-4 text-minio-bright" /> {contact.email}
              </a>
            </li>
            <li>
              <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-minio-bright">
                <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-minio-bright" /> {fullAddress}
              </a>
            </li>
            <li>
              <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-minio-bright">
                <InstagramIcon className="size-4 text-minio-bright" /> {contact.instagramHandle}
              </a>
            </li>
          </ul>
          <p className="mt-5 text-sm text-steel-light">
            Oficina: {hours.office.map((h) => `${h.days.toLowerCase()}, ${h.time}`).join(' · ')}
          </p>
        </div>
      </div>

      <div className="border-t border-line-dark">
        <div className="wrap flex flex-col gap-4 py-6 text-sm text-steel-light md:flex-row md:items-center md:justify-between">
          <p>© {year} {site.legalBrand}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/aviso-legal" className="hover:text-white">Aviso legal</Link></li>
            <li><Link href="/politica-de-privacidad" className="hover:text-white">Privacidad</Link></li>
            <li><Link href="/politica-de-cookies" className="hover:text-white">Cookies</Link></li>
            <li><CookieSettingsButton className="hover:text-white" /></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
