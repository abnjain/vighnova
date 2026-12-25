import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import {
  contactPayloadToText,
  contactSchema,
  escapeHtml,
} from "@/lib/validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Lightweight in-memory rate limiter (per warm server instance). */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [entry, times] of hits) {
      if (!times.some((time) => now - time < WINDOW_MS)) hits.delete(entry);
    }
  }
  return recent.length > MAX_REQUESTS;
}

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "anonymous";
  return ip;
}

async function deliverViaResend(payload: ReturnType<typeof contactSchema.parse>): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  const from = process.env.CONTACT_FROM_EMAIL ?? "Vighnova Studio <inquiries@vighnova.studio>";
  const to = process.env.CONTACT_TO_EMAIL ?? siteConfig.email;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: payload.email,
      subject: `New project inquiry — ${payload.projectType} · ${payload.name}`,
      text: contactPayloadToText(payload),
      html: `<div style="font-family:Inter,Arial,sans-serif;font-size:15px;line-height:1.6;color:#121214">
        <h2 style="font-family:Arial,sans-serif;letter-spacing:-0.02em">New project inquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(payload.name)}<br/>
        <strong>Email:</strong> ${escapeHtml(payload.email)}<br/>
        <strong>Company / Website:</strong> ${escapeHtml(payload.company || "—")}<br/>
        <strong>Project type:</strong> ${escapeHtml(payload.projectType)}<br/>
        <strong>Budget:</strong> ${escapeHtml(payload.budget)}<br/>
        <strong>Timeline:</strong> ${escapeHtml(payload.timeline || "—")}</p>
        <p><strong>Project goals &amp; timeline:</strong></p>
        <p style="white-space:pre-wrap">${escapeHtml(payload.message)}</p>
      </div>`,
    }),
  });

  return response.ok;
}

export async function POST(request: Request) {
  if (isRateLimited(clientKey(request))) {
    return NextResponse.json(
      { ok: false, message: "Too many requests. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? "form");
      if (!fieldErrors[field]) fieldErrors[field] = issue.message;
    }
    return NextResponse.json(
      { ok: false, message: "Please review the highlighted fields.", fieldErrors },
      { status: 422 },
    );
  }

  const payload = parsed.data;

  try {
    const delivered = await deliverViaResend(payload);
    if (!delivered) {
      if (process.env.NODE_ENV === "production") {
        console.error("[contact] No email provider configured — inquiry was not delivered.", {
          projectType: payload.projectType,
          budget: payload.budget,
        });
        return NextResponse.json(
          {
            ok: false,
            message:
              "Inquiry delivery is temporarily unavailable. Please email hello@vighnova.studio directly.",
          },
          { status: 503 },
        );
      }
      // Development fallback: log the inquiry so the flow can be verified end-to-end.
      console.info("[contact] Dev inquiry received:\n" + contactPayloadToText(payload));
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[contact] Delivery failed", error);
    return NextResponse.json(
      {
        ok: false,
        message: "Something went wrong while sending your inquiry. Please try again.",
      },
      { status: 500 },
    );
  }
}

export function GET() {
  return NextResponse.json({ ok: false, message: "Method not allowed." }, { status: 405 });
}
