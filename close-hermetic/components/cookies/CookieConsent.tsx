'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { CONSENT_EVENT, OPEN_SETTINGS_EVENT, gaId, hasOptionalCookies, readConsent, saveConsent } from '@/lib/consent';

/**
 * Banner y panel de consentimiento. Aceptar y rechazar tienen el mismo peso visual (criterio de la AEPD).
 * Sin analítica configurada no hay cookies opcionales y el banner no aparece; el panel sigue disponible.
 */
export function CookieConsent() {
  const [banner, setBanner] = useState(false);
  const [panel, setPanel] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    const c = readConsent();
    setAnalytics(Boolean(c?.analytics));
    if (hasOptionalCookies && !c) setBanner(true);
    const open = () => {
      setAnalytics(Boolean(readConsent()?.analytics));
      setPanel(true);
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, open);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, open);
  }, []);

  useEffect(() => {
    if (!panel) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setPanel(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [panel]);

  const decide = (value: boolean) => {
    saveConsent(value);
    setAnalytics(value);
    setBanner(false);
    setPanel(false);
  };

  return (
    <>
      {banner && !panel && (
        <div
          role="region"
          aria-label="Aviso de cookies"
          className="fixed inset-x-3 bottom-20 z-[60] border border-line bg-white p-5 shadow-[0_20px_60px_rgb(26_29_32/0.25)] md:bottom-5 md:left-auto md:right-5 md:max-w-md"
        >
          <p className="font-semibold">Cookies de analítica</p>
          <p className="mt-2 text-sm text-steel">
            Usamos Google Analytics para saber qué páginas son útiles, solo si lo aceptas. Puedes cambiarlo cuando quieras.{' '}
            <Link href="/politica-de-cookies" className="underline">Más información</Link>
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button type="button" className="btn btn-dark btn-sm" onClick={() => decide(false)}>Rechazar</button>
            <button type="button" className="btn btn-dark btn-sm" onClick={() => decide(true)}>Aceptar</button>
          </div>
          <button type="button" className="mt-3 text-sm underline" onClick={() => setPanel(true)}>Configurar</button>
        </div>
      )}

      {panel && (
        <div className="fixed inset-0 z-[70] grid place-items-end bg-ink/60 p-3 md:place-items-center" onClick={() => setPanel(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cookies-title"
            className="w-full max-w-lg bg-white p-6 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id="cookies-title" className="text-xl font-bold">Preferencias de cookies</h2>
              <button type="button" aria-label="Cerrar" onClick={() => setPanel(false)} autoFocus>
                <X className="size-6" />
              </button>
            </div>
            <div className="mt-5 space-y-4 text-sm">
              <div className="border border-line p-4">
                <p className="font-semibold">Técnicas (siempre activas)</p>
                <p className="mt-1 text-steel">
                  Guardan tus preferencias de cookies y el borrador del asistente de presupuesto en tu navegador. Son necesarias para que la web funcione.
                </p>
              </div>
              {hasOptionalCookies ? (
                <label className="flex items-start justify-between gap-4 border border-line p-4">
                  <span>
                    <span className="block font-semibold">Analítica (Google Analytics {gaId})</span>
                    <span className="mt-1 block text-steel">Estadísticas anónimas de uso para mejorar la web.</span>
                  </span>
                  <input
                    type="checkbox"
                    className="mt-1 size-5 accent-[var(--color-minio)]"
                    checked={analytics}
                    onChange={(e) => setAnalytics(e.target.checked)}
                  />
                </label>
              ) : (
                <p className="text-steel">Esta web no utiliza cookies de analítica ni de publicidad.</p>
              )}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {hasOptionalCookies ? (
                <>
                  <button type="button" className="btn btn-dark btn-sm" onClick={() => decide(false)}>Rechazar todo</button>
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => decide(analytics)}>Guardar selección</button>
                  <button type="button" className="btn btn-dark btn-sm" onClick={() => decide(true)}>Aceptar todo</button>
                </>
              ) : (
                <button type="button" className="btn btn-dark btn-sm" onClick={() => setPanel(false)}>Entendido</button>
              )}
            </div>
            <Link href="/politica-de-cookies" className="mt-4 inline-block text-sm underline" onClick={() => setPanel(false)}>
              Política de cookies
            </Link>
          </div>
        </div>
      )}
      <AnalyticsLoader />
    </>
  );
}

/** Carga Google Analytics 4 únicamente tras el consentimiento. */
function AnalyticsLoader() {
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    if (!gaId) return;
    setAllowed(Boolean(readConsent()?.analytics));
    const on = (e: Event) => setAllowed(Boolean((e as CustomEvent).detail?.analytics));
    window.addEventListener(CONSENT_EVENT, on);
    return () => window.removeEventListener(CONSENT_EVENT, on);
  }, []);

  useEffect(() => {
    if (!allowed || !gaId || document.getElementById('ga4')) return;
    const s = document.createElement('script');
    s.id = 'ga4';
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(s);
    const w = window as unknown as { dataLayer: unknown[]; gtag: (...a: unknown[]) => void };
    w.dataLayer = w.dataLayer || [];
    w.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer.push(arguments);
    };
    w.gtag('js', new Date());
    w.gtag('config', gaId, { anonymize_ip: true });
  }, [allowed]);

  return null;
}
