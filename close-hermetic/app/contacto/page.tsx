import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CalendarClock, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { contact, fullAddress, hours, telLink, whatsappLink } from '@/data/site';
import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { InstagramIcon } from '@/components/ui/InstagramIcon';
import { ContactForm } from '@/components/forms/ContactForm';
import { CallbackForm } from '@/components/forms/CallbackForm';

export const metadata: Metadata = pageMetadata({
  title: 'Contacto: teléfono, WhatsApp y oficina en Humanes de Madrid',
  description: `Habla con Close Hermetic: ${contact.phones[0].display}, WhatsApp o email. Oficina y taller en ${fullAddress}. Pide presupuesto o que te llamemos.`,
  path: '/contacto',
});

export default function ContactPage() {
  const channels = [
    { icon: Phone, label: 'Teléfono', value: contact.phones[0].display, extra: contact.phones[1].display, href: telLink(0), extraHref: telLink(1) },
    { icon: WhatsAppIcon, label: 'WhatsApp', value: 'Escríbenos o envía fotos', href: whatsappLink('Hola, quiero hacer una consulta.'), external: true },
    { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
    { icon: InstagramIcon, label: 'Instagram', value: contact.instagramHandle, href: contact.instagram, external: true },
  ];

  return (
    <>
      <section className="on-dark blueprint bg-ink text-white">
        <div className="wrap py-14 md:py-20">
          <Breadcrumbs dark items={[{ name: 'Contacto', path: '/contacto' }]} />
          <h1 className="display t-1 mt-6 max-w-[16ch]">Hablemos de tu proyecto</h1>
          <p className="lead mt-5 max-w-[52ch] text-steel-light">
            Llámanos, escríbenos por WhatsApp o déjanos un mensaje con fotos. Si ya sabes lo que quieres, el asistente de presupuesto es lo más rápido.
          </p>
          <ul className="mt-10 grid gap-px bg-line-dark sm:grid-cols-2 lg:grid-cols-4">
            {channels.map((c) => (
              <li key={c.label} className="bg-ink">
                <a
                  href={c.href}
                  {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="flex h-full items-start gap-4 border border-line-dark p-5 transition-colors hover:border-steel-light"
                >
                  <c.icon className="mt-0.5 size-5 shrink-0 text-minio-bright" />
                  <span>
                    <span className="block text-sm text-steel-light">{c.label}</span>
                    <span className="block font-semibold tabular-nums">{c.value}</span>
                  </span>
                </a>
                {c.extra && (
                  <a href={c.extraHref} className="block py-3 pr-5 pl-14 text-sm text-steel-light underline-offset-4 hover:underline">
                    También: <span className="tabular-nums">{c.extra}</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="wrap grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div>
            <h2 className="display t-2">Escríbenos</h2>
            <p className="mt-3 max-w-[52ch] text-steel">Cuéntanos qué necesitas. Puedes adjuntar hasta 4 fotos o planos.</p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          <aside className="grid content-start gap-8">
            <Link href="/presupuesto" className="group flex items-center justify-between gap-6 bg-minio p-6 text-white transition-colors hover:bg-minio-dark">
              <span>
                <span className="block text-xl font-bold [font-stretch:110%]">Preparar mi presupuesto</span>
                <span className="mt-1 block">6 pasos cortos · con fotos · sin compromiso</span>
              </span>
              <ArrowRight aria-hidden className="size-6 shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>

            <div className="border border-line bg-paper p-6">
              <h2 className="display t-3">¿Prefieres que te llamemos?</h2>
              <p className="mt-2 text-steel">Déjanos tu teléfono y la franja que mejor te venga.</p>
              <div className="mt-5">
                <CallbackForm idPrefix="cc" />
              </div>
              {contact.bookingUrl && (
                <a href={contact.bookingUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 font-semibold underline">
                  <CalendarClock aria-hidden className="size-4" /> Reservar una llamada en el calendario
                </a>
              )}
            </div>

            <div>
              <h2 className="display t-3 flex items-center gap-2">
                <MapPin aria-hidden className="size-5 text-minio" /> Oficina y taller
              </h2>
              <address className="mt-3 not-italic">{fullAddress}</address>
              <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-underline mt-2 inline-block font-semibold">
                Cómo llegar (Google Maps)
              </a>
              <h3 className="mt-7 flex items-center gap-2 font-semibold">
                <Clock aria-hidden className="size-4 text-minio" /> Horario de oficina
              </h3>
              <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-steel">
                {hours.office.map((h) => (
                  <div key={h.days} className="contents">
                    <dt>{h.days}</dt>
                    <dd className="tabular-nums">{h.time}</dd>
                  </div>
                ))}
              </dl>
              <h3 className="mt-5 font-semibold">Horario de taller</h3>
              <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-steel">
                {hours.workshop.map((h) => (
                  <div key={h.days} className="contents">
                    <dt>{h.days}</dt>
                    <dd className="tabular-nums">{h.time}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-sm text-steel">Si vas a venir, llámanos antes para asegurarte de que podemos atenderte.</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
