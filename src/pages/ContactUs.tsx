import { useLanguage } from "@/contexts/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare, Send, CheckCircle2, Mail,
  User, Clock, MessageCircle, AlertCircle
} from "lucide-react";
import FooterSection from "@/components/FooterSection";
import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import SEO from "@/components/SEO";
import {
  getContactFormStrings,
  getLocalizedSubmitError,
  submitContactMessage,
  validateContactFields,
} from "@/lib/contact";

const WHATSAPP_NUMBER = "967780930635";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

const ContactUs = () => {
  const { t, lang } = useLanguage();

  // Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");
  const [isSending, setIsSending] = useState(false);
  const startedAtRef = useRef<number>(Date.now());

  const isRtl = lang === "ar";
  const l = lang as "ar" | "en" | "zh";

  const f = getContactFormStrings(lang);

  const validate = (): boolean => {
    const errs = validateContactFields({ name, email, message }, f);
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending || !validate()) return;

    setSubmitError("");
    setIsSending(true);

    try {
      await submitContactMessage({
        name,
        email,
        message,
        website,
        startedAt: startedAtRef.current,
      });
      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
    } catch (err) {
      console.error("Failed to send contact email:", err);
      setSubmitError(getLocalizedSubmitError(err, f));
    } finally {
      setIsSending(false);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const texts = {
    ar: {
      title: "تواصل معنا",
      subtitle: "نحن هنا للإجابة على استفساراتك وتحويل أفكارك إلى واقع رقمي مدهش",
      contactVia: "تواصل معنا عبر",
      whatsapp: "واتساب",
      whatsappSub: "تحدث معنا الآن",
      emailDirect: "البريد الإلكتروني",
      emailDirectSub: "راسلنا مباشرة",
      responseTime: "وقت الاستجابة",
      responseHours: "خلال 24 ساعة",
      followUs: "تابعنا",
      stayInTouch: "ابق على تواصل",
      privacyText: "نحن نقدر خصوصيتك، معلوماتك آمنة لدينا."
    },
    en: {
      title: "Contact Us",
      subtitle: "We are here to answer your questions and turn your ideas into a stunning digital reality",
      contactVia: "Contact us via",
      whatsapp: "WhatsApp",
      whatsappSub: "Chat with us now",
      emailDirect: "Email",
      emailDirectSub: "Email us directly",
      responseTime: "Response Time",
      responseHours: "Within 24 hours",
      followUs: "Follow Us",
      stayInTouch: "Stay in touch",
      privacyText: "We value your privacy, your information is safe with us."
    },
    zh: {
      title: "联系我们",
      subtitle: "我们在这里回答您的问题，并将您的想法转化为惊人的数字现实",
      contactVia: "联系我们",
      whatsapp: "WhatsApp",
      whatsappSub: "立即与我们联系",
      emailDirect: "电子邮件",
      emailDirectSub: "直接发邮件给我们",
      responseTime: "响应时间",
      responseHours: "24小时内",
      followUs: "关注我们",
      stayInTouch: "保持联系",
      privacyText: "我们重视您的隐私，您的信息是安全的。"
    }
  };

  const currentTexts = texts[lang as keyof typeof texts] || texts.en;

  return (
    <div className="min-h-screen bg-transparent flex flex-col">
      <SEO />
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-6 pt-28 pb-16">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="w-12 h-12 rounded-xl bg-[#39218B] text-white border border-[#2878D5]/25 flex items-center justify-center mb-5">
            <MessageSquare className="w-6 h-6" strokeWidth={1.5} />
          </div>

          <a
            href="mailto:info@suriix.com"
            dir="ltr"
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl border border-border bg-card hover:bg-secondary text-xs font-mono text-muted-foreground hover:text-foreground transition-colors mb-5"
          >
            <Mail className="w-3.5 h-3.5 text-primary" strokeWidth={1.5} />
            <span>info@suriix.com</span>
          </a>

          <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            {currentTexts.title}
          </h1>

          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            {currentTexts.subtitle}
          </p>
        </div>

        {/* Main Card */}
        <div className="rounded-2xl border border-border bg-card p-6 md:p-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
            {/* Contact Form */}
            <div className="md:col-span-7 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    className="flex flex-col h-full gap-5 text-start"
                  >
                    {/* Full Name input */}
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-foreground">
                        {f.nameLabel}
                      </label>
                      <div className="relative">
                        <User className="absolute top-1/2 -translate-y-1/2 start-3.5 w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
                          }}
                          placeholder={f.namePlaceholder}
                          dir={isRtl ? "rtl" : "ltr"}
                          className={`w-full py-3 ps-10 pe-4 rounded-xl bg-secondary/50 border transition-colors text-foreground placeholder:text-muted-foreground text-sm
                            ${
                              errors.name
                                ? "border-destructive focus:border-destructive focus:ring-2 focus:ring-destructive/20"
                                : "border-border hover:border-foreground/30 focus:border-primary focus:ring-2 focus:ring-ring/20"
                            } focus:outline-none`}
                        />
                      </div>
                      {errors.name && (
                        <p className="text-destructive text-xs px-1">{errors.name}</p>
                      )}
                    </div>

                    {/* Email input */}
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-foreground">
                        {f.emailLabel}
                      </label>
                      <div className="relative">
                        <Mail className="absolute top-1/2 -translate-y-1/2 start-3.5 w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                        <input
                          type="text"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
                          }}
                          placeholder={f.emailPlaceholder}
                          dir="ltr"
                          className={`w-full py-3 ps-10 pe-4 rounded-xl bg-secondary/50 border transition-colors text-foreground placeholder:text-muted-foreground text-sm text-start
                            ${
                              errors.email
                                ? "border-destructive focus:border-destructive focus:ring-2 focus:ring-destructive/20"
                                : "border-border hover:border-foreground/30 focus:border-primary focus:ring-2 focus:ring-ring/20"
                            } focus:outline-none`}
                        />
                      </div>
                      {errors.email && (
                        <p className="text-destructive text-xs px-1">{errors.email}</p>
                      )}
                    </div>

                    {/* Message textarea */}
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-foreground">
                        {f.messageLabel}
                      </label>
                      <div className="relative">
                        <MessageSquare className="absolute top-3.5 start-3.5 w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                        <textarea
                          rows={5}
                          value={message}
                          onChange={(e) => {
                            setMessage(e.target.value);
                            if (errors.message) setErrors((prev) => ({ ...prev, message: "" }));
                          }}
                          placeholder={f.messagePlaceholder}
                          dir={isRtl ? "rtl" : "ltr"}
                          className={`w-full py-3 ps-10 pe-4 rounded-xl bg-secondary/50 border transition-colors text-foreground placeholder:text-muted-foreground text-sm resize-none
                            ${
                              errors.message
                                ? "border-destructive focus:border-destructive focus:ring-2 focus:ring-destructive/20"
                                : "border-border hover:border-foreground/30 focus:border-primary focus:ring-2 focus:ring-ring/20"
                            } focus:outline-none`}
                        />
                      </div>
                      {errors.message && (
                        <p className="text-destructive text-xs px-1">{errors.message}</p>
                      )}
                    </div>

                    {/* Honeypot anti-spam field */}
                    <div aria-hidden="true" className="sr-only">
                      <label htmlFor="contact-website">Website</label>
                      <input
                        id="contact-website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                      />
                    </div>

                    {/* Submit Button */}
                    <div className="pt-1 space-y-3">
                      {submitError && (
                        <div
                          role="alert"
                          className="flex items-start gap-2.5 p-3 rounded-xl border border-destructive/40 bg-destructive/10 text-destructive text-xs leading-relaxed"
                        >
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.5} />
                          <span>{submitError}</span>
                        </div>
                      )}
                      <button
                        type="submit"
                        disabled={isSending}
                        className="w-full h-11 flex items-center justify-center gap-2 rounded-xl font-medium text-sm bg-[#39218B] hover:bg-[#492BA8] text-white border border-[#2878D5]/25 transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                      >
                        {isSending ? (
                          <span>{f.sending}</span>
                        ) : (
                          <>
                            <Send className="w-4 h-4 rtl:-scale-x-100" strokeWidth={1.5} />
                            <span>{f.send}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    role="status"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="rounded-2xl p-8 border border-border bg-secondary/40 text-center flex flex-col items-center justify-center h-full w-full"
                  >
                    <div className="w-14 h-14 rounded-xl bg-[#39218B] text-white border border-[#2878D5]/25 flex items-center justify-center mb-5">
                      <CheckCircle2 className="w-7 h-7" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {t("contact.success.title")}
                    </h3>
                    <p className="text-muted-foreground text-sm max-w-sm mx-auto mb-6">
                      {t("contact.success.message")}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setSubmitError("");
                        startedAtRef.current = Date.now();
                      }}
                      className="h-10 px-5 rounded-xl border border-border bg-card hover:bg-secondary text-foreground text-xs font-medium transition-colors cursor-pointer"
                    >
                      {f.sendAnother}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right Column: Contact Channels & Info Sidebar */}
            <div className="md:col-span-5 flex flex-col gap-5 md:border-s border-border md:ps-8">
              <h2 className="text-base font-semibold text-foreground text-start">
                {currentTexts.contactVia}
              </h2>

              <div className="flex flex-col gap-3">
                {/* Channel 1: WhatsApp */}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl border border-border bg-secondary/40 hover:border-[#39218B]/50 dark:hover:border-[#2878D5]/50 transition-colors cursor-pointer"
                >
                  <div className="text-start">
                    <p className="text-foreground font-semibold text-sm">
                      {currentTexts.whatsapp}
                    </p>
                    <p className="text-muted-foreground text-xs mt-0.5">
                      {currentTexts.whatsappSub}
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#39218B] text-white border border-[#2878D5]/25 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                </a>

                {/* Channel 2: Email Direct */}
                <a
                  href="mailto:info@suriix.com"
                  className="flex items-center justify-between p-4 rounded-xl border border-border bg-secondary/40 hover:border-[#39218B]/50 dark:hover:border-[#2878D5]/50 transition-colors cursor-pointer"
                >
                  <div className="text-start">
                    <p className="text-foreground font-semibold text-sm">
                      {currentTexts.emailDirect}
                    </p>
                    <p className="text-muted-foreground text-xs mt-0.5">
                      {currentTexts.emailDirectSub}
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-card border border-border text-primary flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                </a>
              </div>

              {/* Meta rows */}
              <div className="flex flex-col gap-4 mt-2">
                <div className="border-t border-border pt-4 flex items-center justify-between text-xs sm:text-sm">
                  <div className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                    <span className="text-muted-foreground">
                      {currentTexts.emailDirect}
                    </span>
                  </div>
                  <span className="font-mono font-medium text-foreground" dir="ltr">
                    info@suriix.com
                  </span>
                </div>

                <div className="border-t border-border pt-4 flex items-center justify-between text-xs sm:text-sm">
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                    <span className="text-muted-foreground">
                      {currentTexts.responseTime}
                    </span>
                  </div>
                  <span className="font-medium text-foreground">
                    {currentTexts.responseHours}
                  </span>
                </div>

                <div className="border-t border-border pt-4 flex items-center justify-between text-xs sm:text-sm">
                  <div className="flex items-center gap-2.5">
                    <Send className="w-4 h-4 text-muted-foreground rtl:-scale-x-100" strokeWidth={1.5} />
                    <span className="text-muted-foreground">
                      {currentTexts.followUs}
                    </span>
                  </div>
                  <span className="font-medium text-foreground">
                    {currentTexts.stayInTouch}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <FooterSection />
    </div>
  );
};

export default ContactUs;
