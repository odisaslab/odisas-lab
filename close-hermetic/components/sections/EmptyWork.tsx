import { contact, whatsappLink } from '@/data/site';
import { InstagramIcon } from '@/components/ui/InstagramIcon';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

/**
 * Estado honesto mientras no haya fotos de proyectos publicadas en data/projects.ts.
 * Remite a los trabajos reales de Instagram en lugar de usar fotos de catálogo.
 */
export function EmptyWork({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`grid gap-8 border p-8 md:grid-cols-[1.4fr_1fr] md:items-end md:p-10 ${dark ? 'border-line-dark' : 'border-line bg-white'}`}>
      <div>
        <p className="display t-3">Estamos preparando la galería con fotos de nuestros proyectos.</p>
        <p className={`mt-3 max-w-[52ch] ${dark ? 'text-steel-light' : 'text-steel'}`}>
          Mientras tanto, puedes ver los trabajos que publicamos en Instagram o pedirnos por WhatsApp ejemplos de proyectos parecidos al tuyo.
        </p>
      </div>
      <div className="flex flex-col gap-3">
        <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className={`btn ${dark ? 'btn-outline' : 'btn-dark'}`}>
          <InstagramIcon className="size-4" /> Ver {contact.instagramHandle}
        </a>
        <a
          href={whatsappLink('Hola, ¿me podéis enseñar algún trabajo parecido al que necesito?')}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline"
        >
          <WhatsAppIcon className="size-4" /> Pedir ejemplos por WhatsApp
        </a>
      </div>
    </div>
  );
}
