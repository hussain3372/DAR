"use client";
import React, { useEffect } from "react";
import { useLanguage } from "../../i18n/LanguageProvider";

// Translations
const privacyTranslations = {
  en: {
    privacy: {
      title: "DAR Privacy Policy",
      lastUpdated: "Last updated: Sep 4, 2025",
      intro: "At DAR, we are committed to protecting your personal data and ensuring your privacy. This Privacy Policy outlines how we collect, use, store, and safeguard your information when you interact with our website, mobile application, and services.",
      sections: {
        infoCollection: {
          title: "1. Information We Collect",
          points: [
            "Personal details such as your name, phone number, email address, and location.",
            "Project-related information, including design preferences, uploaded files, and communications.",
            "Payment details necessary for completing transactions."
          ]
        },
        infoUsage: {
          title: "2. How We Use Your Information",
          points: [
            "To provide and manage our services, including design, project management, and order fulfillment.",
            "To communicate with you regarding your projects, payments, and updates.",
            "To improve our platform and customer experience.",
            "To comply with legal obligations."
          ]
        },
        cookies: {
          title: "3. Cookies and Tracking Technologies",
          description: "We use cookies and similar technologies to enhance your experience on our platform:",
          points: [
            "Essential Cookies: Required for basic website functionality and security.",
            "Analytics Cookies: Help us understand how you use our platform to improve our services.",
            "Preference Cookies: Remember your settings and personalize your experience.",
            "Marketing Cookies: Used to show relevant advertisements and measure campaign effectiveness."
          ],
          note: "You can manage your cookie preferences through your browser settings, though disabling certain cookies may affect platform functionality."
        },
        dataSharing: {
          title: "4. Data Sharing & Disclosure",
          points: [
            "We do not sell or rent your personal data. Information may only be shared with:",
            "Trusted third-party service providers (e.g., payment processors, SMS/email providers) strictly for service delivery.",
            "Government authorities if required by law."
          ]
        },
        dataSecurity: {
          title: "5. Data Security",
          description: "We use industry-standard security measures, including encryption, secure servers, and restricted access, to protect your information against unauthorized access, alteration, or disclosure."
        },
        dataRetention: {
          title: "6. Data Retention",
          description: "We retain your personal data only as long as necessary to provide our services and comply with legal requirements. Upon request, we will delete or anonymize your data."
        },
        dataTransfers: {
          title: "7. International Data Transfers",
          description: "Your data may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place to protect your information during such transfers, in compliance with applicable data protection laws."
        },
        yourRights: {
          title: "8. Your Rights",
          points: [
            "You have the right to access, update, or request deletion of your data.",
            "You may withdraw consent to marketing communications at any time.",
            "You may request a copy of the data we hold about you.",
            "You have the right to data portability and to object to certain processing activities.",
            "You may lodge a complaint with the relevant data protection authority if you believe your rights have been violated."
          ]
        },
        contact: {
          title: "9. Contact Us",
          description: "If you have questions or concerns about this Privacy Policy or your personal data, please:",
          details: [
            "📧 Email: info@dar-kuwait.com",
            "📞 Phone: +965 22099556 (DAR official number)",
            "📍 Address: AlAoula Tower, Kuwait City"
          ]
        }
      }
    }
  },
  ar: {
    privacy: {
      title: "سياسة الخصوصية لدار",
      lastUpdated: "آخر تحديث: 4 سبتمبر 2025",
      intro: "نحن في دار ملتزمون بحماية بياناتك الشخصية وضمان خصوصيتك. توضح سياسة الخصوصية هذه كيف نجمع ونستخدم نخزن ونحمي معلوماتك عندما تتفاعل مع موقعنا الإلكتروني وتطبيقنا المحلي وخدماتنا.",
      sections: {
        infoCollection: {
          title: "1. المعلومات التي نجمعها",
          points: [
            "تفاصيل شخصية مثل اسمك ورقم هاتفك وعنوان بريدك الإلكتروني وموقعك.",
            "معلومات متعلقة بالمشروع، بما في ذلك تفضيلات التصميم والملفات المحملة والاتصالات.",
            "تفاصيل الدفع اللازمة لإتمام المعاملات."
          ]
        },
        infoUsage: {
          title: "2. كيف نستخدم معلوماتك",
          points: [
            "لتقديم وإدارة خدماتنا، بما في ذلك التصميم وإدارة المشارين والوفاء بالطلبات.",
            "للتواصل معك فيما يتعلق بمشاريعك ومدفوعاتك والتحديثات.",
            "لتحسين منصتنا وتجربة العملاء.",
            "للامتثال للالتزامات القانونية."
          ]
        },
        cookies: {
          title: "3. ملفات تعريف الارتباط وتقنيات التتبع",
          description: "نستخدم ملفات تعريف الارتباط وتقنيات مماثلة لتعزيز تجربتك على منصتنا:",
          points: [
            "ملفات تعريف الارتباط الأساسية: مطلوبة لوظائف الموقع الأساسية والأمان.",
            "ملفات تعريف الارتباط التحليلية: تساعدنا في فهم كيفية استخدامك لمنصتنا لتحسين خدماتنا.",
            "ملفات تعريف الارتباط التفضيلية: تذكر إعداداتك وتخصيص تجربتك.",
            "ملفات تعريف الارتباط التسويقية: تستخدم لعرض الإعلانات ذات الصلة وقياس فعالية الحملة."
          ],
          note: "يمكنك إدارة تفضيلات ملفات تعريف الارتباط من خلال إعدادات المتصفح، على الرغم من أن تعطيل بعض ملفات تعريف الارتباط قد يؤثر على وظائف المنصة."
        },
        dataSharing: {
          title: "4. مشاركة البيانات والإفصاح",
          points: [
            "نحن لا نبيع أو نؤجر بياناتك الشخصية. قد تتم مشاركة المعلومات فقط مع:",
            "مزودي الخدمات من جهات خارجية موثوقة (مثل معالجات الدفع ومزودي الرسائل القصيرة/البريد الإلكتروني) strictly for service delivery.",
            "السلطات الحكومية إذا كان ذلك مطلوبًا بموجب القانون."
          ]
        },
        dataSecurity: {
          title: "5. أمان البيانات",
          description: "نستخدم تدابير أمان قياسية في الصناعة، بما في ذلك التشفير والخوادم الآمنة والوصول المقيد، لحماية معلوماتك من الوصول غير المصرح به أو التغيير أو الكشف."
        },
        dataRetention: {
          title: "6. الاحتفاظ بالبيانات",
          description: "نحن نحتفظ ببياناتك الشخصية فقط طالما كان ذلك ضروريًا لتقديم خدماتنا والامتثال للمتطلبات القانونية. عند الطلب، سنحذف أو نجعلك بياناتك مجهولة المصدر."
        },
        dataTransfers: {
          title: "7. نقل البيانات الدولي",
          description: "قد يتم نقل بياناتك ومعالجتها في دول أخرى غير دولتك. نحن نضمن وجود ضمانات مناسبة لحماية معلوماتك أثناء such transfers، وفقًا لقوانين حماية البيانات applicable."
        },
        yourRights: {
          title: "8. حقوقك",
          points: [
            "لديك الحق في الوصول إلى بياناتك وتحديثها أو طلب حذفها.",
            "يمكنك سحب الموافقة على الاتصالات التسويقية في أي وقت.",
            "يمكنك طلب نسخة من البيانات التي نحتفظ بها عنك.",
            "لديك الحق في نقل البيانات والاعتراض على أنشطة معالجة معينة.",
            "يمكنك تقديم شكوى إلى سلطة حماية البيانات relevant إذا كنت تعتقد أن حقوقك have been violated."
          ]
        },
        contact: {
          title: "9. اتصل بنا",
          description: "إذا كان لديك أسئلة أو مخاوف بشأن سياسة الخصوصية هذه أو بياناتك الشخصية، يرجى:",
          details: [
            "📧 البريد الإلكتروني: info@dar-kuwait.com",
            "📞 الهاتف: 965+22099556 (رقم دار الرسمي)",
            "📍 العنوان: برج الأولى، مدينة الكويت"
          ]
        }
      }
    }
  }
};

export default function Privacy() {
  const { t, addTranslations, language } = useLanguage();

  useEffect(() => {
    addTranslations(privacyTranslations);
  }, [addTranslations]);

  const privacyData = privacyTranslations[language].privacy;

  return (
    <div className="px-6 sm:px-10 md:px-16 lg:px-24 xl:px-[240px] py-10 sm:py-16 md:py-20 lg:py-[100px] max-w-[1440px] mx-auto">
      <div className="space-y-10 sm:space-y-12 md:space-y-[56px]">
        {/* Header */}
        <div className="space-y-3 text-center sm:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-[48px] font-medium leading-tight sm:leading-[44px] md:leading-[56px]">
            {t("privacy.title")}
          </h1>
          <p className="text-[16px] font-normal leading-5">
            <b>{t("privacy.lastUpdated")}</b>
          </p>
        </div>

        {/* Intro */}
        <div>
          <p className="para-class">
            {t("privacy.intro")}
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-3">
          <h3 className="point-heading">{t("privacy.sections.infoCollection.title")}</h3>
          <ul className="list-disc list-inside para-class">
            {privacyData.sections.infoCollection.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="point-heading">{t("privacy.sections.infoUsage.title")}</h3>
          <ul className="list-disc list-inside para-class">
            {privacyData.sections.infoUsage.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="point-heading">{t("privacy.sections.cookies.title")}</h3>
          <p className="para-class">{t("privacy.sections.cookies.description")}</p>
          <ul className="list-disc list-inside para-class">
            {privacyData.sections.cookies.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
          <p className="para-class">{t("privacy.sections.cookies.note")}</p>
        </div>

        <div className="space-y-3">
          <h3 className="point-heading">{t("privacy.sections.dataSharing.title")}</h3>
          <ul className="list-disc list-inside para-class">
            {privacyData.sections.dataSharing.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="point-heading">{t("privacy.sections.dataSecurity.title")}</h3>
          <p className="para-class">{t("privacy.sections.dataSecurity.description")}</p>
        </div>

        <div className="space-y-3">
          <h3 className="point-heading">{t("privacy.sections.dataRetention.title")}</h3>
          <p className="para-class">{t("privacy.sections.dataRetention.description")}</p>
        </div>

        <div className="space-y-3">
          <h3 className="point-heading">{t("privacy.sections.dataTransfers.title")}</h3>
          <p className="para-class">{t("privacy.sections.dataTransfers.description")}</p>
        </div>

        <div className="space-y-3">
          <h3 className="point-heading">{t("privacy.sections.yourRights.title")}</h3>
          <ul className="list-disc list-inside para-class">
            {privacyData.sections.yourRights.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="point-heading">{t("privacy.sections.contact.title")}</h3>
          <p className="para-class">{t("privacy.sections.contact.description")}</p>
          <div className="para-class space-y-1">
            {privacyData.sections.contact.details.map((detail, index) => (
              <p key={index}>{detail}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}