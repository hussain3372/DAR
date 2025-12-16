import React, { useRef, useEffect } from "react";
import Image from "next/image";
import { useLanguage } from "../../i18n/LanguageProvider";
import Link from "next/link";

const catalogueTranslations = {
  en: {
    catalogue: {
      proudTitle: "WHAT WE PROUD OF",
      headerTitle: "DAR Catalogue",
      buttonText: "View DAR Catalogue",
      projects: [
        {
          title: "Sweden melody",
          place: "Paris, France",
          time: "2019",
        },
        {
          title: "Modern mix",
          place: "Madrid, Spain",
          time: "2021",
        },
        {
          title: "Airy cave",
          place: "Amsterdam, Netherlands",
          time: "2023",
        },
      ],
    },
  },
  ar: {
    catalogue: {
      proudTitle: "ما نفتخر به",
      headerTitle: "كتالوج دار",
      buttonText: "عرض كتالوج دار",
      projects: [
        {
          title: "لحن السويد",
          place: "باريس، فرنسا",
          time: "2019",
        },
        {
          title: "مزيج حديث",
          place: "مدريد، إسبانيا",
          time: "2021",
        },
        {
          title: "كهف هوائي",
          place: "أمستردام، هولندا",
          time: "2023",
        },
      ],
    },
  },
};

const Catalogue = () => {
  const { isRTL, t, addTranslations } = useLanguage();

  // Add design translations to the global context when component mounts
  useEffect(() => {
    addTranslations(catalogueTranslations);
  }, [addTranslations]);

  const swiperRef = useRef(null);
  const prevButtonRef = useRef(null);
  const nextButtonRef = useRef(null);

  const projects = [
    {
      id: 1,
      image: "/images/cat1.png",
      title: t("catalogue.projects.0.title"),
      place: t("catalogue.projects.0.place"),
      time: t("catalogue.projects.0.time"),
    },
    {
      id: 2,
      image: "/images/cat2.png",
      title: t("catalogue.projects.1.title"),
      place: t("catalogue.projects.1.place"),
      time: t("catalogue.projects.1.time"),
    },
    {
      id: 3,
      image: "/images/cat3.png",
      title: t("catalogue.projects.2.title"),
      place: t("catalogue.projects.2.place"),
      time: t("catalogue.projects.2.time"),
    },
    {
      id: 4,
      image: "/images/cat1.png",
      title: t("catalogue.projects.0.title"),
      place: t("catalogue.projects.0.place"),
      time: t("catalogue.projects.0.time"),
    },
    {
      id: 5,
      image: "/images/cat2.png",
      title: t("catalogue.projects.1.title"),
      place: t("catalogue.projects.2.place"),
      time: t("catalogue.projects.2.time"),
    },
    {
      id: 6,
      image: "/images/cat3.png",
      title: t("catalogue.projects.2.title"),
      place: t("catalogue.projects.1.place"),
      time: t("catalogue.projects.1.time"),
    },
    {
      id: 7,
      image: "/images/cat1.png",
      title: t("catalogue.projects.0.title"),
      place: t("catalogue.projects.2.place"),
      time: t("catalogue.projects.2.time"),
    },
    {
      id: 8,
      image: "/images/cat2.png",
      title: t("catalogue.projects.1.title"),
      place: t("catalogue.projects.0.place"),
      time: t("catalogue.projects.0.time"),
    },
    {
      id: 9,
      image: "/images/cat3.png",
      title: t("catalogue.projects.2.title"),
      place: t("catalogue.projects.1.place"),
      time: t("catalogue.projects.1.time"),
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
          slidesPerView: 3,
          spaceBetween: 0,
          loop: true,
          centeredSlides: false,
          navigation: {
            nextEl: nextButtonRef.current,
            prevEl: prevButtonRef.current,
          },
          breakpoints: {
            320: {
              slidesPerView: 1,
              spaceBetween: 0,
            },
            640: {
              slidesPerView: 2,
              spaceBetween: 0,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 0,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 0,
            },
            1280: {
              slidesPerView: 3,
              spaceBetween: 0,
            },
          },
        });
      }
    };

    loadSwiper();
  }, []);

  return (
    <div className=" p-2 bg-white max-w-[1500px] mx-auto text-black">
      <div className=" py-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row sm:items-center sm:pt-[100px] md:px-[42px] justify-between mb-12">
          <div className="">
            <p className=" text-[14px] font-bold tracking-wider uppercase sm:mb-[24px]">
              {t("catalogue.proudTitle")}
            </p>
            <h1 className="text-[30px] sm:text-[40px] md:text-[72px] font-semibold  leading-[50px] md:leading-[80px]">
              {t("catalogue.headerTitle")}
            </h1>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-end justify-end gap-2 pr-[42px]">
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
        <div className="relative ">
          <div ref={swiperRef} className="swiper">
            <div className="swiper-wrapper">
              {projects.map((project) => (
                <div key={project.id} className="swiper-slide">
                  <div className=" rounded-lg overflow-hidden flex gap-[30px] justify-center">
                    <div>
                      <Image
                        src={project.image}
                        alt=""
                        width={400} // Set appropriate width
                        height={400} // Set appropriate height
                        className="object-contain "
                      />
                      <p className="pt-[24px] text-[32px] text-black leading-[48px] font-semibold">
                        {project.title}
                      </p>
                      <p className="font-medium leading-5 text-[16px] text-[#22222266] pt-[12px]">
                        {project.place}
                      </p>
                      <p className="medium leading-5 text-[16px] text-[#22222266] pt-[2px]">
                        {project.time}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Book DAR Crew Button */}
        <div className="flex justify-end max-w-[1200px]">
          {isRTL ? (
            <Link
              href="/catalogue"
              className="inline-flex items-center justify-between gap-2 px-8 py-3 success-btn font-medium cursor-pointer transition-colors"
            >
              <Image
                src="/images/arrow-up.svg"
                alt="Arrow up"
                height={10}
                width={10}
              />
              {t("catalogue.buttonText")}
            </Link>
          ) : (
            <Link
              href="/catalogue"
              className="inline-flex items-center justify-between gap-2 px-8 py-3 success-btn font-medium cursor-pointer transition-colors"
            >
              {t("catalogue.buttonText")}
              <Image
                src="/images/arrow-up.svg"
                alt="Arrow up"
                height={10}
                width={10}
              />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Catalogue;
