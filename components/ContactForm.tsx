"use client";

import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { budgetLine, formatChf, parseBudget, type BudgetAnswer } from "@/lib/budget";
import { CONCEPTS, getConcept } from "@/lib/concepts";
import { CONTACT } from "@/lib/constants";
import { START_PRICE, START_PRICE_LABEL } from "@/lib/offer";

type Status = "idle" | "sending" | "sent" | "error" | "unknown";

/**
 * Projektanfrage: ein Formular, ein Absendeweg. Alte Links mit ?paket= oder ?stil= funktionieren weiter,
 * die Werte werden ignoriert. ?konzept=<slug> setzt ein optionales Referenz-Konzept.
 */
export default function ContactForm() {
  const params = useSearchParams();
  const fromLink = getConcept(params.get("konzept"))?.slug ?? "";

  const [message, setMessage] = useState("");
  const [budgetText, setBudgetText] = useState("");
  const [budgetOpen, setBudgetOpen] = useState(false);
  const [budgetError, setBudgetError] = useState("");
  const [concept, setConcept] = useState(fromLink);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const budgetRef = useRef<HTMLInputElement>(null);

  const parsed = budgetText.trim() ? parseBudget(budgetText) : null;
  const below = !budgetOpen && parsed?.ok && Number(parsed.chf) < START_PRICE;

  function currentBudget(): BudgetAnswer | null {
    if (budgetOpen) return { kind: "open" };
    const p = parseBudget(budgetText);
    return p.ok ? { kind: "amount", chf: p.chf } : null;
  }

  function onBudgetBlur() {
    if (!budgetText.trim()) return;
    const p = parseBudget(budgetText);
    if (p.ok) {
      setBudgetText(formatChf(p.chf));
      setBudgetError("");
    } else setBudgetError(p.error);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    const budget = currentBudget();
    if (!budget) {
      const p = parseBudget(budgetText);
      setBudgetError(p.ok ? "" : p.error);
      budgetRef.current?.focus();
      return;
    }
    setBudgetError("");
    setStatus("sending");
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 20000);
    try {
      const res = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, company, email, phone, message, budget, konzept: concept || undefined }),
        signal: ctrl.signal,
      });
      setStatus(res.ok ? "sent" : "error");
    } catch (err) {
      // Zeitüberschreitung: wir wissen nicht sicher, ob die Anfrage angekommen ist
      setStatus((err as Error).name === "AbortError" ? "unknown" : "error");
    } finally {
      clearTimeout(timer);
    }
  }

  if (status === "sent") {
    const b = currentBudget();
    return (
      <div role="status" className="border-t pt-8">
        <p className="display display-md">Danke, {name.trim().split(" ")[0]}.</p>
        <p className="lead mt-4">Deine Projektanfrage ist bei uns angekommen. Wir melden uns meist innerhalb eines Werktags.</p>
        {b && <p className="label mt-6">Budgetvorstellung: {budgetLine(b)}</p>}
      </div>
    );
  }

  const conceptTitle = getConcept(concept)?.title;

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      <Field label="Worum geht es?" id="f-message" hint="Was macht dein Unternehmen, und was soll die Website können?">
        <textarea id="f-message" required value={message} onChange={(e) => setMessage(e.target.value)} rows={4} className="input resize-y" aria-describedby="f-message-hint" />
      </Field>

      <fieldset className="flex flex-col gap-3" aria-describedby="f-budget-help">
        <legend className="text-[0.9375rem] text-text">Welches Budget planst du ungefähr ein?</legend>
        <p id="f-budget-help" className="text-[0.9375rem] leading-snug text-text-muted">
          Websites starten bei {START_PRICE_LABEL}. Deine Angabe hilft uns, den Umfang einzuschätzen, und ist unverbindlich.
        </p>
        <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
          <label className={`flex min-w-[12rem] flex-1 items-baseline gap-3 ${budgetOpen ? "opacity-45" : ""}`}>
            <span className="text-lg text-text-muted" aria-hidden>
              CHF
            </span>
            <span className="sr-only">Betrag in Schweizer Franken</span>
            <input
              ref={budgetRef}
              value={budgetText}
              onChange={(e) => {
                setBudgetText(e.target.value);
                if (budgetError) setBudgetError("");
              }}
              onBlur={onBudgetBlur}
              disabled={budgetOpen}
              inputMode="numeric"
              autoComplete="off"
              className="input"
              type="text"
              aria-invalid={budgetError ? true : undefined}
              aria-describedby={budgetError ? "f-budget-error" : below ? "f-budget-note" : undefined}
            />
          </label>
          <label className="check flex min-h-11 cursor-pointer items-center gap-3 text-lg">
            <input
              type="checkbox"
              checked={budgetOpen}
              onChange={(e) => {
                setBudgetOpen(e.target.checked);
                setBudgetError("");
              }}
            />
            Noch offen
          </label>
        </div>
        {budgetOpen && <p className="text-[0.9375rem] text-text-muted">Wir senden keinen Betrag mit. Wir klären das Budget gemeinsam im Gespräch.</p>}
        {budgetError && (
          <p id="f-budget-error" role="alert" className="text-[0.9375rem] text-accent">
            {budgetError}
          </p>
        )}
        {below && !budgetError && (
          <p id="f-budget-note" className="text-[0.9375rem] text-text-muted">
            Unsere Websites starten bei {START_PRICE_LABEL}. Du kannst uns dein Vorhaben trotzdem schildern.
          </p>
        )}
      </fieldset>

      <Field label="Konzept als Vorlage" id="f-concept" optional hint="Gefällt dir eines unserer Konzepte? Wir nehmen es als Anregung, nicht als Vorgabe.">
        <select id="f-concept" value={concept} onChange={(e) => setConcept(e.target.value)} className="input" aria-describedby="f-concept-hint">
          <option value="">Keines</option>
          {CONCEPTS.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.title} · {c.category}
            </option>
          ))}
        </select>
      </Field>

      <div className="grid gap-8 sm:grid-cols-2">
        <Field label="Name" id="f-name">
          <input id="f-name" required value={name} onChange={(e) => setName(e.target.value)} className="input" type="text" autoComplete="name" />
        </Field>
        <Field label="Firma" id="f-company" optional>
          <input id="f-company" value={company} onChange={(e) => setCompany(e.target.value)} className="input" type="text" autoComplete="organization" />
        </Field>
        <Field label="E-Mail" id="f-email">
          <input id="f-email" required value={email} onChange={(e) => setEmail(e.target.value)} className="input" type="email" autoComplete="email" />
        </Field>
        <Field label="Telefon" id="f-phone" optional>
          <input id="f-phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="input" type="tel" autoComplete="tel" />
        </Field>
      </div>

      <div className="flex flex-col gap-4">
        {conceptTitle && <p className="label !text-sm">Referenz: {conceptTitle}</p>}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <button type="submit" disabled={status === "sending"} aria-disabled={status === "sending"} className="btn btn-primary btn-lg disabled:cursor-wait disabled:opacity-60">
            {status === "sending" ? "Wird gesendet …" : "Projektanfrage senden"}
          </button>
          <p className="label !text-sm">
            Unverbindlich. Mehr in der{" "}
            <Link href="/datenschutz" className="underline-link">
              Datenschutzerklärung
            </Link>
            .
          </p>
        </div>
        <p aria-live="polite" className="sr-only">
          {status === "sending" ? "Anfrage wird gesendet" : ""}
        </p>
      </div>

      {status === "error" && (
        <p role="alert" className="text-accent">
          Das hat leider nicht geklappt. Deine Angaben sind noch da, versuch es nochmals oder schreib uns an{" "}
          <a href={CONTACT.mailto} className="underline underline-offset-4">
            {CONTACT.email}
          </a>
          .
        </p>
      )}
      {status === "unknown" && (
        <p role="alert" className="text-accent">
          Die Verbindung hat zu lange gedauert. Wir können nicht sicher sagen, ob die Anfrage angekommen ist. Schreib uns kurz an{" "}
          <a href={CONTACT.mailto} className="underline underline-offset-4">
            {CONTACT.email}
          </a>{" "}
          oder sende sie nochmals.
        </p>
      )}
    </form>
  );
}

function Field({ label, id, optional, hint, children }: { label: string; id: string; optional?: boolean; hint?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[0.9375rem] text-text">
        {label}
        {optional && <span className="text-text-muted"> (optional)</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-[0.875rem] leading-snug text-text-muted">
          {hint}
        </p>
      )}
      {children}
    </div>
  );
}
