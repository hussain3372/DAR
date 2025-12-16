"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react"; // hamburger & close icons
import { useLanguage } from "../i18n/LanguageProvider";

const HeaderWhite = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const heroHeight = document.querySelector("#hero")?.offsetHeight || 600;

    const handleScroll = () => {
      if (window.scrollY > heroHeight - 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const { language, setLanguage, isRTL, t, translationsMeta } = useLanguage();

  return (
    <header
      className={`fixed left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? "top-0" : "top-8"
      }`}
    >
      <div
        className={`flex items-center ${
          isRTL ? "flex-row-reverse" : "flex-row"
        } justify-between py-2 px-4 max-w-[1305px] mx-auto
      transition-all duration-500 border border-[#2222221F] backdrop-blur-3xl`}
      >
        {/* Logo */}
        <div
          className={`flex items-center ${isRTL ? "lg:order-3" : "lg:order-1"}`}
        >
          <Link href="/">
            <Image
              src="/images/logowhite.svg"
              width={140}
              height={38}
              alt="logo"
            />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <ul
          className={`hidden lg:flex items-center gap-[38px] font-normal text-[16px] leading-5 ${
            isRTL ? "flex-row-reverse order-2" : "flex-row order-2"
          }`}
        >
          <li>
            <Link href="/about">{t("header.about")}</Link>
          </li>
          <li>
            <Link href="/projects">{t("header.projects")}</Link>
          </li>
          <li>
            <Link href="/catalogue">{t("header.catalogue")}</Link>
          </li>
          <li>
            <Link href="/appointment">{t("header.appointment")}</Link>
          </li>
        </ul>

        {/* Desktop Actions */}
        <div
          className={`hidden lg:flex items-center gap-5 font-light text-[16px] leading-5 ${
            isRTL ? "flex-row order-1" : "flex-row order-3"
          }`}
        >
          <select
            className="font-light bg-transparent outline-none cursor-pointer"
            value={language || ""}
            onChange={(e) => setLanguage(e.target.value)}
          >
            {Object.entries(translationsMeta).map(([code, meta]) => (
              <option key={code} value={code}>
                {code.toUpperCase()}
              </option>
            ))}
          </select>

          <div>
            <button className="cursor-pointer">{t("header.login")}</button> /
            <button className="cursor-pointer">{t("header.signup")}</button>
          </div>

          <Link
            href="/coming-soon"
            className="primary-btn flex items-center gap-1"
          >
            {t("header.platform")}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="25"
              height="24"
              viewBox="0 0 25 24"
              fill="none"
            >
              <path
                d="M16.5044 9.414L7.8974 18.021L6.4834 16.607L15.0904 8H7.5034V6H18.5034V17H16.5034L16.5044 9.414Z"
                fill="#222222"
              />
            </svg>
          </Link>
        </div>

        {/* Mobile Burger Button */}
        <button
          className="lg:hidden p-2 rounded-md"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed top-0 right-0 h-full w-3/4 max-w-sm bg-[#FFFFFF0F] backdrop-blur-xl border-l border-white/10 shadow-xl z-40 transform transition-transform duration-300 ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Mobile Header */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-white/10">
          <Image src="/images/logo.svg" width={120} height={32} alt="logo" />
          <button onClick={() => setIsMenuOpen(false)}>
            <X size={28} />
          </button>
        </div>

        {/* Mobile Navigation */}
        <nav className="flex flex-col gap-6 px-6 py-6 font-medium text-lg">
          <Link href="/about" onClick={() => setIsMenuOpen(false)}>
            {t("header.about")}
          </Link>
          <Link href="/projects" onClick={() => setIsMenuOpen(false)}>
            {t("header.projects")}
          </Link>
          <Link href="/catalogue" onClick={() => setIsMenuOpen(false)}>
            {t("header.catalogue")}
          </Link>
          <Link href="/appointment" onClick={() => setIsMenuOpen(false)}>
            {t("header.appointment")}
          </Link>
          <Link href="/coming-soon" onClick={() => setIsMenuOpen(false)}>
            Blog
          </Link>
          <Link href="/coming-soon" onClick={() => setIsMenuOpen(false)}>
            Services
          </Link>
        </nav>

        {/* Mobile Actions */}
        <div className="px-6 py-4 border-t border-white/10 space-y-4">
          <select
            className="w-full font-light bg-white/10 backdrop-blur-sm text-white outline-none cursor-pointer border border-white/20 p-2 rounded-md"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            {Object.entries(translationsMeta).map(([code]) => (
              <option
                key={code}
                value={code}
                className="bg-[#054e45] text-white"
              >
                {code.toUpperCase()}
              </option>
            ))}
          </select>

          <div className="flex gap-2">
            <button className="flex-1 border border-white/20 text-white rounded-md py-2 hover:bg-white/10">
              {t("header.login")}
            </button>
            <button className="flex-1 border border-white/20 text-white rounded-md py-2 hover:bg-white/10">
              {t("header.signup")}
            </button>
          </div>

          <Link
            href="/coming-soon"
            className="primary-btn flex items-center justify-center gap-1 w-full"
            onClick={() => setIsMenuOpen(false)}
          >
            {t("header.platform")}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 25 24"
              fill="none"
            >
              <path
                d="M16.5044 9.414L7.8974 18.021L6.4834 16.607L15.0904 8H7.5034V6H18.5034V17H16.5034L16.5044 9.414Z"
                fill="#222222"
              />
            </svg>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default HeaderWhite;
