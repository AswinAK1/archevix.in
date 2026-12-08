import { after, NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import {
  isEmailConfigured,
  sendLeadAutoReply,
  sendLeadNotification,
} from "@/lib/email";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type LeadPayload = {
  source?: unknown;
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  organisation?: unknown;
  message?: unknown;
  consent?: unknown;
  language?: unknown;
  answers?: unknown;
  recommendation?: unknown;
};

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function sanitiseAnswers(value: unknown) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const answers: Record<string, string[]> = {};

  for (const [key, selected] of Object.entries(value as Record<string, unknown>)) {
    if (!Array.isArray(selected)) continue;
    const ids = selected.filter((id): id is string => typeof id === "string").slice(0, 10);
    if (ids.length > 0) answers[key.slice(0, 40)] = ids;
  }

  return answers;
}

function sanitiseRecommendation(value: unknown) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const entry = value as Record<string, unknown>;
  const primary = text(entry.primary, 60);
  if (!primary) return null;

  return {
    primary,
    match: typeof entry.match === "number" ? entry.match : null,
    secondary: Array.isArray(entry.secondary)
      ? entry.secondary.filter((id): id is string => typeof id === "string").slice(0, 3)
      : [],
  };
}

export async function POST(request: Request) {
  let body: LeadPayload;
  try {
    body = (await request.json()) as LeadPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid-json" }, { status: 400 });
  }

  if (JSON.stringify(body).length > 20_000) {
    return NextResponse.json({ ok: false, error: "payload-too-large" }, { status: 413 });
  }

  const name = text(body.name, 120);
  const phone = text(body.phone, 40);
  const email = text(body.email, 160);
  const organisation = text(body.organisation, 160);
  const message = text(body.message, 2000);
  const source = body.source === "contact" ? "contact" : "quiz";
  const language = body.language === "ml" ? "ml" : "en";
  const phoneDigits = phone.replace(/\D/g, "");

  if (name.length < 2) {
    return NextResponse.json({ ok: false, error: "name-required" }, { status: 400 });
  }
  if (phoneDigits.length < 8) {
    return NextResponse.json({ ok: false, error: "phone-required" }, { status: 400 });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "email-invalid" }, { status: 400 });
  }
  if (body.consent !== true) {
    return NextResponse.json({ ok: false, error: "consent-required" }, { status: 400 });
  }

  const now = new Date();
  const lead = {
    source,
    name,
    phone,
    email,
    organisation,
    message,
    consent: true,
    language,
    status: "new",
    answers: sanitiseAnswers(body.answers),
    recommendation: sanitiseRecommendation(body.recommendation),
    createdAt: now,
    updatedAt: now,
    meta: {
      userAgent: text(request.headers.get("user-agent"), 300),
      referer: text(request.headers.get("referer"), 300),
    },
  };

  let insertedId: string | null = null;
  let dbOk = false;
  try {
    const db = await getDb();
    const result = await db.collection("leads").insertOne(lead);
    dbOk = true;
    insertedId = result.insertedId.toString();
  } catch (error) {
    console.error("Could not save lead to MongoDB", error);
  }

  const emailConfigured = isEmailConfigured();

  // If the database save failed, wait for the notification so we only report
  // success when the lead actually reached the team.
  if (!dbOk) {
    const notification = await sendLeadNotification(lead);
    if (!notification.ok) {
      return NextResponse.json({ ok: false, error: "save-failed" }, { status: 500 });
    }

    if (lead.email) {
      after(async () => {
        await sendLeadAutoReply(lead);
      });
    }

    return NextResponse.json(
      { ok: true, id: insertedId ?? undefined, emailQueued: Boolean(lead.email) },
      { status: 201 },
    );
  }

  // Database saved: send both emails after the response so the form feels
  // instant instead of waiting for SMTP round-trips.
  if (emailConfigured) {
    after(async () => {
      await sendLeadNotification(lead);
      if (lead.email) {
        await sendLeadAutoReply(lead);
      }
    });
  }

  return NextResponse.json(
    { ok: true, id: insertedId ?? undefined, emailQueued: emailConfigured },
    { status: 201 },
  );
}
