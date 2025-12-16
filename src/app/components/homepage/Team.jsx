"use client";
import React, { useEffect } from "react";
import Image from "next/image";
import { Tab } from "@headlessui/react";
import { useLanguage } from "../../i18n/LanguageProvider";

// ---- Translations ----
const teamTranslations = {
  en: {
    team: {
      sectionTitle: "MEET OUR TEAM",
      header:
        "We are a passionate team of designers dedicated to transforming your vision into beautifully crafted spaces.",
      departments: {
        Management: [
          {
            name: "Sarah",
            role: "Operations Manager",
            image: "/images/team1.png",
          },
          {
            name: "James",
            role: "Head of Marketing",
            image: "/images/team2.png",
          },
          { name: "Emily", role: "CFO", image: "/images/team3.png" },
          {
            name: "Michael",
            role: "Head Designer",
            image: "/images/team4.png",
          },
          { name: "James", role: "Accountant", image: "/images/team2.png" },
          {
            highlight: true,
            text: "DAR is powered by a team of 50+ professionals across design, operations, customer service, marketing, HR, finance, and production.",
          },
          { name: "Sarah", role: "Legal Head", image: "/images/team1.png" },
        ],
        "IT Department": [
          {
            name: "John",
            role: "Fullstack Developer",
            image: "/images/team1.png",
          },
          {
            name: "Alice",
            role: "Frontend Engineer",
            image: "/images/team2.png",
          },
          {
            name: "David",
            role: "Backend Engineer",
            image: "/images/team3.png",
          },
          {
            highlight: true,
            text: "Our IT team ensures DAR stays innovative, scalable, and secure with cutting-edge solutions.",
          },
        ],
        "HR Department": [
          { name: "Sophia", role: "HR Manager", image: "/images/team1.png" },
          { name: "Mark", role: "Recruiter", image: "/images/team2.png" },
          {
            highlight: true,
            text: "The HR team builds a thriving workplace where our professionals can grow and excel.",
          },
        ],
        Marketing: [
          {
            name: "Anna",
            role: "Brand Strategist",
            image: "/images/team1.png",
          },
          { name: "Tom", role: "Content Creator", image: "/images/team2.png" },
          {
            highlight: true,
            text: "DAR’s marketing team tells the world about our vision through creativity and strategy.",
          },
        ],
        "Legal Department": [
          { name: "Olivia", role: "Legal Advisor", image: "/images/team1.png" },
          {
            highlight: true,
            text: "Our Legal Department ensures compliance and protects the company and clients at every step.",
          },
        ],
      },
    },
  },
  ar: {
    team: {
      sectionTitle: "تعرف على فريقنا",
      header:
        "نحن فريق شغوف من المصممين  مكرسون لتحويل رؤيتك إلى مساحات مصممة بشكل جميل.",
      departments: {
        الإدارة: [
          { name: "سارة", role: "مدير العمليات", image: "/images/team1.png" },
          { name: "جيمس", role: "رئيس التسويق", image: "/images/team2.png" },
          { name: "إميلي", role: "المدير المالي", image: "/images/team3.png" },
          { name: "مايكل", role: "رئيس المصممين", image: "/images/team4.png" },
          { name: "جيمس", role: "محاسب", image: "/images/team2.png" },
          {
            highlight: true,
            text: "تدعم DAR فريق مكون من أكثر من 50 محترفًا في مجالات التصميم والعمليات وخدمة العملاء والتسويق والموارد البشرية والمالية والإنتاج.",
          },
          {
            name: "سارة",
            role: "رئيس القسم القانوني",
            image: "/images/team1.png",
          },
        ],
        "قسم تكنولوجيا المعلومات": [
          { name: "جون", role: "مطور متكامل", image: "/images/team1.png" },
          {
            name: "أليس",
            role: "مهندس الواجهة الأمامية",
            image: "/images/team2.png",
          },
          {
            name: "ديفيد",
            role: "مهندس الواجهة الخلفية",
            image: "/images/team3.png",
          },
          {
            highlight: true,
            text: "يضمن فريق تكنولوجيا المعلومات أن تظل دار مبتكرة وقابلة للتوسع وآمنة باستخدام أحدث الحلول.",
          },
        ],
        "قسم الموارد البشرية": [
          {
            name: "صوفيا",
            role: "مدير الموارد البشرية",
            image: "/images/team1.png",
          },
          { name: "مارك", role: "مسؤول التوظيف", image: "/images/team2.png" },
          {
            highlight: true,
            text: "يبني فريق الموارد البشرية بيئة عمل مزدهرة حيث يمكن لموظفينا النمو والتفوق.",
          },
        ],
        التسويق: [
          {
            name: "آنا",
            role: "استراتيجي العلامة التجارية",
            image: "/images/team1.png",
          },
          { name: "توم", role: "منشئ محتوى", image: "/images/team2.png" },
          {
            highlight: true,
            text: "يخبر فريق التسويق في دار العالم عن رؤيتنا من خلال الإبداع والاستراتيجية.",
          },
        ],
        "القسم القانوني": [
          {
            name: "أوليفيا",
            role: "مستشارة قانونية",
            image: "/images/team1.png",
          },
          {
            highlight: true,
            text: "يضمن القسم القانوني الامتثال ويحمي الشركة والعملاء في كل خطوة.",
          },
        ],
      },
    },
  },
};

// ---- Component ----
const Team = () => {
  const { language, addTranslations } = useLanguage();

  useEffect(() => {
    addTranslations(teamTranslations);
  }, [addTranslations]);

  const lang = language || "en";
  const { sectionTitle, header, departments } =
    teamTranslations[lang]?.team || teamTranslations.en.team;

  return (
    <div className="text-[#222222] py-16 px-6">
      <div className="max-w-[1440px] mx-auto">
        {/* Heading */}
        <div className="flex flex-col justify-center items-center px-4 text-center">
          <h2 className="text-[16px] font-bold leading-5 mb-5 tracking-[1px]">
            {sectionTitle}
          </h2>
          <h3 className="max-w-[956px] text-[30px] md:text-[48px] font-medium leading-10 sm:leading-[56px]">
            {header}
          </h3>
        </div>

        {/* Tabs */}
        <Tab.Group>
          <Tab.List className="flex justify-center items-center gap-3 mt-10 overflow-x-auto whitespace-nowrap scrollbar-hide">
            {Object.keys(departments).map((dept) => (
              <Tab
                key={dept}
                className={({ selected }) =>
                  `px-5 py-2 rounded-full text-sm font-medium cursor-pointer outline-none transition ${
                    selected
                      ? "bg-[#00664B] text-white"
                      : "bg-[#00664B14] text-[#00664B] hover:bg-[#04584214]"
                  }`
                }
              >
                {dept}
              </Tab>
            ))}
          </Tab.List>

          <Tab.Panels className="mt-12">
            {Object.values(departments).map((members, idx) => (
              <Tab.Panel key={idx}>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {members.map((member, i) =>
                    member.highlight ? (
                      <div
                        key={i}
                        className="bg-[#00664B] col-span-1 sm:col-span-2 flex flex-col items-start justify-between px-3 py-8"
                      >
                        <Image
                          src="/images/teamicon.png"
                          width={64}
                          height={64}
                          alt="teamicon"
                          className="mb-6"
                        />
                        <p className="text-[#E0FF63] text-[20px] md:text-[32px] font-medium leading-9">
                          {member.text}
                        </p>
                      </div>
                    ) : (
                      <div
                        key={i}
                        className="relative overflow-hidden shadow-md"
                      >
                        <Image
                          src={member.image}
                          alt={member.name}
                          width={400}
                          height={400}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute bottom-3 left-3 right-3 bg-[#FFFFFF33] text-white p-3 flex flex-col gap-1 items-start">
                          <h4 className="text-[24px] leading-7 font-semibold">
                            {member.name}
                          </h4>
                          <p className="text-[18px] font-normal leading-[22px]">
                            {member.role}
                          </p>
                        </div>
                      </div>
                    )
                  )}
                </div>
              </Tab.Panel>
            ))}
          </Tab.Panels>
        </Tab.Group>
      </div>
    </div>
  );
};

export default Team;
