"use client";
import React, { useRef, useEffect } from "react";
import Image from "next/image";
import { useLanguage } from "../../i18n/LanguageProvider";
import { testimonialTranslations } from "../translation/testimonials.js";

const Testimonial = () => {
  const swiperRef = useRef(null);
  const { isRTL, t, addTranslations, language } = useLanguage();

  useEffect(() => {
    addTranslations(testimonialTranslations);
  }, [addTranslations]);

  const testimonials = testimonialTranslations[language].testimonials;

  useEffect(() => {
    const loadSwiper = () => {
      const init = () => {
        if (window.Swiper && swiperRef.current) {
          if (swiperRef.current.swiper) {
            swiperRef.current.swiper.destroy(true, true);
          }

          new window.Swiper(swiperRef.current, {
            slidesPerView: 1,
            loop: true,
            speed: 700,
            navigation: {
              nextEl: ".next-btn",
              prevEl: ".prev-btn",
            },
            keyboard: { enabled: true },
          });
        }
      };

      if (!window.Swiper) {
        const swiperCSS = document.createElement("link");
        swiperCSS.rel = "stylesheet";
        swiperCSS.href =
          "https://cdnjs.cloudflare.com/ajax/libs/Swiper/11.0.5/swiper-bundle.min.css";
        document.head.appendChild(swiperCSS);

        const swiperJS = document.createElement("script");
        swiperJS.src =
          "https://cdnjs.cloudflare.com/ajax/libs/Swiper/11.0.5/swiper-bundle.min.js";
        swiperJS.onload = init;
        document.body.appendChild(swiperJS);
      } else {
        init();
      }
    };

    loadSwiper();
  }, []);

  return (
    <section className="bg-white text-black py-12">
      <div className="max-w-[1440px] mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start gap-8 mb-8">
          <div className="w-full md:w-1/3">
            <p className="text-[16px] font-bold leading-5 text-[#000] mb-6">
              {t("section.title")}
            </p>
            <p className="text-[#222222] opacity-60 text-[16px] font-medium leading-5 max-w-[300px]">
              {t("section.subtitle")}
            </p>
          </div>
          <div className="w-full md:w-2/3"></div>
        </div>

        {/* Swiper */}
        <div className="relative">
          <div ref={swiperRef} className="swiper">
            <div className="swiper-wrapper">
              {testimonials.map((t) => (
                <div key={t.id} className="swiper-slide">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    {/* Left column */}
                    <div className="col-span-1 lg:col-span-3 flex lg:block items-center lg:items-start gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-[96px] h-[96px] rounded-full overflow-hidden shrink-0">
                          <Image
                            src={t.avatar || "/images/avatar1.png"}
                            alt={t.name}
                            width={96}
                            height={96}
                            className="object-cover w-full h-full"
                          />
                        </div>
                        <div className="hidden lg:block">
                          <p className="font-semibold text-[16px] leading-5 text-[#222]">
                            {t.name}
                          </p>
                          <p className="text-[16px] text-[#222] opacity-60 font-medium leading-5">
                            {t.role}
                          </p>
                        </div>
                      </div>
                      <div className="lg:hidden ml-2">
                        <p className="font-semibold text-[#222]">{t.name}</p>
                        <p className="text-sm text-gray-500">{t.role}</p>
                      </div>
                    </div>

                    {/* Right column */}
                    <div className="col-span-1 lg:col-span-9">
                      <div className="relative">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="36"
                          height="35"
                          viewBox="0 0 36 35"
                          fill="none"
                        >
                          <path
                            d="M15.6278 1.94141V12.9414C15.6278 18.2214 14.4728 22.7314 12.1628 26.4714C9.85281 30.2114 6.25948 32.5214 1.38281 33.4014V26.5814C4.20614 26.1414 6.13115 25.0047 7.15781 23.1714C8.12031 21.4114 8.60156 18.8814 8.60156 15.5814L13.3178 16.6814H1.57531V1.94141H15.6278ZM34.4928 1.94141V12.9414C34.4928 18.2214 33.3378 22.7314 31.0278 26.4714C28.7178 30.2114 25.1244 32.5214 20.2478 33.4014V26.5814C23.0712 26.1414 24.9962 25.0047 26.0228 23.1714C26.9853 21.4114 27.4666 18.8814 27.4666 15.5814L32.1828 16.6814H20.4403V1.94141H34.4928Z"
                            fill="#054E45"
                          />
                        </svg>

                        <h3 className="mt-2 text-2xl md:text-4xl lg:text-[40px] font-bold text-[#111] leading-tight max-w-[900px]">
                          {t.quote}
                        </h3>
                        <p className="mt-4 text-[20px] text-[#222] opacity-60 max-w-[553px]">
                          {t.detail}
                        </p>

                        {/* Navigation buttons */}
                        {isRTL ? (
                          <div className="mt-8 flex items-center gap-4">
                            <button
                              aria-label="Next testimonial"
                              className="next-btn w-[46px] h-[46px] rounded-full bg-[#E0FF63] flex items-center justify-center shadow-md hover:bg-[#d4f056] transition-colors duration-200 cursor-pointer"
                            >
                              <Image
                                src="/images/right-arrow.png"
                                alt="Next"
                                width={40}
                                height={40}
                              />
                            </button>
                            <button
                              aria-label="Previous testimonial"
                              className="prev-btn w-[46px] h-[46px] rounded-full bg-[#E0FF63] flex items-center justify-center shadow-md hover:bg-[#d4f056] transition-colors duration-200 cursor-pointer"
                            >
                              <Image
                                src="/images/left-arrow.png"
                                alt="Back"
                                width={40}
                                height={40}
                              />
                            </button>
                          </div>
                        ) : (
                          <div className="mt-8 flex items-center gap-4">
                            <button
                              aria-label="Previous testimonial"
                              className="prev-btn w-[46px] h-[46px] rounded-full bg-[#E0FF63] flex items-center justify-center shadow-md hover:bg-[#d4f056] transition-colors duration-200 cursor-pointer"
                            >
                              <Image
                                src="/images/left-arrow.png"
                                alt="Back"
                                width={40}
                                height={40}
                              />
                            </button>
                            <button
                              aria-label="Next testimonial"
                              className="next-btn w-[46px] h-[46px] rounded-full bg-[#E0FF63] flex items-center justify-center shadow-md hover:bg-[#d4f056] transition-colors duration-200 cursor-pointer"
                            >
                              <Image
                                src="/images/right-arrow.png"
                                alt="Next"
                                width={40}
                                height={40}
                              />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
