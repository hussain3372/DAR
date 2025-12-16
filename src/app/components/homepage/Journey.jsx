"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useLanguage } from "../../i18n/LanguageProvider";

// Translations
const designTranslations = {
  en: {
    design: {
      journeyTitle: "OUR JOURNEY",
      shortdescription:
        "Whether it’s your home, office, or a commercial project, we are always dedicated to bringing your vision to life.",
    },
    journey: [
      {
        heading: "The Beginning",
        title: "2020 - Innovation Born in Crisis",
        text: "During COVID, we built DAR’s first digital system to solve interior design challenges remotely.",
      },
      {
        heading: "Crew Integration",
        title: "2021 - Building Our Core Team",
        text: "As demand grew, we expanded our crew of designers, engineers, and project managers. To deliver faster, more reliable results and bring every skill in-house.",
      },
      {
        heading: "Scaling Operations",
        title: "2022 - Expanding Nationwide",
        text: "We opened new offices and expanded into more regions, ensuring faster service and on-ground support for our clients.",
      },
      {
        heading: "Future Forward",
        title: "2023 - Innovating with AI",
        text: "We started integrating AI-powered solutions to design, plan, and execute projects smarter and faster.",
      },
    ],
  },
  ar: {
    design: {
      journeyTitle: "رحلتنا",
      shortdescription:
        "سواء كان ذلك في منزلك أو مكتبك أو مشروع تجاري، نحن دائمًا ملتزمون بتحقيق رؤيتك.",
    },
    journey: [
      {
        heading: "البداية",
        title: "2020 - الابتكار الذي وُلِد من الأزمة",
        text: "خلال جائحة كوفيد، قمنا ببناء أول نظام رقمي لـ DAR لحل تحديات التصميم الداخلي عن بُعد.",
      },
      {
        heading: "دمج الفريق",
        title: "2021 - بناء فريقنا الأساسي",
        text: "مع تزايد الطلب، قمنا بتوسيع فريقنا من المصممين والمهندسين ومديري المشاريع. لتقديم نتائج أسرع وأكثر موثوقية وجمع كل المهارات في مكان واحد.",
      },
      {
        heading: "توسيع العمليات",
        title: "2022 - التوسع على مستوى الدولة",
        text: "افتتحنا مكاتب جديدة وتوسعنا إلى المزيد من المناطق لضمان خدمة أسرع ودعم ميداني لعملائنا.",
      },
      {
        heading: "المستقبل",
        title: "2023 - الابتكار بالذكاء الاصطناعي",
        text: "بدأنا في دمج الحلول المدعومة بالذكاء الاصطناعي لتصميم وتخطيط وتنفيذ المشاريع بشكل أذكى وأسرع.",
      },
    ],
  },
};

export default function Journey() {
  const { t, addTranslations, language } = useLanguage();

  useEffect(() => {
    addTranslations(designTranslations);
  }, [addTranslations]);

  // Images for right side slideshow
  const images = [
    "/images/slider1.png",
    "/images/slider2.png",
    "/images/slider3.png",
    "/images/slider4.png",
    "/images/slider5.png",
    "/images/slider6.png",
  ];

  const [currentImage, setCurrentImage] = useState(0);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(true);
      setTimeout(() => {
        setCurrentImage((prev) => (prev + 1) % images.length);
        setFade(false);
      }, 500);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  const journeyData = designTranslations[language].journey;

  return (
    <div className="pt-16 px-4 md:px-[75px] max-w-[1440px] mx-auto">
      {/* Section Heading */}
      <div className="flex flex-col justify-center items-center px-4 text-center">
        <h2 className="text-center text-[16px] font-bold leading-5 text-[#333333] mb-[20px] tracking-[1px]">
          {t("design.journeyTitle")}
        </h2>
        <h3 className="max-w-[1086px] text-center text-[30px] md:text-[48px] font-medium text-[#222222] leading-10 sm:leading-[56px]">
          {t("design.shortdescription")}
        </h3>
      </div>

      {/* Timeline Container */}
      <div className="flex flex-col md:flex-col lg:flex-row justify-between lg:items-center py-[40px] lg:py-[73px] gap-8">
        {/* Timeline */}
        <div className="overflow-y-auto max-h-[550px] scrollbar-hide">
          <div className="relative border-l-4 border-[#054E45] ml-4">
            {journeyData.map((item, index) => (
              <div
                key={index}
                className="mb-[100px] md:mb-[175px] ml-8 flex flex-col md:flex-row gap-6 md:gap-8 items-start"
              >
                <div className="absolute -left-[10px] bg-white border-2 border-black shadow-2xl rounded-full h-4 w-4"></div>

                <div className="flex-1">
                  <h3 className="text-[#222222] text-[14px] md:text-[20px] font-normal leading-[24px] md:leading-[28px]">
                    {item.heading}
                  </h3>
                  <h2 className="font-bold text-[20px] md:text-[32px] leading-[30px] md:leading-[36px] text-green-800">
                    {item.title}
                  </h2>
                  <p className="font-normal max-w-[750px] text-[14px] md:text-[18px] leading-[24px] md:leading-[28px] text-[#222222CC]">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Slideshow */}
        <div className="relative w-full flex justify-center lg:justify-end">
          <Image
            key={images[currentImage]}
            src={images[currentImage]}
            alt="Journey Slideshow"
            width={500}
            height={624}
            className={`w-full max-w-[400px] md:max-w-[500px] lg:max-h-[624px] rounded-lg transition-opacity duration-500 ${
              fade ? "opacity-0" : "opacity-100"
            }`}
          />
        </div>
      </div>
    </div>
  );
}
