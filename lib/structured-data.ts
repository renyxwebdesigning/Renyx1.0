import { CONTACT, SITE, TEAM } from "./constants";
import { START_PRICE_LABEL } from "./offer";
import { SERVICES } from "./services";

// Adresse ist hier hart hinterlegt (nicht aus LEGAL.address geparst), weil die
// Postfach-Notation dort als Freitext gespeichert ist. Bei einer Adressänderung
// hier UND in LEGAL.address (lib/constants.ts) aktualisieren.
export const BUSINESS_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE.name,
  url: `https://${SITE.domain}`,
  logo: `https://${SITE.domain}/icon.svg`,
  image: `https://${SITE.domain}/opengraph-image`,
  description:
    "Renyx gestaltet Websites für Kleinunternehmen in Zürich und im Embrachertal: Webdesign und UI/UX, Funktionen und Integrationen, Umsetzung im CMS mit Übergabe.",
  email: CONTACT.email,
  telephone: CONTACT.phoneIntl,
  priceRange: `ab ${START_PRICE_LABEL}`,
  knowsAbout: SERVICES.map((s) => s.title),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Lufingerstrasse 7",
    postalCode: "8185",
    addressLocality: "Winkel",
    addressRegion: "ZH",
    addressCountry: "CH",
  },
  areaServed: [
    { "@type": "City", name: "Zürich" },
    { "@type": "AdministrativeArea", name: "Kanton Zürich" },
    { "@type": "Place", name: "Embrachertal" },
  ],
  founder: TEAM.map((t) => ({ "@type": "Person", name: t.fullName })),
  sameAs: [CONTACT.trustpilot],
} satisfies Record<string, unknown>;
