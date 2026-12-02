import { getImage } from 'astro:assets';
import type { Lang } from './i18n';
import { lp } from './i18n';
import type { Locale } from './locali';
import type { Dict } from './ui';
import { findImage } from './images';
import { openingHoursSpecification } from './contact';
import { LEGAL } from './legal';

/** La scheda del locale su Google Maps, cercata per nome e indirizzo: gli stessi del NAP. */
const mapsUrl = (l: Locale) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${l.nameLegal}, ${l.street}, ${l.postalCode} ${l.city}`)}`;

const abs = (path: string, site: URL) => new URL(path, site).href;
const orgId = (site: URL) => abs(lp('it', '/'), site) + '#organization';
const restaurantId = (l: Locale, site: URL) => abs(lp('it', `/locali/${l.id}/`), site) + '#restaurant';

/**
 * Il gruppo, in breve: sta dentro ogni locale come `parentOrganization`, così anche
 * la pagina di una sola sede dice a chi appartiene senza dipendere dalla home.
 */
const orgRef = (lang: Lang, site: URL) => ({
  '@type': 'Organization',
  '@id': orgId(site),
  name: 'Trattoria Boboli',
  url: abs(lp(lang, '/'), site),
});

/** Il To-Go non ha la carta dei ristoranti: panini, pasta fresca e dolci. */
const TO_GO_ITEMS = [1, 2, 6];

/** Il ritaglio 1200×630 della foto: anteprima social e `image` dei dati strutturati. */
export async function socialImage(slot: string, site: URL): Promise<string | null> {
  const img = findImage(slot) ?? findImage('hero');
  if (!img) return null;
  const { src } = await getImage({ src: img, width: 1200, height: 630, fit: 'cover', format: 'jpg' });
  return abs(src, site);
}

/**
 * I dati strutturati servono due volte: i rich result di Google e i motori
 * generativi, che da qui estraggono indirizzi e orari senza doverli indovinare
 * dal testo. L'`@id` è lo stesso in ogni lingua: è un solo ristorante.
 */
export function restaurantSchema(l: Locale, lang: Lang, t: Dict, site: URL, image: string | null) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': restaurantId(l, site),
    name: l.nameLegal,
    ...(l.alternateName.length ? { alternateName: l.alternateName } : {}),
    // Il blurb da solo («Cena, coppie, atmosfera, vino.») non dice cos'è: aggiungo
    // indirizzo e che è una delle quattro sedi.
    description: t.meta.placeDesc(l.blurb, l.street, l.zone, false),
    branchCode: l.id,
    url: abs(lp(lang, `/locali/${l.id}/`), site),
    ...(image ? { image } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: l.street,
      postalCode: l.postalCode,
      addressLocality: l.city,
      addressRegion: 'FI',
      addressCountry: 'IT',
    },
    ...(l.geo ? { geo: { '@type': 'GeoCoordinates', latitude: l.geo.lat, longitude: l.geo.lng } } : {}),
    hasMap: l.googleUrl ?? mapsUrl(l),
    ...(l.phone ? { telephone: l.phone } : {}),
    ...(l.hours.length ? { openingHoursSpecification: openingHoursSpecification(l.hours) } : {}),
    servesCuisine: t.meta.cuisine,
    ...(l.priceRange ? { priceRange: l.priceRange } : {}),
    acceptsReservations: l.bookingUrl ?? false,
    // La dieta sta sui piatti, dove schema.org la prevede: è la promessa del brand
    // detta a una macchina.
    hasMenu: {
      '@type': 'Menu',
      name: t.meta.menuName,
      url: abs(lp(lang, l.id === 'to-go' ? '/menu/#to-go' : '/menu/'), site),
      hasMenuSection: {
        '@type': 'MenuSection',
        name: t.meta.menuName,
        hasMenuItem: t.menu.items.filter((_, i) => l.id !== 'to-go' || TO_GO_ITEMS.includes(i)).map((name) => ({
          '@type': 'MenuItem',
          name,
          suitableForDiet: 'https://schema.org/GlutenFreeDiet',
        })),
      },
    },
    ...(l.orderUrl
      ? { potentialAction: { '@type': 'OrderAction', target: l.orderUrl } }
      : l.bookingUrl
        ? { potentialAction: { '@type': 'ReserveAction', target: l.bookingUrl, result: { '@type': 'FoodEstablishmentReservation', name: t.book.book } } }
        : {}),
    keywords: t.meta.keywords,
    // i locali sono nel programma dell'Associazione Italiana Celiachia per chi mangia fuori casa
    memberOf: {
      '@type': 'ProgramMembership',
      programName: 'Alimentazione Fuori Casa',
      hostingOrganization: { '@type': 'Organization', name: 'Associazione Italiana Celiachia (AIC)', url: 'https://www.celiachia.it/' },
    },
    ...(l.googleUrl || l.sameAs.length ? { sameAs: [...(l.googleUrl ? [l.googleUrl] : []), ...l.sameAs] } : {}),
    parentOrganization: orgRef(lang, site),
  };
}

/** Le quattro sedi in un elenco: dice in modo esplicito che il marchio è un gruppo di locali. */
export function locationsListSchema(locali: Locale[], lang: Lang, t: Dict, site: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': abs(lp(lang, '/'), site) + '#locali',
    name: t.meta.listName,
    numberOfItems: locali.length,
    itemListElement: locali.map((l, n) => ({
      '@type': 'ListItem',
      position: n + 1,
      name: l.nameLegal,
      url: abs(lp(lang, `/locali/${l.id}/`), site),
      item: { '@id': restaurantId(l, site) },
    })),
  };
}

export function organizationSchema(t: Dict, lang: Lang, site: URL, locali: Locale[] = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': orgId(site),
    name: 'Trattoria Boboli',
    legalName: LEGAL.name,
    vatID: `IT${LEGAL.vat}`,
    url: abs(lp(lang, '/'), site),
    slogan: t.footer.tagline[0].replace(/\.$/, ''),
    description: t.meta.orgDesc,
    foundingDate: '1978',
    logo: abs('/apple-touch-icon.png', site),
    alternateName: 'Boboli',
    sameAs: ['https://www.instagram.com/trattoria.boboli/'],
    areaServed: { '@type': 'City', name: 'Firenze' },
    // le sedi del gruppo, ognuna con la sua pagina: è il segnale «quattro locali»
    ...(locali.length
      ? {
          subOrganization: locali.map((l) => ({
            '@type': 'Restaurant',
            '@id': restaurantId(l, site),
            name: l.nameLegal,
            url: abs(lp(lang, `/locali/${l.id}/`), site),
          })),
        }
      : {}),
  };
}

/** Il sito, per Google: nome da mostrare nei risultati e chi lo pubblica. */
export function webSiteSchema(lang: Lang, site: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': abs(lp('it', '/'), site) + '#website',
    name: 'Trattoria Boboli',
    alternateName: 'Boboli',
    url: abs(lp(lang, '/'), site),
    inLanguage: lang,
    publisher: { '@id': orgId(site) },
  };
}

export function faqSchema(items: [string, string][]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[], site: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((i, n) => ({
      '@type': 'ListItem',
      position: n + 1,
      name: i.name,
      item: abs(i.url, site),
    })),
  };
}

/**
 * L'articolo del blog per Google: titolo, date, foto e chi lo pubblica. Autore ed
 * editore sono Trattoria Boboli, lo stesso `@id` dell'organizzazione nella home.
 */
export function blogPostingSchema(
  p: { title: string; description: string; date: Date; updated?: Date; keywords: string[]; wordCount: number },
  url: string,
  image: string | null,
  site: URL,
  lang: Lang = 'it',
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': abs(url, site) + '#article',
    headline: p.title,
    description: p.description,
    inLanguage: lang,
    mainEntityOfPage: abs(url, site),
    url: abs(url, site),
    ...(image ? { image } : {}),
    datePublished: p.date.toISOString().slice(0, 10),
    dateModified: (p.updated ?? p.date).toISOString().slice(0, 10),
    keywords: p.keywords.join(', '),
    wordCount: p.wordCount,
    author: { '@id': orgId(site) },
    publisher: { '@id': orgId(site) },
    isPartOf: { '@type': 'Blog', '@id': abs(lp(lang, '/blog/'), site) + '#blog' },
  };
}
