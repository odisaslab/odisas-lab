'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FileText, Phone } from 'lucide-react';
import { telLink, whatsappLink } from '@/data/site';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

/** Acciones de contacto siempre a mano en móvil: llamar, WhatsApp y presupuesto. */
export function MobileBar() {
  const pathname = usePathname();
  if (pathname === '/presupuesto') return null;
  return (
    <nav
      aria-label="Contacto rápido"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1fr_1.6fr] border-t border-line-dark bg-ink pb-[env(safe-area-inset-bottom)] text-white md:hidden"
    >
      <a href={telLink()} className="flex flex-col items-center justify-center gap-1 py-2.5 text-xs font-semibold">
        <Phone aria-hidden className="size-5" /> Llamar
      </a>
      <a
        href={whatsappLink('Hola, os escribo desde la web.')}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center gap-1 border-l border-line-dark py-2.5 text-xs font-semibold"
      >
        <WhatsAppIcon className="size-5" /> WhatsApp
      </a>
      <Link href="/presupuesto" className="flex items-center justify-center gap-2 bg-minio px-3 font-semibold">
        <FileText aria-hidden className="size-5" /> Presupuesto
      </Link>
    </nav>
  );
}
