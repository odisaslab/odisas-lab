import { cleanEnv } from "@/lib/clean-env";

const DEFAULT_SITE_URL = "https://odisaslab.com";

/**
 * URL pública del sitio, siempre válida y sin barra final.
 * Una variable vacía, sin "https://" o mal escrita no debe romper la compilación.
 */
function resolveSiteUrl(raw: string | undefined) {
  const value = cleanEnv(raw);
  if (!value) return DEFAULT_SITE_URL;
  try {
    return new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`).origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export const site = {
  name: "Odisas Lab",
  tagline: "Hacemos que tu empresa trabaje de forma más inteligente.",
  description:
    "Inteligencia artificial, automatización y desarrollo tecnológico para empresas: menos horas en tareas repetitivas, menos errores y la misma calidad en menos tiempo. También aplicaciones a medida, web y marketing digital.",
  url: resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  locale: "es_ES",
  owner: "Equipo de Odisas Lab",
  foundingYear: 2026,
} as const;

/**
 * Contacto directo.
 * Los valores por defecto son los reales, para que la web funcione aunque
 * falten las variables de entorno en el despliegue. Vacío = no se muestra.
 */
export const contact = {
  email: cleanEnv(process.env.NEXT_PUBLIC_CONTACT_EMAIL) ?? "Odisaslab@gmail.com",
  phone: cleanEnv(process.env.NEXT_PUBLIC_PHONE) ?? "+34616880063",
  /** Cómo se escribe el teléfono en pantalla */
  phoneDisplay: cleanEnv(process.env.NEXT_PUBLIC_PHONE_DISPLAY) ?? "616 88 00 63",
  whatsapp: cleanEnv(process.env.NEXT_PUBLIC_WHATSAPP) ?? "+34616880063",
  instagram: cleanEnv(process.env.NEXT_PUBLIC_INSTAGRAM) ?? "",
  linkedin: cleanEnv(process.env.NEXT_PUBLIC_LINKEDIN) ?? "",
};

const digits = (value: string) => value.replace(/\D/g, "");

export const whatsappLink = contact.whatsapp
  ? `https://wa.me/${digits(contact.whatsapp)}`
  : "";

export const telLink = contact.phone ? `tel:+${digits(contact.phone)}` : "";

export const footerNav = {
  empresa: [
    { label: "Analiza tu web gratis", href: "/analiza-tu-web" },
    { label: "Sobre Odisas Lab", href: "/sobre-odisas-lab" },
    { label: "Proceso", href: "/proceso" },
    { label: "Contacto", href: "/contacto" },
  ],
  legal: [
    { label: "Política de privacidad", href: "/politica-de-privacidad" },
    { label: "Política de cookies", href: "/politica-de-cookies" },
    { label: "Aviso legal", href: "/aviso-legal" },
  ],
};

/** Banda de confianza del hero */
export const trustBarItems = [
  "Automatización de procesos",
  "Inteligencia artificial",
  "Lectura de documentos",
  "Integraciones",
  "Aplicaciones a medida",
  "Desarrollo web",
  "Marketing digital",
];

/** Bloque "¿Por qué Odisas Lab?" */
export const trustPoints = [
  {
    title: "Medimos antes de prometer",
    description:
      "Primero calculamos lo que cuesta hoy el proceso. Sin ese dato, cualquier cifra de ahorro sería inventada.",
  },
  {
    title: "Empezamos por un proceso",
    description:
      "Uno, funcionando y medido, antes de ampliar. Empezar por todo a la vez es la mejor forma de no terminar nada.",
  },
  {
    title: "Tú mantienes el control",
    description:
      "Qué se hace solo y qué pasa por una persona antes de salir lo decides tú, y queda registrado.",
  },
  {
    title: "Tecnología con sentido",
    description:
      "IA y automatización donde quitan trabajo de verdad, no porque toque ponerlas.",
  },
];


/**
 * Imágenes de marca.
 *
 * Los archivos viven en public/brand/ y se generan desde los originales con
 * `python3 scripts/preparar-logo.py`. Detalles en public/brand/LEEME.txt.
 *
 * Si dejas un valor vacío, la web recurre al logotipo tipográfico o a un
 * placeholder identificado en el retrato: nunca a una imagen inventada.
 *
 * Pendiente: estos PNG vienen de un JPG con fondo blanco. Si consigues el
 * logotipo en SVG, sustitúyelo aquí y pesará mucho menos.
 */
export const assets = {
  /** Símbolo + ODISAS, sin la bajada: a 28 px "MARKETING DIGITAL" no se leería */
  logo: "/brand/logo.png",
  logoInvert: "/brand/logo-blanco.png",
  /** Proporción real del archivo (614 x 180), escalada al alto de la cabecera */
  logoHeight: 28,
  logoWidth: 96,

  /**
   * Retrato para /sobre-odisas-lab. Vacío a propósito: si algún día quieres
   * poner una foto, déjala en public/brand/ y escribe aquí su ruta. Mientras
   * esté vacío, la página muestra una tarjeta de marca en su lugar, no un
   * hueco ni un placeholder.
   */
  portrait: "",
  portraitAlt: "El equipo de Odisas Lab",
};
