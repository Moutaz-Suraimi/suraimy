import React from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";
import { ShoppingBag, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import SEO from "@/components/SEO";

const SuriixStore = () => {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const isZh = lang === "zh";

  return (
    <div className="min-h-screen bg-transparent flex flex-col justify-between">
      <SEO />
      <Navbar />

      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 pt-32 pb-20">
        <div className="max-w-2xl mx-auto rounded-2xl border border-border bg-card p-8 sm:p-12">
          <div className="w-12 h-12 rounded-xl bg-[#39218B] text-white border border-[#2878D5]/25 flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-6 h-6" strokeWidth={1.5} />
          </div>

          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            {isAr ? "متجر سوريكس" : isZh ? "Suriix 商店" : "Suriix Store"}
          </h1>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-border bg-secondary text-xs font-medium text-primary mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#39218B] dark:bg-[#B52BD2]" />
            <span>{isAr ? "قريباً" : isZh ? "即将上线" : "Coming Soon"}</span>
          </div>

          <p className="text-base md:text-lg text-muted-foreground mb-8 leading-relaxed">
            {isAr
              ? "يتم حالياً تجهيز متجر سوريكس لتقديم المواقع الجاهزة والحلول البرمجية المباشرة. يمكنك تصفح المواقع الجاهزة والاشتراكات الرقمية المتوفرة حالياً."
              : isZh
              ? "Suriix 商店即将上线，届时将提供成品网站和软件模板。您现在可以浏览我们已上线的成品网站和数字订阅服务。"
              : "Suriix Store is currently in preparation for direct software templates and digital products. In the meantime, explore our available ready websites and digital subscriptions."}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/ready-websites"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-xl font-medium text-sm text-white bg-[#39218B] hover:bg-[#492BA8] border border-[#2878D5]/25 transition-colors"
            >
              <span>{isAr ? "المواقع الجاهزة" : isZh ? "浏览成品网站" : "Ready Websites"}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" strokeWidth={1.5} />
            </Link>
            <Link
              to="/subscriptions"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-xl font-medium text-sm bg-secondary hover:bg-secondary/80 text-foreground border border-border transition-colors"
            >
              <span>{isAr ? "الاشتراكات الرقمية" : isZh ? "数字订阅" : "Subscriptions"}</span>
            </Link>
          </div>
        </div>
      </main>

      <FooterSection />
    </div>
  );
};

export default SuriixStore;
