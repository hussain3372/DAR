"use client";
import Image from "next/image";
import React, { useEffect } from "react";
import { useLanguage } from "../../i18n/LanguageProvider";

// Translations for ContactCards
const contactCardsTranslations = {
  en: {
    contactCards: {
      location: {
        title: "Location",
        value: "AlAoula Tower, Kuwait City",
      },
      phone: {
        title: "Phone",
        value: "+965 22099556",
      },
      email: {
        title: "Email Address",
        value: "info@dar-kuwait.com",
      },
      whatsapp: {
        title: "WhatsApp",
        value: "+965 22099556",
      },
    },
  },
  ar: {
    contactCards: {
      location: {
        title: "الموقع",
        value: "برج الأولى، مدينة الكويت",
      },
      phone: {
        title: "الهاتف",
        value: "+965 22099556",
      },
      email: {
        title: "البريد الإلكتروني",
        value: "info@dar-kuwait.com",
      },
      whatsapp: {
        title: "واتساب",
        value: "+965 22099556",
      },
    },
  },
};

const ContactCards = () => {
  const { t, addTranslations } = useLanguage();

  useEffect(() => {
    addTranslations(contactCardsTranslations);
  }, [addTranslations]);

  const cards = [
    {
      id: 1,
      icon: "/images/1.png",
      type: "location",
      href: "https://maps.app.goo.gl/V2bEzyoc331qkCMe9",
    },
    {
      id: 2,
      icon: "/images/2.png",
      type: "phone",
      href: "tel:+96522099556",
    },
    {
      id: 3,
      icon: "/images/3.png",
      type: "email",
      href: "mailto:info@dar-kuwait.com",
    },
    {
      id: 4,
      icon: "/images/4.png",
      type: "whatsapp",
      href: "https://wa.me/96522099556",
    },
  ];

  return (
    <div className="py-[88px] px-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {cards.map((card) => {
          const title = t(`contactCards.${card.type}.title`);
          const value = t(`contactCards.${card.type}.value`);

          const CardContent = () => (
            <>
              <Image src={card.icon} width={32} height={32} alt={title} />
              <div className="mt-4 space-y-2">
                <h4 className="text-[14px] font-normal leading-[18px] text-gray-700">
                  {title}
                </h4>
                <p className="text-[#054E45] text-[16px] font-semibold leading-5">
                  {value}
                </p>
              </div>
            </>
          );

          return (
            <a
              key={card.id}
              href={card.href}
              target="_blank" // ✅ open all in new tab
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center text-center shadow-xl p-8 min-h-[180px] bg-white hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <CardContent />
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default ContactCards;
