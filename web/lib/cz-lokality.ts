/**
 * Správné tvary českých lokalit pro benzinmapa.cz.
 *
 * Web dnes skládá „v Orlová“, „z Prostějov“, „v Vysočina“. Tahle tabulka
 * dává hotové tvary s předložkou (v/ve, z/ze, na) pro všech 138 měst ze
 * sitemapy a pro 14 krajů. U lokality, která v tabulce není, vrací pomocné
 * funkce tvar bez skloňování („Lokalita: Kamenice“), takže nikdy nevznikne
 * chybný pád.
 *
 * Klíč MESTA = slug z URL /mesto/<slug>/. Klíč KRAJE = název kraje, jak je v datech.
 */

export type Lokalita = {
  /** 1. pád: „Orlová“ */
  nazev: string;
  /** 6. pád s předložkou: „v Orlové“ */
  kde: string;
  /** 2. pád s předložkou: „z Orlové“ */
  odkud: string;
};

const L = (nazev: string, kde: string, odkud: string): Lokalita => ({ nazev, kde, odkud });

export const MESTA: Record<string, Lokalita> = {
  benesov: L('Benešov', 'v Benešově', 'z Benešova'),
  beroun: L('Beroun', 'v Berouně', 'z Berouna'),
  bilovec: L('Bílovec', 'v Bílovci', 'z Bílovce'),
  blansko: L('Blansko', 'v Blansku', 'z Blanska'),
  bohumin: L('Bohumín', 'v Bohumíně', 'z Bohumína'),
  boskovice: L('Boskovice', 'v Boskovicích', 'z Boskovic'),
  'brandys-nad-labem': L('Brandýs nad Labem', 'v Brandýse nad Labem', 'z Brandýsa nad Labem'),
  breclav: L('Břeclav', 'v Břeclavi', 'z Břeclavi'),
  brno: L('Brno', 'v Brně', 'z Brna'),
  broumov: L('Broumov', 'v Broumově', 'z Broumova'),
  bruntal: L('Bruntál', 'v Bruntále', 'z Bruntálu'),
  'bystrice-nad-pernstejnem': L('Bystřice nad Pernštejnem', 'v Bystřici nad Pernštejnem', 'z Bystřice nad Pernštejnem'),
  celakovice: L('Čelákovice', 'v Čelákovicích', 'z Čelákovic'),
  cernosice: L('Černošice', 'v Černošicích', 'z Černošic'),
  'ceska-lipa': L('Česká Lípa', 'v České Lípě', 'z České Lípy'),
  'ceska-trebova': L('Česká Třebová', 'v České Třebové', 'z České Třebové'),
  'ceske-budejovice': L('České Budějovice', 'v Českých Budějovicích', 'z Českých Budějovic'),
  'cesky-krumlov': L('Český Krumlov', 'v Českém Krumlově', 'z Českého Krumlova'),
  'cesky-tesin': L('Český Těšín', 'v Českém Těšíně', 'z Českého Těšína'),
  cheb: L('Cheb', 'v Chebu', 'z Chebu'),
  chomutov: L('Chomutov', 'v Chomutově', 'z Chomutova'),
  chrudim: L('Chrudim', 'v Chrudimi', 'z Chrudimi'),
  decin: L('Děčín', 'v Děčíně', 'z Děčína'),
  domazlice: L('Domažlice', 'v Domažlicích', 'z Domažlic'),
  'dvur-kralove-nad-labem': L('Dvůr Králové nad Labem', 've Dvoře Králové nad Labem', 'ze Dvora Králové nad Labem'),
  'frydek-mistek': L('Frýdek-Místek', 've Frýdku-Místku', 'z Frýdku-Místku'),
  frydlant: L('Frýdlant', 've Frýdlantu', 'z Frýdlantu'),
  havirov: L('Havířov', 'v Havířově', 'z Havířova'),
  'havlickuv-brod': L('Havlíčkův Brod', 'v Havlíčkově Brodě', 'z Havlíčkova Brodu'),
  hlucin: L('Hlučín', 'v Hlučíně', 'z Hlučína'),
  hodonin: L('Hodonín', 'v Hodoníně', 'z Hodonína'),
  holesov: L('Holešov', 'v Holešově', 'z Holešova'),
  horice: L('Hořice', 'v Hořicích', 'z Hořic'),
  horovice: L('Hořovice', 'v Hořovicích', 'z Hořovic'),
  'hradec-kralove': L('Hradec Králové', 'v Hradci Králové', 'z Hradce Králové'),
  hranice: L('Hranice', 'v Hranicích', 'z Hranic'),
  humpolec: L('Humpolec', 'v Humpolci', 'z Humpolce'),
  hustopece: L('Hustopeče', 'v Hustopečích', 'z Hustopečí'),
  ivancice: L('Ivančice', 'v Ivančicích', 'z Ivančic'),
  'jablonec-nad-nisou': L('Jablonec nad Nisou', 'v Jablonci nad Nisou', 'z Jablonce nad Nisou'),
  jesenik: L('Jeseník', 'v Jeseníku', 'z Jeseníku'),
  jicin: L('Jičín', 'v Jičíně', 'z Jičína'),
  jihlava: L('Jihlava', 'v Jihlavě', 'z Jihlavy'),
  'jindrichuv-hradec': L('Jindřichův Hradec', 'v Jindřichově Hradci', 'z Jindřichova Hradce'),
  'karlovy-vary': L('Karlovy Vary', 'v Karlových Varech', 'z Karlových Varů'),
  karvina: L('Karviná', 'v Karviné', 'z Karviné'),
  kladno: L('Kladno', 'v Kladně', 'z Kladna'),
  klatovy: L('Klatovy', 'v Klatovech', 'z Klatov'),
  kojetin: L('Kojetín', 'v Kojetíně', 'z Kojetína'),
  kolin: L('Kolín', 'v Kolíně', 'z Kolína'),
  koprivnice: L('Kopřivnice', 'v Kopřivnici', 'z Kopřivnice'),
  'kralupy-nad-vltavou': L('Kralupy nad Vltavou', 'v Kralupech nad Vltavou', 'z Kralup nad Vltavou'),
  kromeriz: L('Kroměříž', 'v Kroměříži', 'z Kroměříže'),
  kurim: L('Kuřim', 'v Kuřimi', 'z Kuřimi'),
  'kutna-hora': L('Kutná Hora', 'v Kutné Hoře', 'z Kutné Hory'),
  kyjov: L('Kyjov', 'v Kyjově', 'z Kyjova'),
  lanskroun: L('Lanškroun', 'v Lanškrouně', 'z Lanškrouna'),
  liberec: L('Liberec', 'v Liberci', 'z Liberce'),
  'lipnik-nad-becvou': L('Lipník nad Bečvou', 'v Lipníku nad Bečvou', 'z Lipníku nad Bečvou'),
  litomerice: L('Litoměřice', 'v Litoměřicích', 'z Litoměřic'),
  litomysl: L('Litomyšl', 'v Litomyšli', 'z Litomyšle'),
  louny: L('Louny', 'v Lounech', 'z Loun'),
  melnik: L('Mělník', 'v Mělníku', 'z Mělníka'),
  mikulov: L('Mikulov', 'v Mikulově', 'z Mikulova'),
  milevsko: L('Milevsko', 'v Milevsku', 'z Milevska'),
  'mlada-boleslav': L('Mladá Boleslav', 'v Mladé Boleslavi', 'z Mladé Boleslavi'),
  'moravske-budejovice': L('Moravské Budějovice', 'v Moravských Budějovicích', 'z Moravských Budějovic'),
  most: L('Most', 'v Mostě', 'z Mostu'),
  nachod: L('Náchod', 'v Náchodě', 'z Náchoda'),
  napajedla: L('Napajedla', 'v Napajedlích', 'z Napajedel'),
  neratovice: L('Neratovice', 'v Neratovicích', 'z Neratovic'),
  'nova-paka': L('Nová Paka', 'v Nové Pace', 'z Nové Paky'),
  'nove-mesto-na-morave': L('Nové Město na Moravě', 'v Novém Městě na Moravě', 'z Nového Města na Moravě'),
  'novy-jicin': L('Nový Jičín', 'v Novém Jičíně', 'z Nového Jičína'),
  nymburk: L('Nymburk', 'v Nymburce', 'z Nymburka'),
  olomouc: L('Olomouc', 'v Olomouci', 'z Olomouce'),
  opava: L('Opava', 'v Opavě', 'z Opavy'),
  orlova: L('Orlová', 'v Orlové', 'z Orlové'),
  ostrava: L('Ostrava', 'v Ostravě', 'z Ostravy'),
  pacov: L('Pacov', 'v Pacově', 'z Pacova'),
  pardubice: L('Pardubice', 'v Pardubicích', 'z Pardubic'),
  pelhrimov: L('Pelhřimov', 'v Pelhřimově', 'z Pelhřimova'),
  pisek: L('Písek', 'v Písku', 'z Písku'),
  plzen: L('Plzeň', 'v Plzni', 'z Plzně'),
  podebrady: L('Poděbrady', 'v Poděbradech', 'z Poděbrad'),
  pohorelice: L('Pohořelice', 'v Pohořelicích', 'z Pohořelic'),
  'police-nad-metuji': L('Police nad Metují', 'v Polici nad Metují', 'z Police nad Metují'),
  praha: L('Praha', 'v Praze', 'z Prahy'),
  'praha-4': L('Praha 4', 'v Praze 4', 'z Prahy 4'),
  'praha-5': L('Praha 5', 'v Praze 5', 'z Prahy 5'),
  'praha-6': L('Praha 6', 'v Praze 6', 'z Prahy 6'),
  'praha-9': L('Praha 9', 'v Praze 9', 'z Prahy 9'),
  'praha-10': L('Praha 10', 'v Praze 10', 'z Prahy 10'),
  prerov: L('Přerov', 'v Přerově', 'z Přerova'),
  pribram: L('Příbram', 'v Příbrami', 'z Příbrami'),
  prostejov: L('Prostějov', 'v Prostějově', 'z Prostějova'),
  rakovnik: L('Rakovník', 'v Rakovníku', 'z Rakovníka'),
  ricany: L('Říčany', 'v Říčanech', 'z Říčan'),
  rokycany: L('Rokycany', 'v Rokycanech', 'z Rokycan'),
  'roznov-pod-radhostem': L('Rožnov pod Radhoštěm', 'v Rožnově pod Radhoštěm', 'z Rožnova pod Radhoštěm'),
  roztoky: L('Roztoky', 'v Roztokách', 'z Roztok'),
  'rychnov-nad-kneznou': L('Rychnov nad Kněžnou', 'v Rychnově nad Kněžnou', 'z Rychnova nad Kněžnou'),
  sedlcany: L('Sedlčany', 'v Sedlčanech', 'ze Sedlčan'),
  semily: L('Semily', 'v Semilech', 'ze Semil'),
  slany: L('Slaný', 've Slaném', 'ze Slaného'),
  slapanice: L('Šlapanice', 've Šlapanicích', 'ze Šlapanic'),
  sokolov: L('Sokolov', 'v Sokolově', 'ze Sokolova'),
  sternberk: L('Šternberk', 've Šternberku', 'ze Šternberka'),
  strakonice: L('Strakonice', 've Strakonicích', 'ze Strakonic'),
  stribro: L('Stříbro', 've Stříbře', 'ze Stříbra'),
  studenka: L('Studénka', 've Studénce', 'ze Studénky'),
  sumperk: L('Šumperk', 'v Šumperku', 'ze Šumperka'),
  susice: L('Sušice', 'v Sušici', 'ze Sušice'),
  svitavy: L('Svitavy', 've Svitavách', 'ze Svitav'),
  tabor: L('Tábor', 'v Táboře', 'z Tábora'),
  teplice: L('Teplice', 'v Teplicích', 'z Teplic'),
  tisnov: L('Tišnov', 'v Tišnově', 'z Tišnova'),
  trebic: L('Třebíč', 'v Třebíči', 'z Třebíče'),
  trinec: L('Třinec', 'v Třinci', 'z Třince'),
  trutnov: L('Trutnov', 'v Trutnově', 'z Trutnova'),
  turnov: L('Turnov', 'v Turnově', 'z Turnova'),
  'tyn-nad-vltavou': L('Týn nad Vltavou', 'v Týně nad Vltavou', 'z Týna nad Vltavou'),
  'uherske-hradiste': L('Uherské Hradiště', 'v Uherském Hradišti', 'z Uherského Hradiště'),
  'uhersky-brod': L('Uherský Brod', 'v Uherském Brodě', 'z Uherského Brodu'),
  unhost: L('Unhošť', 'v Unhošti', 'z Unhoště'),
  'usti-nad-labem': L('Ústí nad Labem', 'v Ústí nad Labem', 'z Ústí nad Labem'),
  'usti-nad-orlici': L('Ústí nad Orlicí', 'v Ústí nad Orlicí', 'z Ústí nad Orlicí'),
  'valasske-mezirici': L('Valašské Meziříčí', 've Valašském Meziříčí', 'z Valašského Meziříčí'),
  'velke-mezirici': L('Velké Meziříčí', 've Velkém Meziříčí', 'z Velkého Meziříčí'),
  'veseli-nad-luznici': L('Veselí nad Lužnicí', 've Veselí nad Lužnicí', 'z Veselí nad Lužnicí'),
  'veseli-nad-moravou': L('Veselí nad Moravou', 've Veselí nad Moravou', 'z Veselí nad Moravou'),
  vlasim: L('Vlašim', 've Vlašimi', 'z Vlašimi'),
  vsetin: L('Vsetín', 've Vsetíně', 'ze Vsetína'),
  vyskov: L('Vyškov', 've Vyškově', 'z Vyškova'),
  'vysoke-myto': L('Vysoké Mýto', 've Vysokém Mýtě', 'z Vysokého Mýta'),
  'zdar-nad-sazavou': L('Žďár nad Sázavou', 've Žďáru nad Sázavou', 'ze Žďáru nad Sázavou'),
  zlin: L('Zlín', 've Zlíně', 'ze Zlína'),
  znojmo: L('Znojmo', 've Znojmě', 'ze Znojma'),
};

/** Kraje: u stanic, kde web místo obce zná jen kraj („SVA Vysočina“). */
export const KRAJE: Record<string, Lokalita> = {
  'Hlavní město Praha': L('Praha', 'v Praze', 'z Prahy'),
  'Středočeský kraj': L('Středočeský kraj', 've Středočeském kraji', 'ze Středočeského kraje'),
  'Jihočeský kraj': L('Jihočeský kraj', 'v Jihočeském kraji', 'z Jihočeského kraje'),
  'Plzeňský kraj': L('Plzeňský kraj', 'v Plzeňském kraji', 'z Plzeňského kraje'),
  'Karlovarský kraj': L('Karlovarský kraj', 'v Karlovarském kraji', 'z Karlovarského kraje'),
  'Ústecký kraj': L('Ústecký kraj', 'v Ústeckém kraji', 'z Ústeckého kraje'),
  'Liberecký kraj': L('Liberecký kraj', 'v Libereckém kraji', 'z Libereckého kraje'),
  'Královéhradecký kraj': L('Královéhradecký kraj', 'v Královéhradeckém kraji', 'z Královéhradeckého kraje'),
  'Pardubický kraj': L('Pardubický kraj', 'v Pardubickém kraji', 'z Pardubického kraje'),
  Vysočina: L('Vysočina', 'na Vysočině', 'z Vysočiny'),
  'Kraj Vysočina': L('Vysočina', 'na Vysočině', 'z Vysočiny'),
  'Jihomoravský kraj': L('Jihomoravský kraj', 'v Jihomoravském kraji', 'z Jihomoravského kraje'),
  'Olomoucký kraj': L('Olomoucký kraj', 'v Olomouckém kraji', 'z Olomouckého kraje'),
  'Zlínský kraj': L('Zlínský kraj', 've Zlínském kraji', 'ze Zlínského kraje'),
  'Moravskoslezský kraj': L('Moravskoslezský kraj', 'v Moravskoslezském kraji', 'z Moravskoslezského kraje'),
};

const normalizuj = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/\s+/g, '-');

const PODLE_KLICE: Map<string, Lokalita> = new Map([
  ...Object.entries(MESTA).map(([slug, l]) => [slug, l] as const),
  ...Object.entries(KRAJE).map(([nazev, l]) => [normalizuj(nazev), l] as const),
  ...Object.values(MESTA).map((l) => [normalizuj(l.nazev), l] as const),
]);

/** Najde lokalitu podle slugu, názvu města nebo názvu kraje. */
export function najdiLokalitu(misto: string | null | undefined): Lokalita | null {
  if (!misto) return null;
  return PODLE_KLICE.get(normalizuj(misto)) ?? null;
}

/** „v Orlové“, „na Vysočině“; neznámé místo bez skloňování: „v lokalitě Vrbová Lhota“. */
export function vMiste(misto: string): string {
  return najdiLokalitu(misto)?.kde ?? `v lokalitě ${misto}`;
}

/** „z Orlové“, „z Vysočiny“; neznámé místo: „z lokality Vrbová Lhota“. */
export function zMista(misto: string): string {
  return najdiLokalitu(misto)?.odkud ?? `z lokality ${misto}`;
}

/** Je „místo“ stanice jen kraj (data u většiny stanic nemají obec)? */
const KRAJE_KLICE = new Set(Object.keys(KRAJE).map(normalizuj));
export function jeKraj(misto: string): boolean {
  return KRAJE_KLICE.has(normalizuj(misto));
}

const NAZVY_SITI: Record<string, string> = {
  nezavisla: 'Nezávislá',
  'cerpaci stanice': 'Čerpací stanice',
};

/** Značka/síť pro zobrazení: „Nezavisla“ → „Nezávislá“. */
export function nazevSite(brand: string): string {
  return NAZVY_SITI[brand.trim().toLowerCase()] ?? brand.trim();
}

export function jeNezavisla(brand: string): boolean {
  return brand.trim().toLowerCase() === 'nezavisla' || brand.trim() === 'Nezávislá';
}

/** Název stanice pro zobrazení: „Cerpaci stanice“ → „Čerpací stanice“. */
export function nazevStanice(name: string): string {
  return NAZVY_SITI[name.trim().toLowerCase()] ?? name.trim();
}

/** „sítě MOL“ / „nezávislých stanic“ */
export function odchylkaSite(brand: string): string {
  return jeNezavisla(brand) ? 'nezávislých stanic' : `sítě ${nazevSite(brand)}`;
}

/** „v okolí Orlové“; neznámé místo: „v okolí lokality Vrbová Lhota“. */
export function vOkoli(misto: string): string {
  const z = najdiLokalitu(misto)?.odkud;
  return z ? `v okolí ${z.replace(/^ze? /, '')}` : `v okolí lokality ${misto}`;
}
