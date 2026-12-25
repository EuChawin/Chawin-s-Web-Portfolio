import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import {
  isValidEmail,
  sanitizeUrl,
  stripHeaderNewlines,
  verifyTurnstileToken,
} from "@/lib/security/validation";

const ALLOWED_SERVICES = new Set([
  "landing-pages",
  "business-websites",
  "website-refresh",
  "care-retainer",
  "other",
  "web-development",
  "ai-automation",
  "software-mvp",
  "consulting",
]);

const ALLOWED_MARKETS = new Set(["THB", "USD"]);
const MAX_BODY_BYTES = 32_768;

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

function normalizeOptionalUrl(raw: string): string | null {
  if (!raw) return null;
  const candidate = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return sanitizeUrl(candidate);
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`inquiries:${ip}`, {
    limit: 5,
    windowMs: 15 * 60 * 1000,
  });

  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many submissions. Please wait a few minutes and try again." },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSec) },
      }
    );
  }

  const contentLength = Number(request.headers.get("content-length") || "0");
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Payload too large." }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    const rawText = await request.text();
    if (rawText.length > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Payload too large." }, { status: 413 });
    }
    const parsed = JSON.parse(rawText);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  // Silent honeypot drop for bots
  if (cleanString(body._gotcha, 200).length > 0) {
    return NextResponse.json({ ok: true, id: "accepted" }, { status: 201 });
  }

  const turnstileOk = await verifyTurnstileToken(body.turnstile_token);
  if (!turnstileOk) {
    return NextResponse.json(
      { error: "Verification failed. Please try again." },
      { status: 400 }
    );
  }

  const name = stripHeaderNewlines(cleanString(body.name, 120));
  const email = cleanString(body.email, 160);
  const company = cleanString(body.company, 160) || null;
  const contactHandle = cleanString(body.contact_handle, 80) || null;
  const businessType = cleanString(body.business_type, 80) || null;
  const preferredLanguage = cleanString(body.preferred_language, 40) || null;
  const rawReferenceUrl = cleanString(body.reference_url, 400);
  const referenceUrl = normalizeOptionalUrl(rawReferenceUrl);
  const serviceType = stripHeaderNewlines(cleanString(body.service_type, 40) || "landing-pages");
  const market = cleanString(body.market, 10) === "USD" ? "USD" : "THB";
  const budgetRange = cleanString(body.budget_range, 80) || null;
  const timeline = cleanString(body.timeline, 80) || null;
  const rawSummary = cleanString(body.project_summary, 4000);
  const metaLines: string[] = [];
  if (contactHandle) metaLines.push(`LINE / Phone: ${contactHandle}`);
  if (businessType) metaLines.push(`Business Type: ${businessType}`);
  if (preferredLanguage) metaLines.push(`Website Language: ${preferredLanguage}`);
  if (referenceUrl) metaLines.push(`Existing / Reference Site: ${referenceUrl}`);
  const projectSummary =
    metaLines.length > 0
      ? `${metaLines.join("\n")}\n\n${rawSummary}`.slice(0, 4000)
      : rawSummary;
  const sourceChannel = cleanString(body.source_channel, 80) || null;

  const fieldErrors: Record<string, string> = {};
  if (!name) fieldErrors.name = "Please enter your name.";
  if (!email || !isValidEmail(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (!ALLOWED_SERVICES.has(serviceType)) {
    fieldErrors.service_type = "Please choose a valid service.";
  }
  if (!ALLOWED_MARKETS.has(market)) {
    fieldErrors.market = "Invalid market selection.";
  }
  if (rawSummary.length < 10) {
    fieldErrors.project_summary = "Please share at least a short sentence (10+ characters).";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { error: "Please check the highlighted fields.", fieldErrors },
      { status: 400 }
    );
  }

  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from("inquiries")
      .insert({
        name,
        email,
        company,
        service_type: serviceType as
          | "landing-pages"
          | "business-websites"
          | "website-refresh"
          | "care-retainer"
          | "other"
          | "web-development"
          | "ai-automation"
          | "software-mvp"
          | "consulting",
        market: market as "THB" | "USD",
        budget_range: budgetRange,
        timeline,
        project_summary: projectSummary,
        source_channel: sourceChannel,
      } as never)
      .select("id")
      .single();

    if (error) {
      console.error("[inquiries:insert]", error);
      return NextResponse.json(
        { error: "Unable to save inquiry right now. Please try emailing directly." },
        { status: 500 }
      );
    }

    const formspreeEndpoint =
      process.env.FORMSPREE_ENDPOINT?.trim() || "https://formspree.io/f/mpqerpgb";

    // Best-effort email notification via server-side Formspree endpoint
    try {
      const notifyRes = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `[Studio Chawin Inquiry] ${serviceType} — ${name}`,
          name,
          email,
          company: company || "—",
          contact_handle: contactHandle || "—",
          business_type: businessType || "—",
          preferred_language: preferredLanguage || "—",
          reference_url: referenceUrl || "—",
          service_type: serviceType,
          market,
          budget_range: budgetRange || "—",
          timeline: timeline || "—",
          source_channel: sourceChannel || "—",
          message: projectSummary,
        }),
        signal: AbortSignal.timeout(5000),
      });
      if (!notifyRes.ok) {
        console.error("[inquiries:formspree-notify] non-ok", notifyRes.status);
      }
    } catch (notifyErr) {
      console.error("[inquiries:formspree-notify]", notifyErr);
    }

    return NextResponse.json(
      { ok: true, id: (data as { id?: string } | null)?.id ?? null },
      { status: 201 }
    );
  } catch (err) {
    console.error("[inquiries:unexpected]", err);
    return NextResponse.json(
      { error: "Unable to save inquiry right now. Please try emailing directly." },
      { status: 500 }
    );
  }
}
