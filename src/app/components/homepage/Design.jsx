import React, { useEffect } from "react";
import Image from "next/image";
import { useLanguage } from "../../i18n/LanguageProvider";
import Link from "next/link";

// Your design translations
const designTranslations = {
  en: {
    design: {
      buttons: {
        crew: "Book DAR Crew",
        measurements: "Book Measurements",
        track: "Track Your Order",
      },
      proud: "Design Your Space Your Way",
      prouddescription:
        "Bring your ideas to life, create custom furniture tailored to your room.",

      cta: "Click to Go to DAR Platform",
    },
  },
  ar: {
    design: {
      buttons: {
        crew: "احجز طاقم دار",
        measurements: "احجز القياسات",
        track: "تتبع طلبك",
      },
      proud: "صمم مساحتك بطريقتك",
      prouddescription:
        "حوّل أفكارك إلى واقع، وأنشئ أثاثًا مخصصًا ليناسب غرفتك.",

      cta: "اضغط للذهاب إلى منصة دار",
    },
  },
};

export default function Design() {
  const { language, isRTL, t, addTranslations } = useLanguage();

  // Add design translations to the global context when component mounts
  useEffect(() => {
    addTranslations(designTranslations);
  }, [addTranslations]);

  const buttons = [
    { icon: "/images/contact.png", text: t("design.buttons.crew") },
    { icon: "/images/contact1.png", text: t("design.buttons.measurements") },
    { icon: "/images/contact2.png", text: t("design.buttons.track") },
  ];

  return (
    <div
      className={`flex flex-col lg:flex-row gap-8 md:gap-[32px] justify-center py-8 md:py-[60px] px-4 bg-[#F1F1F1] ${
        isRTL ? "md:flex-row-reverse" : ""
      }`}
    >
      {/* Buttons */}
      <div className="flex flex-wrap md:flex-nowrap lg:flex-col order-2 md:order-1 justify-between gap-2 lg:gap-[46px] w-full md:w-auto">
        {buttons.map((item, index) => (
          <Link
            href="/coming-soon"
            key={index}
            className="w-full lg:w-[270px] cursor-pointer h-[56px] md:h-[64px] border-2 border-[#054E45] flex justify-center items-center gap-3"
          >
            <Image
              alt={item.text}
              width={24}
              height={24}
              src={item.icon}
              className="shrink-0"
            />
            <p className="text-[#054E45] font-regular text-[16px]">
              {item.text}
            </p>
          </Link>
        ))}
      </div>

      {/* Green Section */}
      <div className="flex flex-col order-1 md:order-2 md:flex-row bg-[#054E45] p-6 md:p-[32px] gap-6 md:gap-[39px] w-full md:w-auto">
        <div className="flex-1">
          <h3 className="font-light text-white text-[24px] md:text-[40px] leading-[32px] md:leading-[48px]">
            {t("design.proud")}
          </h3>

          <p className="font-light text-white text-[14px] md:text-[16px] leading-5 max-w-full md:max-w-[400px] mt-5">
            {t("design.prouddescription")}
          </p>

          <Link
            href="/coming-soon"
            className="primary-btn w-fit flex gap-2 px-4 py-2 mt-10"
          >
            <p>{t("design.cta")}</p>
            <Image
              src="/images/arrow-up.png"
              alt="arrow"
              height={20}
              width={20}
            />
          </Link>
        </div>

        <div className="flex justify-center md:justify-end items-center">
          <Image
            src="/images/space.png"
            alt="logo"
            height={184}
            width={180}
            className="w-[120px] md:w-[180px] max-w-[184px] max-h-[184px]"
          />
        </div>
      </div>
    </div>
  );
}
