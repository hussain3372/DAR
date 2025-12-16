import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../i18n/LanguageProvider";

// Your design translations
const designTranslations = {
  en: {
    design: {
      title: "DEMO WALKTHROUGH",
      shortdescription:
        "See how easy it is to design your furniture online in minutes with DAR’s technology platform.",
    },
  },
  ar: {
    design: {
      title: "عرض توضيحي",
      shortdescription:
       "شاهد مدى سهولة تصميم أثاثك عبر الإنترنت في دقائق باستخدام منصة تكنولوجيا DAR.",
    },
  },
};

export default function Video() {
  const { t, addTranslations } = useLanguage();

  // Add design translations to the global context when component mounts
  useEffect(() => {
    addTranslations(designTranslations);
  }, [addTranslations]);

  const videoRef = useRef(null); // ✅ plain JS ref
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className="pt-[60px]">
      {/* Heading Section */}
      <div className="flex justify-center flex-col items-center">
        <h3 className="text-center text-[16px] font-bold leading-5 text-[#333333] mb-[20px] tracking-[1px]">
           {t("design.title")}
        </h3>
        <h2 className="max-w-[926px] text-center text-[30px] md:text-[48px] font-medium text-[#222222] leading-10 sm:leading-[56px]">
          {t("design.shortdescription")}
        </h2>
      </div>

      {/* Video Section */}
      <div className="flex justify-center pb-[60px]">
        <div className="mt-[60px] sm:mt-[76px] bg-[#eff7e7] p-[16px] rounded-lg shadow-md max-w-[1254px]">
          <div className="flex justify-center relative">
            <video
              ref={videoRef}
              controls
              src="/videos/vid.mp4"
              className="rounded-lg shadow-lg w-[1254px]"
            />

            {/* Custom Play Button Overlay */}
            {!isPlaying && (
              <button
                onClick={handlePlay}
                className="absolute inset-0 flex items-center justify-center"
              >
                <Image
                  src="/images/play.png"
                  width={72}
                  height={72}
                  alt="play"
                />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
