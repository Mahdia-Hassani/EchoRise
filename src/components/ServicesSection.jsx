import React from "react";
import { ArrowUpRight, Play } from "lucide-react";

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-gradient-to-b from-[#FAF5EC] via-[#F2E5D2] to-[#FAF5EC] py-16 sm:py-24 my-6"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* عنوان بخش */}
        <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-bold text-[#68794E] tracking-wide uppercase mb-10 sm:mb-12">
          WHAT WE DO
        </h2>

        {/* گرید ۳ کارته واکنش‌گرا */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8 items-stretch">
          {/* کارت ۱: Documentary & Organizational Stories */}
          <div className="group relative overflow-hidden bg-gradient-to-br from-[#68794E] to-[#576740] text-white rounded-[32px] p-6 sm:p-7 flex flex-col justify-between min-h-[290px] shadow-[0_14px_34px_rgba(104,121,78,0.22)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_42px_rgba(104,121,78,0.32)]">
            {/* دایره‌های شیشه‌ای هم‌رنگ داخل کارت */}
            <div className="animate-circle-lg absolute -top-10 -right-8 w-40 h-40 rounded-full bg-[#87996B]/30 border border-white/20 pointer-events-none" />
            <div
              className="animate-circle-md absolute bottom-10 -left-10 w-36 h-36 rounded-full bg-[#7A8C5E]/35 border border-white/25 pointer-events-none"
              style={{ animationDelay: "1.5s" }}
            />
            <div className="animate-circle-sm absolute top-1/2 left-1/2 w-24 h-24 rounded-full bg-white/10 border border-white/15 pointer-events-none" />

            {/* ردیف بالا */}
            <div className="relative z-10 flex items-start gap-3">
              <a
                href="#portfolio"
                aria-label="Explore Documentary Stories"
                className="w-10 h-10 rounded-full bg-[#FAF4E8] text-[#68794E] flex items-center justify-center shrink-0 shadow-sm transition-transform duration-300 group-hover:rotate-45"
              >
                <ArrowUpRight size={20} strokeWidth={2.4} />
              </a>
              <h3 className="font-semibold text-base sm:text-[17px] leading-snug text-center flex-1 pr-4 pt-0.5">
                Documentary & Organizational Stories
              </h3>
            </div>

            {/* متن وسط کارت */}
            <p className="relative z-10 text-xs sm:text-[13.5px] text-center text-[#FAF4E8]/95 my-6 leading-relaxed px-2">
              We document organizations, initiatives, and projects through
              visual stories that communicate their work and purpose.
            </p>

            {/* نوار کپسولی سفید با متن و آیکون کاربردی */}
            <a
              href="#portfolio"
              className="relative z-10 h-10 w-full bg-[#FAF4E8] hover:bg-white text-[#54633E] rounded-full shadow-inner flex items-center justify-center gap-2 text-xs font-semibold tracking-wider uppercase transition-colors"
            >
              <Play size={13} className="fill-[#54633E]" />
              <span>Explore Documentaries</span>
            </a>
          </div>

          {/* کارت ۲: Personal & Entrepreneur Stories */}
          <div className="group relative overflow-hidden bg-gradient-to-br from-[#7E5942] to-[#6B4A35] text-white rounded-[32px] p-6 sm:p-7 flex flex-col justify-between min-h-[290px] shadow-[0_14px_34px_rgba(126,89,66,0.22)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_42px_rgba(126,89,66,0.32)]">
            {/* دایره‌های شیشه‌ای هم‌رنگ داخل کارت */}
            <div className="animate-circle-md absolute top-8 -right-8 w-36 h-36 rounded-full bg-[#9E755B]/30 border border-white/25 pointer-events-none" />
            <div
              className="animate-circle-lg absolute -bottom-10 left-8 w-40 h-40 rounded-full bg-[#966D53]/30 border border-white/20 pointer-events-none"
              style={{ animationDelay: "2s" }}
            />
            <div className="animate-circle-sm absolute top-1/3 left-4 w-20 h-20 rounded-full bg-white/10 border border-white/20 pointer-events-none" />

            {/* نوار کپسولی سفید با متن و آیکون کاربردی در بالا */}
            <a
              href="#portfolio"
              className="relative z-10 h-10 w-full bg-[#FAF4E8] hover:bg-white text-[#7E5942] rounded-full shadow-inner flex items-center justify-center gap-2 text-xs font-semibold tracking-wider uppercase transition-colors"
            >
              <Play size={13} className="fill-[#7E5942]" />
              <span>Watch Personal Stories</span>
            </a>

            {/* عنوان و متن وسط کارت */}
            <div className="relative z-10 my-5 text-center px-2">
              <h3 className="font-semibold text-base sm:text-[17px] leading-snug mb-2.5">
                Personal & Entrepreneur Stories
              </h3>
              <p className="text-xs sm:text-[13.5px] text-[#FAF4E8]/95 leading-relaxed">
                We create profile videos that introduce individuals,
                entrepreneurs, artists, and the stories behind their work.
              </p>
            </div>

            {/* ردیف پایین */}
            <div className="relative z-10 flex items-center justify-start">
              <a
                href="#portfolio"
                aria-label="Explore Personal Stories"
                className="w-10 h-10 rounded-full bg-[#FAF4E8] text-[#7E5942] flex items-center justify-center shrink-0 shadow-sm transition-transform duration-300 group-hover:rotate-45"
              >
                <ArrowUpRight size={20} strokeWidth={2.4} />
              </a>
            </div>
          </div>

          {/* کارت ۳: Brand & Business Stories */}
          <div className="group relative overflow-hidden bg-gradient-to-br from-[#68794E] to-[#576740] text-white rounded-[32px] p-6 sm:p-7 flex flex-col justify-between min-h-[290px] shadow-[0_14px_34px_rgba(104,121,78,0.22)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_42px_rgba(104,121,78,0.32)]">
            {/* دایره‌های شیشه‌ای هم‌رنگ داخل کارت */}
            <div className="animate-circle-lg absolute -bottom-10 -right-8 w-40 h-40 rounded-full bg-[#87996B]/30 border border-white/20 pointer-events-none" />
            <div
              className="animate-circle-sm absolute top-12 -left-8 w-32 h-32 rounded-full bg-[#7A8C5E]/35 border border-white/25 pointer-events-none"
              style={{ animationDelay: "1s" }}
            />
            <div className="animate-circle-md absolute bottom-14 left-1/2 w-20 h-20 rounded-full bg-white/10 border border-white/15 pointer-events-none" />

            {/* ردیف بالا */}
            <div className="relative z-10 flex items-start gap-3">
              <a
                href="#portfolio"
                aria-label="Explore Brand Stories"
                className="w-10 h-10 rounded-full bg-[#FAF4E8] text-[#68794E] flex items-center justify-center shrink-0 shadow-sm transition-transform duration-300 group-hover:rotate-45"
              >
                <ArrowUpRight size={20} strokeWidth={2.4} />
              </a>
              <h3 className="font-semibold text-base sm:text-[17px] leading-snug text-center flex-1 pr-4 pt-0.5">
                Brand & Business Stories
              </h3>
            </div>

            {/* متن وسط کارت */}
            <p className="relative z-10 text-xs sm:text-[13.5px] text-center text-[#FAF4E8]/95 my-6 leading-relaxed px-2">
              We help businesses and creative brands present their identity,
              products, and services through engaging visual content.
            </p>

            {/* نوار کپسولی سفید با متن و آیکون کاربردی */}
            <a
              href="#portfolio"
              className="relative z-10 h-10 w-full bg-[#FAF4E8] hover:bg-white text-[#54633E] rounded-full shadow-inner flex items-center justify-center gap-2 text-xs font-semibold tracking-wider uppercase transition-colors"
            >
              <Play size={13} className="fill-[#54633E]" />
              <span>View Brand Stories</span>
            </a>
          </div>
        </div>

        {/* فلش دو رنگ (نصف سبز، نصف قهوه‌ای) */}
        <div className="flex justify-center mt-12 sm:mt-14">
          <a
            href="#contact"
            aria-label="Scroll to contact section"
            className="hover:translate-y-1.5 transition-transform duration-300 p-2"
          >
            <svg width="42" height="28" viewBox="0 0 42 28" fill="none">
              <path d="M2 2 L21 17 L21 26 L2 11 Z" fill="#68794E" />
              <path d="M40 2 L21 17 L21 26 L40 11 Z" fill="#7E5942" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
