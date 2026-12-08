'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, Phone, X } from 'lucide-react';
import { Logo } from './Logo';
import { services } from '@/data/services';
import { contact, telLink, whatsappLink } from '@/data/site';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

const nav = [
  { href: '/proyectos', label: 'Proyectos' },
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/contacto', label: 'Contacto' },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [svcOpen, setSvcOpen] = useState(false);
  const svcRef = useRef<HTMLDivElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);

  // Cierra menús al navegar
  useEffect(() => {
    setOpen(false);
    setSvcOpen(false);
  }, [pathname]);

  // Bloquea el scroll y permite cerrar con Escape
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  // Submenú de servicios: cierra al hacer clic fuera o con Escape
  useEffect(() => {
    if (!svcOpen) return;
    const onDown = (e: PointerEvent) => {
      if (!svcRef.current?.contains(e.target as Node)) setSvcOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSvcOpen(false);
    document.addEventListener('pointerdown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [svcOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  return (
    <>
      <header className="on-dark sticky top-0 z-40 border-b border-line-dark bg-ink text-white">
        <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
          <Link href="/" title="Ir al inicio" className="shrink-0">
            <Logo />
          </Link>

          <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
            <div
              ref={svcRef}
              className="relative"
              onMouseEnter={() => setSvcOpen(true)}
              onMouseLeave={() => setSvcOpen(false)}
            >
              <button
                type="button"
                aria-expanded={svcOpen}
                aria-controls="menu-servicios"
                onClick={() => setSvcOpen((v) => !v)}
                className={`flex items-center gap-1.5 px-3.5 py-2 font-medium transition-colors hover:text-minio-bright ${
                  isActive('/servicios') ? 'text-minio-bright' : ''
                }`}
              >
                Servicios
                <ChevronDown aria-hidden className={`size-4 transition-transform ${svcOpen ? 'rotate-180' : ''}`} />
              </button>
              <div
                id="menu-servicios"
                hidden={!svcOpen}
                className="absolute left-0 top-full w-[22rem] pt-3"
              >
                <ul className="border border-line-dark bg-graphite p-2 shadow-[0_24px_60px_rgb(10_12_14/0.45)]">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/servicios/${s.slug}`}
                        className="group flex items-start justify-between gap-4 px-4 py-3 transition-colors hover:bg-graphite-2"
                      >
                        <span>
                          <span className="block font-semibold">{s.name}</span>
                          <span className="block text-sm text-steel-light">{s.promise}</span>
                        </span>
                        <ArrowRight aria-hidden className="mt-1 size-4 shrink-0 text-minio-bright opacity-0 transition-opacity group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                  <li className="mt-1 border-t border-line-dark">
                    <Link href="/servicios" className="block px-4 py-3 text-sm text-steel-light hover:text-white">
                      Ver todos los servicios
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={isActive(n.href) ? 'page' : undefined}
                className={`px-3.5 py-2 font-medium transition-colors hover:text-minio-bright ${isActive(n.href) ? 'text-minio-bright' : ''}`}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={telLink()}
              className="hidden items-center gap-2 px-3 py-2 font-medium tabular-nums hover:text-minio-bright md:flex"
              aria-label={`Llamar al ${contact.phones[0].display}`}
            >
              <Phone aria-hidden className="size-4" strokeWidth={2} />
              <span className="hidden xl:inline">{contact.phones[0].display}</span>
            </a>
            <Link href="/presupuesto" className="btn btn-primary btn-sm hidden sm:inline-flex">
              Solicitar presupuesto
            </Link>
            <button
              ref={menuBtn}
              type="button"
              className="-mr-2 grid size-12 place-items-center lg:hidden"
              aria-expanded={open}
              aria-controls="menu-movil"
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-7" /> : <Menu className="size-7" />}
            </button>
          </div>
        </div>
      </header>

      {/* Menú móvil a pantalla completa (fuera del header para no heredar su altura) */}
      <div
        id="menu-movil"
        hidden={!open}
        className="on-dark fixed inset-x-0 bottom-0 top-[4.5rem] z-50 overflow-y-auto bg-ink text-white lg:hidden"
      >
        <nav aria-label="Menú móvil" className="wrap flex min-h-full flex-col py-6">
          <p className="label text-steel-light">Servicios</p>
          <ul className="mt-2 border-b border-line-dark pb-4">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/servicios/${s.slug}`} className="flex items-center justify-between py-3 text-xl font-semibold [font-stretch:110%]">
                  {s.name}
                  <ArrowRight aria-hidden className="size-5 text-minio-bright" />
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-2">
            {[{ href: '/', label: 'Inicio' }, ...nav].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="block py-3 text-2xl font-bold [font-stretch:115%]">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto grid gap-3 pt-8">
            <Link href="/presupuesto" className="btn btn-primary w-full">
              Solicitar presupuesto
            </Link>
            <div className="grid grid-cols-2 gap-3">
              <a href={telLink()} className="btn btn-outline">
                <Phone aria-hidden className="size-4" /> Llamar
              </a>
              <a href={whatsappLink('Hola, os escribo desde la web.')} className="btn btn-outline" target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="size-4" /> WhatsApp
              </a>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
