import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import handler, { resetRateLimitStore } from "../../api/contact";
import {
  ContactSubmitError,
  getContactFormStrings,
  submitContactMessage,
  validateContactFields,
} from "@/lib/contact";

vi.mock("@/lib/supabase", () => ({
  supabase: {
    from: () => ({
      insert: vi.fn().mockResolvedValue({ error: null }),
    }),
  },
}));

function createMockRes() {
  const headers: Record<string, string> = {};
  const res = {
    statusCode: 200,
    body: null as unknown,
    headers,
    setHeader(name: string, value: string) {
      headers[name] = value;
    },
    status(code: number) {
      res.statusCode = code;
      return res;
    },
    json(data: unknown) {
      res.body = data;
      return res;
    },
    end() {
      return res;
    },
  };
  return res;
}

describe("api/contact Resend serverless handler", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv };
    delete process.env.RESEND_API_KEY;
    delete process.env.RESEND_FROM_EMAIL;
    delete process.env.CONTACT_TO_EMAIL;
    resetRateLimitStore();
  });

  afterEach(() => {
    process.env = originalEnv;
    vi.restoreAllMocks();
  });

  it("rejects non-POST methods with 405", async () => {
    const res = createMockRes();
    await handler({ method: "GET", body: {} }, res);
    expect(res.statusCode).toBe(405);
  });

  it("silently discards honeypot spam submissions without calling Resend", async () => {
    process.env.RESEND_API_KEY = "re_server_secret";
    const fetchMock = vi.spyOn(globalThis, "fetch");
    const res = createMockRes();

    await handler(
      {
        method: "POST",
        body: {
          name: "Spam Bot",
          email: "bot@spam.example",
          message: "Buy links here",
          website: "https://spam.example",
        },
      },
      res
    );

    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ ok: true });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("rejects rapid automated submissions (< 1.2s)", async () => {
    process.env.RESEND_API_KEY = "re_server_secret";
    const res = createMockRes();

    await handler(
      {
        method: "POST",
        body: {
          name: "Bot",
          email: "bot@example.com",
          message: "Hello world",
          startedAt: Date.now() - 100,
        },
      },
      res
    );

    expect(res.statusCode).toBe(400);
    expect(res.body).toMatchObject({ ok: false, code: "SPAM_DETECTED" });
  });

  it("rate limits excessive submissions from the same IP", async () => {
    process.env.RESEND_API_KEY = "re_server_secret";
    vi.spyOn(globalThis, "fetch").mockImplementation(
      async () =>
        new Response(JSON.stringify({ id: "email_ok" }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        })
    );

    for (let i = 0; i < 5; i++) {
      const res = createMockRes();
      await handler(
        {
          method: "POST",
          headers: { "x-forwarded-for": "203.0.113.10" },
          body: {
            name: "Ali Hassan",
            email: "ali@example.com",
            message: "Inquiry message number " + i,
            startedAt: Date.now() - 5000,
          },
        },
        res
      );
      expect(res.statusCode).toBe(200);
    }

    const blockedRes = createMockRes();
    await handler(
      {
        method: "POST",
        headers: { "x-forwarded-for": "203.0.113.10" },
        body: {
          name: "Ali Hassan",
          email: "ali@example.com",
          message: "6th flood message",
          startedAt: Date.now() - 5000,
        },
      },
      blockedRes
    );
    expect(blockedRes.statusCode).toBe(429);
    expect(blockedRes.body).toMatchObject({ ok: false, code: "RATE_LIMITED" });
  });

  it("returns 503 when RESEND_API_KEY is missing", async () => {
    const res = createMockRes();
    await handler(
      {
        method: "POST",
        body: { name: "Ali", email: "ali@example.com", message: "Hello Suriix" },
      },
      res
    );
    expect(res.statusCode).toBe(503);
    expect(res.body).toMatchObject({ ok: false, code: "EMAIL_NOT_CONFIGURED" });
  });

  it("sends email via Resend with no-reply@suriix.com sender, info@suriix.com recipient, and client Reply-To", async () => {
    process.env.RESEND_API_KEY = "re_server_only_key";
    process.env.RESEND_FROM_EMAIL = "no-reply@suriix.com";
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ id: "email_123" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    );

    const res = createMockRes();
    await handler(
      {
        method: "POST",
        body: {
          name: "Moutaz Suraimi",
          email: "client@example.com",
          message: "Interested in building an e-commerce store.",
          startedAt: Date.now() - 3000,
        },
      },
      res
    );

    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ ok: true, id: "email_123" });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][0]).toBe("https://api.resend.com/emails");

    const resendPayload = JSON.parse(String(fetchMock.mock.calls[0][1]?.body));
    expect(resendPayload.from).toBe("no-reply@suriix.com");
    expect(resendPayload.to).toEqual(["info@suriix.com"]);
    expect(resendPayload.reply_to).toBe("client@example.com");
  });
});

describe("submitContactMessage & validation", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("validates short names, invalid emails, and short messages cleanly", () => {
    const arStrings = getContactFormStrings("ar");
    const errs = validateContactFields({ name: "A", email: "bad", message: "hi" }, arStrings);
    expect(errs.name).toBe(arStrings.nameTooShort);
    expect(errs.email).toBe(arStrings.emailInvalid);
    expect(errs.message).toBe(arStrings.messageTooShort);
  });

  it("submits via /api/contact and throws typed ContactSubmitError on rate limit", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ ok: true, id: "msg_1" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    );

    await submitContactMessage({
      name: "Moutaz",
      email: "moutaz@example.com",
      message: "Project inquiry message",
    });

    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ ok: false, code: "RATE_LIMITED", error: "Too many" }), {
        status: 429,
        headers: { "Content-Type": "application/json" },
      })
    );

    await expect(
      submitContactMessage({
        name: "Moutaz",
        email: "moutaz@example.com",
        message: "Second test message",
      })
    ).rejects.toMatchObject({ code: "RATE_LIMITED" } as Partial<ContactSubmitError>);
  });
});
