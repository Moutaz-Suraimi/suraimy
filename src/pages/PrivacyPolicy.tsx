import React, { useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Shield, Cookie, Lock, UserCheck, AlertTriangle } from "lucide-react";
import FooterSection from "@/components/FooterSection";
import Navbar from "@/components/Navbar";
import SEO from "@/components/SEO";

const PrivacyPolicy = () => {
  const { lang } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const texts = {
    ar: {
      title: "سياسة الخصوصية",
      subtitle: "نحن نهتم بخصوصيتك ونحمي بياناتك بأعلى المعايير الأمنية",
      lastUpdated: "آخر تحديث: مايو 2026",
      sections: [
        {
          icon: <Cookie className="w-6 h-6 text-primary" />,
          title: "استخدام ملفات تعريف الارتباط (Cookies)",
          content: "نستخدم ملفات تعريف الارتباط لتحسين تجربة المستخدم وتحليل الزيارات. تساعدنا هذه الملفات على فهم كيفية تفاعل المستخدمين مع منصتنا وتقديم محتوى مخصص."
        },
        {
          icon: <AlertTriangle className="w-6 h-6 text-primary" />,
          title: "Google AdSense & Analytics",
          content: "يستخدم موقعنا خدمات جوجل لتحليل البيانات والإعلانات. قد تقوم جوجل باستخدام ملفات تعريف الارتباط لعرض إعلانات بناءً على زياراتك السابقة. يمكنك إدارة تفضيلات الإعلانات من خلال إعدادات حساب جوجل الخاص بك."
        },
        {
          icon: <Lock className="w-6 h-6 text-primary" />,
          title: "حماية البيانات",
          content: "نتخذ إجراءات أمنية صارمة لحماية بياناتك الشخصية من الوصول غير المصرح به أو التعديل أو الإفشاء أو الإتلاف. نستخدم تقنيات تشفير متقدمة لحماية المعلومات الحساسة."
        },
        {
          icon: <UserCheck className="w-6 h-6 text-primary" />,
          title: "حقوق المستخدم",
          content: "يحق لك في أي وقت الوصول إلى بياناتك الشخصية، أو طلب تعديلها أو حذفها. كما يمكنك سحب موافقتك على استخدام بياناتك لأغراض تسويقية بمراسلتنا مباشرة."
        }
      ]
    },
    en: {
      title: "Privacy Policy",
      subtitle: "We care about your privacy and protect your data with the highest security standards",
      lastUpdated: "Last Updated: May 2026",
      sections: [
        {
          icon: <Cookie className="w-6 h-6 text-primary" />,
          title: "Use of Cookies",
          content: "We use cookies to improve user experience and analyze traffic. These files help us understand how users interact with our platform and provide personalized content."
        },
        {
          icon: <AlertTriangle className="w-6 h-6 text-primary" />,
          title: "Google AdSense & Analytics",
          content: "Our site uses Google services for data analysis and ads. Google may use cookies to serve ads based on your previous visits. You can manage your ad preferences through your Google account settings."
        },
        {
          icon: <Lock className="w-6 h-6 text-primary" />,
          title: "Data Protection",
          content: "We take strict security measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. We use advanced encryption technologies to protect sensitive information."
        },
        {
          icon: <UserCheck className="w-6 h-6 text-primary" />,
          title: "User Rights",
          content: "You have the right at any time to access your personal data, request its modification or deletion. You can also withdraw your consent to use your data for marketing purposes by contacting us directly."
        }
      ]
    },
    zh: {
      title: "隐私政策",
      subtitle: "我们关心您的隐私，并以最高安全标准保护您的数据",
      lastUpdated: "最后更新：2026年5月",
      sections: [
        {
          icon: <Cookie className="w-6 h-6 text-primary" />,
          title: "使用Cookies",
          content: "我们使用cookies来改善用户体验和分析流量。这些文件帮助我们了解用户如何与我们的平台互动并提供个性化内容。"
        },
        {
          icon: <AlertTriangle className="w-6 h-6 text-primary" />,
          title: "Google AdSense & Analytics",
          content: "我们的网站使用Google服务进行数据分析和广告。Google可能会使用cookies根据您之前的访问来投放广告。您可以通过您的Google帐户设置管理您的广告偏好。"
        },
        {
          icon: <Lock className="w-6 h-6 text-primary" />,
          title: "数据保护",
          content: "我们采取严格的安全措施保护您的个人数据免遭未经授权的访问、更改、披露或破坏。我们使用先进的加密技术保护敏感信息。"
        },
        {
          icon: <UserCheck className="w-6 h-6 text-primary" />,
          title: "用户权利",
          content: "您随时有权访问您的个人数据，要求修改或删除。您也可以通过直接与我们联系撤回您将数据用于营销目的的同意。"
        }
      ]
    }
  };

  const currentTexts = texts[lang as keyof typeof texts];

  return (
    <div className="min-h-screen bg-transparent flex flex-col">
      <SEO />
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-6 pt-28 pb-16 w-full">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="w-12 h-12 rounded-xl bg-[#39218B] text-white border border-[#2878D5]/25 flex items-center justify-center mx-auto mb-5">
            <Shield className="w-6 h-6" strokeWidth={1.5} />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            {currentTexts.title}
          </h1>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto">
            {currentTexts.subtitle}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="rounded-2xl border border-border bg-card p-6 md:p-10 mb-12"
        >
          <p className="inline-block px-3.5 py-1.5 rounded-lg bg-secondary border border-border text-muted-foreground text-xs font-mono mb-8">
            {currentTexts.lastUpdated}
          </p>

          <div className="space-y-10">
            {currentTexts.sections.map((section, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex flex-col sm:flex-row gap-5 items-start"
              >
                <div className="w-11 h-11 rounded-xl bg-[#39218B] text-white border border-[#2878D5]/25 flex items-center justify-center shrink-0">
                  {React.cloneElement(section.icon as React.ReactElement, {
                    className: "w-5 h-5 text-white",
                    strokeWidth: 1.5,
                  })}
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-foreground mb-2">
                    {section.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                    {section.content}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>

      <FooterSection />
    </div>
  );
};

export default PrivacyPolicy;
