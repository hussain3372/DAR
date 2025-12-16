"use client";

import { useEffect } from "react";
import { useLanguage } from "../../i18n/LanguageProvider";
import Link from "next/link";

// Your design translations
const enviromentTranslations = {
  en: {
    envi: {
      subtitl1: "Crafting Environments",
      subtitl2: "That Inspire",
      title: "It is so Easy to",
      change: "Change",
      mood: "the mood",
      btn: "Book Measurements",
    },
  },
  ar: {
    envi: {
      subtitl1: "تصميم البيئات",
      subtitl2: "التي تلهم",
      title: "من السهل جداً أن",
      change: "تغير",
      mood: "المزاج",
      btn: "قياسات الكتاب",
    },
  },
};

const InteriorHero = () => {
  const { isRTL, t, addTranslations } = useLanguage();

  // Add design translations to the global context
  useEffect(() => {
    addTranslations(enviromentTranslations);
  }, [addTranslations]);

  return (
    <section
      className={`relative h-full flex items-center max-w-[1440px] m-auto pt-[193px] pb-[110px] px-6 sm:px-8 md:px-10 lg:px-20 text-white overflow-hidden bg-cover bg-center bg-no-repeat ${
        isRTL ? "justify-end text-right" : "justify-start text-left"
      }`}
      style={{
        backgroundImage: "url('/images/env-bg.png')",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 max-w-[1500px] mx-auto" />

      <div className="relative w-full">
        {/* Subheading */}
        <div
          className={`mb-3 ${
            isRTL
              ? "sm:mr-[10%] md:mr-[20%] lg:mr-[27%]"
              : "sm:ml-[10%] md:ml-[20%] lg:ml-[27%]"
          }`}
        >
          <p className="text-[26px] font-medium leading-snug tracking-wide text-white">
            {t("envi.subtitl1")}
          </p>
          <p className="text-[26px] font-normal tracking-wide leading-snug text-[#E0FF63]">
            {t("envi.subtitl2")}
          </p>
        </div>

        {/* Main Heading */}
        <div className="text-5xl md:text-6xl lg:text-[7xl] xl:text-[124px] font-semibold leading-tight sm:leading-[64px] md:leading-[88px] xl:leading-[132px] -tracking-wider mb-8 md:mb-12">
          <p className={`mb-2 flex ${isRTL ? "justify-end" : "justify-start"}`}>
            {t("envi.title")}
          </p>
          <p
            className={`block w-full ${
              isRTL
                ? "sm:mr-[10%] md:mr-[20%] lg:mr-[28%]"
                : "sm:ml-[10%] md:ml-[20%] lg:ml-[28%]"
            }`}
          >
            {t("envi.change")}{" "}
            <span className="text-[#E0FF63]">{t("envi.mood")}</span>
          </p>
        </div>

        {/* CTA Button */}
        <div
          className={`${
            isRTL
              ? "sm:mr-[10%] md:mr-[20%] lg:mr-[29%]"
              : "sm:ml-[10%] md:ml-[20%] lg:ml-[29%]"
          }`}
        >
          <Link
            href="/coming-soon"
            className="group inline-flex items-center gap-3 cursor-pointer border border-white hover:border-white/20 px-8 py-4 rounded transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/20"
          >
            {isRTL && (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="13"
                height="13"
                viewBox="0 0 13 13"
                fill="none"
              >
                <path
                  d="M11.0044 3.414L2.3974 12.021L0.983398 10.607L9.5904 2H2.0034V0H13.0034V11H11.0034L11.0044 3.414Z"
                  fill="white"
                />
              </svg>
            )}
            <span className="text-sm sm:text-base font-medium tracking-wide">
              {t("envi.btn")}
            </span>
            {!isRTL && (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="13"
                height="13"
                viewBox="0 0 13 13"
                fill="none"
              >
                <path
                  d="M11.0044 3.414L2.3974 12.021L0.983398 10.607L9.5904 2H2.0034V0H13.0034V11H11.0034L11.0044 3.414Z"
                  fill="white"
                />
              </svg>
            )}
          </Link>
        </div>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 w-full h-24 sm:h-32 bg-gradient-to-t from-black/30 to-transparent" />
    </section>
  );
};

export default InteriorHero;
