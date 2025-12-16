import Image from "next/image";
import React, { useEffect } from "react";

import { useLanguage } from "../../i18n/LanguageProvider";

// Your design translations
const designTranslations = {
  en: {
    design: {
      proudTitle: "WHY CHOOSE DAR",
      description:
        "We craft experiences that transform your living space into a reflection of your style.",
    },
    card1: {
      card1Title: "Transparent Pricing",
      card1Description:
        "Instantly view costs as you design no hidden fees. Every choice you make updates pricing in real-time so you stay in full control of your budget.",
    },
    card2: {
      card2Title: "Design It Your Way",
      card2Description:
        "From dimensions to finishes, create furniture that matches your exact style and needs. With DAR, you’re not limited to templates — you’re the designer.",
    },
    card3: {
      card3Title: "Faster Process",
      card3Description:
        "Skip the back-and-forth with contractors. Our smart platform reduces design and approval time from weeks to just a few clicks.",
    },
    card4: {
      card4Title: "Track Projects Online",
      card4Description:
        "Track your projects, approvals, and updates seamlessly online. Whether on desktop, tablet, or mobile — your designs go wherever you go.",
    },
    card5: {
      card5Title: "Trusted Delivery",
      card5Description:
        "From production to installation, DAR ensures your furniture is delivered and set up with precision, giving you peace of mind from start to finish.",
    },
  },
  ar: {
    design: {
      proudTitle: "لماذا تختار دار",
      description: "نحن نصنع تجارب تحول مساحتك المعيشية إلى انعكاس لأسلوبك.",
    },
    card1: {
      card1Title: "أسعار شفافة",
      card1Description:
        "عرض التكاليف على الفور أثناء التصميم، لا توجد رسوم مخفية. كل اختيار تقوم به يحدث تحديثات في الأسعار في الوقت الحقيقي حتى تبقى في السيطرة الكاملة على ميزانيتك.",
    },
    card2: {
      card2Title: "صممه بالطريقة التي تريدها",
      card2Description:
        "من الأبعاد إلى التشطيبات، ابتكر أثاثًا يناسب أسلوبك واحتياجاتك بدقة. مع دار، لست مقيدًا بالقوالب — أنت المصمم.",
    },
    card3: {
      card3Title: "عملية أسرع",
      card3Description:
        "تجنب الذهاب والإياب مع المقاولين. منصتنا الذكية تقلل من وقت التصميم والموافقة من أسابيع إلى مجرد بضع نقرات.",
    },
    card4: {
      card4Title: "تتبع المشاريع عبر الإنترنت",
      card4Description:
        "تتبع مشاريعك، والموافقات، والتحديثات بسلاسة عبر الإنترنت. سواء على الكمبيوتر المكتبي أو الجهاز اللوحي أو الهاتف المحمول، تصاميمك تذهب أينما ذهبت.",
    },
    card5: {
      card5Title: "تسليم موثوق",
      card5Description:
        "من الإنتاج إلى التركيب، تضمن دار أن يتم تسليم أثاثك وتركيبه بدقة، مما يمنحك راحة البال من البداية إلى النهاية.",
    },
  },
};

export default function Experience() {
  const { isRTL, t, addTranslations } = useLanguage();

  // Add design translations to the global context when component mounts
  useEffect(() => {
    addTranslations(designTranslations);
  }, [addTranslations]);
  return (
    <div className="bg-[#f1f1f1]">
      <div className="max-w-[1440px] mx-auto  py-[60px] px-[20px] md:px-[40px] lg:px-[80px]">
        <div className="flex flex-col items-center justify-center mb-[60px]">
          <h2 className=" text-[16px] font-bold tracking-wider uppercase mb-[24px]">
            {t("design.proudTitle")}
          </h2>
          <h3 className="text-[30px] sm:text-[40px] max-w-[926px] w-full text-center md:text-[48px] font-medium text-[#222222] leading-10 sm:leading-[50px] md:leading-[56px]">
            {t("design.description")}
          </h3>
        </div>

        {/* Correct Layout: 2-1-2 grid */}
        <div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px]">
          {/* Left Column - 2 cards stacked */}
          <div className="flex flex-col gap-[30px]">
            {/* Transparent Pricing */}
            <div className="bg-white rounded-sm p-[28px] shadow-sm flex-1">
              <div className="w-[50px] h-[50px] rounded-full flex items-center justify-center mb-[20px]">
                <Image
                  width={60}
                  height={60}
                  alt="Why choose us"
                  src="/images/choose1.png"
                />
              </div>
              <h4 className="text-[20px] md:text-[24px] font-semibold text-[#222] mb-[12px] leading-[28px] md:leading-[32px]">
                {t("card1.card1Title")}
              </h4>
              <p className="text-[16px] text-[#222222] opacity-80 leading-[22px] md:leading-[24px]">
                {t("card1.card1Description")}
              </p>
            </div>

            {/* Design It Your Way */}
            <div className="bg-white rounded-sm p-[28px] shadow-sm flex-1">
              <div className="w-[50px] h-[50px] rounded-full flex items-center justify-center mb-[20px]">
                <Image
                  width={60}
                  height={60}
                  alt="Why choose us"
                  src="/images/choose2.png"
                />
              </div>
              <h4 className="text-[20px] md:text-[24px] font-semibold text-[#222] mb-[12px] leading-[28px] md:leading-[32px]">
                {t("card2.card2Title")}
              </h4>
              <p className="text-[16px] text-[#222222] opacity-80 leading-[22px] md:leading-[24px]">
                {t("card2.card2Description")}
              </p>
            </div>
          </div>

          {/* Middle Column - 1 tall card */}
          <div className="flex">
            <div className="bg-white rounded-sm p-[28px] md:p-[32px] shadow-sm flex-1 flex flex-col justify-between items-start">
              <Image
                width={100}
                height={100}
                alt="Why choose us"
                src="/images/choose3.png"
                className="h-[50px] sm:h-[100px] w-[50px] sm:w-[100px]"
              />
              <div className="flex flex-col items-start mt-4 md:mt-0">
                <h4 className="text-[18px] md:text-[20px] font-semibold text-[#2d2d2d] mb-[8px] md:mb-[11px]">
                  {t("card3.card3Title")}
                </h4>
                <p className="text-[16px] text-[#222222] opacity-80 leading-[22px] md:leading-[24px]">
                  {t("card3.card3Description")}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - 2 cards stacked */}
          <div className="flex flex-col gap-[30px]">
            {/* Track Projects Online */}
            <div className="bg-white rounded-sm p-[28px] shadow-sm flex-1">
              <div className="w-[50px] h-[50px] bg-[#2d5a4a] rounded-full flex items-center justify-center mb-[20px]">
                <Image
                  width={60}
                  height={60}
                  alt="Why choose us"
                  src="/images/choose4.png"
                />
              </div>
              <h4 className="text-[20px] md:text-[24px] font-semibold text-[#222] mb-[12px] leading-[28px] md:leading-[32px]">
                {t("card4.card4Title")}
              </h4>
              <p className="text-[16px] text-[#222222] opacity-80 leading-[22px] md:leading-[24px]">
                {t("card4.card4Description")}
              </p>
            </div>

            {/* Trusted Delivery */}
            <div className="bg-white rounded-sm p-[28px] shadow-sm flex-1">
              <div className="w-[50px] h-[50px] bg-[#2d5a4a] rounded-full flex items-center justify-center mb-[20px]">
                <Image
                  width={60}
                  height={60}
                  alt="Why choose us"
                  src="/images/choose5.png"
                />
              </div>
              <h4 className="text-[20px] md:text-[24px] font-semibold text-[#222] mb-[12px] leading-[28px] md:leading-[32px]">
                {t("card5.card5Title")}
              </h4>
              <p className="text-[16px] text-[#222222] opacity-80 leading-[22px] md:leading-[24px]">
                {t("card5.card5Description")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
