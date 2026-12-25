export interface Service {
  slug: string;
  title: string;
  /** Eine Zeile für die Liste auf der Startseite */
  short: string;
  /** Kurztext für die Leistungsseite */
  summary: string;
  metaDescription: string;
  /** Einstieg der Detailseite: das Ergebnis */
  lead: string;
  /** Konkrete Fragen, die diese Leistung beantwortet */
  covers: { t: string; d: string }[];
  example: { title: string; text: string };
  cta: string;
}

/** Genau drei Leistungen. Analyse gehört zum Gespräch und ist kein eigenes Produkt. */
export const SERVICES: Service[] = [
  {
    slug: "webdesign-ui-ux",
    title: "Webdesign & UI/UX",
    short: "Aufbau und Gestaltung, damit Besucher dich verstehen.",
    summary:
      "Wir planen den Aufbau deiner Website und gestalten die Seiten so, dass Besucher dein Angebot verstehen und schnell zum Ziel kommen.",
    metaDescription:
      "Webdesign und UI/UX für Kleinunternehmen: Aufbau, Navigation und Gestaltung deiner Website, damit Besucher dein Angebot verstehen und dich kontaktieren.",
    lead: "Wir klären zuerst, wer deine Website besucht und was diese Menschen wissen wollen. Daraus entstehen Aufbau, Navigation und Gestaltung, auf dem Computer wie auf dem Handy.",
    covers: [
      { t: "Inhalte ordnen", d: "Welche Fragen haben Besucher, und in welcher Reihenfolge brauchen sie die Antworten?" },
      { t: "Navigation", d: "Wenige, klare Menüpunkte, damit man mit zwei Klicks am Ziel ist." },
      { t: "Gestaltung", d: "Farben, Schrift und Bilder, die zu deinem Unternehmen passen, kein Baukasten." },
      { t: "Bedienung", d: "Knöpfe, Formulare und Zustände wie «gesendet» oder «Fehler» sind durchdacht." },
      { t: "Handy", d: "Jede Ansicht ist für kleine Bildschirme eigens geprüft, nicht nur verkleinert." },
    ],
    example: {
      title: "Zum Beispiel eine Leistungsseite.",
      text: "Besucher sehen deine Angebote nebeneinander, verstehen die Unterschiede und landen danach beim richtigen Kontakt, statt dich anzurufen, nur um zu fragen, was du überhaupt anbietest.",
    },
    cta: "Bereit für ein neues Design?",
  },
  {
    slug: "funktionen-integrationen",
    title: "Funktionen & Integrationen",
    short: "Terminbuchung, Anfrageformular und was dein Betrieb sonst braucht.",
    summary:
      "Wir binden die Funktionen ein, die dein Betrieb braucht, zum Beispiel eine Terminbuchung oder ein Anfrageformular.",
    metaDescription:
      "Funktionen für deine Website: Terminbuchung, Anfrageformular, Karte oder Galerie, eingebunden mit bewährten Diensten und passend zu deinem Betrieb.",
    lead: "Zuerst klären wir die eigentliche Aufgabe. Eine Kundin möchte vielleicht einen Termin anfragen, während du die Anfrage in deinem bestehenden Kalender brauchst. Danach wählen wir die passende Lösung.",
    covers: [
      { t: "Anfrage oder Buchung", d: "Ein Formular sendet eine Anfrage, eine Buchung reserviert verbindlich. Wir klären, was du brauchst." },
      { t: "Bewährte Dienste", d: "Wir binden etablierte Werkzeuge ein, zum Beispiel einen Buchungsdienst oder eine Karte, statt eigene Software zu bauen." },
      { t: "Konten auf deinen Namen", d: "Zugänge und allfällige Abos laufen über dich, damit alles dir gehört." },
      { t: "Getestet", d: "Wir prüfen, dass eine Anfrage wirklich dort ankommt, wo sie hingehört." },
    ],
    example: {
      title: "Nicht jede Website braucht jede Funktion.",
      text: "Ein Coiffeursalon braucht vielleicht eine Terminbuchung, ein Treuhandbüro eher ein klares Anfrageformular. Welche Funktionen in dein Projekt gehören, legen wir im Gespräch fest.",
    },
    cta: "Welche Funktion brauchst du?",
  },
  {
    slug: "cms-umsetzung",
    title: "CMS-Umsetzung & Übergabe",
    short: "Umgesetzt im CMS, getestet und so übergeben, dass du selbst pflegen kannst.",
    summary:
      "Wir setzen das Design in einem bewährten CMS um, prüfen die Website auf verschiedenen Geräten und zeigen dir, wie du Inhalte pflegst.",
    metaDescription:
      "Umsetzung deiner Website in einem bewährten CMS: getestet auf allen Geräten, mit Übergabe und Einführung, damit du Texte und Bilder selbst ändern kannst.",
    lead: "Ein CMS ist ein System, mit dem du die Inhalte deiner Website verwaltest. Wir nutzen dein bestehendes System, wenn es passt, oder ein bewährtes CMS, das wir gemeinsam auswählen.",
    covers: [
      { t: "Saubere Umsetzung", d: "Das freigegebene Design wird mit wiederverwendbaren Bausteinen im CMS aufgebaut." },
      { t: "Bearbeitbare Felder", d: "Wir legen fest, welche Texte, Bilder und Angaben du später selbst änderst." },
      { t: "Geprüft", d: "Auf Handy, Tablet und Computer, inklusive Formularen und Ladezeit." },
      { t: "Übergabe", d: "Du bekommst die Zugänge und eine Einführung, wie du Inhalte pflegst." },
    ],
    example: {
      title: "Du kannst Texte und Bilder nach der Übergabe selbst ändern.",
      text: "Öffnungszeiten anpassen, ein neues Foto einsetzen oder einen Leistungstext umschreiben: Das machst du direkt im CMS, ohne uns anfragen zu müssen. Wir entwickeln dabei kein eigenes CMS und ersetzen keine bestehende Software deines Betriebs.",
    },
    cta: "Bereit für die Umsetzung?",
  },
];

export function getServiceBySlug(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}
