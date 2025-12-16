import React from "react";
import Terms from "./Terms";
import HeaderWhite from "../../layout/HeaderWhite";

const page = () => {
  return (
    <div className="relative text-black bg-[#fff] overflow-hidden">
      {/* Content */}
      <div className="relative py-8 px-[55px] z-10">
        <div className="px-[12px] mb-[71px]">
          <HeaderWhite />
        </div>
        <Terms />
      </div>
    </div>
  );
};

export default page;
