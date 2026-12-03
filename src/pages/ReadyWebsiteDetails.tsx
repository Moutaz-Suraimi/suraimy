import React, { useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { readyWebsitesData } from "@/data/readyWebsites";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, CheckCircle2, ShoppingCart, Globe, Shield, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";
import FooterSection from "@/components/FooterSection";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import SEO from "@/components/SEO";

const ReadyWebsiteDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const isAr = lang === "ar";

  const product = readyWebsitesData.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const schema = product
    ? {
        "@context": "https://schema.org",
        "@type": "Product",
        name: isAr ? product.titleAr : product.title,
        image: product.image.startsWith("http")
          ? product.image
          : `https://suriix.com${product.image}`,
        description: isAr ? product.descriptionAr : product.description,
        offers: {
          "@type": "Offer",
          price: product.price,
          priceCurrency: "USD",
          availability:
            product.status === "Available"
              ? "https://schema.org/InStock"
              : "https://schema.org/LimitedAvailability",
        },
      }
    : undefined;

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col justify-between bg-transparent text-foreground">
        <Navbar />
        <main className="flex-1 flex items-center justify-center px-6 pt-28 pb-16">
          <div className="text-center rounded-2xl border border-border bg-card p-8 max-w-md w-full">
            <h1 className="text-2xl font-bold mb-4">
              {isAr ? "الموقع غير موجود" : "Website Not Found"}
            </h1>
            <Button onClick={() => navigate("/ready-websites")}>
              {isAr ? "العودة للمواقع الجاهزة" : "Back to Ready Websites"}
            </Button>
          </div>
        </main>
        <FooterSection />
      </div>
    );
  }

  const handleBuy = () => {
    const message = isAr
      ? `مرحباً، أرغب في شراء الموقع الجاهز: ${product.titleAr} بسعر $${product.price}`
      : `Hello, I'd like to purchase the ready website: ${product.title} for $${product.price}`;
    window.open(
      `https://wa.me/967780930635?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <div className="min-h-screen bg-transparent text-foreground flex flex-col">
      <SEO
        title={
          isAr
            ? `${product.titleAr} | موقع جاهز للبيع - Suriix`
            : `${product.title} | Ready-Made Website - Suriix`
        }
        description={
          isAr
            ? `${product.descriptionAr} - احصل على هذا الموقع الجاهز والمصمم باحترافية الآن مع تسليم وإعداد فوري من Suriix.`
            : `${product.description} - Get this professionally designed ready-made website with instant delivery and setup from Suriix.`
        }
        schema={schema}
      />
      <ScrollProgressBar />
      <Navbar />

      <main className="flex-1 pt-28 pb-20">
        {/* Hero Section */}
        <section className="relative px-6 md:px-12 max-w-6xl mx-auto">
          <Link
            to="/ready-websites"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4 rtl:rotate-180" strokeWidth={1.5} />
            <span>{isAr ? "العودة إلى المواقع الجاهزة" : "Back to Ready Websites"}</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-start text-start"
            >
              <Badge
                variant="outline"
                className="mb-4 border-border bg-secondary text-primary px-3 py-1 rounded-lg text-xs font-medium"
              >
                {isAr ? product.categoryAr : product.category}
              </Badge>
              <h1 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
                {isAr ? product.titleAr : product.title}
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground mb-8 leading-relaxed">
                {isAr ? product.descriptionAr : product.description}
              </p>

              <div className="flex flex-wrap items-center gap-6 mb-8 p-5 rounded-2xl border border-border bg-card w-full">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">
                    {isAr ? "السعر (USD)" : "Price (USD)"}
                  </p>
                  <div className="text-3xl font-bold font-mono tabular-nums text-foreground" dir="ltr">
                    ${product.price}
                  </div>
                </div>
                <div className="hidden sm:block w-px h-10 bg-border mx-1" />
                <div className="flex-1 flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <Shield className="w-4 h-4 text-primary shrink-0" strokeWidth={1.5} />
                    <span>
                      {isAr ? "تصميم فريد - نسخة واحدة" : "Unique Design - Single Copy"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <Zap className="w-4 h-4 text-primary shrink-0" strokeWidth={1.5} />
                    <span>
                      {isAr ? "تسليم وإعداد فوري" : "Instant Delivery & Setup"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row w-full gap-3">
                <Button
                  onClick={handleBuy}
                  size="lg"
                  className="flex-1 h-12 rounded-xl text-base"
                >
                  <ShoppingCart className="w-4 h-4" strokeWidth={1.5} />
                  <span>{isAr ? "شراء وإطلاق الآن" : "Buy & Launch Now"}</span>
                </Button>
                {product.demoUrl && (
                  <Button
                    variant="outline"
                    size="lg"
                    className="flex-1 h-12 rounded-xl text-base"
                    onClick={() => window.open(product.demoUrl, "_blank")}
                  >
                    <Globe className="w-4 h-4" strokeWidth={1.5} />
                    <span>{isAr ? "معاينة حية" : "Live Demo"}</span>
                  </Button>
                )}
              </div>
            </motion.div>

            {/* Preview Image */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="relative rounded-2xl border border-border bg-card p-3"
            >
              <img
                src={product.image}
                alt={isAr ? product.titleAr : product.title}
                loading="lazy"
                decoding="async"
                className="w-full h-auto rounded-xl object-cover"
              />
              <Badge
                className={`absolute top-6 end-6 z-20 text-xs px-3 py-1 font-medium rounded-lg ${
                  product.status === "Available"
                    ? "bg-card/95 text-emerald-600 dark:text-emerald-400 border-emerald-500/40"
                    : product.status === "Limited"
                    ? "bg-card/95 text-amber-600 dark:text-amber-400 border-amber-500/40"
                    : "bg-card/95 text-rose-600 dark:text-rose-400 border-rose-500/40"
                }`}
                variant="outline"
              >
                {isAr ? product.statusAr : product.status}
              </Badge>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="px-6 md:px-12 max-w-6xl mx-auto mt-24">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-3 text-foreground">
              {isAr ? "ماذا يتضمن هذا المشروع؟" : "What's Included?"}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
              {isAr
                ? "جميع مواقعنا الجاهزة تأتي مع الميزات التالية لضمان إطلاق ناجح لعملك."
                : "All our ready websites come with the following features to ensure a successful launch."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {(isAr ? product.featuresAr : product.features).map((feature, i) => (
              <div
                key={i}
                className="rounded-2xl border border-border bg-card p-6 flex flex-col items-start text-start gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-[#39218B] text-white border border-[#2878D5]/25 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-base text-foreground">{feature}</h3>
              </div>
            ))}
          </div>
        </section>
      </main>

      <FooterSection />
    </div>
  );
};

export default ReadyWebsiteDetails;
