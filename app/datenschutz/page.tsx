import type { Metadata } from "next";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import { CONTACT, LEGAL, SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description: "Welche Daten Renyx beim Besuch der Website und bei einer Projektanfrage bearbeitet, wozu und welche Rechte du hast.",
  alternates: { canonical: "/datenschutz" },
};

const SECTIONS: { id: string; h: string; body: React.ReactNode }[] = [
  {
    id: "verantwortlich",
    h: "Verantwortlich",
    body: (
      <>
        {LEGAL.owners.join(" & ")} ({SITE.name}), {LEGAL.address?.replace("\n", ", ")}. Fragen zum Datenschutz beantworten wir unter{" "}
        <a href={CONTACT.mailto} className="underline-link">
          {CONTACT.email}
        </a>{" "}
        oder {CONTACT.phoneDisplay}.
      </>
    ),
  },
  {
    id: "anfrage",
    h: "Projektanfrage",
    body: (
      <>
        Wenn du eine Projektanfrage sendest, verwenden wir deine Kontaktdaten (Name, E-Mail, optional Firma und Telefon), deine Projektbeschreibung,
        deine Angabe zum Budget oder «Noch offen» und ein allfällig gewähltes Konzept als Vorlage, um dein Vorhaben einzuschätzen und deine Anfrage zu
        beantworten. Die Angaben werden über unseren Hoster Vercel an den E-Mail-Dienst Resend übergeben, der sie als E-Mail an unser Postfach{" "}
        {CONTACT.email} zustellt. Resend und Vercel sind Anbieter mit Sitz in den USA. Die E-Mail bewahren wir auf, solange wir sie für deine Anfrage
        und ein allfälliges Projekt brauchen, und löschen sie danach, sofern keine gesetzliche Aufbewahrungspflicht besteht. Eine Anfrage meldet dich
        nicht für Werbung oder einen Newsletter an.
      </>
    ),
  },
  {
    id: "hosting",
    h: "Hosting und Server-Logs",
    body: (
      <>
        Diese Website läuft bei Vercel Inc. Beim Aufruf verarbeitet Vercel technisch notwendige Zugriffsdaten wie IP-Adresse, Zeitpunkt, Browser und
        aufgerufene Seite, um die Website auszuliefern und vor Missbrauch zu schützen. Dabei können Daten in die USA übermittelt werden.
      </>
    ),
  },
  {
    id: "statistik",
    h: "Besucherstatistik",
    body: (
      <>
        Wir nutzen Vercel Web Analytics, um zu sehen, welche Seiten wie oft aufgerufen werden. Dabei werden keine Cookies gesetzt und keine Profile
        über einzelne Personen erstellt. Erfasst werden zum Beispiel aufgerufene Seite, Herkunftsseite, Land, Gerätetyp und Browser. Deine
        Formulareingaben und dein Budget gehen nicht an die Statistik.
      </>
    ),
  },
  {
    id: "cookies",
    h: "Cookies und Schriften",
    body: (
      <>
        Diese Website setzt keine Cookies. Die Schrift liefern wir von unserem eigenen Server aus, es gibt keine Verbindung zu Google Fonts. Die
        Bilder der Konzepte liegen ebenfalls auf unserem Server.
      </>
    ),
  },
  {
    id: "links",
    h: "Externe Links",
    body: (
      <>
        Der Link zu WhatsApp führt zu einem Angebot von Meta. Erst wenn du ihn anklickst, gelten dort die Datenschutzbestimmungen dieses Anbieters.
        Bevor du klickst, werden keine Daten an WhatsApp übertragen.
      </>
    ),
  },
  {
    id: "rechte",
    h: "Deine Rechte",
    body: (
      <>
        Nach dem Schweizer Datenschutzgesetz (DSG) kannst du Auskunft verlangen, ob und welche Daten wir über dich bearbeiten, und unrichtige Daten
        berichtigen oder löschen lassen. Du kannst der Bearbeitung widersprechen und die Herausgabe deiner Daten verlangen. Schreib uns dazu an{" "}
        <a href={CONTACT.mailto} className="underline-link">
          {CONTACT.email}
        </a>
        . Du kannst dich ausserdem beim Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB) beschweren.
      </>
    ),
  },
  {
    id: "aenderungen",
    h: "Änderungen",
    body: <>Wir passen diese Erklärung an, wenn sich an der Bearbeitung auf dieser Website etwas ändert. Stand: Dezember 2026.</>,
  },
];

export default function Datenschutz() {
  return (
    <div className="mx-auto max-w-2xl px-6 pb-24 pt-36 [overflow-wrap:anywhere] sm:pt-44">
      <ScrollReveal>
        <h1 className="display display-md">Datenschutzerklärung</h1>
        <p className="mt-5 text-[1.0625rem] leading-relaxed text-text-muted">
          Kurz gesagt: Wir bearbeiten Daten, um die Website auszuliefern, die Seitenaufrufe ohne Cookies zu zählen und deine Projektanfrage zu
          beantworten.
        </p>
        <nav aria-label="Inhalt" className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-[0.9375rem]">
          {SECTIONS.map((s) => (
            <Link key={s.id} href={`#${s.id}`} className="underline-link py-1">
              {s.h}
            </Link>
          ))}
        </nav>

        <div className="mt-12 flex flex-col gap-9 text-[1.0625rem] leading-relaxed text-text-muted">
          {SECTIONS.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-24">
              <h2 className="text-lg font-medium text-text">{s.h}</h2>
              <p className="mt-2">{s.body}</p>
            </section>
          ))}
        </div>
      </ScrollReveal>
    </div>
  );
}
