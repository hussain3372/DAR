"use client";
import React, { useEffect } from "react";
import { useLanguage } from "../../i18n/LanguageProvider";

// Translations for ContactHero
const contactHeroTranslations = {
  en: {
    contactHero: {
      title: "/ CONTACT US"
    }
  },
  ar: {
    contactHero: {
      title: "/ اتصل بنا"
    }
  }
};

const ContactHero = () => {
  const { t, addTranslations, language } = useLanguage();

  useEffect(() => {
    addTranslations(contactHeroTranslations);
  }, [addTranslations]);

  return (
    <div className="flex items-center justify-center text-center py-[84px]">
      <h1 className="text-[16px] md:text-[20px] font-normal leading-7">
        {t("contactHero.title")}
      </h1>
    </div>
  );
};

export default ContactHero;