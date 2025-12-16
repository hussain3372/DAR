"use client";
import React, { useEffect } from "react";
import Image from "next/image";
import { useLanguage } from "../../i18n/LanguageProvider";

const howItWorksTranslations = {
  en: {
    howItWorks: {
      sectionTitle: "HOW IT WORKS",
      header:
        "From idea to installation, DAR makes the journey effortless and transparent.",
      phases: [
        {
          title: "Booking Phase",
          description:
            "Schedule a visit or start designing online to begin your furniture journey of your own design and style.",
          img: "/images/1st.png",
        },
        {
          title: "Measurement Phase",
          description:
            "Our team measures your space to ensure your desired furniture is a perfect fit.",
          img: "/images/2nd.png",
        },
        {
          title: "Design Phase",
          description:
            "Use the DAR platform to design in 3D, customize materials, and see live pricing.",
          img: "/images/3rd.png",
        },
        {
          title: "Approval Phase",
          description:
            "Review the design, confirm details, and get instant cost transparency. No hidden fees or costs.",
          img: "/images/4th.png",
        },
        {
          title: "Production Phase",
          description:
            "Your design is crafted with high-quality materials and are crafted by expert workmanship.",
          img: "/images/5th.png",
        },
        {
          title: "Delivery & Installation",
          description:
            "DAR delivers and installs your furniture, for you at your doorstep, ready to use hassle free.",
          img: "/images/6th.png",
        },
      ],
    },
  },
  ar: {
    howItWorks: {
      sectionTitle: "كيف يعمل",
      header: "من الفكرة إلى التركيب، تجعل DAR الرحلة سهلة وشفافة.",
      phases: [
        {
          title: "مرحلة الحجز",
          description:
            "حدد موعدًا للزيارة أو ابدأ التصميم عبر الإنترنت لبدء رحلة أثاثك بأسلوبك الخاص.",
          img: "/images/1st.png",
        },
        {
          title: "مرحلة القياس",
          description:
            "يقوم فريقنا بقياس مساحتك لضمان أن الأثاث الذي تريده يناسب تمامًا.",
          img: "/images/2nd.png",
        },
        {
          title: "مرحلة التصميم",
          description:
            "استخدم منصة DAR للتصميم ثلاثي الأبعاد، تخصيص المواد، ورؤية الأسعار مباشرة.",
          img: "/images/3rd.png",
        },
        {
          title: "مرحلة الموافقة",
          description:
            "راجع التصميم، أكد التفاصيل، واحصل على شفافية فورية في التكلفة. لا رسوم أو تكاليف مخفية.",
          img: "/images/4th.png",
        },
        {
          title: "مرحلة الإنتاج",
          description:
            "يتم تصنيع تصميمك باستخدام مواد عالية الجودة وبحرفية خبراء.",
          img: "/images/5th.png",
        },
        {
          title: "مرحلة التسليم والتركيب",
          description:
            "تقوم DAR بتسليم وتركيب أثاثك عند باب منزلك، جاهز للاستخدام بدون متاعب.",
          img: "/images/6th.png",
        },
      ],
    },
  },
};

export default function HowItWorks() {
  const { t, addTranslations, language } = useLanguage();

  // register translations (still fine to call)
  useEffect(() => {
    addTranslations(howItWorksTranslations);
  }, [addTranslations]);

  // Get the translated block directly from our translations object using current language.
  // This avoids t(...) bracket/index issues and race conditions.
  const lang = language || "en";
  const translatedBlock =
    (howItWorksTranslations[lang] && howItWorksTranslations[lang].howItWorks) ||
    howItWorksTranslations.en.howItWorks;

  const phases = translatedBlock.phases;
  const sectionTitle = translatedBlock.sectionTitle;
  const header = translatedBlock.header;

  return (
    <div className="bg-gray-100 py-10 sm:py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-start text-[16px] font-bold leading-5 text-[#333333] mb-[20px] tracking-[1px]">
            {sectionTitle}
          </h2>
          <p className="max-w-[926px] text-start text-[30px] md:text-[48px] font-medium text-[#222222] leading-10 sm:leading-[56px]">
            {header}
          </p>
        </div>

        {/* Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {phases.map((phase, idx) => (
            <div key={idx} className="flex bg-white rounded-2xl flex-col">
              {/* Phase Button */}
              <div className="bg-[#054E45] text-white p-[12px] rounded-2xl mb-6 flex items-center">
                <Image
                  src={phase.img}
                  alt={phase.title}
                  width={48}
                  height={48}
                />
                <span className="font-semibold text-[24px] leading-[28px]">
                  {phase.title}
                </span>
              </div>

              {/* Description */}
              <p className="text-gray-700 text-[18px] leading-[26px]  max-w-[360px] px-[24px] pt-[36px] pb-[60px]">
                {phase.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
