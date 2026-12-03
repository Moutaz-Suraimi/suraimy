import React, { useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { FileText, Scale, Ban, Copyright, AlertOctagon } from "lucide-react";
import FooterSection from "@/components/FooterSection";
import Navbar from "@/components/Navbar";
import SEO from "@/components/SEO";

const TermsOfUse = () => {
  const { lang } = useLanguage();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const texts = {
    ar: {
      title: "شروط الاستخدام",
      subtitle: "يرجى قراءة هذه الشروط بعناية قبل استخدام خدمات منصة Suriix",
      lastUpdated: "آخر تحديث: مايو 2026",
      sections: [
        {
          icon: <Scale className="w-6 h-6 text-primary" />,
          title: "شروط استخدام المنصة",
          content: "باستخدامك لمنصة Suriix، فإنك توافق على الالتزام بهذه الشروط والأحكام. يحق لنا تعديل هذه الشروط في أي وقت، ويعتبر استمرارك في استخدام خدماتنا موافقة على التعديلات الجديدة. يجب أن تكون دقيقاً وصادقاً في جميع المعلومات المقدمة لنا."
        },
        {
          icon: <Ban className="w-6 h-6 text-primary" />,
          title: "منع إساءة الاستخدام",
          content: "يُمنع منعاً باتاً استخدام خدماتنا لأي أغراض غير قانونية أو ضارة أو تنتهك حقوق الآخرين. يشمل ذلك إرسال رسائل مزعجة (سبام)، محاولة اختراق أنظمتنا، أو نشر محتوى مسيء أو عنصري من خلال المنصات التي نطورها لك."
        },
        {
          icon: <Copyright className="w-6 h-6 text-primary" />,
          title: "حقوق الملكية",
          content: "جميع المحتويات والأكواد والتصاميم التي نقدمها في إطار مشاريعنا محفوظة الحقوق لمنصة Suriix حتى يتم تسليمها بالكامل ودفع كامل المستحقات. لا يحق للعميل إعادة بيع القوالب أو الأكواد الأساسية كمنتجات منفصلة دون موافقة خطية."
        },
        {
          icon: <AlertOctagon className="w-6 h-6 text-primary" />,
          title: "حدود المسؤولية",
          content: "نسعى جاهدين لتقديم أفضل الخدمات والنتائج، لكننا لا نضمن نتائج محددة (مثل أرقام المبيعات) كجزء من خدمات التسويق، لأنها تعتمد على ظروف السوق. منصة Suriix غير مسؤولة عن أي خسائر غير مباشرة أو تبعية ناتجة عن استخدام خدماتنا أو انقطاعها لظروف خارجة عن إرادتنا."
        }
      ]
    },
    en: {
      title: "Terms of Use",
      subtitle: "Please read these terms carefully before using Suriix platform services",
      lastUpdated: "Last Updated: May 2026",
      sections: [
        {
          icon: <Scale className="w-6 h-6 text-primary" />,
          title: "Platform Terms of Use",
          content: "By using the Suriix platform, you agree to be bound by these terms and conditions. We reserve the right to modify these terms at any time, and your continued use of our services constitutes acceptance of the new amendments. You must be accurate and truthful in all information provided to us."
        },
        {
          icon: <Ban className="w-6 h-6 text-primary" />,
          title: "Prevention of Abuse",
          content: "It is strictly prohibited to use our services for any illegal, harmful purposes or to violate the rights of others. This includes sending spam, attempting to hack our systems, or publishing offensive or racist content through the platforms we develop for you."
        },
        {
          icon: <Copyright className="w-6 h-6 text-primary" />,
          title: "Intellectual Property",
          content: "All content, codes, and designs we provide as part of our projects are copyrighted to Suriix until fully delivered and fully paid. The client does not have the right to resell base templates or codes as separate products without written consent."
        },
        {
          icon: <AlertOctagon className="w-6 h-6 text-primary" />,
          title: "Limitation of Liability",
          content: "We strive to provide the best services and results, but we do not guarantee specific outcomes (such as sales figures) as part of marketing services, as they depend on market conditions. Suriix is not liable for any indirect or consequential losses resulting from the use of our services or their interruption due to circumstances beyond our control."
        }
      ]
    },
    zh: {
      title: "使用条款",
      subtitle: "在使用Suriix平台服务之前，请仔细阅读这些条款",
      lastUpdated: "最后更新：2026年5月",
      sections: [
        {
          icon: <Scale className="w-6 h-6 text-primary" />,
          title: "平台使用条款",
          content: "使用Suriix平台即表示您同意遵守这些条款和条件。我们保留随时修改这些条款的权利，您继续使用我们的服务即构成对新修订的接受。您提供给我们的所有信息必须准确真实。"
        },
        {
          icon: <Ban className="w-6 h-6 text-primary" />,
          title: "防止滥用",
          content: "严禁将我们的服务用于任何非法、有害目的或侵犯他人权利。这包括发送垃圾邮件、试图黑入我们的系统，或通过我们为您开发的平台发布冒犯性或种族主义内容。"
        },
        {
          icon: <Copyright className="w-6 h-6 text-primary" />,
          title: "知识产权",
          content: "在我们项目范围内提供的所有内容、代码和设计均受Suriix版权保护，直到完全交付并全额付款。未经书面同意，客户无权将基础模板或代码作为独立产品转售。"
        },
        {
          icon: <AlertOctagon className="w-6 h-6 text-primary" />,
          title: "责任限制",
          content: "我们努力提供最好的服务和结果，但我们不保证作为营销服务一部分的特定结果（如销售数据），因为它们取决于市场条件。对于因使用我们的服务或因超出我们控制范围的情况而中断而导致的任何间接或后果性损失，Suriix不承担责任。"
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
            <FileText className="w-6 h-6" strokeWidth={1.5} />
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

export default TermsOfUse;
