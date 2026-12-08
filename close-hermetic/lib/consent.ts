'use client';

/** Preferencias de cookies guardadas en el navegador (almacenamiento técnico, no requiere consentimiento). */
export interface Consent {
  analytics: boolean;
  date: string;
  v: 1;
}

const KEY = 'ch-consent';
export const CONSENT_EVENT = 'ch:consent';
export const OPEN_SETTINGS_EVENT = 'ch:open-cookies';

export const gaId = process.env.NEXT_PUBLIC_GA_ID || '';
/** Solo hay cookies opcionales si se ha configurado analítica. */
export const hasOptionalCookies = Boolean(gaId);

export function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(KEY);
    const c = raw ? (JSON.parse(raw) as Consent) : null;
    return c && c.v === 1 ? c : null;
  } catch {
    return null;
  }
}

export function saveConsent(analytics: boolean) {
  const c: Consent = { analytics, date: new Date().toISOString(), v: 1 };
  try {
    localStorage.setItem(KEY, JSON.stringify(c));
  } catch {}
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: c }));
  // Si se retira el consentimiento, se borran las cookies de Google Analytics.
  if (!analytics) {
    document.cookie.split(';').forEach((ck) => {
      const name = ck.split('=')[0].trim();
      if (/^(_ga|_gid|_gat)/.test(name)) {
        document.cookie = `${name}=; Max-Age=0; path=/; domain=${location.hostname.replace(/^www\./, '.')}`;
        document.cookie = `${name}=; Max-Age=0; path=/`;
      }
    });
  }
}
