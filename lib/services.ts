export interface Service {
  slug: string;
  title: string;
  /** Kurzzeile für die Listen auf der Startseite und der Leistungsseite */
  short: string;
  metaDescription: string;
  /** Erklärt in ein bis zwei Sätzen, was die Leistung ist */
  lead: string;
  includes: { title: string; desc: string }[];
  /** Heller Abschnitt: warum das wichtig ist */
  point: { title: string; text: string };
  cta: string;
}

export const SERVICES: Service[] = [
  {
    slug: "webdesign",
    title: "Webdesign",
    short: "Individuell gestaltet, kein Baukasten.",
    metaDescription:
      "Webdesign Zürich für Kleinunternehmen: individuell gestaltete Websites statt Baukasten-Templates, von Renyx aus einer Hand.",
    lead: "Webdesign bestimmt, wie deine Website aussieht und welchen Eindruck sie hinterlässt. Wir gestalten sie passend zu deinem Unternehmen, nicht aus einem Baukasten.",
    includes: [
      { title: "Eigenes Design", desc: "Farben, Schrift und Bilder, die zu deinem Unternehmen passen." },
      { title: "Mehrere Entwürfe", desc: "Du siehst Varianten und entscheidest, welche Richtung passt." },
      { title: "Für jeden Bildschirm", desc: "Sieht auf Handy, Tablet und Computer gut aus." },
      { title: "Fertige Website", desc: "Wir gestalten und programmieren alles aus einer Hand." },
    ],
    point: {
      title: "Der erste Eindruck zählt.",
      text: "Noch bevor jemand einen Satz liest, entscheidet das Aussehen darüber, ob dein Unternehmen vertrauenswürdig wirkt.",
    },
    cta: "Bereit für ein neues Design?",
  },
  {
    slug: "ui-ux",
    title: "UI/UX",
    short: "Kurze Wege bis zur Anfrage.",
    metaDescription:
      "UI/UX Design für kleine Unternehmen: klare Struktur, einfache Navigation und kurze Wege bis zur Anfrage, Buchung oder zum Kauf.",
    lead: "UI ist alles, was man sieht und anklickt: Knöpfe, Menüs, Formulare. UX ist, wie einfach sich die Website dabei anfühlt. Zusammen sorgen sie dafür, dass Besucher schnell finden, was sie suchen.",
    includes: [
      { title: "Klare Struktur", desc: "Inhalte in der Reihenfolge, in der deine Kundschaft sie braucht." },
      { title: "Einfache Navigation", desc: "Mit wenigen Klicks auf der richtigen Seite." },
      { title: "Kurze Wege", desc: "Terminbuchung, Kontaktformular oder Kauf ohne Umwege." },
      { title: "Leicht zu bedienen", desc: "Gut lesbar und bequem, auch auf dem Handy." },
    ],
    point: {
      title: "Wer suchen muss, geht.",
      text: "Eine schöne Website bringt wenig, wenn niemand den Kontakt-Knopf findet. Gute UI/UX macht aus Besuchern Anfragen.",
    },
    cta: "Soll deine Website einfacher werden?",
  },
  {
    slug: "zusatzfunktionen",
    title: "Zusatzfunktionen",
    short: "Terminplaner, Formular, Karte, Galerie.",
    metaDescription:
      "Zusatzfunktionen für deine Website: Online-Terminplaner, Kontaktformular, Google Maps und Bildergalerie, von Renyx direkt eingebaut.",
    lead: "Manche Betriebe brauchen mehr als eine schöne Seite. Diese Funktionen bauen wir direkt in deine Website ein.",
    includes: [
      { title: "Online-Terminplaner", desc: "Kundschaft bucht selbst, rund um die Uhr. Website mit Terminplaner: CHF 550." },
      { title: "Kontaktformular", desc: "Anfragen landen direkt in deinem Postfach." },
      { title: "Google Maps", desc: "Damit man dich sofort findet." },
      { title: "Bildergalerie", desc: "Deine Arbeiten schön gezeigt." },
    ],
    point: {
      title: "Danach gehört alles dir.",
      text: "Konten und Zugänge laufen auf deinen Namen. Du bekommst eine kurze Anleitung und kannst Texte und Bilder selbst ändern. Einmal im Jahr machen wir ein Update für Geschwindigkeit und neue Geräte. Support gibt es für CHF 30 pro Stunde, per E-Mail oder Telefon.",
    },
    cta: "Welche Funktion brauchst du?",
  },
];

export function getServiceBySlug(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}
