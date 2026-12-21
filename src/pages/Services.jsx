import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  ArrowUpRight,
  ChevronDown,
  Clapperboard,
  UserCheck,
  Briefcase,
} from "lucide-react";

const servicesList = [
  {
    id: "documentary",
    number: "01",
    title: "Documentary & Organizational Stories",
    tagline: "IMPACT, INITIATIVES & HUMAN JOURNEYS",
    description:
      "We partner with non-profits, educational initiatives, and community organizations to document their real-world impact through compelling mini-documentaries and visual reports.",
    deliverables: [
      "In-depth pre-interview & narrative research",
      "On-location cinematic documentary filming",
      "Authentic interviews & b-roll storytelling",
      "Full-length film + short social media cutdowns",
    ],
    image: "/member-1.jpg",
    icon: Clapperboard,
    theme: "olive",
  },
  {
    id: "personal",
    number: "02",
    title: "Personal & Entrepreneur Stories",
    tagline: "FOUNDERS, ARTISTS & CHANGEMAKERS",
    description:
      "Every creator, leader, and entrepreneur has a defining story behind their work. We craft intimate, portrait-style films that introduce who you are, what drives you, and why your mission matters.",
    deliverables: [
      "Personal story mapping & creative direction",
      "Natural, relaxed on-camera interview coaching",
      "Cinematic visual portrait & color grading",
      "Subtitled versions ready for LinkedIn & Instagram",
    ],
    image: "/member-2.jpg",
    icon: UserCheck,
    theme: "brown",
  },
  {
    id: "brand",
    number: "03",
    title: "Brand & Business Stories",
    tagline: "IDENTITY, CULTURE & VISUAL PRESENCE",
    description:
      "Move beyond generic advertisements. We help purposeful businesses and creative studios showcase their values, craftsmanship, and behind-the-scenes culture through emotionally resonant videos.",
    deliverables: [
      "Brand visual concept & storyboard",
      "Product, workspace, and team storytelling",
      "Custom sound design & licensed music",
      "Multi-format delivery (Web, YouTube & Reels)",
    ],
    image: "/member-3.jpg",
    icon: Briefcase,
    theme: "olive",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Discovery & Listening",
    desc: "We start with a conversation to understand your story, audience, and goals before touching a camera.",
  },
  {
    step: "02",
    title: "Concept & Planning",
    desc: "We outline the narrative arc, interview questions, locations, and visual mood for a smooth shoot.",
  },
  {
    step: "03",
    title: "Cinematic Filming",
    desc: "Our crew captures authentic moments, natural lighting, and crisp audio with minimal disruption.",
  },
  {
    step: "04",
    title: "Editing & Delivery",
    desc: "We weave footage, soundscape, and color grading into a polished film ready to share with the world.",
  },
];

const faqs = [
  {
    q: "How long does a typical video project take from start to finish?",
    a: "Depending on the scope, most personal and brand stories take 2 to 3 weeks from our initial discovery call to final delivery. Larger organizational documentaries typically take 3 to 5 weeks.",
  },
  {
    q: "Do we need to have a written script before contacting EchoRise?",
    a: "Not at all! You only need an idea or a story you want to share. We guide the entire storytelling process, help shape the narrative, and conduct natural, conversational interviews.",
  },
  {
    q: "Can you deliver vertical videos for Instagram Reels and LinkedIn?",
    a: "Yes. Alongside your main horizontal film, we can provide tailored vertical cutdowns and captioned clips optimized for social media engagement.",
  },
  {
    q: "Do you work with organizations outside your immediate city?",
    a: "Yes, we are open to traveling for documentary and organizational projects, and we also collaborate remotely on editing and post-production.",
  },
];

export default function Services() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="bg-white text-[#2C3524] overflow-x-hidden">
      {/* ================= بخش ۱: بنر بالای صفحه ================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F5E6CA] via-[#EAD2AA] to-[#DEC08F] pt-36 sm:pt-44 pb-24 sm:pb-32">
        <div className="animate-circle-lg absolute -top-16 right-[6%] w-64 h-64 sm:w-[400px] sm:h-[400px] rounded-full bg-white/30 backdrop-blur-md border border-white/40 pointer-events-none" />
        <div className="animate-circle-md absolute bottom-8 -left-12 w-56 h-56 sm:w-80 sm:h-80 rounded-full bg-[#D4B37D]/45 backdrop-blur-md border border-white/35 pointer-events-none" />
        <div className="animate-circle-sm absolute top-1/3 left-[35%] w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-white/35 backdrop-blur-sm border border-white/50 pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <p className="text-xs sm:text-sm md:text-base font-semibold tracking-[0.22em] text-[#7E5942] uppercase mb-3">
            WHAT WE OFFER
          </p>

          <h1 className="font-cinzel text-4xl sm:text-5xl md:text-6xl lg:text-[62px] font-semibold text-[#3E4732] tracking-[0.12em] sm:tracking-[0.16em] uppercase mb-5 leading-tight">
            Our Services
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-[#3E4536] max-w-2xl mx-auto leading-relaxed px-2">
            Tailored visual storytelling crafted to help individuals, creative
            brands, and organizations communicate their purpose with clarity and
            emotion.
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

      {/* ================= بخش ۲: معرفی عمیق ۳ خدمت اصلی (چیدمان زیگزاگی) ================= */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-24 space-y-20 sm:space-y-28">
        {servicesList.map((service, index) => {
          const isReversed = index % 2 === 1;
          const isOlive = service.theme === "olive";
          const IconComponent = service.icon;

          return (
            <div
              key={service.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              {/* ستون تصویر با قاب گوشه‌گرد و بج شماره */}
              <div
                className={`lg:col-span-5 flex justify-center ${
                  isReversed ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div className="relative w-full max-w-[380px] h-[360px] sm:h-[420px]">
                  <div className="w-full h-full rounded-[38px] overflow-hidden border-4 border-[#FAF4E8] shadow-xl bg-[#E6D5B8]">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                    />
                  </div>

                  {/* بج شماره شناور */}
                  <div
                    className={`absolute -bottom-5 ${
                      isReversed ? "-left-4 sm:-left-6" : "-right-4 sm:-right-6"
                    } w-20 h-20 sm:w-24 sm:h-24 rounded-[26px] ${
                      isOlive ? "bg-[#68794E]" : "bg-[#7E5942]"
                    } text-white flex flex-col items-center justify-center shadow-lg border-4 border-white`}
                  >
                    <IconComponent
                      size={22}
                      className="mb-0.5 text-[#EAD2AA]"
                    />
                    <span className="font-cinzel text-lg sm:text-xl font-bold">
                      {service.number}
                    </span>
                  </div>
                </div>
              </div>

              {/* ستون توضیحات و موارد تحویلی */}
              <div
                className={`lg:col-span-7 space-y-5 text-left ${
                  isReversed ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div>
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#7E5942] uppercase mb-1.5">
                    {service.tagline}
                  </p>
                  <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#68794E] leading-tight">
                    {service.title}
                  </h2>
                </div>

                <p className="text-sm sm:text-base lg:text-[16.5px] text-[#3E4536] leading-[1.8]">
                  {service.description}
                </p>

                {/* لیست موارد تحویلی (What's Included) */}
                <div className="bg-[#FAF5EC] rounded-[26px] p-5 sm:p-6 border border-[#EAD7B7]/80 space-y-3">
                  <p className="text-xs font-bold tracking-wider uppercase text-[#4F5841]">
                    What’s Included:
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {service.deliverables.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#3E4536]"
                      >
                        <CheckCircle2
                          size={16}
                          className={`shrink-0 mt-0.5 ${
                            isOlive ? "text-[#68794E]" : "text-[#7E5942]"
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* دکمه سفارش این خدمت */}
                <div className="pt-2">
                  <Link
                    to="/support"
                    className={`inline-flex items-center gap-2 px-7 py-3 rounded-full text-white text-xs sm:text-sm font-medium transition shadow-md group ${
                      isOlive
                        ? "bg-[#68794E] hover:bg-[#54633E]"
                        : "bg-[#7E5942] hover:bg-[#664633]"
                    }`}
                  >
                    <span>Start a Project Like This</span>
                    <ArrowUpRight
                      size={18}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* ================= بخش ۳: روند کاری ۴ مرحله‌ای (Our Creative Process) ================= */}
      <section className="bg-gradient-to-b from-[#FAF5EC] via-[#F2E5D2] to-[#FAF5EC] py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#7E5942] uppercase mb-1.5">
              FROM IDEA TO SCREEN
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#68794E] uppercase tracking-wide">
              Our 4-Step Creative Process
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((item, idx) => (
              <div
                key={item.step}
                className="bg-white/90 backdrop-blur-sm rounded-[28px] p-6 sm:p-7 border border-[#EAD7B7] shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
              >
                <div>
                  <span
                    className={`inline-block font-cinzel text-2xl font-bold px-3.5 py-1 rounded-2xl mb-4 ${
                      idx % 2 === 0
                        ? "bg-[#68794E]/15 text-[#68794E]"
                        : "bg-[#7E5942]/15 text-[#7E5942]"
                    }`}
                  >
                    {item.step}
                  </span>
                  <h3 className="text-lg font-bold text-[#2C3524] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A5243] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= بخش ۴: سوالات متداول (FAQ Accordion) ================= */}
      <section className="max-w-4xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#7E5942] uppercase mb-1.5">
            QUESTIONS & ANSWERS
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#68794E] uppercase tracking-wide">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className={`rounded-[24px] border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-[#FAF4E8] border-[#68794E]/50 shadow-md"
                    : "bg-white border-[#EAD7B7] hover:bg-[#FAF5EC]/60"
                }`}
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-semibold text-sm sm:text-base text-[#2C3524]">
                    {faq.q}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-[#68794E] transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 text-xs sm:text-sm text-[#4A5243] leading-relaxed border-t border-[#EAD7B7]/60 pt-3 animate-text-fade">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
