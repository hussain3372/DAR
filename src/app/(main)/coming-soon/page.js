"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";

const ComingSoonPage = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // ✅ Check localStorage for existing target time
    let savedTarget = localStorage.getItem("comingSoonTarget");

    if (!savedTarget) {
      const targetDate = new Date();
      targetDate.setMonth(targetDate.getMonth() + 1);
      savedTarget = targetDate.getTime();
      localStorage.setItem("comingSoonTarget", savedTarget);
    }

    const targetTime = parseInt(savedTarget, 10);

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetTime - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
          ),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      } else {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-[#054E45] via-[#06665A] to-[#022E29] text-white p-6">
      <h1 className="text-4xl sm:text-5xl font-bold mb-4 animate-pulse text-[#E6FFFA]">
        🚀 Coming Soon
      </h1>
      <p className="text-[#B2F5EA] mb-8 text-center max-w-md">
        We’re working hard to launch something amazing. Stay tuned!
      </p>

      {/* Countdown */}
      <div className="flex gap-4 mb-8">
        {["Days", "Hours", "Minutes", "Seconds"].map((label, i) => (
          <div
            key={label}
            className="bg-[#06665A] rounded-lg p-4 text-center shadow-lg border border-[#089E8B]"
          >
            <p className="text-3xl font-bold text-[#E6FFFA]">
              {Object.values(timeLeft)[i]}
            </p>
            <span className="text-sm text-[#A7F3D0]">{label}</span>
          </div>
        ))}
      </div>

      {/* Go Home Button */}
      <Link
        href="/"
        className="px-6 py-3 bg-[#089E8B] hover:bg-[#077566] text-white font-medium shadow-lg transition-transform transform hover:scale-105"
      >
        Go to Home
      </Link>
    </div>
  );
};

export default ComingSoonPage;
