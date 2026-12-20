import React from "react";
import { Sparkles, Film, HeartHandshake } from "lucide-react";
import TeamSection from "../components/TeamSection";

export default function About() {
  return (
    <div className="bg-white text-[#2C3524]">
      {/* بخش ۱: بنر بالای صفحه با پس‌زمینه گرم و دایره‌های شیشه‌ای هماهنگ با Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F5E6CA] via-[#EAD2AA] to-[#DEC08F] pt-36 pb-28 -mt-28">
        {/* دایره‌های شیشه‌ای متحرک */}
        <div className="animate-circle-lg absolute -top-14 -left-14 w-80 h-80 sm:w-96 sm:h-96 rounded-full bg-white/30 backdrop-blur-md border border-white/40 pointer-events-none" />
        <div className="animate-circle-md absolute bottom-10 right-[8%] w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-[#D4B37D]/40 backdrop-blur-md border border-white/35 pointer-events-none" />
        <div className="animate-circle-sm absolute top-1/3 left-[38%] w-28 h-28 rounded-full bg-white/30 backdrop-blur-sm border border-white/45 pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.22em] text-[#7E5942] uppercase mb-2.5">
            OUR STORY & PURPOSE
          </p>
          <h1 className="font-cinzel text-3xl sm:text-5xl lg:text-[52px] font-semibold text-[#4F5841] tracking-[0.14em] uppercase mb-4 leading-tight">
            About EchoRise
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-[#3E4536] max-w-2xl mx-auto leading-relaxed">
            A creative visual storytelling platform dedicated to amplifying
            meaningful voices, documenting impactful initiatives, and turning
            real journeys into lasting cinema.
          </p>
        </div>

        {/* برش موج‌دار پایین بنر */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
          <svg
            className="relative block w-full h-14 sm:h-22"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M0,45 C320,135 480,0 750,65 C980,115 1100,40 1200,55 L1200,120 L0,120 Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      </section>

      {/* بخش ۲: داستان شکل‌گیری (Our Story + کلاژ دو عکسی گوشه‌گرد) */}
      <section className="max-w-6xl mx-auto px-6 lg:px-12 py-14 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* ستون چپ: روایت داستان EchoRise */}
          <div className="md:col-span-6 space-y-5 text-left">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] text-[#7E5942] uppercase mb-1">
                WHO WE ARE
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-bold text-[#68794E] uppercase tracking-wide">
                Why We Founded EchoRise
              </h2>
            </div>

            <p className="text-sm sm:text-[15.5px] lg:text-[16px] text-[#3E4536] leading-[1.8]">
              Every community is filled with resilient individuals, grassroots
              initiatives, and creative entrepreneurs whose work deserves more
              than a passing glance. EchoRise was born from a simple belief:
              when authentic voices are captured with care and artistic depth,
              they echo far beyond their immediate surroundings.
            </p>

            <p className="text-sm sm:text-[15.5px] lg:text-[16px] text-[#3E4536] leading-[1.8]">
              Whether documenting community education programs, introducing
              inspiring founders, or crafting brand stories, we blend cinematic
              visuals with human empathy so every story is seen, heard, and
              remembered.
            </p>
          </div>

          {/* ستون راست: کلاژ دو عکسی با گوشه‌های بسیار گرد (هماهنگ با استایل اسلایدر تیم) */}
          <div className="md:col-span-6 flex justify-center items-center">
            <div className="relative w-[310px] h-[340px] sm:w-[390px] sm:h-[400px]">
              {/* عکس بزرگ‌تر اول (بالا سمت راست) */}
              <div className="w-56 h-72 sm:w-64 sm:h-80 rounded-[40px] overflow-hidden border-4 border-white shadow-xl absolute top-0 right-0 z-10 bg-[#E6D5B8]">
                <img
                  src="/images/member-1.jpg"
                  alt="EchoRise Storytelling"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* عکس دوم هم‌پوشان (پایین سمت چپ) */}
              <div className="w-44 h-56 sm:w-52 sm:h-64 rounded-[34px] overflow-hidden border-4 border-white shadow-lg absolute bottom-0 left-0 sm:left-4 z-20 bg-[#D8D2C5]">
                <img
                  src="/images/member-2.jpg"
                  alt="Behind the Scenes"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* بخش ۳: ارزش‌های اصلی ما (Our Core Values با کارت‌های سبز و قهوه‌ای + حباب‌های شیشه‌ای) */}
      <section className="bg-gradient-to-b from-[#FAF5EC] via-[#F2E5D2] to-[#FAF5EC] py-16 sm:py-24 my-4">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="mb-10 sm:mb-12">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#7E5942] uppercase mb-1">
              WHAT GUIDES US
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-bold text-[#68794E] uppercase tracking-wide">
              Our Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
            {/* کارت ۱: Authenticity First */}
            <div className="relative overflow-hidden bg-gradient-to-br from-[#68794E] to-[#576740] text-white rounded-[32px] p-7 sm:p-8 shadow-lg transition-transform duration-500 hover:-translate-y-2">
              <div className="animate-circle-lg absolute -top-10 -right-8 w-36 h-36 rounded-full bg-[#87996B]/30 border border-white/20 pointer-events-none" />
              <div className="relative z-10 w-12 h-12 rounded-full bg-[#FAF4E8] text-[#68794E] flex items-center justify-center mb-5 shadow-sm">
                <HeartHandshake size={22} />
              </div>
              <h3 className="relative z-10 text-lg sm:text-xl font-bold mb-2.5 text-[#FAF4E8]">
                Authenticity First
              </h3>
              <p className="relative z-10 text-xs sm:text-sm text-[#FAF4E8]/90 leading-relaxed">
                We listen deeply before we film, ensuring every narrative stays
                true to the real voices, emotions, and experiences of the people
                behind it.
              </p>
            </div>

            {/* کارت ۲: Cinematic Craft */}
            <div className="relative overflow-hidden bg-gradient-to-br from-[#7E5942] to-[#6B4A35] text-white rounded-[32px] p-7 sm:p-8 shadow-lg transition-transform duration-500 hover:-translate-y-2">
              <div className="animate-circle-md absolute -bottom-10 -right-8 w-36 h-36 rounded-full bg-[#9E755B]/30 border border-white/20 pointer-events-none" />
              <div className="relative z-10 w-12 h-12 rounded-full bg-[#FAF4E8] text-[#7E5942] flex items-center justify-center mb-5 shadow-sm">
                <Film size={22} />
              </div>
              <h3 className="relative z-10 text-lg sm:text-xl font-bold mb-2.5 text-[#FAF4E8]">
                Cinematic Craft
              </h3>
              <p className="relative z-10 text-xs sm:text-sm text-[#FAF4E8]/90 leading-relaxed">
                Thoughtful composition, natural lighting, and evocative sound
                design come together to give meaningful stories the visual
                quality they deserve.
              </p>
            </div>

            {/* کارت ۳: Lasting Impact */}
            <div className="relative overflow-hidden bg-gradient-to-br from-[#68794E] to-[#576740] text-white rounded-[32px] p-7 sm:p-8 shadow-lg transition-transform duration-500 hover:-translate-y-2">
              <div className="animate-circle-sm absolute top-10 -right-8 w-32 h-32 rounded-full bg-[#7A8C5E]/35 border border-white/20 pointer-events-none" />
              <div className="relative z-10 w-12 h-12 rounded-full bg-[#FAF4E8] text-[#68794E] flex items-center justify-center mb-5 shadow-sm">
                <Sparkles size={22} />
              </div>
              <h3 className="relative z-10 text-lg sm:text-xl font-bold mb-2.5 text-[#FAF4E8]">
                Lasting Impact
              </h3>
              <p className="relative z-10 text-xs sm:text-sm text-[#FAF4E8]/90 leading-relaxed">
                Beyond views and clicks, we create visual stories designed to
                spark connection, build trust, and inspire action for
                communities and brands.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* بخش ۴: معرفی کامل اعضای تیم (اسلایدر تعاملی) */}
      <div className="py-4">
        <TeamSection />
      </div>
    </div>
  );
}
