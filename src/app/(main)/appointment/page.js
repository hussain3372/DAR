import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#054E45] text-white text-center px-4">
      <h1 className="text-4xl md:text-6xl font-bold mb-6">Appointment</h1>
      <p className="text-lg md:text-xl mb-8 text-[#b2d6d2]">
        Our Appointment page is currently under construction. <br /> We’re working hard to
        bring you something amazing!
      </p>
      <Link
        href="/"
        className="px-6 py-3 rounded-lg bg-white text-[#054E45] font-semibold shadow-md hover:bg-[#f1f1f1] transition-all"
      >
        Go to Home
      </Link>
    </div>
  );
};

export default page;
