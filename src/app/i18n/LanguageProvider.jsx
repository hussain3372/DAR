"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useRef,
} from "react";

const defaultLanguage = "en";

const baseTranslations = {
  en: {
    label: "English",
    dir: "ltr",
    header: {
      about: "About us",
      projects: "Projects",
      catalogue: "Catalogue",
      appointment: "Appointment",
      login: "Login",
      signup: "Signup",
      platform: "Go to DAR Platform",
    },
    home: {
      herosection: {
        trusted: "1200+ trusted customers",
        headline: "Design It Yourself And Control The Price",
        description:
          "Experience Kuwait's first interactive 3D configurator. Customize finishes, set room dimensions, and see real-time pricing before you book.",
        book: "Book Measurements",
        platform: "Go to DAR Platform",
      },
    },
  },
  ar: {
    label: "العربية",
    dir: "rtl",
    header: {
      about: "معلومات عنا",
      projects: "مشاريع",
      catalogue: "كتالوج",
      appointment: " موعد",
      login: "تسجيل الدخول",
      signup: " التسجيل",
      platform: "اذهب إلى منصة دار",
    },
    home: {
      herosection: {
        trusted: "1200+ عميل موثوق",
        headline: "صممه بنفسك وتحكم في السعر",
        description:
          "اختبر أول مُهيئ تفاعلي ثلاثي الأبعاد في الكويت. خصص التشطيبات، وحدد أبعاد الغرفة، وشاهد الأسعار في الوقت الحقيقي قبل الحجز.",
        book: "احجز القياسات",
        platform: "اذهب إلى منصة دار",
      },
    },
  },
};

const LanguageContext = createContext({
  language: defaultLanguage,
  setLanguage: () => {},
  dir: "ltr",
  isRTL: false,
  t: (keyPath) => keyPath,
  availableLanguages: Object.keys(baseTranslations),
  addTranslations: () => {},
});

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(defaultLanguage);
  const [translations, setTranslations] = useState(baseTranslations);
  const hasLoadedFromStorage = useRef(false);

  // Load stored language preference on mount - only once
  useEffect(() => {
    if (hasLoadedFromStorage.current) return;
    
    const stored =
      typeof window !== "undefined"
        ? localStorage.getItem("app_language")
        : null;
    
    if (stored && baseTranslations[stored]) {
      setLanguage(stored);
    }
    
    hasLoadedFromStorage.current = true;
  }, []); // Keep empty dependency array since we only want this to run once

  // Apply language side-effects: html lang/dir and body class
  useEffect(() => {
    if (typeof document === "undefined") return;
    const langConfig = translations[language] || translations[defaultLanguage];
    document.documentElement.setAttribute("lang", language);
    document.documentElement.setAttribute("dir", langConfig.dir);
    document.body.classList.toggle("rtl", langConfig.dir === "rtl");
    try {
      localStorage.setItem("app_language", language);
    } catch {}
  }, [language, translations]);

  const deepMerge = (target, source) => {
    const output = { ...target };
    for (const key of Object.keys(source)) {
      if (
        Object.prototype.toString.call(source[key]) === "[object Object]" &&
        Object.prototype.toString.call(target[key]) === "[object Object]"
      ) {
        output[key] = deepMerge(target[key], source[key]);
      } else {
        output[key] = source[key];
      }
    }
    return output;
  };

  const addTranslations = useMemo(() => {
    return (newTranslations) => {
      setTranslations((prev) => deepMerge(prev, newTranslations));
    };
  }, []); // Memoize the function to prevent unnecessary re-renders

  const value = useMemo(() => {
    const langConfig = translations[language] || translations[defaultLanguage];
    const isRTL = langConfig.dir === "rtl";
    const t = (keyPath) => {
      const parts = keyPath.split(".");
      let node = langConfig;
      for (const part of parts) {
        node = node?.[part];
        if (node == null) break;
      }
      return typeof node === "string" ? node : keyPath;
    };
    return {
      language,
      setLanguage,
      dir: langConfig.dir,
      isRTL,
      t,
      availableLanguages: Object.keys(translations),
      translationsMeta: Object.fromEntries(
        Object.entries(translations).map(([code, conf]) => [
          code,
          { label: conf.label, dir: conf.dir },
        ])
      ),
      addTranslations,
    };
  }, [language, translations, addTranslations]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);