export type PackageId = "website" | "website-termin";

export const PACKAGES: Record<PackageId, { label: string; price: string }> = {
  website: { label: "Website", price: "CHF 500" },
  "website-termin": { label: "Website mit Terminplaner", price: "CHF 550" },
};

export const PACKAGE_ORDER: PackageId[] = ["website", "website-termin"];

/** Was in jeder Website steckt */
export const INCLUDED = [
  "Individuelles Design, kein Baukasten",
  "Programmiert in HTML und CSS",
  "Optimiert für Handy, Tablet und Computer",
  "Eingebaut in deine Plattform bzw. dein Hosting",
  "Kurze Anleitung, damit du Texte und Bilder selbst ändern kannst",
];

/** Was wir bewusst nicht machen */
export const NOT_INCLUDED = [
  "Hosting, Domain und Plattform: zahlst und besitzt du selbst",
  "Texte und Fotos: lieferst du",
  "Logo und Corporate Design",
  "Online-Shop und Zahlungsfunktionen",
  "Wartung, Updates und Support nach der Übergabe",
  "Werbung, Social Media und laufende SEO-Arbeit",
];

export const AFTER_HANDOVER = "Wünsche nach der Übergabe: CHF 30 pro Stunde, nur nach Absprache.";
