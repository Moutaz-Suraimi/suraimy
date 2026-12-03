import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, ShoppingCart, CheckCircle2, Zap, Globe, Shield } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { readyWebsitesData } from "@/data/readyWebsites";
import { usePagination } from "@/hooks/usePagination";
import { PaginationControls } from "@/components/common/PaginationControls";

const ReadyWebsitesSection = () => {
  const { lang } = useLanguage();
  const isAr = lang === "ar";
  const location = useLocation();
  const isStandalonePage = location.pathname === "/ready-websites";
  const pagination = usePagination(readyWebsitesData, { pageSize: 20 });

  return (
    <section id="ready-websites" className="section-padding relative overflow-hidden">
      <div className="container mx-auto relative z-10 max-w-6xl">
        <div className="text-center mb-14 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center mb-4"
          >
            <Badge
              variant="outline"
              className="border-border bg-card text-primary px-3.5 py-1 rounded-lg text-xs font-medium"
            >
              {isAr ? "حصري" : "Exclusive"}
            </Badge>
          </motion.div>

          {isStandalonePage ? (
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="text-3xl md:text-5xl font-bold mb-4 text-foreground leading-tight"
            >
              {isAr ? "مواقع جاهزة للبيع" : "Ready Websites for Sale"}
            </motion.h1>
          ) : (
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="text-3xl md:text-5xl font-bold mb-4 text-foreground leading-tight"
            >
              {isAr ? "مواقع جاهزة للبيع" : "Ready Websites for Sale"}
            </motion.h2>
          )}

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-base md:text-lg mb-7 leading-relaxed max-w-2xl mx-auto"
          >
            {isAr
              ? "أطلق مشروعك بأسرع وقت مع مواقع احترافية جاهزة — صُممت بجودة عالية وأسلوب عصري ويمكنك تخصيصها لتناسب علامتك التجارية."
              : "Launch your business instantly with pre-built professional websites — crafted with high quality, modern design, and ready to customize for your brand."}
          </motion.p>

          <div className="flex flex-wrap justify-center gap-5 text-xs sm:text-sm font-medium text-foreground">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#39218B] text-white border border-[#2878D5]/25 flex items-center justify-center">
                <Zap className="w-3.5 h-3.5" strokeWidth={1.5} />
              </div>
              <span>{isAr ? "تسليم فوري بعد الشراء" : "Instant delivery after purchase"}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#39218B] text-white border border-[#2878D5]/25 flex items-center justify-center">
                <Shield className="w-3.5 h-3.5" strokeWidth={1.5} />
              </div>
              <span>{isAr ? "نسخة واحدة فقط لكل تصميم" : "Only one copy per design"}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#39218B] text-white border border-[#2878D5]/25 flex items-center justify-center">
                <Globe className="w-3.5 h-3.5" strokeWidth={1.5} />
              </div>
              <span>{isAr ? "توفر محدود" : "Limited availability"}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pagination.currentItems.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="group rounded-2xl overflow-hidden border border-border bg-card hover:border-[#39218B]/40 dark:hover:border-[#2878D5]/50 transition-colors flex flex-col"
            >
              <div className="relative h-52 overflow-hidden bg-secondary flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10 pointer-events-none" />
                <Badge
                  className={`absolute top-3 end-3 z-20 font-medium px-2.5 py-1 text-xs rounded-lg ${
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
                <img
                  src={product.image}
                  alt={isAr ? product.titleAr : product.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300 relative z-0"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col text-start">
                <div className="text-xs text-primary font-medium mb-1.5">
                  {isAr ? product.categoryAr : product.category}
                </div>
                <h3 className="text-xl font-bold mb-2 text-foreground line-clamp-1">
                  {isAr ? product.titleAr : product.title}
                </h3>

                <div className="flex items-baseline gap-2 mt-1 mb-5">
                  <span className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-foreground" dir="ltr">
                    ${product.price}
                  </span>
                  <span className="text-xs font-medium text-muted-foreground">
                    {isAr ? "USD — تبدأ من" : "USD starting from"}
                  </span>
                </div>

                <ul className="space-y-2.5 mb-6 flex-1">
                  {(isAr ? product.featuresAr : product.features).map((feature, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" strokeWidth={1.5} />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-border">
                  <Link to={`/ready-website/${product.id}`} className="flex-1 min-w-[110px]">
                    <Button variant="outline" size="default" className="w-full text-xs sm:text-sm">
                      <ExternalLink className="w-4 h-4 hidden sm:inline" strokeWidth={1.5} />
                      <span>{isAr ? "التفاصيل" : "Details"}</span>
                    </Button>
                  </Link>
                  {product.demoUrl && (
                    <Button
                      variant="outline"
                      size="default"
                      className="flex-1 min-w-[110px] text-xs sm:text-sm"
                      onClick={() => window.open(product.demoUrl, "_blank")}
                    >
                      <Globe className="w-4 h-4 hidden sm:inline" strokeWidth={1.5} />
                      <span>{isAr ? "معاينة حية" : "Live Demo"}</span>
                    </Button>
                  )}
                  <Button
                    variant="brand"
                    size="default"
                    className="flex-[2] min-w-[150px] text-xs sm:text-sm"
                    onClick={() => {
                      const message = isAr
                        ? `مرحباً، أرغب في شراء الموقع الجاهز: ${product.titleAr}`
                        : `Hello, I'd like to purchase the ready website: ${product.title}`;
                      window.open(
                        `https://wa.me/967780930635?text=${encodeURIComponent(message)}`,
                        "_blank"
                      );
                    }}
                  >
                    <ShoppingCart className="w-4 h-4 hidden sm:inline" strokeWidth={1.5} />
                    <span>{isAr ? "شراء الآن" : "Buy Now"}</span>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <PaginationControls
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          onPageChange={pagination.goToPage}
          totalItems={pagination.totalItems}
          startIndex={pagination.startIndex}
          endIndex={pagination.endIndex}
          pageSize={pagination.pageSize}
        />
      </div>
    </section>
  );
};

export default ReadyWebsitesSection;
