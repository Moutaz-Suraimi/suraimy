import { useLanguage } from "@/contexts/LanguageContext";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Mail, MessageCircle } from "lucide-react";

const FooterSection = () => {
  const { t, lang } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  const handleNav = (path: string, hash?: string) => {
    if (hash) {
      if (location.pathname !== "/") {
        navigate(`/${hash}`);
      } else {
        document.getElementById(hash.substring(1))?.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      navigate(path);
      window.scrollTo(0, 0);
    }
  };

  return (
    <footer className="border-t border-border py-12 px-6 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div>
            <h4 className="font-semibold text-foreground mb-4">{t("footer.services")}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <button
                  type="button"
                  onClick={() => handleNav("/solutions")}
                  className="hover:text-primary transition-colors cursor-pointer text-start"
                >
                  {t("sol.digital")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav("/solutions")}
                  className="hover:text-primary transition-colors cursor-pointer text-start"
                >
                  {t("sol.ecommerce")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav("/solutions")}
                  className="hover:text-primary transition-colors cursor-pointer text-start"
                >
                  {t("sol.brand")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav("/ready-websites")}
                  className="hover:text-primary transition-colors cursor-pointer text-start"
                >
                  {lang === "ar" ? "مواقع جاهزة" : lang === "zh" ? "成品网站" : "Ready Websites"}
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">{t("footer.company")}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <button
                  type="button"
                  onClick={() => handleNav("/about")}
                  className="hover:text-primary transition-colors cursor-pointer text-start"
                >
                  {t("nav.about")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav("/portfolio")}
                  className="hover:text-primary transition-colors cursor-pointer text-start"
                >
                  {t("nav.portfolio")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav("/contact")}
                  className="hover:text-primary transition-colors cursor-pointer text-start"
                >
                  {t("nav.contact")}
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">{t("footer.packages")}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <button
                  type="button"
                  onClick={() => handleNav("/packages")}
                  className="hover:text-primary transition-colors cursor-pointer text-start"
                >
                  {t("packages.websites")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav("/packages")}
                  className="hover:text-primary transition-colors cursor-pointer text-start"
                >
                  {t("packages.ecommerce")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav("/subscriptions")}
                  className="hover:text-primary transition-colors cursor-pointer text-start"
                >
                  {lang === "ar" ? "الاشتراكات الرقمية" : lang === "zh" ? "数字订阅" : "Subscriptions"}
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">{t("footer.resources")}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <button
                  type="button"
                  onClick={() => handleNav("/faq")}
                  className="hover:text-primary transition-colors cursor-pointer text-start"
                >
                  {t("nav.faq")}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav("/blog")}
                  className="hover:text-primary transition-colors cursor-pointer text-start"
                >
                  {t("nav.blog")}
                </button>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-primary transition-colors">
                  {t("footer.privacy")}
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-primary transition-colors">
                  {lang === "ar" ? "شروط الاستخدام" : lang === "zh" ? "使用条款" : "Terms of Use"}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 pb-2 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img
              src="/favicon-192x192.png"
              alt="Suriix Logo"
              loading="lazy"
              decoding="async"
              width="44"
              height="44"
              className="w-11 h-11 rounded-full object-cover border border-border bg-white dark:bg-[#111114]"
            />
            <div>
              <p className="font-display font-bold text-xl leading-tight text-foreground">
                Suriix
              </p>
              <p className="text-xs text-muted-foreground font-medium hidden sm:block">
                Software Engineering & Digital Solutions
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Facebook */}
            <a
              href="https://www.facebook.com/share/1HT2PRwNYJ/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl flex items-center justify-center text-muted-foreground border border-border bg-secondary/40 social-icon-btn"
              aria-label="Facebook"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            {/* Instagram */}
            <a
              href="https://www.instagram.com/sur_iix_?igsh=MWVxdjF4dGcyMjV6Nw=="
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl flex items-center justify-center text-muted-foreground border border-border bg-secondary/40 social-icon-btn"
              aria-label="Instagram"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            {/* WhatsApp */}
            <a
              href="https://wa.me/967780930635"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl flex items-center justify-center text-muted-foreground border border-border bg-secondary/40 social-icon-btn"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
            </a>
            {/* Email */}
            <a
              href="mailto:info@suriix.com"
              className="w-9 h-9 rounded-xl flex items-center justify-center text-muted-foreground border border-border bg-secondary/40 social-icon-btn"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" strokeWidth={1.5} />
            </a>
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/eng-moutaz-wael-9566962bb/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl flex items-center justify-center text-muted-foreground border border-border bg-secondary/40 social-icon-btn"
              aria-label="LinkedIn - Moutaz Al-Suraimi"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>

          <p className="text-xs sm:text-sm text-muted-foreground text-center">
            © <span className="font-mono tabular-nums">{new Date().getFullYear()}</span> Suriix. {t("footer.rights")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
