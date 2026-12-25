import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";
import {
  isValidEmail,
  stripHeaderNewlines,
  verifyTurnstileToken,
} from "@/lib/security/validation";

const MAX_BODY_BYTES = 16_384;

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`contact:${ip}`, {
    limit: 5,
    windowMs: 15 * 60 * 1000,
  });

  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many messages. Please wait a few minutes and try again." },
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
    return NextResponse.json({ ok: true }, { status: 200 });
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
  const message = cleanString(body.message, 4000);

  if (!name) {
    return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  }
  if (!email || !isValidEmail(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (message.length < 5) {
    return NextResponse.json({ error: "Please enter a short message." }, { status: 400 });
  }

  const formspreeEndpoint =
    process.env.FORMSPREE_ENDPOINT?.trim() || "https://formspree.io/f/mpqerpgb";

  try {
    const res = await fetch(formspreeEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        _subject: `[Portfolio Contact] ${name}`,
        name,
        email,
        message,
      }),
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) {
      console.error("[contact:formspree]", res.status);
      return NextResponse.json(
        { error: "Unable to send your message right now. Please email directly." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("[contact:unexpected]", err);
    return NextResponse.json(
      { error: "Unable to send your message right now. Please email directly." },
      { status: 502 }
    );
  }
}
