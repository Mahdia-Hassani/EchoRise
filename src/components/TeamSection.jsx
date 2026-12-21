import React, { useState } from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";

const teamMembers = [
  {
    id: 0,
    heading: "MEET THE FOUNDER",
    role: "FOUNDER Mahnaz Haidary",
    bio: "Mahnaz Haidary is the founder and creative director of EchoRise. An education advocate, creative storyteller, and former Afghanistan U15- Women’s National Soccer Team goalkeeper, she is passionate about giving meaningful stories the visibility they deserve. Her experience in education advocacy, youth engagement, media production, and creative work inspired her to establish EchoRise as a platform for documenting the people, ideas, and initiatives shaping their communities.",
    image: "/member-1.jpg",
  },
  {
    id: 1,
    heading: "MEET THE CO-FOUNDER",
    role: "CO-FOUNDER  MAHDIA HASSANI",
    bio: "Mahdia Hassani is the co-founder of EchoRise, working closely on creative strategy, digital presence, and project coordination. Combining technical vision with a deep commitment to community storytelling, she helps transform meaningful ideas into structured visual narratives that connect with audiences locally and globally.",
    image: "/member-3.jpg",
  },
  {
    id: 2,
    heading: "MEET OUR FILMMAKER",
    role: "CINEMATOGRAPHER & FILMMAKER • KAMILA ALIZADA",
    bio: "Kamila Alizada is the cinematographer and filmmaker at EchoRise, specializing in camera direction, natural lighting, and visual composition. With a keen eye for authentic human emotion, she captures raw, real-life moments and shapes them into compelling cinematic stories.",
    image: "/member-2.jpg",
  },
];

export default function TeamSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % teamMembers.length);
  };

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + teamMembers.length) % teamMembers.length,
    );
  };

  const activeMember = teamMembers[activeIndex];
  const secondIndex = (activeIndex + 1) % teamMembers.length;
  const thirdIndex = (activeIndex + 2) % teamMembers.length;

  const secondMember = teamMembers[secondIndex];
  const thirdMember = teamMembers[thirdIndex];

  return (
    <section
      id="about"
      className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20"
    >
      {/* دکمه‌های فلش سبز بالا سمت چپ */}
      <div className="flex items-center gap-3 mb-8 sm:mb-12">
        <button
          onClick={handleNext}
          aria-label="Next Team Member"
          className="px-4 py-1.5 rounded-full bg-[#68794E] text-white hover:bg-[#54633E] active:scale-95 transition-all duration-300 shadow-sm cursor-pointer"
        >
          <ArrowRight size={20} strokeWidth={2.2} />
        </button>
        <button
          onClick={handlePrev}
          aria-label="Previous Team Member"
          className="px-4 py-1.5 rounded-full bg-[#68794E] text-white hover:bg-[#54633E] active:scale-95 transition-all duration-300 shadow-sm cursor-pointer"
        >
          <ArrowLeft size={20} strokeWidth={2.2} />
        </button>
      </div>

      {/* گرید اصلی واکنش‌گرا */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 lg:gap-12 items-center">
        {/* ستون چپ: ۳ قاب با باردر شیک و ترانزیشن نرم */}
        <div className="md:col-span-5 flex justify-center items-center">
          <div className="relative w-[300px] h-[340px] sm:w-[350px] sm:h-[380px] lg:w-[370px] lg:h-[400px]">
            {/* قاب سوم (عقب‌ترین لایه - بالا سمت چپ) */}
            <div
              onMouseEnter={() => setActiveIndex(thirdIndex)}
              onClick={() => setActiveIndex(thirdIndex)}
              title={`View ${thirdMember.heading}`}
              className="group w-32 h-44 sm:w-40 sm:h-52 rounded-[26px] overflow-hidden border-2 border-[#68794E]/40 ring-2 ring-[#FAF4E8] shadow-md absolute top-1 left-12 sm:left-14 z-0 cursor-pointer transition-all duration-500 ease-out hover:scale-105 hover:-translate-x-1 hover:border-[#68794E] bg-[#E6D5B8]"
            >
              <img
                src={thirdMember.image}
                alt={thirdMember.heading}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              />
              {/* صفحه بلور که هنگام Hover نرم محو می‌شود */}
              <div className="absolute inset-0 bg-[#FAF4E8]/35 backdrop-blur-[4px] transition-all duration-500 ease-out group-hover:opacity-0 group-hover:backdrop-blur-none" />
            </div>

            {/* قاب دوم (لایه میانی - پایین سمت چپ) */}
            <div
              onMouseEnter={() => setActiveIndex(secondIndex)}
              onClick={() => setActiveIndex(secondIndex)}
              title={`View ${secondMember.heading}`}
              className="group w-32 h-44 sm:w-40 sm:h-52 rounded-[26px] overflow-hidden border-2 border-[#7E5942]/45 ring-2 ring-[#FAF4E8] shadow-lg absolute bottom-2 left-0 sm:left-1 z-10 cursor-pointer transition-all duration-500 ease-out hover:scale-105 hover:-translate-x-1 hover:border-[#7E5942] bg-[#E6D5B8]"
            >
              <img
                src={secondMember.image}
                alt={secondMember.heading}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              />
              {/* صفحه بلور که هنگام Hover نرم محو می‌شود */}
              <div className="absolute inset-0 bg-[#FAF4E8]/30 backdrop-blur-[3.5px] transition-all duration-500 ease-out group-hover:opacity-0 group-hover:backdrop-blur-none" />
            </div>

            {/* قاب اول و اصلی (باردر شیک هماهنگ با رنگ‌های برند + حلقه کرم داخلی) */}
            <div className="w-52 h-72 sm:w-60 sm:h-80 lg:w-64 lg:h-[340px] rounded-[30px] overflow-hidden p-1.5 bg-gradient-to-br from-[#68794E] via-[#DEC08F] to-[#7E5942] shadow-[0_14px_34px_rgba(104,121,78,0.22)] absolute top-1/2 -translate-y-1/2 right-0 sm:right-2 z-20 transition-all duration-500 ease-out">
              <div className="w-full h-full rounded-[24px] overflow-hidden border-2 border-[#FAF4E8] bg-[#D8D2C5]">
                <img
                  key={activeMember.id}
                  src={activeMember.image}
                  alt={activeMember.heading}
                  className="w-full h-full object-cover animate-text-fade"
                />
              </div>
            </div>
          </div>
        </div>

        {/* ستون راست: متن‌های کاملاً ریسپانسیف با انیمیشن نرم هنگام تغییر */}
        <div
          key={activeMember.id}
          className="md:col-span-7 space-y-3 sm:space-y-4 text-left px-1 sm:px-0 animate-text-fade"
        >
          <div>
            <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-bold text-[#68794E] tracking-wide uppercase leading-tight">
              {activeMember.heading}
            </h2>
            <p className="text-xs sm:text-[13px] font-medium tracking-[0.12em] text-[#7E5942] uppercase mt-1">
              {activeMember.role}
            </p>
          </div>

          <p className="text-[#3E4536] text-sm sm:text-[15px] lg:text-[16px] leading-[1.75] font-normal">
            {activeMember.bio}
          </p>
        </div>
      </div>
    </section>
  );
}
