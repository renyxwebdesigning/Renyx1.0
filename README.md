# Renyx — Website

Next.js-Website für Renyx (Webdesign & UI/UX, Funktionen und Umsetzung im CMS für Kleinunternehmen in Zürich).

## Arbeiten an der Seite

```bash
npm install        # einmal
npm run dev        # Vorschau auf http://localhost:3000
npm run check      # vor jedem Push: Prüfung, TypeScript, ESLint, Tests
git push           # Vercel baut und stellt renyx.ch automatisch online
```

`npm run check` ist das Gegenstück zu `check()` im build.py der axeba-Seiten: es meldet ungenutzte
Komponenten, ungenutzte Dateien in `public/` und Bilder, die im Code stehen, aber fehlen.

## Struktur

- `app/` — Seiten: Start, Leistungen (+ Unterseiten), Portfolio (+ Konzepte), Über uns, Kontakt, Impressum, Datenschutz; `app/api/kontakt` verschickt das Formular
- `components/` — Bausteine der Seiten (Navbar, Footer, Hero, Leistungen, Ablauf, Kontaktformular ...)
- `lib/` — alle Inhalte und Daten an einer Stelle:
  - `constants.ts` — Kontaktdaten, Team (Texte zu Noah und Elia), Navigation, Impressum
  - `offer.ts` — Startpreis, Zeitrahmen, Ablauf, Abgrenzung
  - `services.ts` — die drei Leistungen
  - `concepts.ts` — Konzepte im Portfolio, Bilder in `public/konzepte/<slug>/`
  - `budget.ts` — Budgetfrage im Formular (Tests in `tests/`)
- `public/` — Bilder: `bilder/` Fotos, `hero/` Startbild, `team/` Porträts, `konzepte/` Portfolio
- `docs/` — `KONZEPT-HINZUFUEGEN.md`, `BILDQUELLEN.md` (Lizenzen der Fotos)
- `scripts/check.mjs` — die Prüfung; `scripts/hero/` — Quelle des Startbilds

Nicht mehr gebraucht und deshalb nach `../renyx-archiv/` verschoben: die alten Demoseiten
(früher `public/beispiele/`, Adressen leiten jetzt aufs Portfolio um) und Elias Entwürfe («Webseiten Code»).

## Inhalte anpassen

- **Konzepte**: siehe `docs/KONZEPT-HINZUFUEGEN.md`. Echte Kundenprojekte bräuchten ein eigenes Feld, damit sie nicht mit den Konzepten verwechselt werden.
- **Preis und Zeitrahmen**: nur in `lib/offer.ts` ändern.
- **Kontaktdaten ändern**: in `lib/constants.ts` (`CONTACT`, `TEAM`).
- **Logo**: aktuell ein reiner Text-Wordmark ("Renyx.") in `components/Navbar.tsx` und `components/Footer.tsx` — bei einem echten Logo dort durch `<Image>` ersetzen.

## Kontaktformular

Das Formular unter `/kontakt` sendet serverseitig über [Resend](https://resend.com) (`app/api/kontakt/route.ts`) an `CONTACT.email`. Damit das live funktioniert:

1. Bei [resend.com](https://resend.com) einen Account anlegen und einen API-Key erstellen
2. Den Key als Environment Variable `RESEND_API_KEY` in Vercel hinterlegen (Project → Settings → Environment Variables) und lokal in `.env.local` für's Testen
3. Zum Testen reicht der Standard-Absender `onboarding@resend.dev` (funktioniert ohne weitere Einrichtung). Für einen eigenen Absender wie `kontakt@renyx.ch` muss die Domain in Resend verifiziert werden (DNS-Einträge beim Registrar setzen) — der Absender lässt sich dann über die Env Variable `RESEND_FROM_EMAIL` setzen, z.B. `Renyx <kontakt@renyx.ch>`

Ohne gesetzten `RESEND_API_KEY` gibt die API-Route einen Fehler zurück und das Formular zeigt dem Besucher an, sich direkt per E-Mail zu melden.

## Deployment auf Vercel

1. Repo auf GitHub pushen
2. Auf [vercel.com/new](https://vercel.com/new) das Repo importieren — Next.js wird automatisch erkannt, keine weitere Konfiguration nötig
3. Unter Project → Settings → Domains die Domain `renyx.ch` hinzufügen und die angezeigten DNS-Einträge beim Domain-Registrar setzen
