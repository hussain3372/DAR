"use client";
import Image from "next/image";
import React, { useEffect } from "react";
import Link from "next/link";
import { footerTranslations } from "../components/translation/footerTranslations.js";
import { useLanguage } from "../i18n/LanguageProvider";

export const FooterSection = () => {
  const { t, addTranslations, language } = useLanguage();

  useEffect(() => {
    addTranslations(footerTranslations);
  }, [addTranslations]);

  const contactInfo = [
    {
      icon: "/images/mail.png",
      text: t("footer.contact.email"),
      href: "mailto:info@example.com", // replace with real email
    },
    {
      icon: "/images/phone.png",
      text: t("footer.contact.phone"),
      href: "tel:+1234567890", // replace with real phone
    },
    {
      icon: "/images/location.png",
      text: t("footer.contact.location"),
      href: "https://maps.app.goo.gl/V2bEzyoc331qkCMe9",
    },
  ];

  const pagesLinks = [
    { name: t("footer.links.home"), href: "/" },
    { name: t("footer.links.about"), href: "/about" },
    { name: t("footer.links.contact"), href: "/contact" },
  ];

  const legalLinks = [
    { name: t("footer.links.terms"), href: "/terms-conditions" },
    { name: t("footer.links.privacy"), href: "/privacy-policy" },
  ];

  const media = [
    { icon: "/images/insta.png", link: "https://instagram.com" },
    { icon: "/images/tiktok.png", link: "https://tiktok.com" },
    { icon: "/images/x.png", link: "https://x.com" },
    { icon: "/images/youtube.png", link: "https://youtube.com" },
    { icon: "/images/whatsapp.png", link: "https://whatsapp.com" },
  ];

  return (
    <footer className="w-full bg-[#f1f1f1]">
      <div
        className="w-full bg-gradient-to-br from-[#1a1a1a] to-[#2d2d2d] bg-cover bg-center"
        style={{ backgroundImage: "url('/images/footer.png')" }}
      >
        {/* Main Content */}
        <div className="w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-12 lg:pt-24 pb-8 lg:pb-16">
          {/* Header with Logo and Newsletter */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-0 mb-12 lg:mb-20">
            <div className="flex-shrink-0">
              <Image
                width={200}
                height={54}
                src="/images/footerlogo.svg"
                alt="Footer Logo"
                className="w-40 sm:w-48 lg:w-[200px] h-auto"
              />
            </div>

            <div className="w-full max-w-[600px] lg:w-[600px] p-3 rounded-[20px] border border-[#ffffff33] bg-transparent">
              <div className="flex flex-col sm:flex-row items-center gap-5 p-0">
                <div className="w-[100px] h-[100px] sm:w-[140px] sm:h-[140px] rounded-xl bg-center flex items-center justify-center flex-shrink-0">
                  <Image
                    width={140}
                    height={140}
                    src="/images/news.png"
                    alt="Newsletter"
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>

                <Link
                  href="/coming-soon"
                  className="group flex flex-col items-start justify-center gap-4 lg:gap-10 flex-1 text-center sm:text-left"
                >
                  <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-2">
                    <div className="text-white text-lg sm:text-xl font-normal">
                      {t("footer.newsletterTitle")}
                    </div>
                    <span className="text-white duration-300 group-hover:text-[#E0FF63] group-hover:translate-x-1 transition-transform">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="34"
                        height="34"
                        viewBox="0 0 34 34"
                        fill="none"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M24.2387 22.1461V11.5395L23.4888 10.7896H12.8822L12.8822 12.2894L21.6772 12.2894L10.605 23.3616L11.6657 24.4223L22.739 13.349L22.7379 22.1451L24.2387 22.1461Z"
                          fill="currentColor"
                        />
                      </svg>
                    </span>
                  </div>

                  <div className="text-[#ffffff99] text-start text-sm sm:text-base leading-5 font-normal">
                    {t("footer.newsletterDescription")}
                  </div>
                </Link>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="flex flex-col xl:flex-row items-start gap-12 lg:gap-20 border-b border-[#ffffff33] pb-12 lg:pb-20">
            {/* Contact Info */}
            <div className="flex flex-col w-full xl:w-[680px] items-start justify-center gap-5">
              {contactInfo.map((contact, index) => (
                <a
                  key={index}
                  href={contact.href}
                  target={contact.href.startsWith("http") ? "_blank" : "_self"}
                  rel={
                    contact.href.startsWith("http") ? "noopener noreferrer" : ""
                  }
                  className="inline-flex items-center gap-5 hover:text-white transition-colors"
                >
                  <Image
                    width={24}
                    height={24}
                    src={contact.icon}
                    alt="Contact Icon"
                  />
                  <div className="text-[#ffffffeb] text-sm sm:text-base font-normal">
                    {contact.text}
                  </div>
                </a>
              ))}
            </div>

            {/* Links Section */}
            <div className="flex flex-col sm:flex-row items-start justify-start sm:justify-center gap-8 sm:gap-10 w-full xl:w-auto">
              {/* Pages Links */}
              <div className="flex flex-col w-full sm:w-[280px] items-start justify-center gap-6 lg:gap-10">
                <div className="text-[#ffffff99] text-lg font-normal whitespace-nowrap">
                  {t("footer.pages")}
                </div>

                <div className="inline-flex flex-col items-start gap-5 w-full">
                  {pagesLinks.map((page, index) => (
                    <Link
                      href={page.href}
                      key={index}
                      className="text-[#ffffffeb] text-sm sm:text-base font-medium whitespace-nowrap hover:text-white transition-colors"
                    >
                      {page.name}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Legal Links */}
              <div className="flex flex-col w-full sm:w-[280px] items-start justify-center gap-6 lg:gap-10">
                <div className="text-[#ffffff99] text-lg font-normal">
                  {t("footer.legal")}
                </div>

                <div className="inline-flex flex-col items-start gap-5 w-full">
                  {legalLinks.map((link, index) => (
                    <Link
                      href={link.href}
                      key={index}
                      className="text-[#ffffffeb] text-sm sm:text-base font-medium whitespace-nowrap hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Icons and Copyright */}
        <div className="w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-0">
            <div className="flex gap-3 sm:gap-4 justify-center lg:justify-start">
              {media.map((item, index) => (
                <div
                  key={index}
                  className="hover:scale-110 transition-transform duration-300"
                >
                  <Link href={item.link} target="_blank">
                    <Image
                      height={48}
                      width={48}
                      src={item.icon}
                      alt="Social media"
                      className="sm:w-14 sm:h-14 w-12 h-12"
                    />
                  </Link>
                </div>
              ))}
            </div>

            <div className="text-[#ffffff99] text-xs sm:text-sm lg:text-base font-normal text-center lg:text-right">
              {t("footer.copyright")}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
