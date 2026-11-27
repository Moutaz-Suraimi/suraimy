import { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, MessageCircle, Globe, ShoppingBag, Palette, Megaphone, LayoutGrid, ArrowRight } from "lucide-react";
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
  // { key: "branding", icon: Palette, label: { ar: "الهوية البصرية", en: "Branding", zh: "品牌设计" } },
  // { key: "ads", icon: Megaphone, label: { ar: "الإعلانات", en: "Ads", zh: "广告" } },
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
  gradient: string;
  emoji: string;
  image?: string;
  url?: string;
}

const projects: Project[] = [
  {
    id: 9,
    category: "website",
    emoji: "⚡",
    gradient: "from-[hsl(215,90%,35%)] to-[hsl(195,85%,25%)]",
    image: sluiswebImg,
    url: "https://sluisweb.nl",
    title: { 
      ar: "وكالة سلوِيس ويب الرقمية | SluisWeb", 
      en: "SluisWeb Digital Agency", 
      zh: "SluisWeb 数字代理机构" 
    },
    subtitle: { ar: "وكالة تطوير ويب هولندية", en: "Dutch Digital Agency", zh: "荷兰数字开发机构" },
    description: { 
      ar: "موقع رسمي وتصميم فاخر لوكالة رقمية هولندية متخصصة في تطوير المواقع والمتاجر الإلكترونية وتطبيقات الويب عالية الأداء مع تحسين محركات البحث SEO.", 
      en: "Official website for a premium Dutch digital agency specializing in high-performance web development, e-commerce, and custom digital solutions.", 
      zh: "荷兰高端数字代理机构官方网站，专注于高性能网站开发、电子商城及定制化数字解决方案。" 
    },
    results: [
      { ar: "سرعة تحميل 100% وأداء استثنائي", en: "100% load speed & peak performance", zh: "100% 加载速度与卓越性能" },
      { ar: "تصميم هولندي فاخر وتجربة مستخدم مبتكرة", en: "Premium Dutch design & conversion UI", zh: "荷兰高端设计与高转化 UI" },
      { ar: "حماية وأمان كامل مع دعم 24/7", en: "Full security & 24/7 dedicated support", zh: "全面安全防护与 24/7 专属支持" },
    ],
    tech: ["React", "TypeScript", "Tailwind CSS", "Next.js", "SEO"],
  },
  {
    id: 1,
    category: "ecommerce",
    emoji: "✨",
    gradient: "from-[hsl(265,90%,35%)] to-[hsl(275,85%,25%)]",
    image: "/img/aura-screenshot.webp",
    url: "https://aura-perfumes-flax.vercel.app/",
    title: { ar: "متجر أورا للعطور", en: "Aura Perfumes", zh: "Aura香水商店" },
    subtitle: { ar: "متجر إلكتروني فاخر", en: "Luxury E-Commerce", zh: "豪华电子商务" },
    description: { ar: "متجر إلكتروني متكامل لبيع العطور الفاخرة مع نظام دفع ولوحة تحكم متقدمة", en: "Luxury online store for perfumes with complete payment system and advanced dashboard", zh: "豪华香水在线商店，配有完整的支付系统和高级仪表板" },
    results: [
      { ar: "زيادة 340% في المبيعات الشهرية", en: "340% increase in monthly sales", zh: "月销售额增长340%" },
      { ar: "متوسط وقت تحميل 1.2 ثانية", en: "1.2s average load time", zh: "平均加载时间1.2秒" },
      { ar: "تقييم 4.9/5 من العملاء", en: "4.9/5 customer rating", zh: "客户评分4.9/5" },
    ],
    tech: ["React", "Node.js", "Stripe", "PostgreSQL"],
  },
  {
    id: 2,
    category: "website",
    emoji: "🎓",
    image: "/img/nour-screenshot.webp",
    url: "https://nour-wheat-rho.vercel.app/",
    gradient: "from-[hsl(230,85%,35%)] to-[hsl(265,90%,30%)]",
    title: { ar: "منصة نور التعليمية", en: "Nour Educational Platform", zh: "Nour 互动学习平台" },
    subtitle: { ar: "منصة تعليمية رقمية", en: "Digital Learning Platform", zh: "数字学习平台" },
    description: { ar: "منصة تعليمية تفاعلية متكاملة تقدم دورات رقمية وبث مباشر وشهادات إتمام", en: "Integrated interactive learning platform offering digital courses, live streaming, and completion certificates", zh: "集成的互动学习平台，提供数字课程、直播和结业证书" },
    results: [
      { ar: "10,000+ طالب مسجّل", en: "10,000+ enrolled students", zh: "10,000+名注册学生" },
      { ar: "معدل إتمام 78%", en: "78% course completion rate", zh: "课程完成率78%" },
      { ar: "تشغيل 24/7 بدون انقطاع", en: "24/7 uptime with no downtime", zh: "全天候运行无中断" },
    ],
    tech: ["Next.js", "WebRTC", "PostgreSQL", "Redis"],
  },
  {
    id: 3,
    category: "website",
    emoji: "🏗️",
    image: alislahImg,
    url: "https://alislah.vercel.app/",
    gradient: "from-[hsl(215,85%,30%)] to-[hsl(230,85%,25%)]",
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
      { ar: "تنفيذ مشاريع سكنية وتجارية متكاملة", en: "Turnkey residential & commercial projects", zh: "一站式住宅与商业项目交付" },
      { ar: "التزام كامل بأعلى معايير الجودة والسلامة", en: "100% compliance with safety & quality", zh: "100% 符合质量与安全标准" },
      { ar: "إدارة وتخطيط هندسي احترافي للمشاريع", en: "Professional engineering project management", zh: "专业工程项目管理与规划" },
    ],
    tech: ["React", "TypeScript", "Tailwind CSS", "Vite"],
  },
  
   
{
  id: 4,
  category: "website",
  emoji: "🏢",
  image: "/img/connectbv.webp",
  url: "https://connectbv.nl/",
  gradient: "from-[hsl(210,85%,30%)] to-[hsl(195,90%,25%)]",
  title: {
    ar: "موقع Connect BV",
    en: "Connect BV Corporate Website",
    zh: "Connect BV 企业官方网站"
  },
  subtitle: {
    ar: "تصميم وتطوير موقع شركة احترافي",
    en: "Professional Corporate Website",
    zh: "专业企业网站设计与开发"
  },
  description: {
    ar: "تصميم وتطوير موقع إلكتروني متكامل لشركة Connect BV المتخصصة في التركيبات الكهربائية وأنظمة التكييف والتدفئة والسباكة والاستدامة والسلامة من الحرائق، مع تصميم عصري ومتجاوب وتجربة مستخدم احترافية.",
    en: "Designed and developed a modern corporate website for Connect BV, showcasing its expertise in electrical installations, climate control, plumbing, sustainability, and fire safety, with a responsive design and professional user experience.",
    zh: "为 Connect BV 设计并开发现代化企业网站，展示其在电气安装、暖通空调、管道工程、可持续发展及消防安全领域的专业服务，并提供响应式设计和专业用户体验。"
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
  // {
  //   id: 5,
  //   category: "branding",
  //   emoji: "💎",
  //   gradient: "from-[hsl(230,85%,30%)] to-[hsl(275,85%,25%)]",
  //   title: { ar: "هوية بصرية كاملة", en: "Full Brand Identity", zh: "完整品牌形象" },
  //   subtitle: { ar: "هوية العلامة", en: "Branding", zh: "品牌设计" },
  //   description: { ar: "تصميم هوية بصرية شاملة من الشعار إلى المواد التسويقية والمطبوعات", en: "Complete visual identity from logo to marketing materials and print", zh: "从标志到营销材料和印刷品的完整视觉形象设计" },
  //   results: [
  //     { ar: "زيادة 150% في التعرف على العلامة", en: "150% increase in brand recognition", zh: "品牌认知度提升150%" },
  //     { ar: "15+ عنصر هوية بصرية", en: "15+ brand identity elements", zh: "15+个品牌视觉元素" },
  //     { ar: "تسليم خلال 14 يوم عمل", en: "Delivered in 14 business days", zh: "14个工作日内交付" },
  //   ],
  //   tech: ["Figma", "Illustrator", "Photoshop", "After Effects"],
  // },
  // {
  //   id: 6,
  //   category: "ads",
  //   emoji: "📈",
  //   gradient: "from-[hsl(275,85%,25%)] to-[hsl(265,90%,35%)]",
  //   title: { ar: "حملة إعلانية متكاملة", en: "Full Ads Campaign", zh: "整合广告活动" },
  //   subtitle: { ar: "إعلانات مدفوعة", en: "Paid Ads", zh: "付费广告" },
  //   description: { ar: "حملات إعلانية على Meta وGoogle مع اختبار A/B وتحليلات متقدمة", en: "Meta and Google ad campaigns with A/B testing and advanced analytics", zh: "Meta和Google广告活动，含A/B测试和高级分析" },
  //   results: [
  //     { ar: "تخفيض تكلفة النقرة بنسبة 45%", en: "45% reduction in CPC", zh: "每次点击费用降低45%" },
  //     { ar: "عائد إعلاني 8x (ROAS)", en: "8x return on ad spend (ROAS)", zh: "广告支出回报8倍（ROAS）" },
  //     { ar: "2M+ مشاهدة شهرياً", en: "2M+ monthly impressions", zh: "每月2M+展示量" },
  //   ],
  //   tech: ["Meta Ads", "Google Ads", "Analytics", "A/B Testing"],
  // },
  {
    id: 7,
    category: "website",
    emoji: "🌟",
    gradient: "from-[hsl(265,90%,35%)] to-[hsl(275,85%,25%)]",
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
    emoji: "🏛️",
    gradient: "from-[hsl(220,85%,35%)] to-[hsl(240,85%,25%)]",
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
        initial={{ scale: 0.85, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.85, opacity: 0, y: 40 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        onClick={e => e.stopPropagation()}
        dir={isRtl ? "rtl" : "ltr"}
        className="relative w-full max-w-2xl rounded-3xl overflow-hidden border border-border/40 shadow-[0_0_80px_hsl(var(--neon-purple)/0.25)] bg-card"
      >
        {/* Header gradient or image banner */}
        <div className={`h-52 ${project.image ? 'bg-secondary' : `bg-gradient-to-br ${project.gradient}`} relative flex items-center justify-center overflow-hidden`}>
          {project.image ? (
            <img
              src={project.image}
              alt={project.title[lang]}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <>
              <div className="absolute inset-0 bg-background/10" />
              {/* Animated glow orb */}
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="absolute w-48 h-48 rounded-full bg-primary/30 blur-3xl"
              />
              <span className="text-8xl relative z-10">{project.emoji}</span>
            </>
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/20 to-black/80 pointer-events-none" />
          <span className="absolute top-4 start-4 px-3 py-1.5 rounded-full text-xs font-semibold bg-black/60 backdrop-blur-md text-white border border-white/20 shadow-sm z-20 max-w-[85%] truncate">
            {project.subtitle[lang]}
          </span>
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 end-4 z-20 w-9 h-9 rounded-full bg-background/60 backdrop-blur flex items-center justify-center border border-white/10 hover:bg-primary/20 transition-colors"
        >
          <X className="w-4 h-4 text-foreground" />
        </button>

        {/* Content */}
        <div className="p-6 md:p-8 space-y-5">
          <div>
            <h3 className="text-2xl font-bold text-foreground">{project.title[lang]}</h3>
            <p className="text-muted-foreground mt-2 leading-relaxed">{project.description[lang]}</p>
          </div>

          {/* Results */}
          <div>
            <h4 className="text-xs font-semibold text-primary uppercase tracking-widest mb-3">
              {lang === "ar" ? "النتائج المحققة" : lang === "zh" ? "项目成果" : "Key Results"}
            </h4>
            <div className="grid gap-2">
              {project.results.map((r, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-primary/10 border border-primary/20"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  <span className="text-sm text-foreground font-medium">{r[lang]}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2">
            {project.tech.map(t => (
              <span key={t} className="px-3 py-1 rounded-lg text-xs bg-secondary/60 text-secondary-foreground border border-border/30">
                {t}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="flex gap-3">
            {project.url && (
              <motion.a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="py-3.5 px-6 rounded-2xl bg-secondary/80 text-secondary-foreground font-semibold flex items-center justify-center gap-2 border border-border/50 text-sm hover:bg-secondary/100 transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-4 h-4" />
                <span className="hidden sm:inline">{lang === "ar" ? "زيارة الموقع" : lang === "zh" ? "访问网站" : "Visit Website"}</span>
              </motion.a>
            )}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={openWhatsApp}
              className="w-full py-3.5 rounded-2xl gradient-purple text-primary-foreground font-semibold flex items-center justify-center gap-2 neon-glow text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              {t("portfolio.cta")}
            </motion.button>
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
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.88 }}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      onClick={onClick}
      className="group relative glass rounded-2xl overflow-hidden neon-border cursor-pointer h-full flex flex-col"
    >
      {/* Header gradient or image */}
      <div className={`h-44 ${project.image ? 'bg-secondary' : `bg-gradient-to-br ${project.gradient}`} relative flex items-center justify-center overflow-hidden`}>
        {project.image ? (
          <img
            src={project.image}
            alt={project.title[lang]}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <>
            <div className="absolute inset-0 bg-background/10" />
            {/* Glow effect */}
            <motion.div
              className="absolute w-32 h-32 rounded-full bg-primary/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
            <span className="text-5xl relative z-10 group-hover:scale-110 transition-transform duration-300">
              {project.emoji}
            </span>
          </>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

        {/* External link icon on hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
          <div className="w-10 h-10 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center border border-white/20 text-white shadow-sm">
            <ExternalLink className="w-4 h-4 text-white" />
          </div>
        </div>

        {/* Category badge */}
        <span className="absolute top-3 start-3 px-2.5 py-1 rounded-full text-xs font-medium bg-black/60 backdrop-blur-md text-white border border-white/20 shadow-sm z-20 max-w-[85%] truncate">
          {project.subtitle[lang]}
        </span>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-base font-bold text-foreground mb-1.5 group-hover:text-primary transition-colors">
          {project.title[lang]}
        </h3>
        <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-1 line-clamp-2">
          {project.description[lang]}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.slice(0, 3).map(techName => (
            <span key={techName} className="px-2 py-0.5 rounded-md text-[10px] bg-secondary/60 text-secondary-foreground border border-border/20">
              {techName}
            </span>
          ))}
          {project.tech.length > 3 && (
            <span className="px-2 py-0.5 rounded-md text-[10px] bg-primary/10 text-primary border border-primary/20">
              +{project.tech.length - 3}
            </span>
          )}
        </div>

        <button
          onClick={e => { e.stopPropagation(); onClick(); }}
          className="w-full py-2.5 rounded-xl glass neon-border text-primary font-medium hover:bg-primary/10 transition-colors text-xs flex items-center justify-center gap-2"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          {t("portfolio.cta")}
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
  const isRtl = lang === "ar";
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
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-1/3 end-1/4 w-80 h-80 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 start-1/4 w-64 h-64 rounded-full bg-accent/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-10">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass neon-border text-xs font-semibold text-primary mb-4"
            >
              <ExternalLink className="w-3 h-3" />
              {lang === "ar" ? "أعمالنا المميزة" : lang === "zh" ? "精选作品集" : "Featured Work"}
            </motion.span>
            {isDedicatedPage ? (
              <h1 className="text-3xl md:text-5xl font-black gradient-text mb-4">
                {t("portfolio.title")}
              </h1>
            ) : (
              <h2 className="text-3xl md:text-5xl font-black gradient-text mb-4">
                {t("portfolio.title")}
              </h2>
            )}
            <p className="text-muted-foreground text-sm md:text-base max-w-xl mx-auto">
              {t("portfolio.subtitle")}
            </p>
          </div>
        </ScrollReveal>

        {/* Filter Tabs */}
        {!isHome && (
          <ScrollReveal delay={0.1}>
            <div className={`flex flex-wrap justify-center gap-2 md:gap-3 mb-12 ${isRtl ? "flex-row-reverse" : ""}`}>
              {CATEGORIES.map(cat => {
                const Icon = cat.icon;
                const isActive = activeFilter === cat.key;
                return (
                  <motion.button
                    key={cat.key}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveFilter(cat.key)}
                    className={`relative px-4 py-2 md:px-5 md:py-2.5 rounded-2xl font-semibold text-xs md:text-sm transition-all duration-300 flex items-center gap-2
                      ${isActive
                        ? "gradient-purple text-primary-foreground neon-glow shadow-lg"
                        : "glass neon-border text-muted-foreground hover:text-foreground hover:border-primary/50"
                      }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    {cat.label[l]}
                    {isActive && (
                      <motion.div
                        layoutId="portfolioActiveTab"
                        className="absolute inset-0 rounded-2xl ring-1 ring-primary/30"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                      />
                    )}
                    {/* Project count badge */}
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold transition-colors
                      ${isActive ? "bg-white/20 text-white" : "bg-primary/10 text-primary"}`}>
                      {cat.key === "all" ? projects.length : projects.filter(p => p.category === cat.key).length}
                    </span>
                  </motion.button>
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
            transition={{ duration: 0.3 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {displayItems.map((project, i) => (
              <ScrollReveal key={project.id} delay={i * 0.07}>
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
          <ScrollReveal delay={0.2}>
            <div className="flex justify-center mt-12">
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-base text-white bg-gradient-to-r from-primary to-accent hover:shadow-[0_12px_24px_rgba(139,92,246,0.3)] hover:opacity-98 transition-all scale-100 hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-lg border border-white/10"
              >
                <span>
                  {lang === "ar" 
                    ? "عرض جميع المشاريع والأعمال" 
                    : lang === "zh" 
                    ? "查看所有项目与作品" 
                    : "View All Projects & Works"}
                </span>
                <ArrowRight className="w-5 h-5 rtl:rotate-180" />
              </Link>
            </div>
          </ScrollReveal>
        )}

        {/* Empty state (shouldn't happen but safe) */}
        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 text-muted-foreground"
          >
            <span className="text-4xl mb-4 block">🔍</span>
            <p>{lang === "ar" ? "لا توجد مشاريع في هذا القسم" : lang === "zh" ? "此类别暂无项目" : "No projects in this category"}</p>
          </motion.div>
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
