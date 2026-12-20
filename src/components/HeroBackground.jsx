import React from "react";

export default function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* گرادیان دقیق هم‌رنگ تصویر اصلی (بژ طلایی گرم و عمیق) */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#F5E6CA] via-[#EAD2AA] to-[#DEC08F]" />

      {/* ۱. دایره خیلی بزرگ شیشه‌ای (گوشه بالا چپ) */}
      <div className="animate-circle-lg absolute -top-20 -left-20 w-[400px] h-[400px] md:w-[540px] md:h-[540px] rounded-full bg-gradient-to-br from-white/30 via-[#E8CFA4]/35 to-[#D5B47E]/20 backdrop-blur-md border border-white/35 shadow-[inset_0_0_45px_rgba(255,255,255,0.35)]" />

      {/* ۲. دایره بزرگ شیشه‌ای (سمت راست) */}
      <div className="animate-circle-md absolute top-10 -right-12 md:right-[6%] w-[280px] h-[280px] md:w-[400px] md:h-[400px] rounded-full bg-gradient-to-tl from-[#D4B37D]/45 via-white/25 to-white/10 backdrop-blur-md border border-white/40 shadow-[inset_0_0_35px_rgba(255,255,255,0.3)]" />

      {/* ۳. دایره متوسط شیشه‌ای (مرکز رو به پایین) */}
      <div
        className="animate-circle-lg absolute bottom-8 left-[32%] w-[220px] h-[220px] md:w-[300px] md:h-[300px] rounded-full bg-gradient-to-tr from-[#D8B884]/45 via-white/20 to-transparent backdrop-blur-sm border border-white/30 shadow-[inset_0_0_25px_rgba(255,255,255,0.25)]"
        style={{ animationDelay: "2s" }}
      />

      {/* ۴. دایره متوسط شیشه‌ای (سمت چپ پایین) */}
      <div
        className="animate-circle-md absolute bottom-10 left-[6%] w-[160px] h-[160px] md:w-[220px] md:h-[220px] rounded-full bg-gradient-to-b from-white/25 to-[#D5B580]/40 backdrop-blur-md border border-white/35"
        style={{ animationDelay: "3.5s" }}
      />

      {/* ۵. دایره متوسط رو به کوچک (بالا راست نزدیک منو) */}
      <div
        className="animate-circle-lg absolute -top-10 right-[28%] w-[150px] h-[150px] md:w-[195px] md:h-[195px] rounded-full bg-gradient-to-bl from-white/30 to-[#DFC394]/35 backdrop-blur-sm border border-white/35"
        style={{ animationDelay: "1s" }}
      />

      {/* ۶. دایره کوچک شیشه‌ای (بالا وسط) */}
      <div className="animate-circle-sm absolute top-16 left-[40%] w-[110px] h-[110px] md:w-[140px] md:h-[140px] rounded-full bg-white/25 backdrop-blur-md border border-white/45 shadow-[inset_0_0_20px_rgba(255,255,255,0.45)]" />

      {/* ۷. دایره کوچک شیشه‌ای (میانه چپ نزدیک تیتر) */}
      <div
        className="animate-circle-sm absolute top-[45%] left-[20%] w-[90px] h-[90px] md:w-[120px] md:h-[120px] rounded-full bg-gradient-to-tr from-[#D6B682]/40 to-white/30 backdrop-blur-md border border-white/40"
        style={{ animationDelay: "2.5s" }}
      />

      {/* ۸. دایره خیلی کوچک شیشه‌ای (پایین سمت راست) */}
      <div
        className="animate-circle-sm absolute bottom-24 right-[20%] w-[75px] h-[75px] md:w-[100px] md:h-[100px] rounded-full bg-gradient-to-b from-white/35 to-[#D4B37D]/35 backdrop-blur-md border border-white/45"
        style={{ animationDelay: "1.5s" }}
      />

      {/* ۹. دایره خیلی کوچک شیشه‌ای (میانه راست) */}
      <div
        className="animate-circle-md absolute top-[38%] right-[26%] w-[60px] h-[60px] md:w-[80px] md:h-[80px] rounded-full bg-white/30 backdrop-blur-sm border border-white/50"
        style={{ animationDelay: "4s" }}
      />

      {/* ۱۰. دایره ریز شیشه‌ای (پایین مرکز نزدیک دکمه‌ها) */}
      <div
        className="animate-circle-sm absolute bottom-20 left-[48%] w-[45px] h-[45px] md:w-[60px] md:h-[60px] rounded-full bg-white/35 backdrop-blur-md border border-white/50"
        style={{ animationDelay: "0.8s" }}
      />

      {/* برش موج‌دار پایین بخش Hero */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10">
        <svg
          className="relative block w-full h-14 md:h-24"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,45 C320,135 480,0 750,65 C980,115 1100,40 1200,55 L1200,120 L0,120 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </div>
  );
}
