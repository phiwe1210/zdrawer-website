import { validateLead } from "@/lib/lead";

// POST /api/lead: merchant sign-ups (Home, For businesses) and customer sign-ups (For people).
// Validates the form, drops bots (honeypot field "website"), applies a small per-IP rate limit, then
// forwards the lead as JSON to a Google Apps Script web app that appends a row to the Sheet
// (docs/lead-capture/). Env: SHEETS_WEBHOOK_URL and SHEETS_WEBHOOK_SECRET, in .env.local, never in git.
//
// Never lose a lead silently:
// - no webhook configured yet → { ok: true, stored: false }; the form shows "We'll be in touch, or
//   WhatsApp us" and, in development only, the lead is printed to the server log.
// - webhook configured but failing → { ok: false } with status 502, so the form tells the person to
//   WhatsApp instead; the lead is written to the server log so it can be recovered.

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>(); // in memory: resets on restart; fine for a first version

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Bad request." }, { status: 400 });
  }

  // Honeypot: people never see this field; bots fill it. Pretend success so they move on.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return Response.json({ ok: true, stored: false });
  }

  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "local";
  if (rateLimited(ip)) {
    return Response.json({ ok: false, error: "Too many tries. Please wait a few minutes, or WhatsApp us." }, { status: 429 });
  }

  const { lead, errors } = validateLead(body);
  if (!lead) return Response.json({ ok: false, errors }, { status: 422 });

  const record = { ...lead, submittedAt: new Date().toISOString(), page: String(body.page ?? "").slice(0, 40) };
  const url = process.env.SHEETS_WEBHOOK_URL;
  const secret = process.env.SHEETS_WEBHOOK_SECRET;

  if (!url || !secret) {
    // Logged in full in both modes: if the site ever goes live before the Sheet is connected, the hosting
    // logs are the only copy of the lead.
    if (process.env.NODE_ENV !== "production") console.info("[lead] Sheets not configured; lead (dev):", record);
    else console.warn("[lead] SHEETS_WEBHOOK_URL/SECRET missing; lead kept only in this log:", record);
    return Response.json({ ok: true, stored: false });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, ...record }),
      redirect: "follow", // Apps Script answers through a redirect
      signal: AbortSignal.timeout(10_000),
    });
    const data = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    if (!res.ok || !data?.ok) throw new Error(`Sheets webhook answered ${res.status}`);
    return Response.json({ ok: true, stored: true });
  } catch (err) {
    console.error("[lead] could not store lead; recover it from this log:", record, err);
    return Response.json({ ok: false, error: "We couldn't send that just now." }, { status: 502 });
  }
}
