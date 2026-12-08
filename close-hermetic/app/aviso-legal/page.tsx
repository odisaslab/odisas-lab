import type { Metadata } from 'next';
import Link from 'next/link';
import { company, contact, fullAddress, site } from '@/data/site';
import { pageMetadata } from '@/lib/seo';
import { LegalPage, Pending } from '@/components/legal/LegalPage';

export const metadata: Metadata = pageMetadata({
  title: 'Aviso legal',
  description: 'Datos identificativos del titular de closehermetic.es y condiciones de uso del sitio web.',
  path: '/aviso-legal',
});

export default function LegalNotice() {
  return (
    <LegalPage title="Aviso legal" path="/aviso-legal" updated="diciembre de 2026">
      <h2>1. Datos del titular</h2>
      <p>
        En cumplimiento del artículo 10 de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de los datos del titular de este sitio web:
      </p>
      <ul>
        <li>Titular: {company.holder}</li>
        <li>Nombre comercial: {site.legalBrand}</li>
        <li>NIF: {company.taxId || <Pending>NIF del titular</Pending>}</li>
        <li>Domicilio: {fullAddress}</li>
        <li>Teléfono: {contact.phones[0].display}</li>
        <li>
          Email: <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </li>
        <li>Sitio web: {site.url.replace(/^https?:\/\//, '')}</li>
      </ul>

      <h2>2. Objeto</h2>
      <p>
        Este sitio web informa sobre los servicios de cerramientos de aluminio (pérgolas bioclimáticas, techos móviles y cortinas de cristal) y de cerrajería metálica que presta el titular, y permite solicitar información, presupuestos y llamadas.
      </p>

      <h2>3. Condiciones de uso</h2>
      <p>
        El acceso al sitio es libre y gratuito. Quien lo usa se compromete a hacerlo de forma lícita, sin dañar el sitio ni a terceros, y a facilitar datos veraces en los formularios.
      </p>
      <p>
        La información sobre productos es orientativa. Las características, plazos y precios definitivos de cada trabajo se fijan en el presupuesto personalizado que se entrega tras estudiar cada caso.
      </p>

      <h2>4. Propiedad intelectual</h2>
      <p>
        Los textos, dibujos técnicos, diseño y código de este sitio pertenecen al titular o se usan con autorización. No se pueden reproducir con fines comerciales sin permiso. Las marcas de terceros que pudieran citarse pertenecen a sus propietarios.
      </p>

      <h2>5. Enlaces externos</h2>
      <p>
        El sitio enlaza con servicios de terceros (WhatsApp, Instagram, Google Maps). El titular no controla esos sitios ni responde de sus contenidos o de sus políticas de privacidad.
      </p>

      <h2>6. Protección de datos y cookies</h2>
      <p>
        El tratamiento de datos personales se explica en la <Link href="/politica-de-privacidad">política de privacidad</Link> y el uso de cookies en la{' '}
        <Link href="/politica-de-cookies">política de cookies</Link>.
      </p>

      <h2>7. Legislación aplicable</h2>
      <p>
        Este aviso se rige por la legislación española. Para cualquier controversia, las partes se someten a los juzgados y tribunales que correspondan conforme a la normativa aplicable, incluida la de consumidores y usuarios.
      </p>
    </LegalPage>
  );
}
