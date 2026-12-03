import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import handler from "../../api/contact.js";
import { submitContactMessage } from "@/lib/contact";

vi.mock("@/lib/supabase", () => ({
  supabase: {
    from: () => ({
      insert: vi.fn().mockResolvedValue({ error: null }),
    }),
  },
}));

function createMockRes() {
  const res: {
    statusCode: number;
    body: unknown;
    status: (code: number) => typeof res;
    json: (data: unknown) => typeof res;
    end: () => typeof res;
  } = {
    statusCode: 200,
    body: null,
    status(code: number) {
      this.statusCode = code;
      return this;
    },
    json(data: unknown) {
      this.body = data;
      return this;
    },
    end() {
      return this;
    },
  };
  return res;
}

describe("api/contact handler", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv };
    delete process.env.RESEND_API_KEY;
    delete process.env.WEB3FORMS_ACCESS_KEY;
  });

  afterEach(() => {
    process.env = originalEnv;
    vi.restoreAllMocks();
  });

  it("rejects non-POST methods", async () => {
    const res = createMockRes();
    await handler({ method: "GET", body: {} }, res);
    expect(res.statusCode).toBe(405);
  });

  it("returns 503 with fallbackAllowed when no server email provider is configured", async () => {
    const res = createMockRes();
    await handler(
      { method: "POST", body: { name: "Ali", email: "ali@example.com", message: "Hello" } },
      res
    );
    expect(res.statusCode).toBe(503);
    expect(res.body).toMatchObject({ ok: false, fallbackAllowed: true });
  });

  it("sends email via Resend when RESEND_API_KEY is configured", async () => {
    process.env.RESEND_API_KEY = "re_test_key";
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ id: "email_123" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    );

    const res = createMockRes();
    await handler(
      { method: "POST", body: { name: "Ali", email: "ali@example.com", message: "Hello" } },
      res
    );

    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ ok: true, provider: "resend", id: "email_123" });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][0]).toBe("https://api.resend.com/emails");
  });
});

describe("submitContactMessage", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("succeeds directly when /api/contact returns 200 ok", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ ok: true, provider: "resend" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    );

    await submitContactMessage({
      name: "Moutaz",
      email: "moutaz@example.com",
      message: "Test inquiry",
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][0]).toBe("/api/contact");
  });

  it("falls back to FormSubmit with _captcha: false when /api/contact returns 503 fallbackAllowed", async () => {
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ ok: false, fallbackAllowed: true }), {
          status: 503,
          headers: { "Content-Type": "application/json" },
        })
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ success: "true" }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        })
      );

    await submitContactMessage({
      name: "Moutaz",
      email: "moutaz@example.com",
      message: "Fallback test",
    });

    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock.mock.calls[1][0]).toContain("formsubmit.co/ajax/");
    const formSubmitBody = JSON.parse(String(fetchMock.mock.calls[1][1]?.body));
    expect(formSubmitBody._captcha).toBe("false");
  });
});
