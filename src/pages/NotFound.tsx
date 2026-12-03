import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import SEO from "@/components/SEO";

const NotFound = () => {
  const location = useLocation();
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const isZh = lang === "zh";

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-transparent flex flex-col justify-between">
      <SEO
        noIndex={true}
        title="404 - Page Not Found | Suriix"
        description="The page you are looking for does not exist."
      />
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-6 pt-32 pb-20">
        <div className="max-w-md w-full rounded-2xl border border-border bg-card p-8 sm:p-10 text-center">
          <span className="inline-block font-mono text-4xl font-bold suriix-accent-text mb-3 tabular-nums">
            404
          </span>
          <h1 className="text-xl sm:text-2xl font-bold text-foreground mb-3">
            {isAr ? "الصفحة غير موجودة" : isZh ? "页面未找到" : "Page Not Found"}
          </h1>
          <p className="text-sm text-muted-foreground mb-7 leading-relaxed">
            {isAr
              ? "الرابط الذي تحاول الوصول إليه غير متوفر أو تم نقله."
              : isZh
              ? "您访问的页面不存在或已被移动。"
              : "The page you are looking for does not exist or has been moved."}
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl font-medium text-sm suriix-btn"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" strokeWidth={1.5} />
            <span>{isAr ? "العودة للرئيسية" : isZh ? "返回首页" : "Return to Home"}</span>
          </Link>
        </div>
      </main>

      <FooterSection />
    </div>
  );
};

export default NotFound;
