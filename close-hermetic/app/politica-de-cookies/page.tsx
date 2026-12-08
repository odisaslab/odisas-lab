import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { LegalPage } from '@/components/legal/LegalPage';
import { CookieSettingsButton } from '@/components/cookies/CookieSettingsButton';

export const metadata: Metadata = pageMetadata({
  title: 'Política de cookies',
  description: 'Qué cookies y almacenamiento usa closehermetic.es, para qué sirven y cómo cambiar tu elección.',
  path: '/politica-de-cookies',
});

const analyticsOn = Boolean(process.env.NEXT_PUBLIC_GA_ID);

export default function CookiePolicy() {
  return (
    <LegalPage title="Política de cookies" path="/politica-de-cookies" updated="diciembre de 2026">
      <p>
        Las cookies son pequeños archivos que un sitio web guarda en tu navegador. Esta página explica cuáles usa este sitio, conforme al artículo 22.2 de la LSSI-CE y a la guía de la Agencia Española de Protección de Datos.
      </p>

      <h2>1. Almacenamiento técnico (siempre activo)</h2>
      <p>Es necesario para que la web funcione y no requiere consentimiento:</p>
      <table>
        <thead>
          <tr>
            <th scope="col">Nombre</th>
            <th scope="col">Tipo</th>
            <th scope="col">Finalidad</th>
            <th scope="col">Duración</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>ch-consent</td>
            <td>Almacenamiento local, propio</td>
            <td>Recordar tu elección sobre las cookies.</td>
            <td>Hasta que la cambies o borres los datos del navegador</td>
          </tr>
          <tr>
            <td>ch-wizard</td>
            <td>Almacenamiento de sesión, propio</td>
            <td>Guardar el borrador del asistente de presupuesto si recargas la página. No incluye fotos.</td>
            <td>Se borra al cerrar la pestaña o al enviar la solicitud</td>
          </tr>
        </tbody>
      </table>

      <h2>2. Cookies de análisis (solo con tu permiso)</h2>
      {analyticsOn ? (
        <>
          <p>
            Con tu consentimiento usamos Google Analytics 4 para saber cuántas personas visitan la web y qué páginas consultan. No se cargan hasta que pulsas «Aceptar».
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">Nombre</th>
                <th scope="col">Proveedor</th>
                <th scope="col">Finalidad</th>
                <th scope="col">Duración</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>_ga</td>
                <td>Google (tercero)</td>
                <td>Distinguir visitantes de forma anónima.</td>
                <td>2 años</td>
              </tr>
              <tr>
                <td>_ga_*</td>
                <td>Google (tercero)</td>
                <td>Mantener el estado de la sesión.</td>
                <td>2 años</td>
              </tr>
            </tbody>
          </table>
        </>
      ) : (
        <p>Ahora mismo este sitio no usa cookies de análisis, publicidad ni redes sociales. Si se activan en el futuro, solo se cargarán después de que las aceptes.</p>
      )}

      <h2>3. Contenidos de terceros</h2>
      <p>
        Los enlaces a WhatsApp, Instagram y Google Maps se abren fuera de la web. No incrustamos mapas, vídeos ni botones sociales que instalen cookies al cargar la página.
      </p>

      <h2>4. Cómo cambiar tu elección</h2>
      {analyticsOn && (
        <p>
          Puedes cambiar o retirar tu consentimiento cuando quieras: <CookieSettingsButton className="font-semibold text-minio underline" />
        </p>
      )}
      <p>
        También puedes borrar o bloquear las cookies desde la configuración de tu navegador (Chrome, Safari, Firefox o Edge). Si las bloqueas todas, algunas partes de la web podrían no funcionar bien.
      </p>
    </LegalPage>
  );
}
