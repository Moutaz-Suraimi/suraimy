const DEFAULT_CONTACT_EMAIL = "info@suriix.com";
const DEFAULT_FROM_EMAIL = "Suriix <no-reply@suriix.com>";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const URL_REGEX = /https?:\/\/|www\./gi;

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const MIN_HUMAN_SUBMIT_MS = 1200;

interface RateEntry {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateEntry>();

export interface ServerlessRequest {
  method?: string;
  headers?: Record<string, string | string[] | undefined>;
  body?: unknown;
  socket?: { remoteAddress?: string };
}

export interface ServerlessResponse {
  status(code: number): ServerlessResponse;
  json(payload: unknown): ServerlessResponse;
  setHeader(name: string, value: string): void;
  end(): ServerlessResponse;
}

export interface ContactRequestBody {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown;
  startedAt?: unknown;
}

/** Resets the in-memory rate limiter (used in tests). */
export function resetRateLimitStore(): void {
  rateLimitStore.clear();
}

function sanitizeSingleLine(value: unknown): string {
  return String(value ?? "")
    .replace(/[\r\n]+/g, " ")
    .trim();
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getClientIp(req: ServerlessRequest): string {
  const forwarded = req.headers?.["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.trim()) {
    return forwarded.split(",")[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded[0]) {
    return forwarded[0].split(",")[0].trim();
  }
  const realIp = req.headers?.["x-real-ip"];
  if (typeof realIp === "string" && realIp.trim()) {
    return realIp.trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

function isRateLimited(ip: string, now: number): boolean {
  for (const [key, entry] of rateLimitStore.entries()) {
    if (entry.resetAt <= now) {
      rateLimitStore.delete(key);
    }
  }

  const current = rateLimitStore.get(ip);
  if (!current || current.resetAt <= now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  current.count += 1;
  return false;
}

export default async function handler(req: ServerlessRequest, res: ServerlessResponse) {
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(405).json({ ok: false, code: "METHOD_NOT_ALLOWED", error: "Method not allowed" });
  }

  let body: ContactRequestBody;
  if (typeof req.body === "string") {
    try {
      body = JSON.parse(req.body) as ContactRequestBody;
    } catch {
      return res.status(400).json({ ok: false, code: "INVALID_JSON", error: "Invalid JSON payload" });
    }
  } else {
    body = (req.body && typeof req.body === "object" ? req.body : {}) as ContactRequestBody;
  }

  // Silent discard for honeypot spam bots
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return res.status(200).json({ ok: true });
  }

  // Reject instant automated submissions (< 1.2s after form mount)
  if (typeof body.startedAt === "number" && Number.isFinite(body.startedAt)) {
    const elapsed = Date.now() - body.startedAt;
    if (elapsed >= 0 && elapsed < MIN_HUMAN_SUBMIT_MS) {
      return res.status(400).json({
        ok: false,
        code: "SPAM_DETECTED",
        error: "Submission rejected by anti-spam check",
      });
    }
  }

  const clientIp = getClientIp(req);
  if (clientIp !== "unknown" && isRateLimited(clientIp, Date.now())) {
    return res.status(429).json({
      ok: false,
      code: "RATE_LIMITED",
      error: "Too many messages sent. Please wait a few minutes before trying again.",
    });
  }

  const name = sanitizeSingleLine(body.name);
  const email = sanitizeSingleLine(body.email);
  const message = String(body.message ?? "").trim();

  if (name.length < 2 || name.length > 120) {
    return res.status(400).json({ ok: false, code: "VALIDATION_ERROR", error: "Valid name is required (2-120 chars)" });
  }

  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    return res.status(400).json({ ok: false, code: "VALIDATION_ERROR", error: "Valid email address is required" });
  }

  if (message.length < 5 || message.length > 5000) {
    return res.status(400).json({ ok: false, code: "VALIDATION_ERROR", error: "Message must be between 5 and 5000 characters" });
  }

  const urlMatches = message.match(URL_REGEX);
  if (urlMatches && urlMatches.length > 5) {
    return res.status(400).json({ ok: false, code: "SPAM_DETECTED", error: "Too many links in message" });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[api/contact] Missing RESEND_API_KEY server environment variable");
    return res.status(503).json({
      ok: false,
      code: "EMAIL_NOT_CONFIGURED",
      error: "Email delivery service is not configured on the server.",
    });
  }

  const fromEmail = process.env.RESEND_FROM_EMAIL || DEFAULT_FROM_EMAIL;
  const toEmail = process.env.CONTACT_TO_EMAIL || DEFAULT_CONTACT_EMAIL;

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `New Contact Message from ${name} | Suriix`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: 'IBM Plex Sans', Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e4e4e7; border-radius: 12px; overflow: hidden; color: #111114;">
            <div style="background-color: #39218B; padding: 20px 24px; color: #ffffff;">
              <h2 style="margin: 0; font-size: 18px; font-weight: 600;">New Contact Inquiry — Suriix</h2>
            </div>
            <div style="padding: 24px; background-color: #ffffff; line-height: 1.6;">
              <p style="margin: 0 0 10px;"><strong>Name:</strong> ${escapeHtml(name)}</p>
              <p style="margin: 0 0 16px;"><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}" style="color: #2878D5;">${escapeHtml(email)}</a></p>
              <p style="margin: 0 0 8px;"><strong>Message:</strong></p>
              <div style="background-color: #f4f4f5; padding: 14px 16px; border-radius: 8px; white-space: pre-wrap;">${escapeHtml(message)}</div>
            </div>
          </div>
        `,
      }),
    });

    const data = (await resendResponse.json().catch(() => null)) as { id?: string; message?: string } | null;
    if (!resendResponse.ok) {
      console.error("[api/contact] Resend API rejected request:", resendResponse.status, data?.message);
      return res.status(502).json({
        ok: false,
        code: "EMAIL_PROVIDER_ERROR",
        error: "Unable to deliver your message right now.",
      });
    }

    return res.status(200).json({ ok: true, id: data?.id ?? null });
  } catch (err) {
    console.error("[api/contact] Unexpected Resend API error:", err);
    return res.status(502).json({
      ok: false,
      code: "EMAIL_PROVIDER_ERROR",
      error: "Unable to deliver your message right now.",
    });
  }
}
