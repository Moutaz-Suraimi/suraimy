import { supabase } from "./supabase";

export const CONTACT_EMAIL = "info@suriix.com";
const DEFAULT_FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export type ContactLang = "ar" | "en" | "zh";

export interface ContactFormStrings {
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  send: string;
  sending: string;
  nameRequired: string;
  emailRequired: string;
  emailInvalid: string;
  messageRequired: string;
  sendFailed: string;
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
    nameRequired: "يرجى إدخال اسمك الكامل",
    emailRequired: "يرجى إدخال بريدك الإلكتروني",
    emailInvalid: "يرجى إدخال بريد إلكتروني صحيح",
    messageRequired: "يرجى كتابة رسالتك",
    sendFailed: "تعذر إرسال الرسالة حالياً. يرجى المحاولة مرة أخرى أو مراسلتنا مباشرة على info@suriix.com.",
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
    nameRequired: "Full name is required",
    emailRequired: "Email address is required",
    emailInvalid: "Please enter a valid email address",
    messageRequired: "Message content is required",
    sendFailed: "Could not send your message right now. Please try again or email info@suriix.com directly.",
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
    nameRequired: "请输入您的完整姓名",
    emailRequired: "请输入您的电子邮件",
    emailInvalid: "请输入有效的电子邮件地址",
    messageRequired: "请输入留言内容",
    sendFailed: "暂时无法发送您的留言，请重试或直接发送邮件至 info@suriix.com。",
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
  if (!fields.name.trim()) errs.name = strings.nameRequired;

  if (!fields.email.trim()) {
    errs.email = strings.emailRequired;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    errs.email = strings.emailInvalid;
  }

  if (!fields.message.trim()) errs.message = strings.messageRequired;

  return errs;
}

async function sendViaServerApi(payload: {
  name: string;
  email: string;
  message: string;
}): Promise<boolean> {
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    const contentType = res.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      return false;
    }

    const data = await res.json().catch(() => null);
    if (res.ok && data?.ok) {
      return true;
    }

    if (res.status === 404 || (res.status === 503 && data?.fallbackAllowed)) {
      return false;
    }

    throw new Error(data?.error || `Server email request failed with status ${res.status}`);
  } catch (err) {
    if (err instanceof TypeError) {
      return false;
    }
    throw err;
  }
}

async function sendViaWeb3FormsClient(
  payload: { name: string; email: string; message: string },
  accessKey: string
): Promise<void> {
  const res = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: accessKey,
      from_name: "Suriix Contact Form",
      subject: `New Contact Message from ${payload.name} | Suriix`,
      name: payload.name,
      email: payload.email,
      replyto: payload.email,
      message: payload.message,
    }),
  });

  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.success) {
    throw new Error(data?.message || `Web3Forms request failed with status ${res.status}`);
  }
}

async function sendViaFormSubmit(payload: {
  name: string;
  email: string;
  message: string;
}): Promise<void> {
  const endpoint = import.meta.env.VITE_FORMSUBMIT_ENDPOINT || DEFAULT_FORMSUBMIT_ENDPOINT;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      name: payload.name,
      email: payload.email,
      message: payload.message,
      _subject: `New Contact Message from ${payload.name} | Suriix`,
      _replyto: payload.email,
      _template: "table",
      _captcha: "false",
      _honey: "",
    }),
  });

  const data = await res.json().catch(() => null);
  if (!res.ok || data?.success === false || data?.success === "false") {
    throw new Error(data?.message || `Email request failed with status ${res.status}`);
  }
}

/** Sends a contact form submission via Vercel /api/contact (Resend/Web3Forms) with fallback, and logs to Supabase. */
export async function submitContactMessage(payload: {
  name: string;
  email: string;
  message: string;
}): Promise<void> {
  const name = payload.name.trim();
  const email = payload.email.trim();
  const message = payload.message.trim();

  const dbPromise = Promise.resolve(
    supabase.from("support_messages").insert({ name, email, message })
  )
    .then(({ error }) => {
      if (error) console.error("Failed to save message to Supabase:", error);
    })
    .catch((err) => {
      console.error("Failed to save message to Supabase:", err);
    });

  const emailPromise = (async () => {
    const sentByServer = await sendViaServerApi({ name, email, message });
    if (sentByServer) return;

    const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (web3FormsKey) {
      await sendViaWeb3FormsClient({ name, email, message }, web3FormsKey);
      return;
    }

    await sendViaFormSubmit({ name, email, message });
  })();

  await Promise.all([emailPromise, dbPromise]);
}
