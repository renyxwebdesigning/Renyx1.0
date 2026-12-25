/**
 * Budgetangabe im Projektformular: ganze Franken oder «Noch offen».
 * Keine Obergrenze. Ergebnis ist ein kanonischer Ziffern-String (verlustfrei, kein Float).
 */
export type BudgetAnswer = { kind: "amount"; chf: string } | { kind: "open" };

export type BudgetParse = { ok: true; chf: string } | { ok: false; error: string };

const GROUPED = /^\d{1,3}(?:['’ \u00a0\u202f]\d{3})+$/;

export function parseBudget(raw: string): BudgetParse {
  let v = raw.trim();
  if (!v) return { ok: false, error: "Gib einen ungefähren Betrag ein oder wähle ‹Noch offen›." };
  v = v.replace(/^chf\s*/i, "").replace(/\s*(chf|fr\.?|franken)$/i, "").replace(/(\.[-–—]|\.–)$/, "").trim();
  if (/[.,]\d/.test(v)) return { ok: false, error: "Bitte ganze Franken angeben, zum Beispiel 1500." };
  let digits: string;
  if (/^\d+$/.test(v)) digits = v;
  else if (GROUPED.test(v)) digits = v.replace(/['’ \u00a0\u202f]/g, "");
  else return { ok: false, error: "Bitte nur einen Betrag in Franken eingeben, zum Beispiel 1500 oder 1'500." };
  digits = digits.replace(/^0+(?=\d)/, "");
  if (digits.length > 12) return { ok: false, error: "Dieser Betrag ist zu lang. Bitte prüfe die Eingabe." };
  if (/^0+$/.test(digits)) return { ok: false, error: "Gib einen Betrag über null ein oder wähle ‹Noch offen›." };
  return { ok: true, chf: digits };
}

/** 12500 → 12’500 (Schweizer Schreibweise) */
export function formatChf(digits: string) {
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, "’");
}

export function budgetLine(b: BudgetAnswer) {
  return b.kind === "open" ? "Noch offen" : `CHF ${formatChf(b.chf)}`;
}

/** Strenge Prüfung auf dem Server: nur eine der zwei gültigen Antworten */
export function validateBudget(x: unknown): BudgetAnswer | null {
  if (!x || typeof x !== "object") return null;
  const o = x as Record<string, unknown>;
  if (o.kind === "open" && !("chf" in o)) return { kind: "open" };
  if (o.kind === "amount" && typeof o.chf === "string" && /^[1-9]\d{0,11}$/.test(o.chf)) return { kind: "amount", chf: o.chf };
  return null;
}
