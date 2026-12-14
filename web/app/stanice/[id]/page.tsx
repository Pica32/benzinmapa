import { getStationById, getStationsWithPrices, getStationsByCity, formatPrice, slugify } from '@/lib/data';
import { CITIES } from '@/types';
import { GasStationJsonLd, BreadcrumbJsonLd } from '@/components/JsonLd';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, Clock, ChevronLeft, Navigation, CheckCircle2, AlertCircle } from 'lucide-react';
import GpsButtons from './GpsButtons';
import StationPrices from '@/components/StationPrices';
import StationMiniMap from '@/components/StationMiniMap';
import ShareButtons from '@/components/ShareButtons';
import AffiliateBanners from '@/components/AffiliateBanners';
import { vMiste, nazevSite, nazevStanice, jeNezavisla, odchylkaSite } from '@/lib/cz-lokality';

export const revalidate = 21600;
export const dynamicParams = true;

type Props = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  // Předgenerujeme všechny stanice s reálnou cenou, zbytek se vygeneruje on-demand
  const all = getStationsWithPrices()
    .filter(s => s.price?.natural_95 != null || s.price?.nafta != null);
  return all.map(s => ({ id: s.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const station = getStationById(id);
  if (!station) return { title: 'Stanice nenalezena' };
  const p95 = station.price?.natural_95;
  const pNafta = station.price?.nafta;
  // Konkrétní cenu do titulku a popisu jen když je ověřená. Odhad podle značky
  // není „aktuální cena“ a ve výsledcích Googlu se za ni vydávat nesmí.
  const hasRealPrice = station.price?.source === 'mbenzin.cz';
  const jmeno = `${nazevStanice(station.name)} ${station.city}`;

  const priceStr = !hasRealPrice ? '' : p95
    ? `Natural 95 ${formatPrice(p95)}${pNafta ? `, nafta ${formatPrice(pNafta)}` : ''}`
    : pNafta ? `Nafta ${formatPrice(pNafta)}` : '';

  const desc = priceStr
    ? `${jmeno}: ${priceStr} (cena nahlášená řidiči). Mapa, navigace a otevírací doba.`
    : `${nazevStanice(station.name)} ${vMiste(station.city)} (${jeNezavisla(station.brand) ? 'nezávislá stanice' : nazevSite(station.brand)}): mapa, navigace a GPS. Cenu tu zatím nikdo nenahlásil, můžete ji doplnit.`;

  // layout.tsx přidává „ – BenzinMapa“ (13 znaků); celý titulek do 60 znaků.
  const titleVariants = priceStr
    ? [`${jmeno}: ceny benzínu a nafty dnes`, `${jmeno}: ceny paliv dnes`, jmeno]
    : [`${jmeno}: mapa, navigace a ceny paliv`, `${jmeno}: mapa a ceny paliv`, jmeno];
  const title = titleVariants.find(t => t.length <= 47) ?? jmeno;

  return {
    title,
    description: desc.length <= 160 ? desc : desc.slice(0, 159).trimEnd() + '…',
    alternates: { canonical: `https://benzinmapa.cz/stanice/${id}/` },
    openGraph: {
      title,
      description: desc.length <= 160 ? desc : desc.slice(0, 159).trimEnd() + '…',
      type: 'website',
      url: `https://benzinmapa.cz/stanice/${id}/`,
    },
    keywords: [
      `${station.name} ${station.city}`,
      `čerpací stanice ${station.city}`,
      `ceny benzínu ${station.city}`,
      `nafta ${station.city}`,
      `${station.brand} ceny paliv`,
    ],
  };
}

const SERVICE_ICONS: Record<string, string> = {
  wc: '🚻 WC',
  mycka: '🚗 Myčka',
  obcerstveni: '☕ Občerstvení',
  lpg: '🟢 LPG',
  cnr: '🔵 CNG',
};

export default async function StationPage({ params }: Props) {
  const { id } = await params;
  const station = getStationById(id);
  if (!station) notFound();

  const lat = station.lat.toFixed(6);
  const lng = station.lng.toFixed(6);
  const citySlug = slugify(station.city);
  const cityExists = CITIES.some(c => c.slug === citySlug);
  const hasRealPrice = station.price?.source === 'mbenzin.cz';

  // Nejlevnější stanice se skutečnou cenou v tomtéž městě (kromě této).
  // Slouží jako interní cross-linking + přidává hodnotu šablonovým stránkám bez reálné ceny.
  const nearbyWithRealPrice = getStationsByCity(station.city)
    .filter(s => s.id !== station.id)
    .filter(s => s.price?.source === 'mbenzin.cz')
    .filter(s => s.price?.natural_95 != null || s.price?.nafta != null)
    .sort((a, b) => {
      const pa = a.price?.natural_95 ?? a.price?.nafta ?? Infinity;
      const pb = b.price?.natural_95 ?? b.price?.nafta ?? Infinity;
      return pa - pb;
    })
    .slice(0, 5);

  const googleMapsUrl  = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
  const wazeUrl        = `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`;
  const appleMapsUrl   = `https://maps.apple.com/?daddr=${lat},${lng}`;
  const osmUrl         = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}&zoom=16`;

  return (
    <>
      <GasStationJsonLd station={station} />
      <BreadcrumbJsonLd items={[
        { name: 'BenzinMapa.cz', item: 'https://benzinmapa.cz/' },
        ...(cityExists ? [{ name: station.city, item: `https://benzinmapa.cz/mesto/${citySlug}/` }] : [{ name: station.city }]),
        { name: nazevStanice(station.name) },
      ]} />

      <div className="max-w-3xl mx-auto px-4 py-6">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-5">
          <Link href="/" className="hover:text-green-600">Mapa</Link>
          <span>›</span>
          {cityExists
            ? <Link href={`/mesto/${citySlug}/`} className="hover:text-green-600">{station.city}</Link>
            : <span>{station.city}</span>
          }
          <span>›</span>
          <span className="text-gray-900 dark:text-white truncate max-w-[200px]">{nazevStanice(station.name)}</span>
        </nav>

        {/* Afiliate nabídky pro řidiče – nahoře na stránce */}
        <AffiliateBanners cityName={station.city} className="mb-5" />

        {/* Hlavní karta */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5 mb-5 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
            <div className="flex-1 min-w-0">
              <span className="inline-block text-xs font-semibold bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 px-2.5 py-0.5 rounded-full uppercase tracking-wide mb-2">
                {nazevSite(station.brand)}
              </span>
              <h1 className="text-2xl font-black text-gray-900 dark:text-white leading-tight">
                {nazevStanice(station.name)} {vMiste(station.city)}: ceny benzínu a nafty
              </h1>
              <p className="text-gray-500 text-sm mt-1 flex items-center gap-1">
                <MapPin size={13} /> {station.address}
              </p>
              <p className="text-gray-500 text-sm mt-0.5 flex items-center gap-1">
                <Clock size={13} /> {station.opening_hours}
              </p>
            </div>
          </div>

          {/* Služby */}
          {station.services.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4 pt-3 border-t border-gray-100 dark:border-gray-700">
              {station.services.map(s => (
                <span key={s} className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2.5 py-1 rounded-full">
                  {SERVICE_ICONS[s] ?? s}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* CENY + HLÁŠENÍ CEN */}
        <StationPrices station={station} />

        {/* GPS + NAVIGACE */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5 mb-5 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Navigation size={18} className="text-green-600" /> GPS a navigace
          </h2>

          {/* GPS souřadnice */}
          <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 mb-4 font-mono text-sm">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <span className="text-gray-400 text-xs">Zeměpisná šířka</span>
                <p className="font-bold text-gray-900 dark:text-white text-base">{lat}</p>
              </div>
              <div>
                <span className="text-gray-400 text-xs">Zeměpisná délka</span>
                <p className="font-bold text-gray-900 dark:text-white text-base">{lng}</p>
              </div>
              <div>
                <span className="text-gray-400 text-xs">Formát decimal</span>
                <p className="font-bold text-gray-900 dark:text-white text-base">{lat}, {lng}</p>
              </div>
            </div>
          </div>

          {/* Tlačítko kopírovat GPS – client component */}
          <GpsButtons lat={lat} lng={lng} name={station.name} />

          {/* Navigační tlačítka */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">
            <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer"
               className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-gray-200 dark:border-gray-600 hover:border-green-400 hover:bg-green-50 dark:hover:bg-gray-700 transition-all group">
              <span className="text-2xl">🗺</span>
              <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 group-hover:text-green-700 dark:group-hover:text-green-400">Google Maps</span>
            </a>

            <a href={wazeUrl} target="_blank" rel="noopener noreferrer"
               className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-gray-200 dark:border-gray-600 hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-gray-700 transition-all group">
              <span className="text-2xl">📡</span>
              <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 group-hover:text-blue-700 dark:group-hover:text-blue-400">Waze</span>
            </a>

            <a href={appleMapsUrl} target="_blank" rel="noopener noreferrer"
               className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-gray-200 dark:border-gray-600 hover:border-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all group">
              <span className="text-2xl">🍎</span>
              <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 group-hover:text-gray-700">Apple Maps</span>
            </a>

            <a href={osmUrl} target="_blank" rel="noopener noreferrer"
               className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-gray-200 dark:border-gray-600 hover:border-orange-400 hover:bg-orange-50 dark:hover:bg-gray-700 transition-all group">
              <span className="text-2xl">🌍</span>
              <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 group-hover:text-orange-700">OpenStreetMap</span>
            </a>
          </div>
        </div>

        {/* Mapa */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden mb-5 shadow-sm">
          <div className="w-full" style={{ height: 280 }}>
            <StationMiniMap lat={station.lat} lng={station.lng} name={station.name} />
          </div>
          <div className="px-4 py-2 text-xs text-gray-400 flex items-center gap-1">
            <MapPin size={10} />
            {station.address} &nbsp;·&nbsp; GPS: {lat}, {lng}
          </div>
        </div>

        {/* SDÍLENÍ */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5 mb-5 shadow-sm">
          <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Sdílet tuto stanici</p>
          <ShareButtons url={`https://benzinmapa.cz/stanice/${id}`} title={`${station.name} – ceny paliv | BenzinMapa.cz`} />
        </div>

        {/* Pro stanice bez reálné ceny: výrazná CTA + cross-linking na ověřené stanice */}
        {!hasRealPrice && (
          <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-2xl p-5 mb-5">
            <div className="flex items-start gap-3 mb-3">
              <AlertCircle className="text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" size={20} />
              <div>
                <h2 className="text-base font-bold text-gray-900 dark:text-white mb-1">
                  Cena na této stanici není komunitně ověřená
                </h2>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                  Pro stanici <strong>{nazevStanice(station.name)}</strong> {vMiste(station.city)} zatím
                  nikdo nenahlásil aktuální cenu. Zobrazený odhad počítáme z národního
                  průměru a typické cenové odchylky {odchylkaSite(station.brand)}.
                </p>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed mt-2">
                  <strong>Víte, kolik tu dnes stojí benzín nebo nafta?</strong>{' '}
                  Zadejte cenu výše (sekce „Nahlásit cenu") a pomozte ostatním řidičům
                  {' '}{vMiste(station.city)}.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Stanice s ověřenou cenou ve stejném městě – cross-linking + lokální SEO */}
        {nearbyWithRealPrice.length > 0 && (
          <section className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5 mb-5 shadow-sm">
            <h2 className="text-base font-bold text-gray-900 dark:text-white mb-1 flex items-center gap-2">
              <CheckCircle2 className="text-green-600 dark:text-green-400" size={18} />
              Stanice s ověřenou cenou {vMiste(station.city)}
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
              {hasRealPrice
                ? `Další čerpací stanice ${vMiste(station.city)} s aktuální cenou nahlášenou komunitou.`
                : `Pokud potřebujete ověřenou cenu hned, podívejte se na nejbližší stanice ${vMiste(station.city)}, kde komunita nahlásila aktuální údaje.`}
            </p>
            <ul className="divide-y divide-gray-100 dark:divide-gray-700">
              {nearbyWithRealPrice.map(s => {
                const p95 = s.price?.natural_95;
                const pNa = s.price?.nafta;
                return (
                  <li key={s.id} className="py-3 first:pt-0 last:pb-0">
                    <Link
                      href={`/stanice/${s.id}/`}
                      className="flex items-center justify-between gap-3 group"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-xs font-semibold uppercase tracking-wide text-green-700 dark:text-green-400 bg-green-100 dark:bg-green-900/40 px-1.5 py-0.5 rounded">
                            {s.brand}
                          </span>
                          <span className="text-sm font-semibold text-gray-900 dark:text-white truncate group-hover:text-green-700 dark:group-hover:text-green-400 transition-colors">
                            {s.name}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                          {s.address}
                        </p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        {p95 != null && (
                          <div className="text-sm font-bold text-gray-900 dark:text-white whitespace-nowrap">
                            {formatPrice(p95)} <span className="text-xs font-normal text-gray-500">N95</span>
                          </div>
                        )}
                        {pNa != null && (
                          <div className="text-xs text-gray-600 dark:text-gray-400 whitespace-nowrap">
                            {formatPrice(pNa)} <span className="text-[10px] text-gray-500">nafta</span>
                          </div>
                        )}
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
            {cityExists && (
              <Link
                href={`/mesto/${citySlug}/`}
                className="inline-flex items-center gap-1 mt-4 text-sm font-semibold text-green-700 dark:text-green-400 hover:underline"
              >
                Všechny čerpací stanice {vMiste(station.city)} →
              </Link>
            )}
          </section>
        )}

        {/* SEO textový obsah */}
        <section className="mt-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5 shadow-sm">
          <h2 className="text-base font-bold text-gray-900 dark:text-white mb-3">
            {nazevStanice(station.name) === 'Čerpací stanice' ? 'Čerpací stanice' : `Čerpací stanice ${nazevStanice(station.name)}`} {vMiste(station.city)}: informace a ceny paliv
          </h2>

          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-3">
            Čerpací stanice <strong>{nazevStanice(station.name)}</strong> leží {vMiste(station.city)}
            {station.region && station.region !== station.city ? ` (${station.region})` : ''}
            {station.address && !station.address.startsWith('GPS') ? `, adresa ${station.address}` : ''}.
            {station.opening_hours && station.opening_hours !== 'Ověřte na místě' && station.opening_hours !== 'Overtes na miste'
              ? ` Otevírací doba: ${station.opening_hours}.`
              : ' Otevírací dobu doporučujeme ověřit přímo na místě nebo na webu provozovatele.'
            }
          </p>

          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-3">
            {station.price?.source === 'mbenzin.cz'
              ? <>
                  Aktuální ceny pohonných hmot na této stanici:
                  {station.price.natural_95 ? ` Natural 95 – ${formatPrice(station.price.natural_95)} Kč/l` : ''}
                  {station.price.nafta ? `, nafta – ${formatPrice(station.price.nafta)} Kč/l` : ''}
                  {station.price.lpg ? `, LPG – ${formatPrice(station.price.lpg)} Kč/l` : ''}.
                  {' '}Data jsou ověřena z komunitního zdroje a aktualizována každých 6 hodin.
                </>
              : `Na této stanici zatím nemáme cenu nahlášenou řidiči. Zobrazený údaj je odhad podle sítě, ne cena ze stojanu. Pokud znáte dnešní cenu, zadejte ji výše a pomozte ostatním řidičům ${vMiste(station.city)}.`
            }
          </p>

          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-3">
            {jeNezavisla(station.brand)
              ? <>Jde o <strong>nezávislou</strong> čerpací stanici (mimo velké sítě).</>
              : <>Stanici provozuje síť <strong>{nazevSite(station.brand)}</strong>.</>}
            {station.services.length > 0
              ? ` Na stanici jsou k dispozici: ${station.services.map(s => ({ wc: 'WC', mycka: 'myčka aut', obcerstveni: 'občerstvení', lpg: 'LPG', cnr: 'CNG' }[s] ?? s)).join(', ')}.`
              : ''
            }
            {' '}GPS souřadnice stanice jsou {lat}°N, {lng}°E.
            Navigaci ke stanici spustíte tlačítky Google Maps, Waze nebo Apple Maps výše.
          </p>

          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-3">
            Ceny benzínu a nafty se {vMiste(station.city)} pohybují v závislosti na světových cenách ropy a aktuálním kurzu koruny.
            BenzinMapa eviduje přes 3 000 čerpacích stanic v celé České republice; ceny nahlášené řidiči mají přednost před odhadem.
            Nejlevnější benzín nebo naftu ve vašem okolí najdete pomocí interaktivní mapy a filtru na hlavní stránce.
          </p>

          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            {cityExists ? (
              <>
                Srovnání cen všech čerpacích stanic {vMiste(station.city)} najdete na stránce{' '}
                <Link href={`/mesto/${citySlug}/`} className="text-green-700 dark:text-green-400 hover:underline">
                  ceny benzínu {station.city}
                </Link>.{' '}
              </>
            ) : (
              <>Srovnání cen čerpacích stanic v okolí najdete na{' '}</>
            )}
            Celkový přehled nejlevnějších čerpacích stanic v ČR je dostupný na{' '}
            <Link href="/" className="text-green-700 dark:text-green-400 hover:underline">
              hlavní mapě BenzinMapa.cz
            </Link>.
          </p>
        </section>

        <div className="mt-5 flex items-center gap-4">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-green-700 hover:text-green-800 dark:text-green-400 font-medium">
            <ChevronLeft size={16} /> Zpět na mapu
          </Link>
          {cityExists && (
            <Link
              href={`/mesto/${citySlug}/`}
              className="text-sm text-gray-500 hover:text-green-700 dark:text-gray-400"
            >
              Všechny stanice {vMiste(station.city)} →
            </Link>
          )}
        </div>

      </div>
    </>
  );
}
