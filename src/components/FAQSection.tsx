import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import { useLocation, Link } from "react-router-dom";

const FAQSection = ({ isHome = false }: { isHome?: boolean }) => {
  const { t, lang } = useLanguage();
  const location = useLocation();
  const [open, setOpen] = useState<number | null>(null);
  const isDedicatedPage = location.pathname === "/faq" || !isHome;

  const faqs = [
    { q: t("faq.q1"), a: t("faq.a1") },
    { q: t("faq.q2"), a: t("faq.a2") },
    { q: t("faq.q3"), a: t("faq.a3") },
    { q: t("faq.q4"), a: t("faq.a4") },
    { q: t("faq.q5"), a: t("faq.a5") },
    { q: t("faq.q6"), a: t("faq.a6") },
    { q: t("faq.q7"), a: t("faq.a7") },
    { q: t("faq.q8"), a: t("faq.a8") },
  ];

  const displayFaqs = isHome ? faqs.slice(0, 2) : faqs;

  return (
    <section id="faq" className="section-padding">
      <div className="max-w-3xl mx-auto">
        {isDedicatedPage ? (
          <h1 className="text-3xl md:text-5xl font-bold text-center text-foreground mb-12">
            {t("faq.title")}
          </h1>
        ) : (
          <h2 className="text-3xl md:text-5xl font-bold text-center text-foreground mb-12">
            {t("faq.title")}
          </h2>
        )}

        <div className="space-y-3">
          {displayFaqs.map((faq, i) => (
            <div
              key={i}
              className="rounded-2xl border border-border bg-card overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-5 text-start cursor-pointer hover:bg-secondary/40 transition-colors"
              >
                <span className="font-medium text-foreground">{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-primary shrink-0 transition-transform duration-200 ${
                    open === i ? "rotate-180" : ""
                  }`}
                  strokeWidth={1.5}
                />
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-sm sm:text-base text-muted-foreground leading-relaxed border-t border-border/60 pt-3">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {isHome && (
          <div className="flex justify-center mt-10">
            <Link
              to="/faq"
              className="inline-flex items-center gap-2.5 h-11 px-6 rounded-xl font-medium text-sm text-white bg-[#39218B] hover:bg-[#492BA8] border border-[#2878D5]/25 transition-colors cursor-pointer"
            >
              <span>
                {lang === "ar"
                  ? "عرض جميع الأسئلة الشائعة"
                  : lang === "zh"
                  ? "查看所有常见问题"
                  : "View All Frequently Asked Questions"}
              </span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" strokeWidth={1.5} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default FAQSection;
