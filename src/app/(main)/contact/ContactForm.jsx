"use client";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import React, { useEffect } from "react";
import { useLanguage } from "../../i18n/LanguageProvider";

// Translations for ContactForm
const contactFormTranslations = {
  en: {
    contactForm: {
      title: "Get in Touch",
      description: "Have questions or need help with your order? We're here to assist you every step of the way.",
      availability: "Availability",
      availabilityTime: "Sunday – Thursday, 9 AM to 6 PM",
      followUs: "Follow us",
      sendMessage: "Send message",
      form: {
        fullName: "Full name",
        email: "Email Address",
        phone: "Phone Number",
        subject: "Subject",
        subjectOptions: {
          general: "General Inquiry",
          support: "Support",
          order: "Order"
        },
        message: "Message...",
        privacyAgreement: "I agree to the",
        privacyPolicy: "Privacy Policy",
        submitButton: "Send Message →"
      }
    }
  },
  ar: {
    contactForm: {
      title: "تواصل معنا",
      description: "هل لديك أسئلة أو تحتاج إلى مساعدة في طلبك؟ نحن هنا لمساعدتك في كل خطوة على الطريق.",
      availability: "أوقات العمل",
      availabilityTime: "الأحد - الخميس، من 9 صباحًا إلى 6 مساءً",
      followUs: "تابعنا",
      sendMessage: "إرسال رسالة",
      form: {
        fullName: "الاسم الكامل",
        email: "البريد الإلكتروني",
        phone: "رقم الهاتف",
        subject: "الموضوع",
        subjectOptions: {
          general: "استفسار عام",
          support: "الدعم",
          order: "طلب"
        },
        message: "الرسالة...",
        privacyAgreement: "أوافق على",
        privacyPolicy: "سياسة الخصوصية",
        submitButton: "إرسال الرسالة →"
      }
    }
  }
};

const ContactForm = () => {
  const { t, addTranslations, language } = useLanguage();

  useEffect(() => {
    addTranslations(contactFormTranslations);
  }, [addTranslations]);

  return (
    <div className="py-16 px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto h-full">
        {/* Left Section */}
        <div className="h-full flex flex-col justify-between">
          <div>
            <h2 className="text-[48px] font-semibold text-[#222222]">
              {t("contactForm.title")}
            </h2>
            <p className="mt-2 text-[#222222] opacity-60 text-[20px]">
              {t("contactForm.description")}
            </p>
          </div>

          <div className="space-y-8">
            <div>
              <h4 className="font-semibold text-gray-900">{t("contactForm.availability")}</h4>
              <p className="text-gray-600 text-sm">
                {t("contactForm.availabilityTime")}
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-gray-900 mb-3">{t("contactForm.followUs")}</h4>
              <div className="flex items-center gap-4">
                <a
                  href="#"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 text-gray-800 hover:bg-gray-200"
                >
                  <Facebook />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 text-gray-800 hover:bg-gray-200"
                >
                  <Instagram />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 text-gray-800 hover:bg-gray-200"
                >
                  <Twitter />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 text-gray-800 hover:bg-gray-200"
                >
                  <Linkedin />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section (Form) */}
        <div className="bg-[#054E45] p-8 rounded-xl shadow-md">
          <h3 className="text-[32px] font-medium text-white mb-6">
            {t("contactForm.sendMessage")}
          </h3>
          <form className="space-y-4">
            <input
              type="text"
              placeholder={t("contactForm.form.fullName")}
              className="w-full p-3 rounded-md bg-transparent border border-gray-500 text-white placeholder-gray-300 focus:outline-none focus:border-white"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="email"
                placeholder={t("contactForm.form.email")}
                className="w-full p-3 rounded-md bg-transparent border border-gray-500 text-white placeholder-gray-300 focus:outline-none focus:border-white"
              />
              <input
                type="tel"
                placeholder={t("contactForm.form.phone")}
                className="w-full p-3 rounded-md bg-transparent border border-gray-500 text-white placeholder-gray-300 focus:outline-none focus:border-white"
              />
            </div>
            <select className="w-full p-3 rounded-md bg-transparent border border-gray-500 text-white focus:outline-none focus:border-white">
              <option className="text-gray-700">{t("contactForm.form.subject")}</option>
              <option className="text-gray-700">{t("contactForm.form.subjectOptions.general")}</option>
              <option className="text-gray-700">{t("contactForm.form.subjectOptions.support")}</option>
              <option className="text-gray-700">{t("contactForm.form.subjectOptions.order")}</option>
            </select>
            <textarea
              placeholder={t("contactForm.form.message")}
              rows={4}
              className="w-full p-3 rounded-md bg-transparent border border-gray-500 text-white placeholder-gray-300 focus:outline-none focus:border-white"
            ></textarea>

            <div className="flex items-center space-x-2 text-sm">
              <input type="checkbox" className="cursor-pointer" />
              <p className="text-gray-300">
                {t("contactForm.form.privacyAgreement")}{" "}
                <a href="#" className="underline text-white">
                  {t("contactForm.form.privacyPolicy")}
                </a>
                .
              </p>
            </div>

            <button
              type="submit"
              className="w-full bg-[#E0FF63] hover:bg-[#c9ec3c] text-gray-900 font-semibold py-3 px-6 flex items-center justify-center gap-2"
            >
              {t("contactForm.form.submitButton")}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;