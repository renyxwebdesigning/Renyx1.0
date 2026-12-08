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
  "Einmal im Jahr: Update für Geschwindigkeit und neue Geräte (inkl. SEO-Check)",
];

/** Was wir bewusst nicht machen */
export const NOT_INCLUDED = [
  "Hosting, Domain und Plattform: zahlst und besitzt du selbst",
  "Texte und Fotos: lieferst du",
  "Logo und Corporate Design",
  "Online-Shop und Zahlungsfunktionen",
  "Werbung und Social Media",
];

export const AFTER_HANDOVER = "Support nach der Übergabe: CHF 30 pro Stunde, per E-Mail oder Telefon.";
