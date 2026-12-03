import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { useState, useEffect, useCallback, memo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Code2,
  Globe,
  ShoppingBag,
  Cpu,
  ArrowUpRight,
  Play,
  Search,
  Layers,
  ShieldCheck,
  Terminal,
  CheckCircle2,
} from "lucide-react";
import Navbar from "./Navbar";

const WHATSAPP = "https://wa.me/967780930635";

interface HeroSectionProps {
  isIntroActive?: boolean;
}

const HeroSection = memo(({ isIntroActive = false }: HeroSectionProps) => {
  const { t, lang } = useLanguage();
  const navigate = useNavigate();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    setIsDesktop(media.matches);
    const listener = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    const rx = -(y / (box.height / 2)) * 5;
    const ry = (x / (box.width / 2)) * 5;
    card.style.setProperty("--rotate-x", `${rx}deg`);
    card.style.setProperty("--rotate-y", `${ry}deg`);
    card.style.setProperty("--tilt-transition", "none");
  }, []);

  const handleMouseLeave = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.setProperty("--rotate-x", "0deg");
    card.style.setProperty("--rotate-y", "0deg");
    card.style.removeProperty("--tilt-transition");
  }, []);

  const capabilities = [
    {
      icon: Code2,
      title: t("hero.cap.software"),
      sub: t("hero.cap.software_sub"),
    },
    {
      icon: Globe,
      title: t("hero.cap.web"),
      sub: t("hero.cap.web_sub"),
    },
    {
      icon: ShoppingBag,
      title: t("hero.cap.ecommerce"),
      sub: t("hero.cap.ecommerce_sub"),
    },
    {
      icon: Cpu,
      title: t("hero.cap.ai"),
      sub: t("hero.cap.ai_sub"),
    },
  ];

  const pipelineStages = [
    {
      code: "01",
      label:
        lang === "ar"
          ? "تحليل المتطلبات وهندسة النظام"
          : lang === "zh"
          ? "需求分析与系统架构设计"
          : "Requirements & System Architecture",
      status: lang === "ar" ? "تخطيط" : lang === "zh" ? "规划" : "Spec",
    },
    {
      code: "02",
      label:
        lang === "ar"
          ? "تصميم واجهات وتجربة مستخدم مخصصة"
          : lang === "zh"
          ? "定制 UI/UX 界面与交互体验"
          : "Bespoke UI/UX & Component Design",
      status: lang === "ar" ? "تصميم" : lang === "zh" ? "设计" : "UI/UX",
    },
    {
      code: "03",
      label:
        lang === "ar"
          ? "تطوير، تكامل API، واختبارات الجودة"
          : lang === "zh"
          ? "全栈开发、API 集成与质量测试"
          : "Full-Stack Build, API & QA Testing",
      status: lang === "ar" ? "بناء" : lang === "zh" ? "开发" : "Build",
    },
    {
      code: "04",
      label:
        lang === "ar"
          ? "النشر السحابي، SEO، والدعم الفني"
          : lang === "zh"
          ? "云端上线、SEO 优化与技术支持"
          : "Cloud Deployment, SEO & Support",
      status: lang === "ar" ? "إطلاق" : lang === "zh" ? "部署" : "Ship",
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-transparent text-foreground pb-14 pt-24 lg:pt-28"
    >
      <Navbar />

      {/* ── Main Hero Content ─────────────────────────────────────────────────── */}
      <div className="container mx-auto px-5 sm:px-6 md:px-12 grid grid-cols-12 gap-8 lg:gap-12 relative z-10 w-full flex-grow items-center">
        {/* Text & Capabilities Column */}
        <div className="col-span-12 lg:col-span-6 flex flex-col justify-center text-start">
          {/* Quiet Architectural Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isIntroActive ? { opacity: 0, y: 16 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="self-start inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-border bg-card text-foreground mb-6"
          >
            <span className="w-2 h-2 rounded-full suriix-accent-bar" />
            <span className="text-xs font-medium text-muted-foreground">
              {t("hero.badge")}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={isIntroActive ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="font-display font-bold text-3xl sm:text-5xl xl:text-[3.5rem] leading-[1.18] mb-5 text-foreground"
          >
            {t("hero.title1")}{" "}
            <span className="suriix-accent-text">
              {t("hero.title2")}
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isIntroActive ? { opacity: 0, y: 16 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl"
          >
            {t("hero.desc")}
          </motion.p>

          {/* Standardized Primary + Secondary Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isIntroActive ? { opacity: 0, y: 16 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="flex flex-wrap items-center gap-3 mb-10"
          >
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 h-12 px-6 rounded-xl font-medium text-sm sm:text-base suriix-btn cursor-pointer"
            >
              <span>{t("hero.btn.start")}</span>
              <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" strokeWidth={1.5} />
            </a>

            <button
              type="button"
              onClick={() => {
                navigate("/portfolio");
                window.scrollTo(0, 0);
              }}
              className="inline-flex items-center justify-center gap-2.5 h-12 px-6 rounded-xl font-medium text-sm sm:text-base bg-card hover:bg-secondary border border-border text-foreground transition-colors cursor-pointer"
            >
              <Play className="w-4 h-4 text-[#2878D5]" strokeWidth={1.5} />
              <span>{t("hero.btn.portfolio")}</span>
            </button>
          </motion.div>

          {/* Genuine Suriix Engineering Capabilities Grid (Replaces Unverified Stats) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isIntroActive ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="w-full max-w-2xl rounded-2xl border border-border bg-card p-4 sm:p-5 grid grid-cols-2 sm:grid-cols-4 gap-4"
          >
            {capabilities.map((cap, idx) => {
              const Icon = cap.icon;
              const iconBg = ["bg-[#39218B]", "bg-[#2878D5]", "bg-[#B52BD2]", "bg-[#39218B]"][idx % 4];
              return (
                <div
                  key={idx}
                  className="flex flex-col items-start text-start gap-2"
                >
                  <div className={`w-9 h-9 rounded-xl ${iconBg} text-white flex items-center justify-center shrink-0`}>
                    <Icon className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-xs sm:text-sm text-foreground leading-snug">
                      {cap.title}
                    </p>
                    <p className="text-[11px] text-muted-foreground mt-0.5 leading-snug">
                      {cap.sub}
                    </p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Engineering Systems Architecture Console (Desktop) */}
        {isDesktop && (
          <div className="col-span-12 lg:col-span-6 flex items-center justify-center relative w-full">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isIntroActive ? { opacity: 0, y: 16 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              className="w-full max-w-[600px] relative"
              style={{ perspective: 1200 }}
            >
              <div
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="w-full relative rounded-2xl"
                style={{
                  transform:
                    "rotateY(calc(-6deg + var(--rotate-y, 0deg))) rotateX(calc(4deg + var(--rotate-x, 0deg)))",
                  transformStyle: "preserve-3d",
                  transition:
                    "var(--tilt-transition, transform 0.35s cubic-bezier(0.22, 1, 0.36, 1))",
                }}
              >
                {/* Main Systems Panel */}
                <div className="w-full rounded-2xl border border-border bg-card p-5 shadow-lg dark:shadow-none flex flex-row gap-4">
                  {/* Console Sidebar */}
                  <div className="w-[164px] shrink-0 border-e border-border pe-3 flex flex-col justify-between">
                    <div className="flex flex-col gap-5">
                      <div className="flex items-center gap-2 pt-0.5">
                        <img
                          src="/favicon-192x192.png"
                          alt="Suriix logo"
                          width={24}
                          height={24}
                          className="w-6 h-6 object-cover rounded-full border border-border bg-white dark:bg-[#111114]"
                        />
                        <span className="font-display font-bold text-xs text-foreground">
                          Suriix
                        </span>
                      </div>

                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2 px-2.5 py-2 rounded-lg suriix-btn text-[11px] font-medium">
                          <Terminal className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                          <span className="truncate">{t("hero.dashboard.sidebar.home")}</span>
                        </div>
                        {[
                          t("hero.dashboard.sidebar.projects"),
                          t("hero.dashboard.sidebar.clients"),
                          t("hero.dashboard.sidebar.analytics"),
                          t("hero.dashboard.sidebar.reports"),
                          t("hero.dashboard.sidebar.settings"),
                        ].map((item, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-muted-foreground text-[11px] font-medium"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-border shrink-0" />
                            <span className="truncate">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-border flex items-center gap-1.5 text-[10px] font-mono text-muted-foreground">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#2878D5] shrink-0" strokeWidth={1.5} />
                      <span className="truncate">{t("hero.dashboard.badge")}</span>
                    </div>
                  </div>

                  {/* Console Main Content */}
                  <div className="flex-1 min-w-0 flex flex-col gap-4">
                    {/* Console Top Bar */}
                    <div className="flex items-center justify-between pb-2.5 border-b border-border gap-2">
                      <span className="text-xs font-semibold text-foreground truncate">
                        {t("hero.dashboard.overview")}
                      </span>
                      <div className="relative w-36 shrink-0">
                        <Search
                          className="w-3.5 h-3.5 absolute start-2.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                          strokeWidth={1.5}
                        />
                        <input
                          type="text"
                          readOnly
                          tabIndex={-1}
                          aria-hidden="true"
                          value={t("hero.dashboard.search")}
                          className="w-full bg-secondary/70 border border-border rounded-lg py-1 ps-7 pe-2 text-[10px] text-muted-foreground cursor-default focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* 4 Architecture Spec Tiles (Factual Capabilities, Zero Fake Stats) */}
                    <div className="grid grid-cols-2 gap-2.5">
                      {[
                        {
                          label: t("hero.dashboard.cap1.label"),
                          val: t("hero.dashboard.cap1.val"),
                        },
                        {
                          label: t("hero.dashboard.cap2.label"),
                          val: t("hero.dashboard.cap2.val"),
                        },
                        {
                          label: t("hero.dashboard.cap3.label"),
                          val: t("hero.dashboard.cap3.val"),
                        },
                        {
                          label: t("hero.dashboard.cap4.label"),
                          val: t("hero.dashboard.cap4.val"),
                        },
                      ].map((spec, idx) => (
                        <div
                          key={idx}
                          className="bg-secondary/50 border border-border rounded-xl p-2.5"
                        >
                          <span className="text-[10px] font-medium text-muted-foreground block truncate">
                            {spec.label}
                          </span>
                          <span className="text-xs font-mono font-semibold text-foreground block mt-1 truncate">
                            {spec.val}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Engineering Delivery Pipeline */}
                    <div className="bg-secondary/40 border border-border rounded-xl p-3 flex flex-col gap-2">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] font-semibold text-foreground flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5 text-[#2878D5]" strokeWidth={1.5} />
                          {t("hero.dashboard.deliverables")}
                        </span>
                        <span className="text-[10px] font-mono text-[#39218B] dark:text-[#B52BD2]">
                          {t("hero.dashboard.scope")}
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        {pipelineStages.map((stage) => (
                          <div
                            key={stage.code}
                            className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-card border border-border text-[11px]"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="font-mono text-[10px] text-primary shrink-0">
                                {stage.code}
                              </span>
                              <span className="text-foreground truncate">
                                {stage.label}
                              </span>
                            </div>
                            <span className="inline-flex items-center gap-1 text-[10px] font-mono text-muted-foreground shrink-0">
                              <CheckCircle2 className="w-3 h-3 text-primary" strokeWidth={1.5} />
                              {stage.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>

      {/* ── Scroll Down Indicator ─────────────────────────────────────────────── */}
      <div className="w-full flex flex-col items-center justify-center z-10 shrink-0 select-none mt-8">
        <button
          type="button"
          onClick={() => {
            document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
          }}
          aria-label={t("hero.scroll_down")}
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl px-3 py-1"
        >
          <span className="text-xs font-medium">{t("hero.scroll_down")}</span>
          <div className="w-5 h-8 rounded-full border border-border flex justify-center p-1">
            <span className="w-1 h-2 rounded-full suriix-accent-bar" />
          </div>
        </button>
      </div>
    </section>
  );
});

HeroSection.displayName = "HeroSection";

export default HeroSection;
