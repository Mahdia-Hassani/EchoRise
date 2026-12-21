import React from "react";
import HeroBackground from "./HeroBackground";

export default function PageHero({
  firstWord,
  secondWord,
  tagline,
  description,
}) {
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-32">
      {/* پس‌زمینه و دایره‌های شیشه‌ای متحرک */}
      <HeroBackground />

      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-24 sm:pb-32 text-center flex flex-col items-center justify-center">
        {/* عنوان دو رنگ با ارتفاع خط استاندارد (leading-tight) و فاصله مناسب پایین (mb-5) */}
        <h1 className="font-script text-[68px] sm:text-[90px] md:text-[108px] lg:text-[120px] leading-tight mb-4 sm:mb-5 select-none">
          <span className="text-[#68794E]">{firstWord} </span>
          <span className="text-[#7E5942]">{secondWord}</span>
        </h1>

        {/* زیرتیتر با فاصله منظم */}
        <p className="font-cinzel text-base sm:text-xl md:text-2xl lg:text-[25px] tracking-[0.16em] sm:tracking-[0.2em] text-[#4F5841] uppercase mb-3 sm:mb-4 leading-snug">
          {tagline}
        </p>

        {/* متن توضیحی */}
        <p className="text-sm sm:text-base md:text-[17px] text-[#3E4536] font-normal max-w-2xl mx-auto px-2 leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
}
