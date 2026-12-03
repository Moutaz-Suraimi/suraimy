import { supabase } from "./supabase";

export const CONTACT_EMAIL = "info@suriix.com";
const CONTACT_API_ENDPOINT = "/api/contact";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type ContactLang = "ar" | "en" | "zh";

export type ContactErrorCode =
  | "VALIDATION_ERROR"
  | "RATE_LIMITED"
  | "SPAM_DETECTED"
  | "EMAIL_FAILED";

export class ContactSubmitError extends Error {
  code: ContactErrorCode;

  constructor(code: ContactErrorCode, message: string) {
    super(message);
    this.name = "ContactSubmitError";
    this.code = code;
  }
}

export interface ContactFormStrings {
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  send: string;
  sending: string;
  sendAnother: string;
  nameRequired: string;
  nameTooShort: string;
  emailRequired: string;
  emailInvalid: string;
  messageRequired: string;
  messageTooShort: string;
  sendFailed: string;
  rateLimited: string;
  spamBlocked: string;
}

const CONTACT_STRINGS: Record<ContactLang, ContactFormStrings> = {
  ar: {
    nameLabel: "الاسم الكامل",
    namePlaceholder: "الاسم الكامل",
    emailLabel: "البريد الإلكتروني",
    emailPlaceholder: "البريد الإلكتروني",
    messageLabel: "الرسالة",
    messagePlaceholder: "الرسالة",
    send: "إرسال",
    sending: "جاري الإرسال...",
    sendAnother: "إرسال رسالة أخرى",
    nameRequired: "يرجى إدخال اسمك الكامل",
    nameTooShort: "يرجى إدخال اسم لا يقل عن حرفين",
    emailRequired: "يرجى إدخال بريدك الإلكتروني",
    emailInvalid: "يرجى إدخال بريد إلكتروني صحيح",
    messageRequired: "يرجى كتابة رسالتك",
    messageTooShort: "يرجى كتابة رسالة لا تقل عن 5 أحرف",
    sendFailed: "تعذر إرسال الرسالة حالياً. يرجى المحاولة مرة أخرى أو مراسلتنا مباشرة على info@suriix.com.",
    rateLimited: "تم إرسال عدة رسائل خلال وقت قصير. يرجى الانتظار بضع دقائق ثم المحاولة مجدداً.",
    spamBlocked: "تعذر التحقق من الطلب. يرجى التأكد من صحة الحقول والمحاولة مجدداً.",
  },
  en: {
    nameLabel: "Full Name",
    namePlaceholder: "Full Name",
    emailLabel: "Email Address",
    emailPlaceholder: "Email Address",
    messageLabel: "Message",
    messagePlaceholder: "Message",
    send: "Send",
    sending: "Sending...",
    sendAnother: "Send another message",
    nameRequired: "Full name is required",
    nameTooShort: "Name must be at least 2 characters",
    emailRequired: "Email address is required",
    emailInvalid: "Please enter a valid email address",
    messageRequired: "Message content is required",
    messageTooShort: "Message must be at least 5 characters",
    sendFailed: "Could not send your message right now. Please try again or email info@suriix.com directly.",
    rateLimited: "Too many messages sent recently. Please wait a few minutes and try again.",
    spamBlocked: "Could not verify your submission. Please review your details and try again.",
  },
  zh: {
    nameLabel: "完整姓名",
    namePlaceholder: "完整姓名",
    emailLabel: "电子邮件",
    emailPlaceholder: "电子邮件",
    messageLabel: "留言",
    messagePlaceholder: "留言",
    send: "发送",
    sending: "发送中...",
    sendAnother: "发送另一条留言",
    nameRequired: "请输入您的完整姓名",
    nameTooShort: "姓名至少需要2个字符",
    emailRequired: "请输入您的电子邮件",
    emailInvalid: "请输入有效的电子邮件地址",
    messageRequired: "请输入留言内容",
    messageTooShort: "留言内容至少需要5个字符",
    sendFailed: "暂时无法发送您的留言，请重试或直接发送邮件至 info@suriix.com。",
    rateLimited: "发送过于频繁，请稍候几分钟后再试。",
    spamBlocked: "无法验证请求，请检查填写内容后重试。",
  },
};

/** Returns localized labels and validation messages for the contact forms. */
export function getContactFormStrings(lang: string): ContactFormStrings {
  return CONTACT_STRINGS[lang as ContactLang] ?? CONTACT_STRINGS.en;
}

/** Validates contact form fields and returns a map of field error messages. */
export function validateContactFields(
  fields: { name: string; email: string; message: string },
  strings: ContactFormStrings
): Record<string, string> {
  const errs: Record<string, string> = {};
  const trimmedName = fields.name.trim();
  const trimmedEmail = fields.email.trim();
  const trimmedMessage = fields.message.trim();

  if (!trimmedName) {
    errs.name = strings.nameRequired;
  } else if (trimmedName.length < 2) {
    errs.name = strings.nameTooShort;
  }

  if (!trimmedEmail) {
    errs.email = strings.emailRequired;
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errs.email = strings.emailInvalid;
  }

  if (!trimmedMessage) {
    errs.message = strings.messageRequired;
  } else if (trimmedMessage.length < 5) {
    errs.message = strings.messageTooShort;
  }

  return errs;
}

/** Maps a submission error to the clearest localized user-facing message. */
export function getLocalizedSubmitError(err: unknown, strings: ContactFormStrings): string {
  if (err instanceof ContactSubmitError) {
    if (err.code === "RATE_LIMITED") return strings.rateLimited;
    if (err.code === "SPAM_DETECTED") return strings.spamBlocked;
  }
  return strings.sendFailed;
}

/** Sends a contact form submission through the /api/contact Resend endpoint and logs it in Supabase. */
export async function submitContactMessage(payload: {
  name: string;
  email: string;
  message: string;
  website?: string;
  startedAt?: number;
}): Promise<void> {
  const name = payload.name.trim();
  const email = payload.email.trim();
  const message = payload.message.trim();
  const website = payload.website ?? "";
  const startedAt = payload.startedAt;

  const dbPromise = Promise.resolve(
    supabase.from("support_messages").insert({ name, email, message })
  )
    .then(({ error }) => {
      if (error) console.error("Failed to save message to Supabase:", error);
    })
    .catch((err) => {
      console.error("Failed to save message to Supabase:", err);
    });

  const emailPromise = fetch(CONTACT_API_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      name,
      email,
      message,
      website,
      startedAt,
    }),
  }).then(async (res) => {
    const contentType = res.headers.get("content-type") || "";
    const data = contentType.includes("application/json")
      ? ((await res.json().catch(() => null)) as { ok?: boolean; code?: string; error?: string } | null)
      : null;

    if (!res.ok || !data?.ok) {
      if (res.status === 429 || data?.code === "RATE_LIMITED") {
        throw new ContactSubmitError("RATE_LIMITED", data?.error || "Rate limit exceeded");
      }
      if (data?.code === "SPAM_DETECTED") {
        throw new ContactSubmitError("SPAM_DETECTED", data?.error || "Spam check failed");
      }
      if (res.status === 400 || data?.code === "VALIDATION_ERROR") {
        throw new ContactSubmitError("VALIDATION_ERROR", data?.error || "Validation error");
      }
      throw new ContactSubmitError("EMAIL_FAILED", data?.error || `Email request failed (${res.status})`);
    }
  });

  await Promise.all([emailPromise, dbPromise]);
}
