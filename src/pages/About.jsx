import React, { useState } from "react";
import {
  Sparkles,
  Film,
  HeartHandshake,
  Quote,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const valuesData = [
  {
    id: 0,
    number: "01",
    title: "Authenticity Over Perfection",
    subtitle: "REAL VOICES, UNSCRIPTED TRUTH",
    description:
      "We believe the most powerful moments happen when people feel safe to be themselves. Before turning on the camera, we spend time listening, building trust, and understanding the heart behind every journey.",
    icon: HeartHandshake,
    color: "from-[#68794E] to-[#52613C]",
  },
  {
    id: 1,
    number: "02",
    title: "Cinematic Visual Craft",
    subtitle: "LIGHT, MOTION & EMOTION",
    description:
      "Every frame is composed with intention. By combining natural lighting, thoughtful camera movement, and evocative sound design, we elevate everyday realities into cinema that stays with the audience.",
    icon: Film,
    color: "from-[#7E5942] to-[#634431]",
  },
  {
    id: 2,
    number: "03",
    title: "Purpose-Driven Impact",
    subtitle: "STORIES THAT SPARK CHANGE",
    description:
      "We partner with changemakers, educators, entrepreneurs, and organizations whose work creates positive ripples. Our goal is not just to document work, but to help their vision rise and connect.",
    icon: Sparkles,
    color: "from-[#68794E] to-[#7E5942]",
  },
];

const teamMembers = [
  {
    id: 0,
    name: "Mahnaz Haidary",
    role: "Founder & Creative Director",
    tag: "Founder",
    bio: "Mahnaz Haidary is the founder and creative director of EchoRise. An education advocate, creative storyteller, and former Afghanistan U15 Women’s National Soccer Team goalkeeper, she is passionate about giving meaningful stories the visibility they deserve.",
    quote: "Every meaningful story deserves to be seen, heard, and remembered.",
    image: "/member-1.jpg",
    badgeColor: "bg-[#68794E]",
  },
  {
    id: 1,
    name: "Mahdia Hassani",
    role: "Co-Founder",
    tag: "Co-Founder",
    bio: "Mahdia Hassani is the co-founder of EchoRise, leading creative strategy, project coordination, and digital storytelling. She is dedicated to building platforms that amplify authentic voices and turn meaningful visions into lasting impact.",
    quote:
      "When purposeful ideas are paired with thoughtful storytelling, they create ripples that inspire real change.",
    image: "/member-3.jpg",
    badgeColor: "bg-[#7E5942]",
  },
  {
    id: 2,
    name: "Kamila Alizada",
    role: "Cinematographer & Filmmaker",
    tag: "Filmmaker",
    bio: "Kamila Alizada is the cinematographer and filmmaker at EchoRise, specializing in camera work, natural lighting, and visual storytelling. Through her lens, everyday resilience and human moments become deeply moving cinema.",
    quote:
      "Great visuals do not just show what happened; they make the audience feel like they were right there in the moment.",
    image: "/member-2.jpg",
    badgeColor: "bg-[#54633E]",
  },
];
export default function About() {
  const [activeValue, setActiveValue] = useState(0);
  const [expandedMember, setExpandedMember] = useState(0);

  const currentValue = valuesData[activeValue];
  const ValueIcon = currentValue.icon;

  return (
    <div className="bg-white text-[#2C3524] overflow-x-hidden">
      {/* بخش ۱: بنر بالای صفحه */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F5E6CA] via-[#EAD2AA] to-[#DEC08F] pt-36 sm:pt-44 pb-24 sm:pb-32">
        <div className="animate-circle-lg absolute -top-16 -left-16 w-64 h-64 sm:w-[420px] sm:h-[420px] rounded-full bg-white/30 backdrop-blur-md border border-white/40 pointer-events-none" />
        <div className="animate-circle-md absolute bottom-8 right-[6%] w-52 h-52 sm:w-76 sm:h-76 rounded-full bg-[#D4B37D]/45 backdrop-blur-md border border-white/35 pointer-events-none" />
        <div className="animate-circle-sm absolute top-1/3 left-[42%] w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-white/35 backdrop-blur-sm border border-white/50 pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <p className="text-xs sm:text-sm md:text-base font-semibold tracking-[0.22em] text-[#7E5942] uppercase mb-3">
            OUR STORY & VISION
          </p>

          <h1 className="font-cinzel text-4xl sm:text-5xl md:text-6xl lg:text-[62px] font-semibold text-[#3E4732] tracking-[0.12em] sm:tracking-[0.16em] uppercase mb-5 leading-tight">
            About EchoRise
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-[#3E4536] max-w-2xl mx-auto leading-relaxed px-2">
            A visual storytelling collective turning lived experiences,
            grassroots initiatives, and bold ideas into cinema that moves
            people.
          </p>
        </div>

        {/* برش موج‌دار پایین بنر */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
          <svg
            className="relative block w-full h-12 sm:h-22"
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

      {/* بخش ۲: داستان شکل‌گیری */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-22">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[340px] sm:max-w-[420px] h-[340px] sm:h-[420px]">
              <div className="w-[82%] h-[86%] rounded-[36px] sm:rounded-[42px] overflow-hidden border-4 border-[#FAF4E8] shadow-2xl absolute top-0 left-0 bg-[#E6D5B8]">
                <img
                  src="/member-1.jpg"
                  alt="EchoRise Story"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="w-36 h-44 sm:w-48 sm:h-56 rounded-[28px] sm:rounded-[32px] overflow-hidden border-4 border-white shadow-xl absolute bottom-0 right-0 z-10 bg-[#D8D2C5]">
                <img
                  src="/member-2.jpg"
                  alt="Behind the camera"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="absolute bottom-4 left-3 sm:bottom-6 sm:left-6 z-20 bg-[#68794E]/95 backdrop-blur-md text-white px-4 py-3 sm:px-5 sm:py-4 rounded-2xl shadow-lg max-w-[195px] sm:max-w-[230px] border border-white/20">
                <p className="font-script text-xl sm:text-2xl text-[#EAD2AA] leading-none mb-1">
                  Our Philosophy
                </p>
                <p className="text-[11px] sm:text-xs text-[#FAF4E8]/95 leading-snug">
                  “Giving meaningful stories the visibility they deserve.”
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4 sm:space-y-5 text-left">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#7E5942] uppercase mb-1.5">
                OUR ORIGIN STORY
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#68794E] uppercase tracking-wide leading-tight">
                Born From Advocacy, Driven By Cinema
              </h2>
            </div>

            <p className="text-sm sm:text-[15.5px] lg:text-[16px] text-[#3E4536] leading-[1.8]">
              EchoRise began with a clear observation: across communities,
              inspiring educators, resilient youth, and creative entrepreneurs
              are driving real change yet their stories often remain unseen or
              untold.
            </p>

            <p className="text-sm sm:text-[15.5px] lg:text-[16px] text-[#3E4536] leading-[1.8]">
              Founded by{" "}
              <span className="font-semibold text-[#68794E]">
                Mahnaz Haidary
              </span>
              , EchoRise brings together documentary filmmaking, personal
              storytelling, and brand narratives to bridge that gap turning
              quiet resilience into voices that echo far and wide.
            </p>

            <div className="pt-2">
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 px-6 py-2.5 sm:px-7 sm:py-3 rounded-full bg-[#7E5942] text-white text-xs sm:text-sm font-medium hover:bg-[#664633] transition shadow-md group"
              >
                <span>See Our Stories in Action</span>
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* بخش ۳: ارزش‌های ما */}
      <section className="bg-gradient-to-b from-[#FAF5EC] via-[#F2E5D2] to-[#FAF5EC] py-14 sm:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="mb-8 sm:mb-12">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#7E5942] uppercase mb-1">
              HOW WE CREATE
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-bold text-[#68794E] uppercase tracking-wide">
              What Defines Our Work
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              {valuesData.map((item, idx) => {
                const isActive = activeValue === idx;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveValue(idx)}
                    className={`w-full text-left p-4 sm:p-5 rounded-[22px] sm:rounded-[24px] transition-all duration-300 flex items-center justify-between gap-3 cursor-pointer ${
                      isActive
                        ? "bg-[#68794E] text-white shadow-lg lg:translate-x-1"
                        : "bg-white/85 hover:bg-white text-[#2C3524] border border-[#EAD7B7]"
                    }`}
                  >
                    <div className="flex items-center gap-3 sm:gap-4">
                      <span
                        className={`text-xs sm:text-sm font-bold px-2.5 py-1 rounded-full shrink-0 ${
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-[#FAF4E8] text-[#7E5942]"
                        }`}
                      >
                        {item.number}
                      </span>
                      <div>
                        <h3 className="font-bold text-sm sm:text-base lg:text-lg leading-snug">
                          {item.title}
                        </h3>
                        <p
                          className={`text-[10px] sm:text-[11px] tracking-wider uppercase mt-0.5 ${
                            isActive ? "text-[#FAF4E8]/80" : "text-[#7E5942]"
                          }`}
                        >
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className={`shrink-0 transition-transform ${
                        isActive ? "rotate-45 text-white" : "text-[#68794E]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <div
                key={currentValue.id}
                className={`relative overflow-hidden bg-gradient-to-br ${currentValue.color} text-white rounded-[30px] sm:rounded-[36px] p-6 sm:p-10 lg:p-12 shadow-xl min-h-[260px] sm:min-h-[290px] flex flex-col justify-between animate-text-fade`}
              >
                <div className="animate-circle-lg absolute -top-12 -right-12 w-48 h-48 rounded-full bg-white/10 border border-white/20 pointer-events-none" />
                <div className="animate-circle-sm absolute -bottom-10 left-10 w-32 h-32 rounded-full bg-white/10 pointer-events-none" />

                <div className="relative z-10 flex items-center justify-between mb-5 sm:mb-6">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#FAF4E8] text-[#68794E] flex items-center justify-center shadow-md">
                    <ValueIcon size={24} />
                  </div>
                  <span className="font-cinzel text-3xl sm:text-5xl font-bold text-white/25">
                    {currentValue.number}
                  </span>
                </div>

                <div className="relative z-10 space-y-2.5 sm:space-y-3">
                  <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#EAD2AA]">
                    {currentValue.subtitle}
                  </p>
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-snug">
                    {currentValue.title}
                  </h3>
                  <p className="text-xs sm:text-sm lg:text-base text-[#FAF4E8]/95 leading-relaxed">
                    {currentValue.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* بخش ۴: معرفی تیم با کارت‌های آکاردئونی بازشونده */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-3">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#7E5942] uppercase mb-1">
              THE COLLECTIVE
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#68794E] uppercase tracking-wide">
              Meet The Creative Team
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#4A5243] max-w-md">
            Tap or hover on each team member to explore their story and creative
            role at EchoRise.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-5 lg:h-[460px]">
          {teamMembers.map((member, index) => {
            const isExpanded = expandedMember === index;

            return (
              <div
                key={member.id}
                onMouseEnter={() => setExpandedMember(index)}
                onClick={() => setExpandedMember(index)}
                className={`relative rounded-[30px] sm:rounded-[36px] overflow-hidden cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-lg border-2 border-white ${
                  isExpanded
                    ? "lg:flex-[2.6] bg-[#2C3524] min-h-[380px] sm:min-h-[420px] lg:h-full"
                    : "lg:flex-1 bg-[#E6D5B8] h-56 sm:h-64 lg:h-full"
                }`}
              >
                {/* تصویر عضو تیم با مسیر اصلاح‌شده و تمرکز روی چهره */}
                <img
                  src={member.image}
                  alt={member.name}
                  className={`w-full h-full object-cover object-top absolute inset-0 transition-all duration-700 ${
                    isExpanded
                      ? "scale-100 brightness-95"
                      : "scale-105 brightness-80 grayscale-[15%]"
                  }`}
                />

                {/* گرادیان تیره پایین کارت برای خوانایی متن */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isExpanded
                      ? "bg-gradient-to-t from-[#1E2418]/95 via-[#1E2418]/55 to-transparent"
                      : "bg-gradient-to-t from-[#1E2418]/85 via-transparent to-black/15"
                  }`}
                />

                {/* تگ بالای کارت */}
                <div className="relative z-10 p-5 flex items-center justify-between">
                  <span
                    className={`px-3.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase text-white shadow-sm ${member.badgeColor}`}
                  >
                    {member.tag}
                  </span>

                  {isExpanded && (
                    <div className="flex items-center gap-2 animate-text-fade">
                      <a
                        href="#linkedin"
                        onClick={(e) => e.stopPropagation()}
                        aria-label="LinkedIn"
                        className="w-8 h-8 rounded-full bg-white/90 text-[#1E2418] flex items-center justify-center hover:bg-white transition"
                      >
                        <svg
                          className="w-3.5 h-3.5 fill-current"
                          viewBox="0 0 24 24"
                        >
                          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                        </svg>
                      </a>
                      <a
                        href="#instagram"
                        onClick={(e) => e.stopPropagation()}
                        aria-label="Instagram"
                        className="w-8 h-8 rounded-full bg-white/90 text-[#1E2418] flex items-center justify-center hover:bg-white transition"
                      >
                        <svg
                          className="w-3.5 h-3.5 fill-current"
                          viewBox="0 0 24 24"
                        >
                          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                        </svg>
                      </a>
                    </div>
                  )}
                </div>

                {/* محتوای پایین کارت */}
                <div className="absolute bottom-0 left-0 right-0 z-10 p-5 sm:p-7 text-white">
                  <p className="text-[10px] sm:text-[11px] font-medium tracking-[0.16em] text-[#EAD2AA] uppercase">
                    {member.role}
                  </p>
                  <h3 className="text-lg sm:text-2xl font-bold mt-0.5">
                    {member.name}
                  </h3>

                  {isExpanded && (
                    <div className="mt-2.5 sm:mt-3 space-y-2.5 sm:space-y-3 animate-text-fade">
                      <p className="text-xs sm:text-sm text-[#FAF4E8]/90 leading-relaxed">
                        {member.bio}
                      </p>
                      <div className="pt-2 border-t border-white/20 flex items-start gap-2 text-[11px] sm:text-xs italic text-[#EAD2AA]">
                        <Quote size={15} className="shrink-0 mt-0.5" />
                        <span>“{member.quote}”</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
