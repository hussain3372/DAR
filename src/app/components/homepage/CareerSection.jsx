"use client";
import { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
import { useLanguage } from "../../i18n/LanguageProvider";
import Link from "next/link";

// 🔹 Career translations
const careerTranslations = {
  en: {
    career: {
      heading: "Our Careers",
      title: "Ready to Join Our Journey",
      description:
        "Lorem ipsum dolor sit amet consectetur. Tortor quis elementum cum nunc libero. Elit purus ipsum mauris ullamcorper. Lacus.",
      button: "Apply Now",
      jobs: [
        {
          id: 1,
          title: "Design And Interactions",
          description:
            "Work on cutting-edge design systems and build engaging digital experiences.",
        },
        {
          id: 2,
          title: "Frontend Developer",
          description:
            "Craft responsive, pixel-perfect interfaces with React.js and Next.js.",
        },
        {
          id: 3,
          title: "Backend Developer",
          description:
            "Build scalable backend services and robust APIs with modern frameworks.",
        },
        {
          id: 4,
          title: "UI/UX Designer",
          description:
            "Create intuitive user experiences and design seamless user journeys.",
        },
        {
          id: 5,
          title: "Project Manager",
          description:
            "Lead teams, manage timelines, and ensure smooth project delivery.",
        },
        {
          id: 6,
          title: "QA Engineer",
          description:
            "Ensure high-quality products with thorough testing and automation.",
        },
      ],
    },
  },
  ar: {
    career: {
      heading: "مسيرتنا المهنية",
      title: "هل أنت مستعد للانضمام إلى رحلتنا؟",
      description:
        "لوريم إيبسوم دولور سيت أميت كونسيكتيتور. تورتور كويز إليمنتوم كوم ننك ليبرو. إيليت بُوروس إيبسوم ماوريس أولامكوربر. لاكوس.",
      button: "قدّم الآن",
      jobs: [
        {
          id: 1,
          title: "التصميم والتفاعلات",
          description:
            "اعمل على أنظمة التصميم المتطورة وابنِ تجارب رقمية جذابة.",
        },
        {
          id: 2,
          title: "مطور الواجهة الأمامية",
          description:
            "اصنع واجهات متجاوبة ودقيقة باستخدام React.js و Next.js.",
        },
        {
          id: 3,
          title: "مطور الواجهة الخلفية",
          description:
            "قم بإنشاء خدمات خلفية قابلة للتوسع وواجهات برمجة تطبيقات قوية باستخدام أحدث الأطر.",
        },
        {
          id: 4,
          title: "مصمم UI/UX",
          description: "ابتكر تجارب مستخدم بديهية وصمم رحلات مستخدم سلسة.",
        },
        {
          id: 5,
          title: "مدير مشروع",
          description:
            "قد الفرق، وادِر الجداول الزمنية، وتأكد من تسليم المشروع بسلاسة.",
        },
        {
          id: 6,
          title: "مهندس ضمان الجودة",
          description:
            "ضمان منتجات عالية الجودة من خلال الاختبارات الشاملة والأتمتة.",
        },
      ],
    },
  },
};

export default function CareerSection() {
  const { isRTL, t, addTranslations, language } = useLanguage();

  useEffect(() => {
    addTranslations(careerTranslations);
  }, [addTranslations]);

  // 🔹 Load localized job list
  const careers = careerTranslations[language]?.career?.jobs || [];

  return (
    <section className="bg-[#F1F1F1] py-20 px-6 sm:px-10 lg:px-[42px]">
      <div className="max-w-[1440px] m-auto">
        <h5
          className={`uppercase text-[14px] sm:text-[16px] font-bold text-[#000000] mb-8 ${
            isRTL ? "text-right" : "text-left"
          }`}
        >
          {t("career.heading")}
        </h5>

        <div className="md:grid md:grid-cols-12 space-y-8 md:gap-8">
          {/* 🔹 Sticky Left Content */}
          <div
            className={`md:sticky md:top-24 self-start md:col-span-4 flex flex-col justify-between h-full ${
              isRTL ? "text-right items-end" : "text-left items-start"
            }`}
          >
            <div>
              <h2 className="text-[32px] sm:text-[40px] md:text-[56px] font-semibold leading-[40px] sm:leading-[50px] md:leading-[64px] mb-4 max-w-[393px]">
                {t("career.title")}
              </h2>
              <p className="text-[#222] opacity-60 text-[14px] sm:text-[16px] leading-[20px] sm:leading-[22px] max-w-[386px]">
                {t("career.description")}
              </p>
            </div>

            {isRTL ? (
              <div
                className={`flex items-end gap-3 mt-6 ${
                  isRTL ? "justify-start" : "justify-end"
                }`}
              >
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
              <div
                className={`flex items-end gap-3 mt-6 ${
                  isRTL ? "justify-start" : "justify-end"
                }`}
              >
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

          {/* 🔹 Swiper Career Cards */}
          <div className="relative md:col-span-8">
            <Swiper
              modules={[Navigation]}
              navigation={{
                prevEl: ".prev-btn",
                nextEl: ".next-btn",
              }}
              spaceBetween={20}
              slidesPerView={1}
              breakpoints={{
                640: { slidesPerView: 1.1 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 2.2 },
              }}
              dir={isRTL ? "rtl" : "ltr"}
              className="career-swiper"
            >
              {careers.map((career) => (
                <SwiperSlide key={career.id}>
                  <div className="border border-[#054E45] bg-[url('/images/bg-shadow.png')] bg-cover overflow-hidden bg-no-repeat flex flex-col justify-between shadow-[4px_4px_16px_0_rgba(0,0,0,0.12)] px-6 sm:px-8 md:px-10 py-6 sm:py-8 bg-white h-[400px] sm:h-[450px] md:h-[514px]">
                    <h3 className="text-[24px] sm:text-[28px] md:text-[36px] font-bold leading-tight mb-3">
                      {career.title}
                    </h3>
                    <div>
                      <p className="text-gray-600 text-[14px] sm:text-[16px] mb-6">
                        {career.description}
                      </p>
                      <Link
                        href="/coming-soon"
                        className={`success-btn flex items-center gap-2 text-sm sm:text-base w-fit ${
                          isRTL ? "flex-row-reverse" : ""
                        }`}
                      >
                        <span>{t("career.button")}</span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <path
                            d="M16.0044 9.414L7.3974 18.021L5.9834 16.607L14.5904 8H7.0034V6H18.0034V17H16.0034L16.0044 9.414Z"
                            fill="white"
                          />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
}
