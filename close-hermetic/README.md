# Grupo Close Hermetic · Web

Web de Close Hermetic (cerramientos de aluminio y cerrajería metálica, Humanes de Madrid).
Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · GSAP · Lucide.

Documentación del proyecto:

- [`docs/01-auditoria.md`](docs/01-auditoria.md): auditoría de la web actual, Instagram y competencia.
- [`docs/02-estrategia-y-direccion-de-arte.md`](docs/02-estrategia-y-direccion-de-arte.md): estrategia, arquitectura, SEO y dirección de arte.
- [`docs/03-informe-final.md`](docs/03-informe-final.md): qué se ha hecho, pruebas, revisión por perfiles y **lo que falta del cliente**.

## Arrancar

```bash
npm install
cp .env.example .env.local
npm run dev          # http://localhost:3100
```

```bash
npm run typecheck    # TypeScript
npm run build        # build de producción
npm start            # servir la build en :3100
```

## Recepción de solicitudes (importante antes de publicar)

Los formularios (asistente de presupuesto, contacto y «que me llaméis») envían a
`POST /api/solicitud`. Hay que configurar **al menos una** vía en las variables de entorno
(ver `.env.example`):

| Vía | Variables | Qué hace |
|---|---|---|
| SMTP del dominio | `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM` | Email al equipo con fotos adjuntas y botones de llamar/WhatsApp, y acuse de recibo al cliente. |
| Resend | `RESEND_API_KEY`, `MAIL_FROM` | Lo mismo, a través de la API de Resend. |
| Webhook | `LEADS_WEBHOOK_URL` (+ `LEADS_WEBHOOK_SECRET`) | Copia en JSON para un CRM, Google Sheets, Make, Zapier o n8n. |

Si no hay ninguna configurada, **el formulario no finge el envío**: responde 503 y el visitante
ve botones para enviar lo mismo por WhatsApp, llamar o escribir un email.

Protecciones: validación en cliente y servidor, consentimiento RGPD obligatorio, campo trampa
para bots, límite de 6 envíos por IP cada 10 minutos, máximo 4 adjuntos y 4 MB (las fotos se
comprimen en el navegador antes de enviarse).

## Dónde se edita cada cosa

| Qué | Archivo |
|---|---|
| Teléfonos, email, dirección, horario, zonas, WhatsApp | `data/site.ts` |
| Textos, FAQ y SEO de cada servicio | `data/services.ts` |
| Preguntas del asistente de presupuesto | `data/wizard.ts` |
| Proyectos (galería) | `data/projects.ts` + fotos en `public/proyectos/<slug>/` |
| Testimonios (solo reales y con permiso) | `data/testimonials.ts` |
| Pasos del proceso | `data/process.ts` |
| Logotipo | `components/layout/Logo.tsx` y `public/brand/` |
| Colores y tipografía | `app/globals.css` (bloque `@theme`) |

Los datos pendientes de confirmar están marcados con `PENDIENTE` en el código
(`grep -rn PENDIENTE data components app`). En las páginas legales aparecen resaltados como
`[PENDIENTE: …]` para que no se publiquen sin revisar.

### Añadir un proyecto

1. Sube las fotos a `public/proyectos/<slug>/` (JPG o WebP, lado largo ≤ 2400 px).
2. Copia el ejemplo comentado de `data/projects.ts`, rellénalo y pon `published: true`.
3. Con 6 o más proyectos publicados aparecen automáticamente los filtros por servicio.

## Analítica y cookies

Sin `NEXT_PUBLIC_GA_ID` no se usa ninguna cookie opcional y no se muestra banner. Con él, Google
Analytics 4 solo se carga después de que el visitante pulse «Aceptar»; si lo rechaza o retira el
consentimiento, se borran las cookies `_ga`.

## Despliegue

Pensado para Vercel (o cualquier hosting con Node 20+). Configurar las variables de entorno,
apuntar `closehermetic.es` y `www.closehermetic.es` al proyecto con certificado para ambos y
redirigir `www` → dominio raíz (o al revés, pero solo uno). Las URL antiguas
(`/cortina-cristal`, `/techo-movil`, `/pergola-bioclimatica`) ya redirigen con 301.
