/**
 * Studio-Konzepte: eigene Website-Vorlagen von Renyx, keine Kundenprojekte.
 * Eine geordnete Liste für Startseite, Portfolio, Detailseiten, Sitemap und Formular.
 * Neues Konzept hinzufügen: siehe docs/KONZEPT-HINZUFUEGEN.md
 */
export type ConceptStatus = "veroeffentlicht" | "entwurf";

export interface Shot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Concept {
  /** Stabile Kennung, unabhängig von der Reihenfolge. Wird auch als ?konzept= im Formular verwendet. */
  slug: string;
  title: string;
  category: string;
  summary: string;
  /** Eine konkrete Gestaltungsentscheidung für die Detailseite */
  decision: string;
  /** Was Besucher auf dieser Website erledigen sollen */
  task: string;
  status: ConceptStatus;
  /** Titelbild 4:3 (1440 × 1080, JPG) unter public/konzepte/<slug>/cover.jpg */
  cover: Shot;
  /** Weitere Ansichten: Desktop 1600 × 1000, Handy 585 × 1266 */
  views: Shot[];
  phone?: Shot;
}

const files = (slug: string, title: string, d1: string, d2: string, m: string) => ({
  cover: { src: `/konzepte/${slug}/cover.jpg`, alt: `Startseite des Konzepts ${title}: ${d1}`, width: 1440, height: 1080 },
  views: [
    { src: `/konzepte/${slug}/desktop-1.jpg`, alt: `${title} auf dem Computer: ${d1}`, width: 1600, height: 1000 },
    { src: `/konzepte/${slug}/desktop-2.jpg`, alt: `${title} auf dem Computer: ${d2}`, width: 1600, height: 1000 },
  ],
  phone: { src: `/konzepte/${slug}/handy.jpg`, alt: `${title} auf dem Handy: ${m}`, width: 585, height: 1266 },
});

/** Reihenfolge: hell und dunkel abwechselnd, MARROW/NORTHVALE, AUREL & ROWE/APEX LANE, STILLFORM/VEIL SIGNAL */
const ALL: Concept[] = [
  {
    slug: "marrow",
    title: "MARROW",
    category: "Onlineshop für Mode",
    summary: "Ein grosszügiger Einstieg führt von der Kollektion direkt zu passenden Kategorien und Produkten.",
    decision:
      "Die Kampagne mit dem grossen Schriftzug gibt der Marke ein Gesicht. Gleich darunter führen die Kategorien schnell ins Sortiment, damit niemand lange suchen muss.",
    task: "Kollektion entdecken und passende Produkte finden.",
    status: "veroeffentlicht",
    ...files("marrow", "MARROW", "Model vor grossem Schriftzug, darunter Kategorien", "Shop mit Filtern und Produktraster", "Einstieg mit Kampagnenbild"),
  },
  {
    slug: "northvale",
    title: "NORTHVALE",
    category: "Architektur und Immobilien",
    summary: "Grossformatige Bilder zeigen die Lage. Die wichtigsten Angaben zum Objekt sind direkt erreichbar.",
    decision:
      "Die Landschaft darf wirken, aber die Eckdaten stehen gleich daneben in einer kurzen Übersicht. So verbindet die Seite Atmosphäre mit den Informationen, die man für eine Entscheidung braucht.",
    task: "Ein Projekt verstehen und gezielt nachfragen.",
    status: "veroeffentlicht",
    ...files("northvale", "NORTHVALE", "Berglandschaft mit grossem Schriftzug und Projektübersicht", "Übersicht mehrerer Wohnkonzepte", "Einstieg mit Landschaftsbild"),
  },
  {
    slug: "aurel-rowe",
    title: "AUREL & ROWE",
    category: "Kanzlei",
    summary: "Fachgebiete und Ansprechpersonen sind so angeordnet, dass Ratsuchende schnell den passenden Kontakt finden.",
    decision:
      "Die Fachgebiete sind klar gruppiert und jeweils mit einem kurzen Satz erklärt. Zurückhaltende Bilder lassen Raum, damit man sich auf einer ernsten Seite gut orientiert.",
    task: "Das passende Fachgebiet und die richtige Ansprechperson finden.",
    status: "veroeffentlicht",
    ...files("aurel-rowe", "AUREL & ROWE", "Bronzefigur der Justitia auf dunklem Grund", "Fachgebiete mit Bildern und kurzen Erklärungen", "Einstieg mit Justitia"),
  },
  {
    slug: "apex-lane",
    title: "APEX LANE",
    category: "Autohandel",
    summary: "Von der Fahrzeugauswahl zur Probefahrt führt ein kurzer Weg über Filter und übersichtliche Inserate.",
    decision:
      "Die Fahrzeugsuche liegt schon im ersten Bild und führt direkt in eine Liste mit den wichtigsten Angaben. Wer ein Auto gefunden hat, kann von dort eine Probefahrt anfragen.",
    task: "Ein passendes Fahrzeug finden und eine Probefahrt anfragen.",
    status: "veroeffentlicht",
    ...files("apex-lane", "APEX LANE", "schwarzes Coupé mit Suchleiste", "Fahrzeugliste mit Filtern", "Einstieg mit Suchleiste"),
  },
  {
    slug: "stillform",
    title: "STILLFORM",
    category: "Persönliches Portfolio",
    summary: "Ein markantes Porträt verbindet die Person mit ausgewählten Arbeiten, persönlichen Notizen und Kontaktmöglichkeiten.",
    decision:
      "Das Porträt schafft Nähe, gleich danach führt der Weg zu ausgewählten Arbeiten. So lernt man erst die Person kennen und sieht dann, was sie macht.",
    task: "Die Person kennenlernen und ihre Arbeiten ansehen.",
    status: "veroeffentlicht",
    ...files("stillform", "STILLFORM", "Schwarzweiss-Porträt mit grossem Namen", "Ausgewählte Arbeiten mit Vorschau", "Einstieg mit Porträt"),
  },
  {
    // Entwurf: Es gibt erst den schriftlichen Auftrag, noch keine fertige Vorlage und keine Screenshots.
    slug: "veil-signal",
    title: "VEIL SIGNAL",
    category: "Game- und Produktpräsentation",
    summary: "Ein einzelnes Produkt steht im Mittelpunkt. Detailansichten erklären die Idee hinter dem Produkt.",
    decision: "",
    task: "Ein Produkt kennenlernen.",
    status: "entwurf",
    ...files("veil-signal", "VEIL SIGNAL", "", "", ""),
  },
];

/** Nur veröffentlichte Konzepte gehen auf die Website */
export const CONCEPTS = ALL.filter((c) => c.status === "veroeffentlicht");

export function getConcept(slug: string | null | undefined) {
  return CONCEPTS.find((c) => c.slug === slug);
}

/** Bei ungerader Anzahl wird das erste Konzept breit gezeigt, damit das Raster ohne Lücke aufgeht */
export const leadsLarge = (i: number, n = CONCEPTS.length) => i === 0 && n % 2 === 1;

const NUMBERS = ["null", "ein", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf"];
/** «fünf» aus der Anzahl veröffentlichter Konzepte, darüber als Ziffer */
export const conceptCountWord = (n = CONCEPTS.length) => NUMBERS[n] ?? String(n);
