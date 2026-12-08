import type { Metadata } from 'next';
import Link from 'next/link';
import { company, contact, fullAddress } from '@/data/site';
import { pageMetadata } from '@/lib/seo';
import { LegalPage, Pending } from '@/components/legal/LegalPage';

export const metadata: Metadata = pageMetadata({
  title: 'Política de privacidad',
  description: 'Cómo trata Close Hermetic los datos que nos envías por los formularios, el teléfono o WhatsApp, y cómo ejercer tus derechos.',
  path: '/politica-de-privacidad',
});

export default function PrivacyPolicy() {
  return (
    <LegalPage title="Política de privacidad" path="/politica-de-privacidad" updated="diciembre de 2026">
      <p>
        Esta política explica qué datos personales recogemos a través de este sitio web, para qué los usamos y qué derechos tienes, conforme al Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD).
      </p>

      <h2>1. Responsable del tratamiento</h2>
      <ul>
        <li>Responsable: {company.holder} (Grupo Close Hermetic)</li>
        <li>NIF: {company.taxId || <Pending>NIF del titular</Pending>}</li>
        <li>Dirección: {fullAddress}</li>
        <li>
          Email para cuestiones de privacidad: <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </li>
        <li>Teléfono: {contact.phones[0].display}</li>
      </ul>

      <h2>2. Qué datos tratamos</h2>
      <p>Solo los que nos facilitas tú:</p>
      <ul>
        <li>Datos de contacto: nombre, teléfono, email y localidad.</li>
        <li>Datos del proyecto: servicio que te interesa, medidas, preferencias, plazo y comentarios.</li>
        <li>Fotos o planos que decidas adjuntar. Te recomendamos que no aparezcan personas ni datos que no sean necesarios.</li>
        <li>Preferencia y franja horaria de contacto.</li>
      </ul>
      <p>No pedimos datos especialmente protegidos ni datos bancarios a través de la web.</p>

      <h2>3. Para qué los usamos y base legal</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Finalidad</th>
            <th scope="col">Base legal</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Responder a tu consulta, devolverte la llamada o preparar el presupuesto que pides.</td>
            <td>Tu consentimiento (art. 6.1.a RGPD) y la aplicación de medidas precontractuales a petición tuya (art. 6.1.b RGPD).</td>
          </tr>
          <tr>
            <td>Enviarte una confirmación de que hemos recibido tu solicitud.</td>
            <td>Medidas precontractuales (art. 6.1.b RGPD).</td>
          </tr>
          <tr>
            <td>Si contratas, gestionar el encargo, la instalación y la facturación.</td>
            <td>Ejecución del contrato (art. 6.1.b) y obligaciones legales (art. 6.1.c RGPD).</td>
          </tr>
        </tbody>
      </table>
      <p>No usamos tus datos para enviarte publicidad ni tomamos decisiones automatizadas sobre ti.</p>

      <h2>4. Cuánto tiempo los guardamos</h2>
      <p>
        Las solicitudes que no terminan en encargo se conservan como máximo un año, por si quieres retomar el presupuesto, y después se eliminan. Si contratas, conservamos los datos durante la relación comercial y los plazos que exige la normativa fiscal y mercantil.{' '}
        <Pending>confirmar estos plazos con el titular</Pending>
      </p>

      <h2>5. A quién se comunican</h2>
      <p>No cedemos tus datos a terceros salvo obligación legal. Para que la web funcione usamos proveedores que actúan como encargados del tratamiento, con contrato y garantías adecuadas:</p>
      <ul>
        <li>
          Alojamiento de la web: <Pending>proveedor de hosting</Pending>
        </li>
        <li>
          Envío y recepción del correo de las solicitudes: <Pending>proveedor de email (SMTP o Resend)</Pending>
        </li>
        <li>
          Registro de solicitudes, si se activa: <Pending>herramienta conectada al webhook (CRM, hoja de cálculo…)</Pending>
        </li>
      </ul>
      <p>
        Si alguno de estos proveedores trata datos fuera del Espacio Económico Europeo, lo hace con las garantías del RGPD (decisión de adecuación o cláusulas contractuales tipo).
      </p>
      <p>
        Si eliges escribirnos por WhatsApp, esa conversación se rige también por la política de privacidad de WhatsApp.
      </p>

      <h2>6. Tus derechos</h2>
      <p>
        Puedes pedirnos acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad de tus datos, y retirar tu consentimiento en cualquier momento, escribiendo a <a href={`mailto:${contact.email}`}>{contact.email}</a> o por correo postal a la dirección indicada. Te responderemos en el plazo máximo de un mes.
      </p>
      <p>
        Si consideras que no hemos atendido bien tu solicitud, puedes reclamar ante la Agencia Española de Protección de Datos (
        <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">
          www.aepd.es
        </a>
        ).
      </p>

      <h2>7. Seguridad</h2>
      <p>
        La web funciona con conexión cifrada (HTTPS). Los formularios incluyen protección contra envíos automáticos y no guardan tus datos en el navegador una vez enviados.
      </p>

      <h2>8. Cookies</h2>
      <p>
        Consulta la <Link href="/politica-de-cookies">política de cookies</Link>.
      </p>
    </LegalPage>
  );
}
