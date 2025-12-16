import React, { useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

import { useLanguage } from "../../i18n/LanguageProvider";
import Link from "next/link";

// Your design translations
const designTranslations = {
  en: {
    design: {
      showCase: "WHAT WE PROUD OF",
      showCasedescription: "DAR Project Showcase",
      btn: "Book DAR Crew",
    },
  },
  ar: {
    design: {
      showCase: "ما نفخر به",
      showCasedescription: "عرض مشروع DAR",
      btn: "احجز طاقم DAR",
    },
  },
};

const ProjectShowcase = () => {
  const { isRTL, t, addTranslations } = useLanguage();

  // Add design translations to the global context when component mounts
  useEffect(() => {
    addTranslations(designTranslations);
  }, [addTranslations]);

  const swiperRef = useRef(null);
  const prevButtonRef = useRef(null);
  const nextButtonRef = useRef(null);

  const projects = [
    {
      id: 1,
      image: "/images/slide1.png",
    },
    {
      id: 2,
      image: "/images/slide2.png",
    },
    {
      id: 3,
      image: "/images/slide3.png",
    },

    {
      id: 4,
      image: "/images/slide5.png",
    },

    {
      id: 5,
      image: "/images/slide1.png",
    },
    {
      id: 6,
      image: "/images/slide2.png",
    },
    {
      id: 7,
      image: "/images/slide3.png",
    },

    {
      id: 8,
      image: "/images/slide5.png",
    },
  ];

  useEffect(() => {
    // Load Swiper CSS
    const loadSwiper = async () => {
      if (!document.querySelector('link[href*="swiper"]')) {
        const swiperCSS = document.createElement("link");
        swiperCSS.rel = "stylesheet";
        swiperCSS.href =
          "https://cdnjs.cloudflare.com/ajax/libs/Swiper/11.0.5/swiper-bundle.min.css";
        document.head.appendChild(swiperCSS);
      }

      if (!window.Swiper) {
        const swiperJS = document.createElement("script");
        swiperJS.src =
          "https://cdnjs.cloudflare.com/ajax/libs/Swiper/11.0.5/swiper-bundle.min.js";
        swiperJS.onload = () => {
          initSwiper();
        };
        document.head.appendChild(swiperJS);
      } else {
        initSwiper();
      }
    };

    const initSwiper = () => {
      if (window.Swiper && swiperRef.current) {
        new window.Swiper(swiperRef.current, {
          slidesPerView: 5,
          spaceBetween: 20,
          loop: true,
          centeredSlides: false,
          navigation: {
            nextEl: nextButtonRef.current,
            prevEl: prevButtonRef.current,
          },
          breakpoints: {
            320: {
              slidesPerView: 1,
              spaceBetween: 15,
            },
            640: {
              slidesPerView: 2,
              spaceBetween: 15,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 20,
            },
            1280: {
              slidesPerView: 5,
              spaceBetween: 20,
            },
          },
        });
      }
    };

    loadSwiper();
  }, []);

  return (
    <div className=" p-2 bg-black text-white">
      <div className="py-12 max-w-[1500px] mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-start md:items-center sm:pt-[100px] justify-between mb-12">
          <div className="md:pl-[42px]">
            <p className="text-white text-[14px] font-bold tracking-wider uppercase mb-[24px]">
              {t("design.showCase")}
            </p>
            <h1 className="text-[40px] md:text-[72px] font-semibold text-white leading-[50px] md:leading-[80px]">
              {t("design.showCasedescription")}
            </h1>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-end justify-end gap-2 pr-[42px] w-full">
            {isRTL ? (
              <>
                <button ref={nextButtonRef} className="cursor-pointer">
                  <Image
                    src="/images/right-arrow.png"
                    alt="Back"
                    width={40}
                    height={40}
                  />
                </button>
                <button ref={prevButtonRef} className="cursor-pointer">
                  <Image
                    src="/images/left-arrow.png"
                    alt="Back"
                    width={40}
                    height={40}
                  />
                </button>
              </>
            ) : (
              <>
                <button ref={prevButtonRef} className="cursor-pointer">
                  <Image
                    src="/images/left-arrow.png"
                    alt="Back"
                    width={40}
                    height={40}
                  />
                </button>
                <button ref={nextButtonRef} className="cursor-pointer">
                  <Image
                    src="/images/right-arrow.png"
                    alt="Back"
                    width={40}
                    height={40}
                  />
                </button>
              </>
            )}
          </div>
        </div>

        {/* Swiper Container */}
        <div className="relative mb-12">
          <div ref={swiperRef} className="swiper">
            <div className="swiper-wrapper items-center ">
              {projects.map((project) => (
                <div key={project.id} className="swiper-slide">
                  <div className=" rounded-lg overflow-hidden flex justify-center">
                    <Image
                      src={project.image}
                      alt=""
                      width={400} // Set appropriate width
                      height={400} // Set appropriate height
                      className="object-contain "
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Book DAR Crew Button */}
        <div className="flex justify-end max-w-[1200px] ">
          {isRTL ? (
            <Link href="/coming-soon" className="primary-btn">
              <Image
                src="/images/arrow-up.png"
                alt="Arrow up"
                height={20}
                width={20}
              />
              <p>{t("design.btn")}</p>
            </Link>
          ) : (
            <Link href="/coming-soon" className="primary-btn">
              <p>{t("design.btn")}</p>
              <Image
                src="/images/arrow-up.png"
                alt="Arrow up"
                height={20}
                width={20}
              />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectShowcase;
