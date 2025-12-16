"use client";
import Catalogue from "./components/homepage/Catalogue";
import Design from "./components/homepage/Design";
import InteriorHero from "./components/homepage/Environment";
import Experience from "./components/homepage/Experience";
import Herosection from "./components/homepage/Herosection";
import Journey from "./components/homepage/Journey";
import ShowCase from "./components/homepage/ShowCase";
import Technology from "./components/homepage/Technology";
import Video from "./components/homepage/Video";
import HowItWorks from "./components/homepage/Working";
import Team from "./components/homepage/Team";
import Testimonial from "./components/homepage/Testimonials.jsx";
import CareerSection from "./components/homepage/CareerSection";
import Header from "./layout/Header";

export default function Home() {
  const shapesCount = 10; // change this to 1, 5, 10 etc.

  return (
    <>
      <div className="relative text-white overflow-hidden bg-[#054E45]">
        {/* Shapes + Video Wrapper */}
        <div className="divide-white/10 divide-x-[1px]">
          <div
            className="absolute inset-y-0 left-0 w-1/2 flex opacity-[64%]"
            style={{ zIndex: 0 }}
          >
            {/* Background Video */}
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-[90%] h-full object-cover z-0 opacity-[50%]"
            >
              <source src="/images/herovideo.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* Shapes over the video */}
            <div className="relative flex w-full h-full blur-[1px] z-10">
              {[...Array(shapesCount)].map((_, i) => (
                <div key={i} className="flex-1">
                  <div
                    className="h-full w-full"
                    style={{
                      opacity: 0.68,
                      background:
                        i === shapesCount - 1
                          ? "#073832" // 🔴 red gradient
                          : "linear-gradient(77deg, rgba(255,255,255,0.2) 11.03%, rgba(255,255,255,0.00) 92.77%)", // default white gradient
                    }}
                  ></div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="absolute inset-y-0 right-0 w-1/2 flex opacity-[64%]"
            style={{ zIndex: 0 }}
          >
            <div className="relative flex w-full h-full blur-[1px]">
              {/* Background Video - Right Side */}
              <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute top-0 right-0 bottom-0 w-[90%] h-full object-cover z-0 opacity-[50%]"
              >
                <source src="/images/herovideo.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              <div className="relative flex w-full h-full blur-[1px] z-10">
                {[...Array(shapesCount)].map((_, i) => (
                  <div key={i} className="flex-1">
                    <div
                      className="h-full w-full mix-blend-lighten"
                      style={{
                        opacity: 0.68,
                        background:
                          i === 0
                            ? "#073832"
                            : "linear-gradient(77deg, rgba(255,255,255,0.2) 11.03%, rgba(255,255,255,0.00) 92.77%)",
                      }}
                    ></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="relative py-8 px-5 sm:px-[55px] z-10">
          <div className="px-[12px] mb-[117px]">
            <Header />
          </div>
          <Herosection />
        </div>
      </div>
      <Design />
      <Journey />
      <Video />
      <ShowCase />
      <Experience />
      <Catalogue />
      <Technology />
      <HowItWorks />
      <Team />
      <Testimonial />
      <InteriorHero />
      <CareerSection />
    </>
  );
}
