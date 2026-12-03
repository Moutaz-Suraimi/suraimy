import React, { useState, useEffect, useCallback, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { Globe, ChevronDown, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const WHATSAPP = "https://wa.me/967780930635";

interface NavItem {
  key: string;
  href: string;
  labelAr: string;
  labelEn: string;
  labelZh: string;
}

const NAV_ITEMS: NavItem[] = [
  { key: "nav.home", href: "/", labelAr: "الرئيسية", labelEn: "Home", labelZh: "首页" },
  { key: "nav.solutions", href: "/solutions", labelAr: "الحلول", labelEn: "Solutions", labelZh: "解决方案" },
  { key: "nav.portfolio", href: "/portfolio", labelAr: "أعمالنا", labelEn: "Portfolio", labelZh: "案例" },
  { key: "nav.ready", href: "/ready-websites", labelAr: "مواقع جاهزة", labelEn: "Ready Sites", labelZh: "成品网站" },
  { key: "nav.packages", href: "/packages", labelAr: "الباقات", labelEn: "Packages", labelZh: "套餐" },
  { key: "nav.subscriptions", href: "/subscriptions", labelAr: "الاشتراكات", labelEn: "Subscriptions", labelZh: "订阅" },
  { key: "nav.about", href: "/about", labelAr: "من نحن", labelEn: "About", labelZh: "关于" },
  { key: "nav.contact", href: "/contact", labelAr: "تواصل معنا", labelEn: "Contact", labelZh: "联系" },
];

const Navbar = memo(() => {
  const { lang, setLang, langLabels, langOrder } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = useCallback(
    (href: string) => {
      setMobileMenuOpen(false);
      setLangMenuOpen(false);
      if (href.startsWith("/")) {
        if (location.pathname === href) {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          navigate(href);
          window.scrollTo(0, 0);
        }
      } else {
        const el = document.querySelector(href);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }
    },
    [navigate, location.pathname]
  );

  const getItemLabel = (item: NavItem) => {
    if (lang === "ar") return item.labelAr;
    if (lang === "zh") return item.labelZh;
    return item.labelEn;
  };

  const isLinkActive = (href: string) => {
    if (href === "/") return location.pathname === "/";
    if (href === "/ready-websites") {
      return (
        location.pathname.startsWith("/ready-websites") ||
        location.pathname.startsWith("/ready-website/")
      );
    }
    return location.pathname.startsWith(href);
  };

  return (
    <>
      {/* ── Unified Floating Top Navbar ───────────────────────────────────────── */}
      <div className="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none">
        <nav
          aria-label="Primary Navigation"
          className={`pointer-events-auto max-w-7xl mx-auto pill-navbar-container rounded-2xl ${
            isScrolled ? "scrolled" : ""
          }`}
          style={{ borderRadius: "1rem" }}
        >
          {/* Logo & Brand Name (preserved cleanly without glow/gradient slop) */}
          <button
            type="button"
            className="flex items-center gap-2.5 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl"
            onClick={() => handleNavClick("/")}
          >
            <img
              src="/favicon-192x192.png"
              alt="Suriix Logo"
              width={34}
              height={34}
              className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-full object-cover border border-border bg-white dark:bg-[#111114]"
            />
            <span className="font-display font-bold text-lg sm:text-xl text-foreground">
              Suriix
            </span>
          </button>

          {/* Center Navigation Links (Desktop) */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2 shrink min-w-0">
            {NAV_ITEMS.map((item) => {
              const active = isLinkActive(item.href);
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleNavClick(item.href)}
                  className={`pill-nav-btn relative h-9 px-2.5 xl:px-3 rounded-xl text-xs xl:text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
                    active
                      ? "text-foreground font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {getItemLabel(item)}
                  {active && (
                    <motion.div
                      layoutId="activePillNavUnderline"
                      className="absolute bottom-1 inset-x-2.5 h-[2px] suriix-accent-bar rounded-full"
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Action Controls (Desktop) */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center h-9 px-4 rounded-xl font-medium text-xs xl:text-sm suriix-btn cursor-pointer whitespace-nowrap"
            >
              <span className="hidden xl:inline">
                {lang === "ar"
                  ? "ابدأ مشروعك"
                  : lang === "zh"
                  ? "启动项目"
                  : "Start Project"}
              </span>
              <span className="xl:hidden">
                {lang === "ar" ? "ابدأ الآن" : lang === "zh" ? "启动" : "Start"}
              </span>
            </a>

            {/* Language Selector Dropdown */}
            <div className="relative shrink-0">
              <button
                type="button"
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                aria-haspopup="listbox"
                aria-expanded={langMenuOpen}
                aria-label="Select language"
                className="h-9 px-2.5 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer bg-secondary/70 hover:bg-secondary text-foreground border border-border"
              >
                <Globe className="w-4 h-4 text-primary" strokeWidth={1.5} />
                <span className="font-mono uppercase">{lang}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-muted-foreground transition-transform duration-150 ${
                    langMenuOpen ? "rotate-180" : ""
                  }`}
                  strokeWidth={1.5}
                />
              </button>

              <AnimatePresence>
                {langMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-11 end-0 rounded-xl overflow-hidden min-w-[136px] shadow-lg z-50 p-1 bg-card border border-border text-foreground"
                  >
                    {langOrder.map((l) => (
                      <button
                        key={l}
                        type="button"
                        onClick={() => {
                          setLang(l);
                          setLangMenuOpen(false);
                        }}
                        className={`w-full px-3 py-2 rounded-lg text-xs text-start font-medium transition-colors cursor-pointer ${
                          lang === l
                            ? "suriix-btn"
                            : "text-foreground hover:bg-secondary"
                        }`}
                      >
                        {langLabels[l]}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <ThemeToggle />
          </div>

          {/* Mobile Menu Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="h-9 w-9 rounded-xl flex items-center justify-center transition-colors cursor-pointer bg-secondary/70 border border-border text-foreground hover:bg-secondary"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" strokeWidth={1.5} />
              ) : (
                <Menu className="w-4 h-4" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </nav>
      </div>

      {/* ── Mobile Drawer Menu ────────────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-[72px] inset-x-3 sm:inset-x-6 z-40 rounded-2xl p-4 flex flex-col gap-3 shadow-xl lg:hidden bg-card border border-border text-foreground"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const active = isLinkActive(item.href);
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleNavClick(item.href)}
                    className={`w-full h-10 px-3.5 rounded-xl text-start font-medium text-sm transition-colors cursor-pointer ${
                      active
                        ? "suriix-btn"
                        : "text-foreground hover:bg-secondary"
                    }`}
                  >
                    {getItemLabel(item)}
                  </button>
                );
              })}
            </div>

            <div className="h-px bg-border" />

            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-medium text-muted-foreground">
                {lang === "ar" ? "اللغة:" : lang === "zh" ? "语言：" : "Language:"}
              </span>
              <div className="flex gap-1.5">
                {langOrder.map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => {
                      setLang(l);
                      setMobileMenuOpen(false);
                    }}
                    className={`h-8 px-3 rounded-lg text-xs font-mono font-medium border transition-colors ${
                      lang === l
                        ? "suriix-btn"
                        : "bg-secondary border-border text-foreground"
                    }`}
                  >
                    {l.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-11 flex items-center justify-center rounded-xl font-medium text-sm suriix-btn"
            >
              {lang === "ar"
                ? "ابدأ مشروعك الآن"
                : lang === "zh"
                ? "立即启动项目"
                : "Start Project Now"}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
});

Navbar.displayName = "Navbar";

export default Navbar;
