import { NextResponse } from "next/server";
import { Resend } from "resend";
import { budgetLine, validateBudget } from "@/lib/budget";
import { getConcept } from "@/lib/concepts";
import { CONTACT } from "@/lib/constants";

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });

  const name = str(body.name, 200);
  const company = str(body.company, 200);
  const email = str(body.email, 320);
  const phone = str(body.phone, 60);
  const message = str(body.message, 8000);
  if (!name || !email || !message) {
    return NextResponse.json({ error: "Name, E-Mail und Nachricht sind erforderlich." }, { status: 400 });
  }
  const budget = validateBudget(body.budget);
  if (!budget) return NextResponse.json({ error: "Budget fehlt: ein Betrag in ganzen Franken oder «Noch offen»." }, { status: 400 });
  // Nur bekannte Konzepte; alles andere wird verworfen. Alte Felder (packageLabel, styleLabel) werden ignoriert.
  const concept = typeof body.konzept === "string" ? getConcept(body.konzept) : undefined;

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return NextResponse.json({ error: "Mailversand ist nicht konfiguriert." }, { status: 500 });

  const lines = [
    `Name: ${name}`,
    company ? `Firma: ${company}` : null,
    `E-Mail: ${email}`,
    phone ? `Telefon: ${phone}` : null,
    `Budgetvorstellung: ${budgetLine(budget)}`,
    concept ? `Referenz-Konzept: ${concept.title} (${concept.category})` : null,
    "",
    message,
  ].filter((l) => l !== null);

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from: process.env.RESEND_FROM_EMAIL ?? "Renyx Kontaktformular <onboarding@resend.dev>",
      to: process.env.RESEND_TO_EMAIL ?? CONTACT.email,
      replyTo: email,
      subject: `Projektanfrage von ${name}`,
      text: lines.join("\n"),
    });
    if (error) {
      console.error("Resend error:", error.name);
      return NextResponse.json({ error: "Versand fehlgeschlagen." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Resend threw:", (err as Error).name);
    return NextResponse.json({ error: "Versand fehlgeschlagen." }, { status: 502 });
  }
}
