"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useLanguage } from "../../i18n/LanguageProvider";

const technologyTranslations = {
  en: {
    technology: {
      sectionTitle: "POWERED BY TECHNOLOGY",
      header:
        "Kuwait’s first 3D furniture design technology that brings your furniture from design to life.",
      leftTitle1: "3D FURNITURE DESIGN",
      leftTitle2: "INSTANT UPDATES",
      leftTitle3: "SEAMLESS-",
      leftTitle4: "PROCESS",
      description:
        "Easily visualize your ideas in an interactive 3D environment. Change dimensions, finishes, and layouts with a few clicks, no technical skills required.",
      highlight:
        "With DAR, technology transforms the traditional furniture journey into a smart, interactive, and stress-free process.",
      slideText: "3D FURNITURE DESIGN INSTANT SEAMLESS",
      images: [
        { src: "/images/slide1.png", alt: "3D furniture" },
        { src: "/images/slide2.png", alt: "Instant updates" },
        { src: "/images/slide3.png", alt: "Seamless process" },
      ],
    },
  },
  ar: {
    technology: {
      sectionTitle: "مدعوم بالتكنولوجيا",
      header:
        "أول تقنية تصميم أثاث ثلاثي الأبعاد في الكويت التي تحول أثاثك من التصميم إلى الحياة.",
      leftTitle1: "تصميم أثاث ثلاثي الأبعاد",
      leftTitle2: "تحديثات فورية",
      leftTitle3: "عملية",
      leftTitle4: "سلسة",
      description:
        "تخيل أفكارك بسهولة في بيئة ثلاثية الأبعاد تفاعلية. قم بتغيير الأبعاد والتشطيبات والتخطيطات ببضع نقرات، دون الحاجة إلى مهارات تقنية.",
      highlight:
        "مع DAR، تحول التكنولوجيا رحلة الأثاث التقليدية إلى عملية ذكية وتفاعلية وخالية من التوتر.",
      slideText: "تصميم أثاث ثلاثي الأبعاد تحديثات فورية عملية سلسة",
      images: [
        { src: "/images/slide1.png", alt: "أثاث ثلاثي الأبعاد" },
        { src: "/images/slide2.png", alt: "تحديثات فورية" },
        { src: "/images/slide3.png", alt: "عملية سلسة" },
      ],
    },
  },
};

const Technology = () => {
  const { t, addTranslations } = useLanguage();
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    addTranslations(technologyTranslations);
  }, [addTranslations]);

  const images = [
    { src: "/images/slide1.png", alt: "3D furniture" },
    { src: "/images/slide2.png", alt: "Instant updates" },
    { src: "/images/slide3.png", alt: "Seamless process" },
  ];
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveImage((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="bg-[#141414] text-white py-20 px-[20px] sm:px-[30px]">
      <div className="max-w-[1440px] m-auto">
        <div className="flex flex-col justify-center items-center px-4 text-center">
          <h2 className="text-center text-[16px] font-bold leading-5 mb-[20px] tracking-[1px]">
            {t("technology.sectionTitle")}
          </h2>
          <h3 className="max-w-[956px] text-center text-[30px] md:text-[48px] font-medium leading-10 sm:leading-[56px]">
            {t("technology.header")}
          </h3>
        </div>

        <div className="mt-[60px]">
          <div className="border border-[#E0FF6366] grid grid-cols-1 lg:grid-cols-12">
            {/* Left section */}
            <div className="col-span-1 lg:col-span-8 overflow-hidden">
              <div className="pt-[40px] pb-8 px-4 sm:px-6 md:px-8 flex flex-col md:flex-row justify-between items-start gap-6">
                <div className="max-w-full md:max-w-[550px] w-full">
                  <h2 className="text-[24px] sm:text-[32px] md:text-[40px] font-medium leading-tight md:leading-[44px]">
                    {t("technology.leftTitle1")}
                  </h2>
                  <h3 className="text-[20px] sm:text-[28px] md:text-[40px] font-medium leading-tight opacity-40 md:leading-[44px]">
                    {t("technology.leftTitle2")}
                  </h3>
                  <p className="text-[20px] sm:text-[28px] md:text-[40px] font-medium leading-tight opacity-40 md:leading-[44px]">
                    {t("technology.leftTitle3")}
                  </p>
                  <p className="text-[20px] sm:text-[28px] md:text-[40px] font-medium leading-tight opacity-40 md:leading-[44px]">
                    {t("technology.leftTitle4")}
                  </p>
                </div>

                <div>
                  <p className="max-w-full md:max-w-[320px] w-full opacity-80 font-normal text-[14px] sm:text-[16px] leading-5 sm:leading-6">
                    {t("technology.description")}
                  </p>
                </div>
              </div>

              <div className="my-6 sm:my-8 border-y border-x-0 py-[9px] px-2 sm:px-0 flex items-center justify-center text-center border-y-[rgba(224,255,99,0.4)]">
                <p className="text-[#E0FF63] font-normal leading-4 sm:leading-5 text-[12px] sm:text-[14px] max-w-[408px] w-full">
                  {t("technology.highlight")}
                </p>
              </div>

              {/* Animated sliding text */}
              <div className="pl-4 sm:pl-6 md:pl-8 pt-6 sm:pt-8 pb-6 sm:pb-7 animate-slide-text-ltr">
                <p className="text-[48px] sm:text-[96px] md:text-[172px] font-semibold leading-[1.1] text-[#2D2D2D] whitespace-nowrap">
                  {t("technology.slideText")}
                </p>
              </div>
            </div>

            {/* Right section with fading image */}
            <div className="col-span-1 lg:col-span-4 relative w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-full">
              {images.map((img, index) => (
                <Image
                  key={index}
                  src={img.src}
                  alt={img.alt}
                  fill
                  className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 ${
                    activeImage === index ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Technology;
