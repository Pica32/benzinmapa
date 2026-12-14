import { StationWithPrice } from '@/types';
import { vMiste, nazevSite, nazevStanice, jeNezavisla, jeKraj } from '@/lib/cz-lokality';

export function BreadcrumbJsonLd({ items }: { items: { name: string; item?: string }[] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((el, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: el.name,
      ...(el.item && { item: el.item }),
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function ArticleJsonLd({ title, description, publishDate, image, url }: {
  title: string;
  description: string;
  publishDate: string;
  image?: string;
  url: string;
}) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: title,
    description,
    datePublished: publishDate,
    dateModified: publishDate,
    image: image ?? 'https://benzinmapa.cz/og-image.jpg',
    url,
    author: {
      '@type': 'Organization',
      name: 'BenzinMapa.cz',
      url: 'https://benzinmapa.cz',
    },
    publisher: {
      '@type': 'Organization',
      name: 'BenzinMapa.cz',
      logo: {
        '@type': 'ImageObject',
        url: 'https://benzinmapa.cz/favicon-32x32.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function WebsiteJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'BenzinMapa.cz',
    alternateName: 'FuelMapa.cz',
    url: 'https://benzinmapa.cz',
    description: 'Nejlevnější benzín a nafta v ČR. Srovnání cen pohonných hmot a interaktivní mapa čerpacích stanic.',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://benzinmapa.cz/?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function GasStationJsonLd({ station }: { station: StationWithPrice }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'GasStation',
    name: nazevStanice(station.name),
    ...(station.brand && !jeNezavisla(station.brand) && { brand: { '@type': 'Brand', name: nazevSite(station.brand) } }),
    address: {
      '@type': 'PostalAddress',
      ...(station.address && !station.address.startsWith('GPS') && { streetAddress: station.address }),
      // U většiny stanic data znají jen kraj; ten nepatří do addressLocality.
      ...(!jeKraj(station.city) && { addressLocality: station.city }),
      addressRegion: station.region,
      addressCountry: 'CZ',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: station.lat,
      longitude: station.lng,
    },
    openingHours: station.opening_hours,
    url: `https://benzinmapa.cz/stanice/${station.id}`,
    // Offer jen u ceny nahlášené řidiči; odhad podle značky není nabídka stanice.
    ...(station.price?.source === 'mbenzin.cz' && station.price?.natural_95 && {
      offers: [
        {
          '@type': 'Offer',
          name: 'Natural 95',
          price: station.price.natural_95,
          priceCurrency: 'CZK',
          priceValidUntil: new Date(Date.now() + 6 * 3600 * 1000).toISOString(),
        },
        ...(station.price?.nafta ? [{
          '@type': 'Offer',
          name: 'Nafta',
          price: station.price.nafta,
          priceCurrency: 'CZK',
          priceValidUntil: new Date(Date.now() + 6 * 3600 * 1000).toISOString(),
        }] : []),
      ],
    }),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function CityPageJsonLd({ city, stations }: { city: string; stations: StationWithPrice[] }) {
  const cheapest = stations
    .filter(s => s.price?.natural_95 != null)
    .sort((a, b) => (a.price!.natural_95 ?? 999) - (b.price!.natural_95 ?? 999))[0];

  const data = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Nejlevnější benzín ${city}`,
    description: `Seznam čerpacích stanic s cenami pohonných hmot ${vMiste(city)}`,
    numberOfItems: stations.length,
    ...(cheapest && {
      itemListElement: stations.slice(0, 5).map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'GasStation',
          name: s.name,
          address: s.address,
          url: `https://benzinmapa.cz/stanice/${s.id}`,
        },
      })),
    }),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function OrganizationJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'BenzinMapa.cz',
    url: 'https://benzinmapa.cz',
    logo: 'https://benzinmapa.cz/favicon-32x32.png',
    description: 'Největší srovnávač cen pohonných hmot v České republice. Aktuální ceny benzínu, nafty a LPG na 2 400+ čerpacích stanicích.',
    areaServed: {
      '@type': 'Country',
      name: 'Česká republika',
      sameAs: 'https://www.wikidata.org/wiki/Q213',
    },
    knowsAbout: ['ceny benzínu', 'ceny nafty', 'čerpací stanice', 'pohonné hmoty', 'Natural 95', 'LPG'],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: 'info@benzinmapa.cz',
      availableLanguage: 'Czech',
    },
    sameAs: ['https://www.facebook.com/profile.php?id=61589320316796'],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export function FaqJsonLd({ faqs }: { faqs: { q: string; a: string }[] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
