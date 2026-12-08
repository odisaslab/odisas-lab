import Link from 'next/link';
import { ArrowRight, CalendarClock, Phone } from 'lucide-react';
import { contact, telLink, whatsappLink } from '@/data/site';
import { CallbackForm } from '@/components/forms/CallbackForm';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { SceneSvg } from '@/components/drawings/TerraceScene';

/** Cierre de conversión: tres caminos según cómo prefiera empezar cada cliente. */
export function FinalCta({ title = 'Cuéntanos tu proyecto', service }: { title?: string; service?: string }) {
  const wizardHref = service ? `/presupuesto?servicio=${service}` : '/presupuesto';
  return (
    <section className="on-dark grain relative isolate bg-ink text-white" aria-labelledby="cta-titulo">
      {/* La misma terraza del inicio, de noche: el cierre de la historia */}
      <div aria-hidden className="ts-scene relative h-[clamp(11rem,30vw,24rem)] overflow-hidden" data-scene="noche">
        <div className="absolute inset-0 [&>svg]:h-full [&>svg]:w-full">
          <SceneSvg />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink via-ink/70 to-transparent" />
      </div>
      <div className="wrap relative -mt-16 grid gap-14 pb-20 md:-mt-24 md:pb-28 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <h2 id="cta-titulo" data-reveal className="display t-1 max-w-[14ch]">{title}</h2>
          <p data-reveal className="lead mt-6 max-w-[44ch] text-steel-light">
            Prepara tu presupuesto en dos minutos, con fotos si las tienes. Te respondemos con una primera valoración.
          </p>
          <Link data-reveal href={wizardHref} className="group mt-9 flex items-center justify-between gap-6 bg-minio p-6 transition-colors hover:bg-minio-dark md:p-7">
            <span>
              <span className="block text-xl font-bold [font-stretch:110%]">Preparar mi presupuesto</span>
              <span className="mt-1 block text-white">6 pasos cortos · sin compromiso</span>
            </span>
            <ArrowRight aria-hidden className="size-7 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <div data-reveal className="mt-8 grid gap-3 sm:grid-cols-2">
            <a href={telLink()} className="flex items-center gap-3 border border-line-dark p-4 transition-colors hover:border-steel-light">
              <Phone aria-hidden className="size-5 text-minio-bright" />
              <span>
                <span className="block text-sm text-steel-light">Llamar</span>
                <span className="block font-semibold tabular-nums">{contact.phones[0].display}</span>
              </span>
            </a>
            <a
              href={whatsappLink('Hola, quiero contaros un proyecto.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 border border-line-dark p-4 transition-colors hover:border-steel-light"
            >
              <WhatsAppIcon className="size-5 text-minio-bright" />
              <span>
                <span className="block text-sm text-steel-light">Escribir por WhatsApp</span>
                <span className="block font-semibold">Respuesta en horario de oficina</span>
              </span>
            </a>
          </div>
        </div>

        <div data-reveal className="border border-line-dark bg-graphite p-6 md:p-9">
          <h3 className="display t-3">¿Prefieres que te llamemos?</h3>
          <p className="mt-2 text-steel-light">Déjanos tu teléfono y el mejor momento. Te llamamos nosotros.</p>
          {contact.bookingUrl && (
            <a href={contact.bookingUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 font-semibold text-minio-bright underline">
              <CalendarClock aria-hidden className="size-4" /> Reservar una llamada en el calendario
            </a>
          )}
          <div className="mt-6">
            <CallbackForm dark idPrefix={service ? `cb-${service}` : 'cb'} />
          </div>
        </div>
      </div>
    </section>
  );
}
