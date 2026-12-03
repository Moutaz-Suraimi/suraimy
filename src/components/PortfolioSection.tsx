import { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, MessageCircle, Globe, ShoppingBag, LayoutGrid, ArrowRight, Search } from "lucide-react";
import { useLocation, Link } from "react-router-dom";
import ScrollReveal from "./ScrollReveal";
import { usePagination } from "@/hooks/usePagination";
import { PaginationControls } from "@/components/common/PaginationControls";
import sluiswebImg from "@/img/sluisweb.webp";
import alislahImg from "@/img/alislah.webp";

const WHATSAPP_NUMBER = "967780930635";
type LangKey = "ar" | "en" | "zh";

// ─── CATEGORY FILTERS ─────────────────────────────────────────────────────────
const CATEGORIES = [
  { key: "all", icon: LayoutGrid, label: { ar: "الكل", en: "All", zh: "全部" } },
  { key: "website", icon: Globe, label: { ar: "المواقع", en: "Websites", zh: "网站" } },
  { key: "ecommerce", icon: ShoppingBag, label: { ar: "التجارة الإلكترونية", en: "E-Commerce", zh: "电子商务" } },
] as const;

// ─── PROJECT DATA ──────────────────────────────────────────────────────────────
interface Project {
  id: number;
  category: "website" | "ecommerce" | "branding" | "ads";
  title: { ar: string; en: string; zh: string };
  subtitle: { ar: string; en: string; zh: string };
  description: { ar: string; en: string; zh: string };
  results: { ar: string; en: string; zh: string }[];
  tech: string[];
  image?: string;
  url?: string;
}

const projects: Project[] = [
  {
    id: 9,
    category: "website",
    image: sluiswebImg,
    url: "https://sluisweb.nl",
    title: {
      ar: "وكالة سلوِيس ويب الرقمية | SluisWeb",
      en: "SluisWeb Digital Agency",
      zh: "SluisWeb 数字代理机构"
    },
    subtitle: { ar: "وكالة تطوير ويب هولندية", en: "Dutch Digital Agency", zh: "荷兰数字开发机构" },
    description: {
      ar: "موقع رسمي وتصميم متكامل لوكالة رقمية هولندية متخصصة في تطوير المواقع والمتاجر الإلكترونية وتطبيقات الويب عالية الأداء مع تحسين محركات البحث SEO.",
      en: "Official website for a Dutch digital agency specializing in high-performance web development, e-commerce, and custom digital solutions.",
      zh: "荷兰数字代理机构官方网站，专注于高性能网站开发、电子商城及定制化数字解决方案。"
    },
    results: [
      { ar: "بنية واجهات سريعة الاستجابة ومتوافقة مع SEO", en: "High-speed responsive architecture & technical SEO", zh: "高速响应式架构与技术 SEO 优化" },
      { ar: "تصميم هولندي مخصص وتجربة مستخدم واضحة", en: "Bespoke agency UI & streamlined conversion flow", zh: "定制化界面设计与清晰转化流程" },
      { ar: "حماية وأمان كامل مع بنية قابلة للتوسع", en: "Secure deployment with scalable architecture", zh: "全面安全防护与可扩展架构" },
    ],
    tech: ["React", "TypeScript", "Tailwind CSS", "Next.js", "SEO"],
  },
  {
    id: 1,
    category: "ecommerce",
    image: "/img/aura-screenshot.webp",
    url: "https://aura-perfumes-flax.vercel.app/",
    title: { ar: "متجر أورا للعطور", en: "Aura Perfumes", zh: "Aura香水商店" },
    subtitle: { ar: "متجر إلكتروني", en: "E-Commerce Storefront", zh: "电子商务商店" },
    description: { ar: "متجر إلكتروني متكامل لبيع العطور الفاخرة مع نظام دفع ولوحة تحكم متقدمة", en: "Online storefront for perfumes with integrated payment system and administrative dashboard", zh: "香水在线商店，配有支付系统和管理控制台" },
    results: [
      { ar: "تكامل كامل لبوابات الدفع وسلة التسوق", en: "Integrated checkout & online payment flow", zh: "集成结账与在线支付流程" },
      { ar: "لوحة تحكم لإدارة المنتجات والطلبات", en: "Admin dashboard for catalog & order management", zh: "商品目录与订单管理后台" },
      { ar: "واجهة متجاوبة وسريعة التصفح على الجوال", en: "Mobile-first responsive catalog experience", zh: "移动端优先的响应式浏览体验" },
    ],
    tech: ["React", "Node.js", "Stripe", "PostgreSQL"],
  },
  {
    id: 2,
    category: "website",
    image: "/img/nour-screenshot.webp",
    url: "https://nour-wheat-rho.vercel.app/",
    title: { ar: "منصة نور التعليمية", en: "Nour Educational Platform", zh: "Nour 互动学习平台" },
    subtitle: { ar: "منصة تعليمية رقمية", en: "Digital Learning Platform", zh: "数字学习平台" },
    description: { ar: "منصة تعليمية تفاعلية متكاملة تقدم دورات رقمية وبث مباشر وشهادات إتمام", en: "Interactive learning platform offering digital courses, live streaming, and completion certificates", zh: "集成的互动学习平台，提供数字课程、直播和结业证书" },
    results: [
      { ar: "نظام دورات تفاعلي مع دعم البث المباشر", en: "Interactive course system with live streaming", zh: "支持直播的互动课程系统" },
      { ar: "إصدار شهادات إتمام رقمية تلقائياً", en: "Automated digital completion certificates", zh: "自动生成数字结业证书" },
      { ar: "لوحة تحكم شاملة لإدارة المحتوى والطلاب", en: "Comprehensive dashboard for courses & learners", zh: "完善的课程与学员管理后台" },
    ],
    tech: ["Next.js", "WebRTC", "PostgreSQL", "Redis"],
  },
  {
    id: 3,
    category: "website",
    image: alislahImg,
    url: "https://alislah.vercel.app/",
    title: {
      ar: "مؤسسة الإصلاح المعماري للمقاولات",
      en: "Al-Islah Architectural Contracting Est.",
      zh: "Al-Islah 建筑承包机构"
    },
    subtitle: { ar: "مقاولات عامة وحلول معمارية", en: "General Contracting", zh: "建筑与工程承包" },
    description: {
      ar: "موقع رسمي لمؤسسة مقاولات عامة سعودية متخصصة في المباني السكنية والتجارية، المستودعات، التشطيبات الفاخرة والترميم.",
      en: "Official website for a Saudi general contracting firm specializing in residential & commercial buildings, warehouses, luxury finishes, and renovation.",
      zh: "沙特通用建筑承包机构官方网站，专注于住宅与商业建筑、仓库、高端装修与翻新工程。"
    },
    results: [
      { ar: "عرض احترافي لمشاريع البناء السكنية والتجارية", en: "Structured showcase for residential & commercial projects", zh: "住宅与商业项目专业展示" },
      { ar: "صفحات خدمات متخصصة للمستودعات والترميم", en: "Dedicated service architecture for contracting & renovation", zh: "仓储与翻新工程专项服务页面" },
      { ar: "سهولة التواصل وطلب عروض الأسعار الهندسية", en: "Direct inquiry & engineering consultation flow", zh: "便捷的工程咨询与报价请求流程" },
    ],
    tech: ["React", "TypeScript", "Tailwind CSS", "Vite"],
  },
  {
    id: 4,
    category: "website",
    image: "/img/connectbv.webp",
    url: "https://connectbv.nl/",
    title: {
      ar: "موقع Connect BV",
      en: "Connect BV Corporate Website",
      zh: "Connect BV 企业官方网站"
    },
    subtitle: {
      ar: "موقع شركة هندسية هولندية",
      en: "Corporate Engineering Website",
      zh: "企业工程官方网站"
    },
    description: {
      ar: "تصميم وتطوير موقع إلكتروني متكامل لشركة Connect BV المتخصصة في التركيبات الكهربائية وأنظمة التكييف والتدفئة والسباكة والاستدامة والسلامة من الحرائق، مع تصميم عصري ومتجاوب وتجربة مستخدم احترافية.",
      en: "Designed and developed a corporate website for Connect BV, showcasing its expertise in electrical installations, climate control, plumbing, sustainability, and fire safety, with a responsive design and professional user experience.",
      zh: "为 Connect BV 设计并开发企业网站，展示其在电气安装、暖通空调、管道工程、可持续发展及消防安全领域的专业服务，并提供响应式设计和专业用户体验。"
    },
    results: [
      {
        ar: "واجهة مستخدم عصرية ومتجاوبة مع جميع الأجهزة",
        en: "Modern responsive interface for all devices",
        zh: "适配所有设备的现代响应式界面"
      },
      {
        ar: "عرض احترافي لخدمات الشركة ومشاريعها",
        en: "Professional presentation of services and projects",
        zh: "专业展示公司服务与项目"
      },
      {
        ar: "تحسين تجربة المستخدم وسهولة التواصل مع الشركة",
        en: "Improved user experience and contact accessibility",
        zh: "优化用户体验，方便客户联系"
      }
    ],
    tech: ["React", "Vite", "JavaScript", "Tailwind CSS"]
  },
  {
    id: 7,
    category: "website",
    image: "/img/Screenshot 2026-03-16 035203.webp",
    url: "https://somaya-amin.vercel.app/",
    title: { ar: "سمية أمين | رحلة نحو الحرية المالية (DXN)", en: "Somaya Amin | Journey to Financial Freedom", zh: "Somaya Amin | 通向财务自由之旅 (DXN)" },
    subtitle: { ar: "منصة تسويق", en: "Marketing Platform", zh: "营销平台" },
    description: { ar: "انضم إلى فريق سمية أمين علي النزيلي في DXN وابدأ مشروعك نحو الحرية المالية. توفير تدريب ودعم مستمر.", en: "Join Somaya Amin Ali Al Nozaily's DXN team and start your journey towards financial freedom. Continuous training and support.", zh: "加入 Somaya Amin Ali Al Nozaily 的 DXN 团队，开启您的财务自由之旅。持续提供培训和支持。" },
    results: [
      { ar: "دعم وتدريب مستمر", en: "Continuous training & support", zh: "持续培训和支持" },
      { ar: "مشروع تسويقي عالمي", en: "Global marketing project", zh: "全球营销项目" },
      { ar: "تحقيق دخل إضافي", en: "Extra income stream", zh: "额外收入来源" },
    ],
    tech: ["React", "Vite", "Tailwind CSS", "DXN"],
  },
  {
    id: 8,
    category: "website",
    image: "/img/ettmad.webp",
    url: "https://ettmad.com/",
    title: {
      ar: "إعتماد | للتعقيب والخدمات العامة",
      en: "Ettmad | Public & Government Services",
      zh: "Ettmad | 公共及政府服务"
    },
    subtitle: { ar: "خدمات حكومية", en: "Gov. Services", zh: "政府服务" },
    description: {
      ar: "نتولى معاملاتك الحكومية بسرعة واحترافية وبدقة متناهية — قوى، التجارة، مدد، بلدي، والجوازات.",
      en: "We handle your government transactions quickly, professionally, and with precision — Qiwa, Commerce, Mudud, Balady, and Passports.",
      zh: "我们快速、专业、极其准确地处理您的政府事务——包括 Qiwa、商业、Mudud、Balady 和护照业务。"
    },
    results: [
      { ar: "إنجاز المعاملات بدقة وسرعة", en: "Quick & accurate processing", zh: "快速准确的处理" },
      { ar: "توفير الوقت والجهد للعملاء", en: "Saves time and effort", zh: "节省时间和精力" },
      { ar: "دعم مخصص للمنشآت والأفراد", en: "Dedicated support", zh: "专属服务支持" },
    ],
    tech: ["Web Design", "Corporate Platform", "Service Portal"],
  },
];

// ─── LIGHTBOX MODAL ────────────────────────────────────────────────────────────
const LightboxModal = ({
  project,
  lang,
  onClose,
}: {
  project: Project;
  lang: LangKey;
  onClose: () => void;
}) => {
  const { t } = useLanguage();
  const isRtl = lang === "ar";

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const openWhatsApp = () => {
    const msgs: Record<LangKey, string> = {
      ar: `مرحباً، أريد مشروعاً مشابهاً لـ: ${project.title.ar}. أرجو التواصل لبدء مشروعي.`,
      en: `Hello, I'd like a project similar to: ${project.title.en}. Please contact me to start my project.`,
      zh: `您好，我想要一个类似"${project.title.zh}"的项目，请联系我开始项目。`,
    };
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msgs[lang])}`, "_blank");
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md"
    >
      <motion.div
        initial={{ scale: 0.96, opacity: 0, y: 16 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.96, opacity: 0, y: 16 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        onClick={e => e.stopPropagation()}
        dir={isRtl ? "rtl" : "ltr"}
        className="relative w-full max-w-2xl rounded-2xl overflow-hidden border border-border shadow-2xl bg-card"
      >
        {/* Header banner */}
        <div className="h-52 bg-secondary relative flex items-center justify-center overflow-hidden">
          {project.image ? (
            <img
              src={project.image}
              alt={project.title[lang]}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <Globe className="w-12 h-12 text-muted-foreground" strokeWidth={1.5} />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/20 to-black/75 pointer-events-none" />
          <span className="absolute top-4 start-4 px-3 py-1 rounded-lg text-xs font-medium bg-black/75 text-white border border-white/15 z-20 max-w-[85%] truncate">
            {project.subtitle[lang]}
          </span>
        </div>

        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 end-4 z-20 w-9 h-9 rounded-xl bg-card/90 border border-border flex items-center justify-center hover:bg-secondary transition-colors cursor-pointer"
        >
          <X className="w-4 h-4 text-foreground" strokeWidth={1.5} />
        </button>

        {/* Content */}
        <div className="p-6 md:p-8 space-y-5">
          <div>
            <h3 className="text-2xl font-bold text-foreground">{project.title[lang]}</h3>
            <p className="text-muted-foreground mt-2 text-sm sm:text-base leading-relaxed">{project.description[lang]}</p>
          </div>

          {/* Deliverables / Outcomes */}
          <div>
            <h4 className="text-xs font-semibold text-primary mb-3">
              {lang === "ar" ? "أبرز المخرجات التقنية" : lang === "zh" ? "核心项目成果" : "Key Deliverables"}
            </h4>
            <div className="grid gap-2">
              {project.results.map((r, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-secondary/50 border border-border"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#39218B] dark:bg-[#B52BD2] shrink-0" />
                  <span className="text-sm text-foreground font-medium">{r[lang]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2">
            {project.tech.map(techItem => (
              <span key={techItem} className="px-3 py-1 rounded-lg text-xs font-mono bg-secondary text-secondary-foreground border border-border">
                {techItem}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="flex gap-3 pt-2">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-5 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground font-medium flex items-center justify-center gap-2 border border-border text-sm transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
                <span className="hidden sm:inline">{lang === "ar" ? "زيارة الموقع" : lang === "zh" ? "访问网站" : "Visit Website"}</span>
              </a>
            )}
            <button
              type="button"
              onClick={openWhatsApp}
              className="flex-1 h-11 rounded-xl bg-[#39218B] hover:bg-[#492BA8] text-white border border-[#2878D5]/25 font-medium flex items-center justify-center gap-2 transition-colors text-sm cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
              <span>{t("portfolio.cta")}</span>
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// ─── PROJECT CARD ──────────────────────────────────────────────────────────────
const ProjectCard = ({
  project,
  lang,
  onClick,
}: {
  project: Project;
  lang: LangKey;
  onClick: () => void;
}) => {
  const { t } = useLanguage();
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className="group relative rounded-2xl overflow-hidden border border-border bg-card hover:border-[#39218B]/40 dark:hover:border-[#2878D5]/50 transition-colors cursor-pointer h-full flex flex-col"
    >
      {/* Header image */}
      <div className="h-44 bg-secondary relative flex items-center justify-center overflow-hidden">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title[lang]}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
        ) : (
          <Globe className="w-10 h-10 text-muted-foreground" strokeWidth={1.5} />
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10" />

        {/* External link icon on hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-20">
          <div className="w-10 h-10 rounded-xl bg-black/75 flex items-center justify-center border border-white/20 text-white">
            <ExternalLink className="w-4 h-4 text-white" strokeWidth={1.5} />
          </div>
        </div>

        {/* Category badge */}
        <span className="absolute top-3 start-3 px-2.5 py-1 rounded-lg text-xs font-medium bg-black/75 text-white border border-white/15 z-20 max-w-[85%] truncate">
          {project.subtitle[lang]}
        </span>
      </div>

      <div className="p-5 flex flex-col flex-1 text-start">
        <h3 className="text-base font-bold text-foreground mb-1.5 group-hover:text-primary transition-colors">
          {project.title[lang]}
        </h3>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4 flex-1 line-clamp-2">
          {project.description[lang]}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.slice(0, 3).map(techName => (
            <span key={techName} className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-secondary text-secondary-foreground border border-border">
              {techName}
            </span>
          ))}
          {project.tech.length > 3 && (
            <span
              dir="ltr"
              className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-secondary text-primary border border-border"
            >
              +{project.tech.length - 3}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={e => { e.stopPropagation(); onClick(); }}
          className="w-full h-10 rounded-xl bg-secondary hover:bg-[#39218B] text-foreground hover:text-white border border-border font-medium transition-colors text-xs flex items-center justify-center gap-2 cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
          <span>{t("portfolio.cta")}</span>
        </button>
      </div>
    </motion.div>
  );
};

// ─── MAIN SECTION ──────────────────────────────────────────────────────────────
const PortfolioSection = ({ isHome = false }: { isHome?: boolean }) => {
  const { t, lang } = useLanguage();
  const location = useLocation();
  const l = lang as LangKey;
  const isDedicatedPage = location.pathname === "/portfolio" || !isHome;

  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered = activeFilter === "all"
    ? projects
    : projects.filter(p => p.category === activeFilter);

  const pagination = usePagination(filtered, { pageSize: 20 });
  const displayItems = isHome ? projects.slice(0, 3) : pagination.currentItems;

  return (
    <section id="portfolio" className="section-padding relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-border bg-card text-xs font-medium text-primary mb-4">
              <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
              {lang === "ar" ? "أعمالنا المميزة" : lang === "zh" ? "精选作品集" : "Featured Work"}
            </span>
            {isDedicatedPage ? (
              <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
                {t("portfolio.title")}
              </h1>
            ) : (
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
                {t("portfolio.title")}
              </h2>
            )}
            <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto">
              {t("portfolio.subtitle")}
            </p>
          </div>
        </ScrollReveal>

        {/* Filter Tabs */}
        {!isHome && (
          <ScrollReveal delay={0.05}>
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              {CATEGORIES.map(cat => {
                const Icon = cat.icon;
                const isActive = activeFilter === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => setActiveFilter(cat.key)}
                    className={`h-10 px-4 rounded-xl font-medium text-xs md:text-sm transition-colors flex items-center gap-2 border cursor-pointer
                      ${isActive
                        ? "bg-[#39218B] text-white border-[#B52BD2]/25"
                        : "bg-card border-border text-muted-foreground hover:text-foreground hover:bg-secondary"
                      }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                    <span>{cat.label[l]}</span>
                    <span className={`text-[11px] font-mono tabular-nums px-1.5 py-0.5 rounded-md
                      ${isActive ? "bg-white/15 text-white" : "bg-secondary text-primary"}`}>
                      {cat.key === "all" ? projects.length : projects.filter(p => p.category === cat.key).length}
                    </span>
                  </button>
                );
              })}
            </div>
          </ScrollReveal>
        )}

        {/* Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {displayItems.map((project, i) => (
              <ScrollReveal key={project.id} delay={i * 0.05}>
                <ProjectCard
                  project={project}
                  lang={l}
                  onClick={() => setSelectedProject(project)}
                />
              </ScrollReveal>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Pagination controls with LIMIT 20 */}
        {!isHome && (
          <PaginationControls
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={pagination.goToPage}
            totalItems={pagination.totalItems}
            startIndex={pagination.startIndex}
            endIndex={pagination.endIndex}
            pageSize={pagination.pageSize}
          />
        )}

        {isHome && (
          <ScrollReveal delay={0.1}>
            <div className="flex justify-center mt-10">
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2.5 h-11 px-6 rounded-xl font-medium text-sm text-white bg-[#39218B] hover:bg-[#492BA8] border border-[#2878D5]/25 transition-colors cursor-pointer"
              >
                <span>
                  {lang === "ar"
                    ? "عرض جميع المشاريع والأعمال"
                    : lang === "zh"
                    ? "查看所有项目与作品"
                    : "View All Projects & Works"}
                </span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" strokeWidth={1.5} />
              </Link>
            </div>
          </ScrollReveal>
        )}

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">
            <Search className="w-8 h-8 mx-auto mb-3 text-muted-foreground" strokeWidth={1.5} />
            <p>{lang === "ar" ? "لا توجد مشاريع في هذا القسم" : lang === "zh" ? "此类别暂无项目" : "No projects in this category"}</p>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <LightboxModal
            project={selectedProject}
            lang={l}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default PortfolioSection;
