import React from "react";
import Privacy from "./Privacy";
import HeaderWhite from "../../layout/HeaderWhite";

const page = () => {
  return (
    <div className="relative text-black bg-[#fff] overflow-hidden">
      {/* Content */}
      <div className="relative py-8 px-[55px] z-10">
        <div className="px-[12px] mb-[71px]">
          <HeaderWhite />
        </div>
        <Privacy />
      </div>
    </div>
  );
};

export default page;
