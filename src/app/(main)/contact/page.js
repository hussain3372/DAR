import React from "react";
import ContactHero from "./ContactHero";
import Header from "../../layout/Header";
import ContactCards from "./ContactCards";
import ContactForm from "./ContactForm";
import Team from "../../components/homepage/Team";

const page = () => {
  const shapesCount = 10; // change this to 1, 5, 10 etc.

  return (
    <div>
      <div className="relative text-white overflow-hidden bg-[#054E45]">
        {/* Shapes + Video Wrapper */}
        <div>
          <div
            className="absolute inset-y-0 left-0 w-1/2 flex opacity-[32%] bg-[#121315] bg-blend-lighten"
            style={{ zIndex: 0 }}
          >
            {/* Background Video */}
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-[90%] h-full object-cover z-0"
            >
              <source src="/images/herovideo.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* Shapes over the video */}
            <div className="relative flex w-full h-full blur-[1px] z-10">
              {[...Array(shapesCount)].map((_, i) => (
                <div key={i} className="flex-1">
                  <div
                    className="h-full w-full mix-blend-lighten"
                    style={{
                      opacity: 0.68,
                      background:
                        "linear-gradient(77deg, rgba(255,255,255,0.2) 11.03%, rgba(255,255,255,0.00) 92.77%)",
                    }}
                  ></div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="absolute inset-y-0 right-0 w-1/2 flex opacity-[32%] bg-[#121315] bg-blend-lighten"
            style={{ zIndex: 0 }}
          >
            <div className="relative flex w-full h-full blur-[1px]">
              {/* Background Video - Right Side */}
              <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute top-0 right-0 bottom-0 w-[90%] h-full object-cover z-0"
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
                          "linear-gradient(77deg, rgba(255,255,255,0.2) 11.03%, rgba(255,255,255,0.00) 92.77%)",
                      }}
                    ></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* Content */}
        <div className="relative py-8 px-[55px] z-10">
          <div className="px-[12px] mb-[117px]">
            <Header />
          </div>
          <ContactHero />
        </div>
      </div>

      <div>
        <ContactCards />
        <ContactForm />
        <Team />
      </div>
    </div>
  );
};

export default page;
