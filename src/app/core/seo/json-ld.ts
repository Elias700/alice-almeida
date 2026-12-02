import { FAQ } from '../data/faq';
import { CONTACT, LOCATION, PROFESSIONAL, SITE } from '../data/site-content';

const abs = (path: string) => (SITE.url ? `${SITE.url}${path}` : undefined);
const id = (frag: string) => (SITE.url ? `${SITE.url}/#${frag}` : `#${frag}`);

/** Remove chaves com valor vazio/undefined (nunca publicar campos inventados ou vazios). */
function clean<T extends object>(obj: T): T {
  return JSON.parse(
    JSON.stringify(obj, (_k, v) =>
      v === '' || v === undefined || (Array.isArray(v) && v.length === 0) ? undefined : v,
    ),
  );
}

export function homeJsonLd(): object[] {
  const person = clean({
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': id('alice'),
    name: PROFESSIONAL.name,
    jobTitle: 'Nutricionista',
    description: `${PROFESSIONAL.focus}. ${PROFESSIONAL.education}.`,
    identifier: {
      '@type': 'PropertyValue',
      propertyID: 'CRN-3',
      value: '85831',
    },
    knowsAbout: ['Emagrecimento', 'Nutrição esportiva', 'Reeducação alimentar', 'Alimentação saudável'],
    image: abs('/img/alice-frente-720.webp'),
    url: abs('/'),
    sameAs: [CONTACT.instagram],
    worksFor: { '@id': id('consultorio') },
  });

  const hasAddress = Boolean(LOCATION.street);
  const business = clean({
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': id('consultorio'),
    name: SITE.name,
    description: SITE.description,
    image: abs(SITE.ogImage),
    url: abs('/'),
    email: CONTACT.email || undefined,
    telephone: CONTACT.whatsapp ? `+${CONTACT.whatsapp}` : undefined,
    founder: { '@id': id('alice') },
    sameAs: [CONTACT.instagram],
    address: hasAddress
      ? {
          '@type': 'PostalAddress',
          streetAddress: LOCATION.street,
          addressLocality: LOCATION.city,
          addressRegion: LOCATION.state,
          postalCode: LOCATION.postalCode,
          addressCountry: 'BR',
        }
      : undefined,
    areaServed: [
      { '@type': 'City', name: 'São Bernardo do Campo' },
      { '@type': 'AdministrativeArea', name: 'ABC Paulista' },
      { '@type': 'Country', name: 'Brasil' },
    ],
    serviceType: ['Consulta nutricional', 'Nutrição esportiva', 'Emagrecimento', 'Reeducação alimentar'],
    availableChannel: [
      {
        '@type': 'ServiceChannel',
        name: 'Consulta presencial em São Bernardo do Campo',
        availableLanguage: 'pt-BR',
      },
      {
        '@type': 'ServiceChannel',
        name: 'Consulta on-line para todo o Brasil',
        availableLanguage: 'pt-BR',
        serviceUrl: abs('/'),
      },
    ],
    knowsLanguage: 'pt-BR',
  });

  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  const website = clean({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': id('site'),
    name: SITE.name,
    url: abs('/'),
    inLanguage: 'pt-BR',
    publisher: { '@id': id('alice') },
  });

  return [person, business, faq, website];
}
