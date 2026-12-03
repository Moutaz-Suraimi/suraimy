import { useLanguage } from "@/contexts/LanguageContext";
import { Eye, Target, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ScrollReveal from "./ScrollReveal";

const WHATSAPP = "https://wa.me/967780930635";

const AboutSection = () => {
  const { t, lang } = useLanguage();
  const navigate = useNavigate();

  const cards = [
    { icon: Eye, title: t("about.vision.title"), desc: t("about.vision.desc") },
    { icon: Target, title: t("about.mission.title"), desc: t("about.mission.desc") },
    { icon: Heart, title: t("about.values.title"), desc: t("about.values.desc") },
  ];

  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <h2 className="text-3xl md:text-5xl font-bold text-center text-foreground mb-12">
            {t("about.title")}
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((card, i) => {
            const iconBg = ["bg-[#39218B]", "bg-[#2878D5]", "bg-[#B52BD2]"][i % 3];
            return (
            <ScrollReveal key={i} delay={i * 0.08}>
              <div className="rounded-2xl border border-border bg-card p-6 md:p-8 h-full hover:border-[#39218B]/40 dark:hover:border-[#2878D5]/50 transition-colors">
                <div className={`w-11 h-11 rounded-xl ${iconBg} text-white flex items-center justify-center mb-5`}>
                  <card.icon className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2.5">
                  {card.title}
                </h3>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  {card.desc}
                </p>
              </div>
            </ScrollReveal>
          );})}
        </div>

        <ScrollReveal delay={0.15}>
          <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-11 px-6 rounded-xl bg-[#39218B] hover:bg-[#492BA8] text-white border border-[#2878D5]/25 font-medium text-sm transition-colors"
            >
              {t("about.cta")}
            </a>
            <button
              type="button"
              onClick={() => {
                navigate("/about");
                window.scrollTo(0, 0);
              }}
              className="inline-flex items-center justify-center h-11 px-6 rounded-xl bg-card hover:bg-secondary border border-border text-foreground font-medium text-sm transition-colors"
            >
              {lang === "ar"
                ? "قراءة المزيد عن قصتنا"
                : lang === "zh"
                ? "阅读更多关于我们的故事"
                : "Read more about our story"}
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default AboutSection;
