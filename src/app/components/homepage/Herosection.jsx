import Image from "next/image";
import Link from "next/link";
import React from "react";
import { useLanguage } from "../../i18n/LanguageProvider";

const Herosection = () => {
  const { t, isRTL } = useLanguage();
  return (
    <div
      className={`flex flex-col items-center justify-center ${
        isRTL ? "text-right" : "text-center"
      }`}
    >
      <div className="flex flex-col items-center justify-center text-center gap-2">
        <span className="p-2.5 bg-[#FFFFFF1F] rounded-full flex items-center justify-center gap-1 sm:gap-3 w-fit">
          <Image src="/images/star.svg" width={20} height={20} alt="star" />
          <h3 className="opacity-80 text-[14px] font-medium leading-5">
            {t("home.herosection.trusted")}
          </h3>
        </span>
        <h1 className="text-[34px] sm:text-[64px] font-medium leading-[50px] md:leading-[72px] max-w-[952px] w-full text-center">
          {t("home.herosection.headline")}
        </h1>
      </div>

      <div className="pt-4">
        <p className="text-[16px] font-light leading-5 max-w-[728px] w-full text-center">
          {t("home.herosection.description")}
        </p>
      </div>

      <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-[18px]">
        {isRTL ? (
          // RTL: Primary on LEFT, Secondary on RIGHT
          <>
            <Link
              href="/coming-soon"
              className="secondary-btn flex items-center gap-2"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="25"
                height="24"
                viewBox="0 0 25 24"
                fill="none"
                className="shrink-0" // flip arrow for RTL
              >
                <path
                  d="M16.5044 9.414L7.8974 18.021L6.4834 16.607L15.0904 8H7.5034V6H18.5034V17H16.5034L16.5044 9.414Z"
                  fill="white"
                />
              </svg>
              {t("home.herosection.book")}
            </Link>

            <Link
              href="/coming-soon"
              className="primary-btn flex items-center gap-2"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="25"
                height="24"
                viewBox="0 0 25 24"
                fill="none"
                className="shrink-0" // flip arrow for RTL
              >
                <path
                  d="M16.5044 9.414L7.8974 18.021L6.4834 16.607L15.0904 8H7.5034V6H18.5034V17H16.5034L16.5044 9.414Z"
                  fill="#222222"
                />
              </svg>
              {t("home.herosection.platform")}
            </Link>
          </>
        ) : (
          // LTR: Secondary on LEFT, Primary on RIGHT (original)
          <>
            <Link
              href="/coming-soon"
              className="secondary-btn flex items-center gap-2"
            >
              {t("home.herosection.book")}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="25"
                height="24"
                viewBox="0 0 25 24"
                fill="none"
                className="shrink-0" // normal orientation
              >
                <path
                  d="M16.5044 9.414L7.8974 18.021L6.4834 16.607L15.0904 8H7.5034V6H18.5034V17H16.5034L16.5044 9.414Z"
                  fill="white"
                />
              </svg>
            </Link>

            <Link
              href="/coming-soon"
              className="primary-btn flex items-center gap-2"
            >
              {t("home.herosection.platform")}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="25"
                height="24"
                viewBox="0 0 25 24"
                fill="none"
                className="shrink-0" // normal orientation
              >
                <path
                  d="M16.5044 9.414L7.8974 18.021L6.4834 16.607L15.0904 8H7.5034V6H18.5034V17H16.5034L16.5044 9.414Z"
                  fill="#222222"
                />
              </svg>
            </Link>
          </>
        )}
      </div>

      {/* Infinite Image Slider */}
      <div className="relative w-full max-w-[1500px] mx-auto overflow-hidden mt-9">
        <div className="absolute z-10 right-0 sm:right-[140px] bottom-0 sm:top-[168px]">
          {isRTL ? (
            <Link href="/catalogue">
              <Image
                src="/images/viewbtnarabic.svg"
                width={72}
                height={72}
                alt="viewbtn"
              />
            </Link>
          ) : (
            <Link href="/catalogue">
              <Image
                src="/images/viewbtn.svg"
                width={72}
                height={72}
                alt="viewbtn"
              />
            </Link>
          )}
        </div>
        <div
          className={`flex ${
            isRTL ? "animate-slide-rtl" : "animate-slide-ltr"
          }`}
        >
          {[1, 2, 3, 1, 2, 3].map((num, i) => (
            <Image
              key={i}
              src={`/images/hero${num}.png`}
              width={598}
              height={385}
              alt={`hero${num}`}
              className="flex-shrink-0"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Herosection;
