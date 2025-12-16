"use client";
import React, { useEffect } from "react";
import { useLanguage } from "../../i18n/LanguageProvider";

// Translations
const termsTranslations = {
  en: {
    terms: {
      title: "DAR Terms & Conditions",
      lastUpdated: "Last updated: Sep 4, 2025",
      intro: "Welcome to DAR. These Terms and Conditions ('Terms') govern your use of our mobile application, website, and services. By accessing or using DAR, you agree to be bound by these Terms. If you do not agree with these Terms, please do not use our services.",
      sections: {
        acceptance: {
          title: "1. Acceptance of Terms",
          content: "By downloading, installing, accessing, or using the DAR application or website, you acknowledge that you have read, understood, and agree to be bound by these Terms and our Privacy Policy. These Terms constitute a legally binding agreement between you and DAR."
        },
        description: {
          title: "2. Description of Service",
          content: "DAR is a digital platform that provides design and architectural services, including but not limited to:",
          points: [
            "Interior and exterior design consultations",
            "Project management services",
            "Design visualization and planning tools",
            "Communication between clients and design professionals",
            "Payment processing for design services"
          ]
        },
        accounts: {
          title: "3. User Accounts and Registration",
          points: [
            "You must create an account to access certain features of our service",
            "You are responsible for maintaining the confidentiality of your account credentials",
            "You agree to provide accurate, current, and complete information during registration",
            "You are responsible for all activities that occur under your account",
            "You must immediately notify us of any unauthorized use of your account"
          ]
        },
        conduct: {
          title: "4. User Conduct and Prohibited Activities",
          preamble: "You agree not to:",
          points: [
            "Use the service for any illegal, harmful, or fraudulent purpose",
            "Violate any applicable local, state, national, or international law",
            "Transmit any harmful, offensive, or inappropriate content",
            "Interfere with or disrupt the service or servers",
            "Attempt to gain unauthorized access to any part of the service",
            "Upload or transmit viruses or malicious code",
            "Infringe upon intellectual property rights of others"
          ]
        },
        ip: {
          title: "5. Intellectual Property Rights",
          points: [
            "DAR and its content are protected by copyright, trademark, and other intellectual property laws",
            "You retain ownership of content you submit, but grant us a license to use it for service provision",
            "You may not reproduce, distribute, or create derivative works without permission",
            "All trademarks, logos, and service marks are the property of their respective owners"
          ]
        },
        payment: {
          title: "6. Payment Terms",
          points: [
            "All fees are stated in the applicable currency and are non-refundable unless otherwise specified",
            "Payment is due according to the terms specified in your service agreement",
            "We reserve the right to suspend service for non-payment",
            "You are responsible for all taxes associated with your use of the service",
            "We may change our fees with reasonable notice"
          ]
        },
        availability: {
          title: "7. Service Availability and Modifications",
          points: [
            "We strive to maintain service availability but cannot guarantee uninterrupted access",
            "We may modify, suspend, or discontinue any part of the service at any time",
            "We may perform maintenance that temporarily affects service availability",
            "We are not liable for any loss or damage from service interruptions"
          ]
        },
        liability: {
          title: "8. Disclaimers and Limitation of Liability",
          points: [
            "The service is provided 'as is' without warranties of any kind",
            "We disclaim all warranties, whether express or implied",
            "We are not liable for indirect, incidental, or consequential damages",
            "Our total liability is limited to the amount you paid for the service",
            "Some jurisdictions may not allow these limitations"
          ]
        },
        indemnification: {
          title: "9. Indemnification",
          content: "You agree to indemnify and hold harmless DAR, its officers, directors, employees, and agents from any claims, damages, losses, or expenses arising from your use of the service, violation of these Terms, or infringement of any rights of another party."
        },
        termination: {
          title: "10. Termination",
          points: [
            "Either party may terminate this agreement at any time",
            "We may terminate your account for violation of these Terms",
            "Upon termination, your right to use the service ceases immediately",
            "Provisions that should survive termination will remain in effect"
          ]
        },
        governing: {
          title: "11. Governing Law and Dispute Resolution",
          content: "These Terms are governed by the laws of Kuwait. Any disputes arising from these Terms or your use of the service will be resolved through binding arbitration or in the courts of Kuwait, as applicable."
        },
        apple: {
          title: "12. Apple App Store Additional Terms",
          preamble: "If you download our app from the Apple App Store, the following additional terms apply:",
          points: [
            "Apple is not a party to these Terms and has no responsibility for the app",
            "Your use of the app must comply with Apple's App Store Terms of Service",
            "Apple has no obligation to provide maintenance or support services",
            "In case of app failure to conform to warranty, you may notify Apple for a refund",
            "Apple is not responsible for addressing any claims relating to the app",
            "You represent that you are not located in a country subject to U.S. Government embargo"
          ]
        },
        changes: {
          title: "13. Changes to Terms",
          content: "We reserve the right to modify these Terms at any time. We will notify you of significant changes through the app or by email. Your continued use of the service after changes constitute acceptance of the new Terms."
        },
        contact: {
          title: "14. Contact Information",
          preamble: "If you have questions about these Terms and Conditions, please contact us:",
          details: [
            "📧 Email: info@dar-kuwait.com",
            "📞 Phone: +965 22099556",
            "💬 WhatsApp: +965 22099556",
            "📍 Address: AlAoula Tower, Kuwait City"
          ]
        }
      }
    }
  },
  ar: {
    terms: {
      title: "شروط وأحكام دار",
      lastUpdated: "آخر تحديث: 4 سبتمبر 2025",
      intro: "مرحبًا بك في دار. تحكم شروط وأحكام ('الشروط') هذه استخدامك لتطبيقنا المحلي وموقعنا الإلكتروني وخدماتنا. من خلال الوصول إلى دار أو استخدامها، فإنك توافق على الالتزام بهذه الشروط. إذا لم توافق على هذه الشروط، فيرجى عدم استخدام خدماتنا.",
      sections: {
        acceptance: {
          title: "1. قبول الشروط",
          content: "عن طريق تنزيل أو تثبيت أو الوصول إلى أو استخدام تطبيق دار أو موقعها الإلكتروني، فإنك تقر بأنك قد قرأت وفهمت وتوافق على الالتزام بهذه الشروط وسياسة الخصوصية الخاصة بنا. تشكل هذه الشروط اتفاقية ملزمة قانونًا بينك وبين دار."
        },
        description: {
          title: "2. وصف الخدمة",
          content: "دار هي منصة رقمية تقدم خدمات التصميم والمعمارية، بما في ذلك على سبيل المثال لا الحصر:",
          points: [
            "استشارات التصميم الداخلي والخارجي",
            "خدمات إدارة المشاريع",
            "أدوات التصور والتخطيط للتصميم",
            "التواصل بين العملاء ومحترفي التصميم",
            "معالجة الدفع لخدمات التصميم"
          ]
        },
        accounts: {
          title: "3. حسابات المستخدمين والتسجيل",
          points: [
            "يجب عليك إنشاء حساب للوصول إلى ميزات معينة من خدمتنا",
            "أنت مسؤول عن الحفاظ على سرية بيانات اعتماد حسابك",
            "توافق على تقديم معلومات دقيقة وحديثة وكاملة أثناء التسجيل",
            "أنت مسؤول عن جميع الأنشطة التي تتم تحت حسابك",
            "يجب إخطارنا فورًا بأي استخدام غير مصرح به لحسابك"
          ]
        },
        conduct: {
          title: "4. سلوك المستخدم والأنشطة المحظورة",
          preamble: "تتعهد بعدم:",
          points: [
            "استخدام الخدمة لأي غرض غير قانوني أو ضار أو احتيالي",
            "انتهاك أي قانون محلي أو ولاية أو وطني أو دولي ساري",
            "نقل أي محتوى ضار أو مسيء أو غير لائق",
            "التدخل في الخدمة أو الخوادم أو تعطيلها",
            "محاولة الوصول غير المصرح به إلى أي جزء من الخدمة",
            "تحميل أو نقل فيروسات أو رموز خبيثة",
            "التعدي على حقوق الملكية الفكرية للآخرين"
          ]
        },
        ip: {
          title: "5. حقوق الملكية الفكرية",
          points: [
            "دار ومحتواها محميان بموجب قوانين حقوق النشر والعلامات التجارية وقوانين الملكية الفكرية الأخرى",
            "تحتفظ بملكية المحتوى الذي تقدمه، ولكن تمنحنا ترخيصًا لاستخدامه لتقديم الخدمة",
            "لا يجوز لك استنساخ أو توزيع أو إنشاء أعمال مشتقة بدون إذن",
            "جميع العلامات التجارية والشعارات وعلامات الخدمة هي ملك لأصحابها"
          ]
        },
        payment: {
          title: "6. شروط الدفع",
          points: [
            "يتم ذكر جميع الرسوم بالعملة المناسبة ولا يمكن استردادها إلا إذا تم تحديد خلاف ذلك",
            "يكون الدفع مستحقًا وفقًا للشروط المحددة في اتفاقية الخدمة الخاصة بك",
            "نحتفظ بالحق في تعليق الخدمة لعدم السداد",
            "أنت مسؤول عن جميع الضرائب المرتبطة باستخدامك للخدمة",
            "قد نقوم بتغيير رسومنا بإشعار معقول"
          ]
        },
        availability: {
          title: "7. توفر الخدمة والتعديلات",
          points: [
            "نسعى جاهدين للحفاظ على توفر الخدمة ولكن لا يمكننا ضمان الوصول دون انقطاع",
            "يجوز لنا تعديل أو تعليق أو إيقاف أي جزء من الخدمة في أي وقت",
            "قد نقوم بإجراء صيانة تؤثر مؤقتًا على توفر الخدمة",
            "نحن لسنا مسؤولين عن أي خسارة أو ضرر ناتج عن انقطاع الخدمة"
          ]
        },
        liability: {
          title: "8. إخلاء المسؤولية والحد منها",
          points: [
            "يتم تقديم الخدمة 'كما هي' بدون أي ضمانات من أي نوع",
            "نحن نتنصل من جميع الضمانات، سواء كانت صريحة أو ضمنية",
            "نحن لسنا مسؤولين عن الأضرار غير المباشرة أو العرضية أو التبعية",
            "إجمالي مسؤوليتنا محدود بالمبلغ الذي دفعته مقابل الخدمة",
            "قد لا تسمح بعض الولايات القضائية بهذه القيود"
          ]
        },
        indemnification: {
          title: "9. التعويض",
          content: "توافق على تعويض وإبراء ذمة دار ومسؤوليها ومديريها وموظفيها ووكلائها من أي مطالبات أو أضرار أو خسائر أو نفقات تنشأ عن استخدامك للخدمة أو انتهاكك لهذه الشروط أو التعدي على أي حقوق لأي طرف آخر."
        },
        termination: {
          title: "10. الإنهاء",
          points: [
            "يجوز لأي من الطرفين إنهاء هذه الاتفاقية في أي وقت",
            "يجوز لنا إنهاء حسابك لانتهاك هذه الشروط",
            "عند الإنهاء، يتوقف حقك في استخدام الخدمة على الفور",
            "ستظل الأحكام التي يجب أن تستمر بعد الإنهاء سارية المفعول"
          ]
        },
        governing: {
          title: "11. القانون الحاكم وتسوية المنازعات",
          content: "تخضع هذه الشروط لقوانين الكويت. سيتم حل أي نزاعات تنشأ عن هذه الشروط أو استخدامك للخدمة من خلال التحكيم الملزم أو في محاكم الكويت، حسب ما ينطبق."
        },
        apple: {
          title: "12. شروط إضافية لمتجر Apple",
          preamble: "إذا قمت بتنزيل تطبيقنا من متجر Apple، فإن الشروط الإضافية التالية تنطبق:",
          points: [
            "Apple ليست طرفًا في هذه الشروط وليس لديها أي مسؤولية عن التطبيق",
            "يجب أن يتوافق استخدامك للتطبيق مع شروط خدمة متجر Apple",
            "ليس على Apple أي التزام بتقديم خدمات الصيانة أو الدعم",
            "في حال فشل التطبيق في التوافق مع الضمان، يمكنك إخطار Apple لاسترداد الأموال",
            "Apple ليست مسؤولة عن معالجة أي مطالبات تتعلق بالتطبيق",
            "تمثل وتضمن أنك لا تقع في دولة خاضعة لحظر الحكومة الأمريكية"
          ]
        },
        changes: {
          title: "13. التغييرات على الشروط",
          content: "نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سنخطرك بالتغييرات الهامة من خلال التطبيق أو عبر البريد الإلكتروني. يعني استمرارك في استخدام الخدمة بعد التغييرات قبولك للشروط الجديدة."
        },
        contact: {
          title: "14. معلومات الاتصال",
          preamble: "إذا كان لديك أسئلة حول هذه الشروط والأحكام، يرجى الاتصال بنا:",
          details: [
            "📧 البريد الإلكتروني: info@dar-kuwait.com",
            "📞 الهاتف: 965+22099556",
            "💬 واتساب: 965+22099556",
            "📍 العنوان: برج الأولى، مدينة الكويت"
          ]
        }
      }
    }
  }
};

export default function Terms() {
  const { t, addTranslations, language } = useLanguage();

  useEffect(() => {
    addTranslations(termsTranslations);
  }, [addTranslations]);

  const termsData = termsTranslations[language].terms;

  return (
    <div className="px-6 sm:px-10 md:px-16 lg:px-24 xl:px-[240px] py-10 sm:py-16 md:py-20 lg:py-[100px] max-w-[1440px] m-auto">
      <div className="space-y-10 sm:space-y-12 md:space-y-[56px]">
        {/* Header */}
        <div className="space-y-3 text-center sm:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-[48px] font-medium leading-tight sm:leading-[44px] md:leading-[56px]">
            {t("terms.title")}
          </h1>
          <p className="text-[16px] font-normal leading-5">
            <b>{t("terms.lastUpdated")}</b>
          </p>
        </div>

        {/* Intro */}
        <div>
          <p className="para-class">
            {t("terms.intro")}
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-3">
          <h3 className="point-heading">{t("terms.sections.acceptance.title")}</h3>
          <p className="para-class">
            {t("terms.sections.acceptance.content")}
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="point-heading">{t("terms.sections.description.title")}</h3>
          <p className="para-class">
            {t("terms.sections.description.content")}
          </p>
          <ul className="list-disc list-inside para-class">
            {termsData.sections.description.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="point-heading">{t("terms.sections.accounts.title")}</h3>
          <ul className="list-disc list-inside para-class">
            {termsData.sections.accounts.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="point-heading">{t("terms.sections.conduct.title")}</h3>
          <p className="para-class">{t("terms.sections.conduct.preamble")}</p>
          <ul className="list-disc list-inside para-class">
            {termsData.sections.conduct.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="point-heading">{t("terms.sections.ip.title")}</h3>
          <ul className="list-disc list-inside para-class">
            {termsData.sections.ip.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="point-heading">{t("terms.sections.payment.title")}</h3>
          <ul className="list-disc list-inside para-class">
            {termsData.sections.payment.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="point-heading">{t("terms.sections.availability.title")}</h3>
          <ul className="list-disc list-inside para-class">
            {termsData.sections.availability.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="point-heading">{t("terms.sections.liability.title")}</h3>
          <ul className="list-disc list-inside para-class">
            {termsData.sections.liability.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="point-heading">{t("terms.sections.indemnification.title")}</h3>
          <p className="para-class">
            {t("terms.sections.indemnification.content")}
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="point-heading">{t("terms.sections.termination.title")}</h3>
          <ul className="list-disc list-inside para-class">
            {termsData.sections.termination.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="point-heading">{t("terms.sections.governing.title")}</h3>
          <p className="para-class">
            {t("terms.sections.governing.content")}
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="point-heading">{t("terms.sections.apple.title")}</h3>
          <p className="para-class">{t("terms.sections.apple.preamble")}</p>
          <ul className="list-disc list-inside para-class">
            {termsData.sections.apple.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="point-heading">{t("terms.sections.changes.title")}</h3>
          <p className="para-class">
            {t("terms.sections.changes.content")}
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="point-heading">{t("terms.sections.contact.title")}</h3>
          <p className="para-class">{t("terms.sections.contact.preamble")}</p>
          <div className="para-class space-y-1">
            {termsData.sections.contact.details.map((detail, index) => (
              <p key={index}>{detail}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}