import React from "react";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-24 sm:pb-32 text-center z-20 flex flex-col items-center justify-center"
    >
      {/* عنوان دست‌نویس دو رنگ EchoRise */}
      <h1 className="font-script text-[80px] sm:text-[105px] md:text-[120px] lg:text-[132px] leading-none mb-2 sm:mb-3 select-none">
        <span className="text-[#68794E]">Echo</span>
        <span className="text-[#7E5942]">Rise</span>
      </h1>

      {/* شعار اصلی */}
      <p className="font-cinzel text-lg sm:text-xl md:text-2xl lg:text-[26px] tracking-[0.16em] sm:tracking-[0.2em] text-[#4F5841] uppercase mb-2.5 sm:mb-3 leading-snug">
        <span className="text-xl sm:text-2xl md:text-[28px] lg:text-[32px]">
          W
        </span>
        here{" "}
        <span className="text-xl sm:text-2xl md:text-[28px] lg:text-[32px]">
          V
        </span>
        oices{" "}
        <span className="text-xl sm:text-2xl md:text-[28px] lg:text-[32px]">
          E
        </span>
        cho,{" "}
        <span className="text-xl sm:text-2xl md:text-[28px] lg:text-[32px]">
          V
        </span>
        isions{" "}
        <span className="text-xl sm:text-2xl md:text-[28px] lg:text-[32px]">
          R
        </span>
        ise.
      </p>

      {/* زیرتیتر */}
      <p className="text-sm sm:text-base md:text-[17px] text-[#3E4536] font-normal max-w-2xl mx-auto mb-7 sm:mb-9 px-2 leading-relaxed">
        Cinematic stories for people, ideas, and organizations making a
        difference.
      </p>

      {/* دکمه‌ها با لینک واقعی به صفحات Portfolio و Support Us */}
      <div className="relative z-30 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto px-6 sm:px-0">
        <Link
          to="/portfolio"
          className="w-full sm:w-auto px-7 py-2.5 sm:px-8 sm:py-3 rounded-full bg-[#68794E] text-white text-sm sm:text-[15px] font-medium hover:bg-[#54633E] transition shadow-md text-center cursor-pointer"
        >
          Explore Our Work
        </Link>
        <Link
          to="/support"
          className="w-full sm:w-auto px-7 py-2.5 sm:px-8 sm:py-3 rounded-full bg-[#F5EBDD]/85 border border-[#7E5942]/65 text-[#3A4032] text-sm sm:text-[15px] font-medium hover:bg-[#EAD7B7] transition shadow-sm text-center cursor-pointer"
        >
          Work With Us
        </Link>
      </div>
    </section>
  );
}
