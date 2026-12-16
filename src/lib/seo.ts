import { SITE } from '../data/site';
import { EQUIPO, type Persona } from '../data/equipo';
import { SERVICIOS } from '../data/servicios';

export const abs = (path: string) => new URL(path, SITE.url).href;

export interface Crumb {
  name: string;
  path: string;
}

const CLINICA = abs('/#clinica');

/** La clínica como negocio local sanitario. Sin AggregateRating: Google no admite reseñas autodeclaradas en fichas propias. */
export function clinicaNode() {
  return {
    '@type': ['MedicalClinic', 'Physiotherapy'],
    '@id': CLINICA,
    name: SITE.nombre,
    alternateName: [SITE.nombreGoogle, 'Gure Fisioa Basauri'],
    url: abs('/'),
    logo: abs('/og/gure-fisioa-logo.png'),
    image: [abs('/og/gure-fisioa.jpg')],
    description:
      'Clínica de fisioterapia, osteopatía, nutrición y psicología en Basauri (Bizkaia). Sesiones de una hora, con ecógrafo, suelo pélvico, punción seca y atención a domicilio. Atención en euskera.',
    slogan: 'Y a ti, ¿quién te trata?',
    telephone: SITE.telefonoIntl,
    email: SITE.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.calle,
      postalCode: SITE.cp,
      addressLocality: SITE.localidad,
      addressRegion: SITE.provincia,
      addressCountry: 'ES',
    },
    geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    hasMap: SITE.mapa,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: SITE.horarioSchema.dias,
        opens: SITE.horarioSchema.abre,
        closes: SITE.horarioSchema.cierra,
      },
    ],
    areaServed: SITE.zonas.map((name) => ({ '@type': 'City', name })),
    knowsLanguage: ['es', 'eu'],
    isAcceptingNewPatients: true,
    medicalSpecialty: ['Physiotherapy', 'Musculoskeletal', 'DietNutrition'],
    availableService: [
      { '@id': abs('/fisioterapia/#terapia') },
      ...SERVICIOS.filter((s) => s.terapiaTipo !== 'Service').map((s) => ({ '@id': abs(`/${s.slug}/#terapia`) })),
    ],
    sameAs: [SITE.instagram, SITE.facebook, SITE.mapa],
    employee: EQUIPO.map((p) => ({ '@id': abs(`/equipo/#${p.id}`) })),
  };
}

export function personaNode(p: Persona) {
  return {
    '@type': 'Person',
    '@id': abs(`/equipo/#${p.id}`),
    name: `${p.nombre} ${p.apellidos}`,
    ...(p.apodo ? { alternateName: p.apodo } : {}),
    jobTitle: p.jobTitle,
    image: abs(`/og/equipo-${p.id}.jpg`),
    worksFor: { '@id': CLINICA },
    url: abs(`/equipo/#${p.id}`),
    ...(p.formacion ? { hasCredential: p.formacion.map((f) => ({ '@type': 'EducationalOccupationalCredential', name: f })) } : {}),
  };
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': abs('/#web'),
    url: abs('/'),
    name: SITE.nombre,
    inLanguage: 'es-ES',
    publisher: { '@id': CLINICA },
  };
}

export function webPageNode(o: {
  path: string;
  name: string;
  description: string;
  type?: string;
  image?: string;
  hasBreadcrumb?: boolean;
  lang?: string;
  extra?: Record<string, unknown>;
}) {
  return {
    '@type': o.type ?? 'WebPage',
    '@id': abs(o.path) + '#pagina',
    url: abs(o.path),
    name: o.name,
    description: o.description,
    inLanguage: o.lang ?? 'es-ES',
    isPartOf: { '@id': abs('/#web') },
    about: { '@id': CLINICA },
    ...(o.image ? { primaryImageOfPage: { '@type': 'ImageObject', url: abs(o.image) } } : {}),
    ...(o.hasBreadcrumb ? { breadcrumb: { '@id': abs(o.path) + '#migas' } } : {}),
    ...(o.extra ?? {}),
  };
}

export function breadcrumbNode(path: string, crumbs: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': abs(path) + '#migas',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path) })),
  };
}

export function faqNode(path: string, faqs: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    '@id': abs(path) + '#preguntas',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

/** Terapia que ofrece la clínica (availableService de MedicalClinic), enlazada a la página que la explica */
export function terapiaNode(path: string, nombre: string, tipo = 'MedicalTherapy') {
  return {
    '@type': tipo,
    '@id': abs(path) + '#terapia',
    name: nombre,
    url: abs(path),
    ...(tipo === 'Service' ? { provider: { '@id': CLINICA }, areaServed: SITE.localidad } : {}),
  };
}
