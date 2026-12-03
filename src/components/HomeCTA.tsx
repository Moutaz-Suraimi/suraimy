import React, { memo } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { MessageCircle, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const WHATSAPP_URL = "https://wa.me/967780930635";

const HomeCTA = memo(() => {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const isZh = lang === "zh";

  return (
    <section className="py-16 md:py-24 px-6 relative overflow-hidden bg-transparent">
      <div className="max-w-4xl mx-auto text-center rounded-2xl border border-border bg-card p-8 md:p-12">
        <h2 className="text-2xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
          {isAr
            ? "هل أنت جاهز لتغيير واقعك الرقمي؟"
            : isZh
            ? "准备好升级您的数字化业务了吗？"
            : "Ready to Transform Your Digital Reality?"}
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-8 text-sm md:text-base leading-relaxed">
          {isAr
            ? "تواصل مع خبراء Suriix الآن للحصول على استشارة برمجية مجانية متكاملة وبدء رحلتك الرقمية معنا لبناء منصة استثنائية."
            : isZh
            ? "立即联系 Suriix 工程团队获取免费技术咨询，开启您的数字化增长之旅。"
            : "Connect with Suriix experts today for a free technical consultation and start your digital growth journey with us."}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-xl font-medium text-sm text-white bg-[#39218B] hover:bg-[#492BA8] border border-[#2878D5]/25 cursor-pointer transition-colors"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
            <span>
              {isAr ? "تواصل عبر واتساب" : isZh ? "通过 WhatsApp 联系" : "Chat on WhatsApp"}
            </span>
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-xl font-medium text-sm border border-border bg-secondary hover:bg-secondary/80 text-foreground transition-colors"
          >
            <Phone className="w-4 h-4" strokeWidth={1.5} />
            <span>
              {isAr ? "صفحة الاتصال بنا" : isZh ? "联系我们页面" : "Contact Us Page"}
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
});

HomeCTA.displayName = "HomeCTA";

export default HomeCTA;
