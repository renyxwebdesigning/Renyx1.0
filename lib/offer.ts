/**
 * Angebot an einer einzigen Stelle: Startpreis, Zeitrahmen, Ablauf und Abgrenzung.
 * Alle Seiten, Metadaten und das Formular lesen von hier. Keine Obergrenze und
 * keine Pakete veröffentlichen (Entscheid Dezember 2026).
 */
export const START_PRICE = 800;
/** «CHF 800» mit geschütztem Leerzeichen, damit Währung und Betrag nie getrennt umbrechen */
export const START_PRICE_LABEL = `CHF\u00a0${START_PRICE}`;
export const PRICE_LINE = `Websites ab ${START_PRICE_LABEL}`;
export const LAUNCH_LABEL = "2–3 Wochen";
export const LAUNCH_LINE = `In der Regel in ${LAUNCH_LABEL} online`;
export const LAUNCH_CAVEAT = "Wie schnell es geht, hängt vom Umfang, den vorhandenen Inhalten und deinem Feedback ab.";
export const LAUNCH_START =
  "Wir rechnen ab dem Moment, in dem Umfang, Zugänge und die wichtigsten Inhalte geklärt und vorhanden sind.";

export const PRICE_TEXT = [
  `Eine Website bekommst du bei uns ab ${START_PRICE_LABEL}. Der Preis hängt davon ab, wie viele Seiten du brauchst, welche Funktionen wir einbinden und wie viel Analyse und Abstimmung dein Projekt erfordert.`,
  "Zusätzliche Überarbeitungen oder die Anbindung bestehender Systeme können den Aufwand erhöhen. Im Gespräch klären wir, was für dein Projekt sinnvoll ist, danach bekommst du eine schriftliche Offerte.",
];

/** Was den Aufwand verändert: kurze Gegenüberstellungen ohne erfundene Ansätze */
export const COST_DRIVERS = [
  {
    t: "Seiten und Inhalte",
    d: "Stehen Texte und Aufbau schon fest, braucht es weniger Analyse als bei mehreren Angeboten für verschiedene Zielgruppen.",
  },
  {
    t: "Funktionen",
    d: "Ein Anfrageformular ist einfacher als eine Terminbuchung mit mehreren Kalendern und Bestätigungsregeln.",
  },
  {
    t: "Abstimmung",
    d: "Eine gesammelte Feedbackrunde ist etwas anderes als eine neue Richtung, nachdem der Entwurf freigegeben ist.",
  },
];

/** Externe Kosten gehören dir und laufen auf deinen Namen */
export const EXTERNAL_COSTS =
  "Hosting, Domain, ein allfälliges CMS-Abo oder ein Buchungsdienst werden separat vom jeweiligen Anbieter verrechnet und laufen auf deinen Namen.";

export const STEPS = [
  {
    t: "Gespräch",
    short: "Wir besprechen dein Angebot, deine Zielgruppe und die Aufgabe deiner Website. Gemeinsam klären wir Inhalte, Funktionen und das passende CMS.",
    detail:
      "Was sollen Besucher tun, wenn sie ankommen? Welche Inhalte gibt es schon, was von der bisherigen Website muss erreichbar bleiben, ist ein Kalender oder ein bestehendes System im Spiel, und wer gibt Design und Texte frei? Am Ende steht ein gemeinsamer Rahmen: Umfang, Zeitplan, Systeme und offene Fragen.",
  },
  {
    t: "Entwurf",
    short: "Wir ordnen die Inhalte und gestalten die wichtigsten Ansichten für Computer und Handy. Du siehst früh, wie deine Website aussehen und funktionieren soll.",
    detail:
      "Wir zeigen echte Seiten mit realistischen Inhalten, nicht leere Platzhalter. Dein Feedback sammeln wir gebündelt. Hängt eine Funktion von einem externen Anbieter ab, klären wir vor der Freigabe, ob sie so machbar ist.",
  },
  {
    t: "Umsetzung",
    short: "Wir übertragen das freigegebene Design ins vereinbarte CMS, richten die Seiten ein und verbinden die besprochenen Funktionen.",
    detail:
      "Dazu gehören wiederverwendbare Layouts, bearbeitbare Felder, Formulare und Bilder. Texte und Fotos lieferst du, bestehende Inhalte übernehmen wir nach Absprache. Wir testen den vereinbarten Weg, zum Beispiel ob eine Anfrage wirklich bei dir ankommt.",
  },
  {
    t: "Übergabe",
    short: "Wir prüfen die Website gemeinsam, schalten sie nach deiner Freigabe online und zeigen dir, wie du Inhalte selbst aktualisierst.",
    detail:
      "Zum Beispiel, wie du Öffnungszeiten, ein Foto oder einen Leistungstext änderst. Zugänge laufen auf deinen Namen. Spätere Änderungen sind nach der Übergabe als Support möglich.",
  },
];

/** Bewusste Abgrenzung (bestehende Liste, an das neue Angebot angepasst) */
export const NOT_INCLUDED = [
  "Hosting, Domain und CMS: zahlst und besitzt du selbst",
  "Texte und Fotos: lieferst du",
  "Logo und Corporate Design",
  "Online-Shop und Zahlungsfunktionen",
  "Eigene Software oder ein selbst entwickeltes CMS",
  "Werbung und Social Media",
];

/** Weitere Leistungen nach der Übergabe (bestehendes Angebot) */
export const MORE_SERVICES = [
  { t: "Support", d: "Änderungen nach der Übergabe: CHF 30 pro Stunde, per E-Mail oder Telefon." },
  { t: "Jährliches Update", d: "Einmal im Jahr prüfen wir Geschwindigkeit, Darstellung auf neuen Geräten und die Grundlagen für Google." },
];
