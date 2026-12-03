import { useLanguage } from "@/contexts/LanguageContext";
import { useLocation } from "react-router-dom";
import {
  Globe,
  MapPin,
  ShoppingCart,
  Palette,
  Shield,
  Video,
  Bot,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const SolutionsSection = () => {
  const { t } = useLanguage();
  const location = useLocation();
  const isDedicatedPage = location.pathname === "/solutions";

  const solutions = [
    { key: "sol.digital", icon: Globe },
    { key: "sol.local", icon: MapPin },
    { key: "sol.ecommerce", icon: ShoppingCart },
    { key: "sol.brand", icon: Palette },
    { key: "sol.trust", icon: Shield },
    { key: "sol.video", icon: Video },
    { key: "sol.ai", icon: Bot },
  ];

  return (
    <section id="solutions" className="section-padding relative">
      <div className="max-w-5xl mx-auto relative z-10">
        <ScrollReveal>
          {isDedicatedPage ? (
            <h1 className="text-3xl md:text-5xl font-bold text-center text-foreground mb-12">
              {t("solutions.title")}
            </h1>
          ) : (
            <h2 className="text-3xl md:text-5xl font-bold text-center text-foreground mb-12">
              {t("solutions.title")}
            </h2>
          )}
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {solutions.map((sol, i) => {
            const iconBg = ["bg-[#39218B]", "bg-[#2878D5]", "bg-[#B52BD2]"][i % 3];
            return (
            <ScrollReveal key={sol.key} delay={i * 0.05}>
              <div className="rounded-2xl border border-border bg-card p-6 text-center hover:border-[#39218B]/40 dark:hover:border-[#2878D5]/50 transition-colors h-full flex flex-col items-center justify-center">
                <div className={`w-11 h-11 mx-auto rounded-xl ${iconBg} text-white flex items-center justify-center mb-4`}>
                  <sol.icon className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <p className="font-medium text-foreground text-sm">
                  {t(sol.key)}
                </p>
              </div>
            </ScrollReveal>
          );})}
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
