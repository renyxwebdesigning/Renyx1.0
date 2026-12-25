// Ausführen: node --experimental-strip-types --test tests/budget.test.ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { parseBudget, formatChf, validateBudget } from "../lib/budget.ts";

const ok = (s: string, v: string) => assert.deepEqual(parseBudget(s), { ok: true, chf: v }, s);
const bad = (s: string) => assert.equal(parseBudget(s).ok, false, s);

test("gültige Beträge", () => {
  ok("600", "600");
  ok("800", "800");
  ok("1500", "1500");
  ok("1'500", "1500");
  ok("1’500", "1500");
  ok("1 500", "1500");
  ok("1\u00a0500", "1500");
  ok("CHF 1'500", "1500");
  ok("1500.-", "1500");
  ok("12500", "12500");
  ok("250000", "250000");
});

test("ungültige Eingaben", () => {
  for (const s of ["", "  ", "0", "000", "-500", "1e4", "abc", "1500.50", "1,5", "15'00", "1'5000", "12 34", "∞"]) bad(s);
});

test("Anzeige und Server-Prüfung", () => {
  assert.equal(formatChf("12500"), "12’500");
  assert.deepEqual(validateBudget({ kind: "open" }), { kind: "open" });
  assert.equal(validateBudget({ kind: "open", chf: "500" }), null);
  assert.equal(validateBudget({ kind: "amount", chf: "0" }), null);
  assert.equal(validateBudget({ kind: "amount", chf: 1500 }), null);
  assert.deepEqual(validateBudget({ kind: "amount", chf: "1500" }), { kind: "amount", chf: "1500" });
  assert.equal(validateBudget(null), null);
});
