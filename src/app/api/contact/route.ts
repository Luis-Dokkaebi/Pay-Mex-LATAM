import { NextResponse, type NextRequest } from "next/server";
import { contactSchema, isContactConfigured, type ApiResponse } from "@/lib/contact";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const FORWARD_TIMEOUT_MS = 8000;
const MAX_BODY_BYTES = 16 * 1024;

/** Best-effort per-instance limiter. Use a shared store (e.g. Redis) for strict limits. */
const hits = new Map<string, number[]>();

function isRateLimited(key: string, now: number): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  hits.set(key, [...recent, now]);
  return recent.length >= MAX_PER_WINDOW;
}

function reply<T>(status: number, body: ApiResponse<T>) {
  return NextResponse.json(body, { status });
}

export async function POST(req: NextRequest) {
  if (!isContactConfigured()) {
    return reply(503, { success: false, data: null, error: "Contact delivery is not configured." });
  }

  const origin = req.headers.get("origin");
  if (origin && origin !== req.nextUrl.origin) {
    return reply(403, { success: false, data: null, error: "Cross-origin request rejected." });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip, Date.now())) {
    return reply(429, { success: false, data: null, error: "Too many requests. Try again later." });
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) {
    return reply(413, { success: false, data: null, error: "Request too large." });
  }

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return reply(400, { success: false, data: null, error: "Invalid JSON." });
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    return reply(400, { success: false, data: null, error: parsed.error.issues[0]?.message ?? "Invalid input." });
  }

  const { name, email, organization, interest, message } = parsed.data;
  try {
    const res = await fetch(process.env.CONTACT_WEBHOOK_URL as string, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ source: "pay-mex-latam", receivedAt: new Date().toISOString(), name, email, organization, interest, message }),
      signal: AbortSignal.timeout(FORWARD_TIMEOUT_MS),
    });
    if (!res.ok) {
      console.error("contact webhook responded", res.status);
      return reply(502, { success: false, data: null, error: "Delivery failed. Please try again later." });
    }
  } catch (err: unknown) {
    console.error("contact webhook error", err instanceof Error ? err.message : "unknown");
    return reply(502, { success: false, data: null, error: "Delivery failed. Please try again later." });
  }

  return reply(200, { success: true, data: { delivered: true }, error: null });
}
