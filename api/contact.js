const CONTACT_EMAIL = process.env.CONTACT_TO_EMAIL || "info@suriix.com";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeSingleLine(value) {
  return String(value ?? "")
    .replace(/[\r\n]+/g, " ")
    .trim();
}

function escapeHtml(text) {
  return String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function sendViaResend({ name, email, message }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;

  const from = process.env.RESEND_FROM_EMAIL || "Suriix Website <onboarding@resend.dev>";
  const subject = `New Contact Message from ${name} | Suriix`;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [CONTACT_EMAIL],
      reply_to: email,
      subject,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: sans-serif; line-height: 1.6; color: #111114;">
          <h2 style="margin: 0 0 12px; color: #39218B;">New Contact Message — Suriix</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Message:</strong></p>
          <pre style="white-space: pre-wrap; font-family: inherit; background: #f4f4f5; padding: 12px; border-radius: 8px;">${escapeHtml(message)}</pre>
        </div>
      `,
    }),
  });

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.message || `Resend failed with status ${response.status}`);
  }

  return { provider: "resend", id: data?.id };
}

async function sendViaWeb3Forms({ name, email, message }) {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) return null;

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: accessKey,
      from_name: "Suriix Contact Form",
      subject: `New Contact Message from ${name} | Suriix`,
      name,
      email,
      replyto: email,
      message,
    }),
  });

  const data = await response.json().catch(() => null);
  if (!response.ok || !data?.success) {
    throw new Error(data?.message || `Web3Forms failed with status ${response.status}`);
  }

  return { provider: "web3forms" };
}

export default async function handler(req, res) {
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: "Invalid JSON payload" });
    }
  }

  const name = sanitizeSingleLine(body?.name);
  const email = sanitizeSingleLine(body?.email);
  const message = String(body?.message ?? "").trim();

  if (!name || name.length > 150) {
    return res.status(400).json({ ok: false, error: "Valid name is required" });
  }

  if (!email || !EMAIL_REGEX.test(email) || email.length > 254) {
    return res.status(400).json({ ok: false, error: "Valid email is required" });
  }

  if (!message || message.length > 5000) {
    return res.status(400).json({ ok: false, error: "Valid message is required" });
  }

  const hasProvider = Boolean(process.env.RESEND_API_KEY || process.env.WEB3FORMS_ACCESS_KEY);
  if (!hasProvider) {
    return res.status(503).json({
      ok: false,
      fallbackAllowed: true,
      error: "No server email provider configured",
    });
  }

  try {
    const resendResult = await sendViaResend({ name, email, message });
    if (resendResult) {
      return res.status(200).json({ ok: true, ...resendResult });
    }

    const web3Result = await sendViaWeb3Forms({ name, email, message });
    if (web3Result) {
      return res.status(200).json({ ok: true, ...web3Result });
    }

    return res.status(503).json({ ok: false, fallbackAllowed: true, error: "No provider handled request" });
  } catch (err) {
    console.error("[api/contact] Email delivery failed:", err);
    return res.status(502).json({
      ok: false,
      error: err instanceof Error ? err.message : "Email delivery failed",
    });
  }
}
