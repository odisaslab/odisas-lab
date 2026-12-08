import type { Metadata } from 'next';
import { company, contact, hours, serviceAreas, site } from '@/data/site';
import type { Faq, Service } from '@/data/services';

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  const url = `${site.url}${path === '/' ? '' : path}`;
  // Al definir openGraph en una página se sustituye el del layout: hay que repetir la imagen.
  const images = [{ url: '/opengraph-image', width: 1200, height: 630, alt: `${site.name}: cerramientos de aluminio y cerrajería metálica` }];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: site.locale,
      siteName: site.name,
      url,
      title,
      description,
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}

const businessId = `${site.url}/#empresa`;

export function businessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': businessId,
    name: site.name,
    alternateName: site.legalBrand,
    description: site.description,
    url: site.url,
    image: `${site.url}/opengraph-image`,
    logo: `${site.url}/brand/close-hermetic-logo-512.png`,
    telephone: contact.phones[0].e164,
    email: contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: contact.address.street,
      postalCode: contact.address.postalCode,
      addressLocality: contact.address.locality,
      addressRegion: contact.address.region,
      addressCountry: contact.address.country,
    },
    areaServed: serviceAreas.map((name) => ({ '@type': 'City', name })),
    openingHoursSpecification: hours.office.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.schema.days,
      opens: h.schema.opens,
      closes: h.schema.closes,
    })),
    contactPoint: contact.phones.map((p) => ({
      '@type': 'ContactPoint',
      telephone: p.e164,
      contactType: 'customer service',
      areaServed: 'ES',
      availableLanguage: 'es',
    })),
    sameAs: [contact.instagram],
    founder: company.holder ? { '@type': 'Person', name: company.holder } : undefined,
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#web`,
    url: site.url,
    name: site.name,
    inLanguage: 'es-ES',
    publisher: { '@id': businessId },
  };
}

export function serviceSchema(s: Service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    serviceType: s.name,
    description: s.metaDescription,
    url: `${site.url}/servicios/${s.slug}`,
    provider: { '@id': businessId },
    areaServed: serviceAreas.map((name) => ({ '@type': 'City', name })),
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path === '/' ? '' : it.path}`,
    })),
  };
}
