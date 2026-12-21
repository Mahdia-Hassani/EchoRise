import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, CheckCircle2, ArrowRight } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <footer id="contact" className="pt-8 sm:pt-12">
      {/* بخش ۱: باکس کپسولی CTA با فاصله مناسب از فوتر */}
      <div className="max-w-5xl mx-auto px-5 sm:px-8 mb-16 sm:mb-24">
        <div className="bg-gradient-to-r from-[#68794E] to-[#7E5942] rounded-[36px] sm:rounded-full px-7 py-8 sm:px-14 sm:py-10 shadow-[0_14px_35px_rgba(44,53,36,0.16)] flex flex-col md:flex-row items-center justify-between gap-6">
          {/* متن سمت چپ */}
          <div className="text-center md:text-left max-w-md">
            <h3 className="text-xl sm:text-2xl lg:text-[25px] font-bold tracking-wide uppercase text-white mb-1.5">
              HAVE A STORY WORTH TELLING?
            </h3>
            <p className="text-xs sm:text-sm text-[#FAF4E8]/90 leading-relaxed font-normal">
              Whether you're an entrepreneur, artist, business, or organization,
              we'd love to hear your story.
            </p>
          </div>

          {/* فرم ایمیل سمت راست */}
          <form
            onSubmit={handleSubmit}
            className="w-full md:w-auto flex-1 max-w-sm"
          >
            {submitted ? (
              <div className="bg-[#FAF4E8] text-[#2C3524] px-5 py-3 rounded-full text-xs sm:text-sm font-medium flex items-center justify-center gap-2 shadow-sm">
                <CheckCircle2 size={18} className="text-[#68794E]" />
                <span>Thank you! We will contact you soon.</span>
              </div>
            ) : (
              <div className="relative flex items-center">
                <Mail size={18} className="absolute left-4 text-[#7E5942]" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  className="w-full pl-11 pr-12 py-3 rounded-full bg-[#FAF4E8] text-[#2C3524] text-xs sm:text-sm placeholder:text-[#656C5C] focus:outline-none focus:ring-2 focus:ring-white shadow-sm"
                />
                <button
                  type="submit"
                  aria-label="Submit email"
                  className="absolute right-2 w-8 h-8 rounded-full bg-[#68794E] text-white flex items-center justify-center hover:bg-[#566540] transition"
                >
                  <ArrowRight size={15} />
                </button>
              </div>
            )}
          </form>
        </div>
      </div>

      {/* بخش ۲: فوتر با پس‌زمینه یکدست سبز زیتونی (#68794E) */}
      <div className="relative bg-[#68794E] pt-24 sm:pt-28 pb-12 text-white overflow-hidden">
        {/* برش موج‌دار نرم در بالای فوتر */}
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-none pointer-events-none">
          <svg
            className="relative block w-full h-14 sm:h-24"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
          >
            <path
              d="M0,0 L1440,0 L1440,30 C1150,115 880,15 560,75 C320,120 140,60 0,25 Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>

        {/* محتوای ۳ ستونه فوتر */}
        <div className="max-w-6xl mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-12 gap-10 items-center relative z-10">
          {/* ستون چپ: لوگوی واقعی + ۳ آیکون واقعی LinkedIn, Instagram, WhatsApp */}
          <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
            <img
              src="/logo.png"
              alt="EchoRise Logo"
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-2 border-[#FAF4E8]/80 shadow-md mb-2.5"
            />
            <p className="font-script text-3xl sm:text-4xl text-[#FAF4E8] font-bold leading-none mt-1">
              EchoRise
            </p>
            <p className="text-[10px] tracking-[0.18em] uppercase text-[#FAF4E8]/85 mt-1 mb-4">
              Where Voices Echo, Visions Rise
            </p>

            {/* فقط ۳ آیکون واقعی: LinkedIn, Instagram, WhatsApp */}
            <div className="flex items-center gap-3">
              <a
                href="#linkedin"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-[#FAF4E8] text-[#68794E] flex items-center justify-center hover:bg-white hover:scale-110 transition shadow-sm"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>

              <a
                href="#instagram"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-[#FAF4E8] text-[#68794E] flex items-center justify-center hover:bg-white hover:scale-110 transition shadow-sm"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                </svg>
              </a>

              <a
                href="#whatsapp"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full bg-[#FAF4E8] text-[#68794E] flex items-center justify-center hover:bg-white hover:scale-110 transition shadow-sm"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7 8.5 7 9.71C7 10.93 7.89 12.1 8 12.27C8.14 12.44 9.76 14.94 12.25 16C12.84 16.27 13.3 16.42 13.66 16.53C14.25 16.72 14.79 16.69 15.22 16.63C15.7 16.56 16.68 16.03 16.89 15.45C17.1 14.87 17.1 14.38 17.04 14.27C16.97 14.17 16.81 14.11 16.56 14C16.31 13.86 15.09 13.26 14.87 13.18C14.64 13.1 14.5 13.06 14.31 13.3C14.15 13.55 13.67 14.11 13.53 14.27C13.38 14.44 13.24 14.46 13 14.34C12.74 14.21 11.94 13.95 11 13.11C10.26 12.45 9.77 11.64 9.62 11.39C9.5 11.15 9.61 11 9.73 10.89C9.84 10.78 10 10.6 10.1 10.45C10.23 10.31 10.27 10.2 10.35 10.04C10.43 9.87 10.39 9.73 10.33 9.61C10.27 9.5 9.77 8.26 9.56 7.77C9.36 7.29 9.16 7.35 9 7.34C8.86 7.34 8.7 7.33 8.53 7.33Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* ستون وسط: شعار اصلی */}
          <div className="md:col-span-4 text-center">
            <p className="font-cinzel text-xl sm:text-2xl lg:text-[26px] tracking-[0.16em] uppercase leading-relaxed text-[#FAF4E8]">
              Where Voices Echo, <br /> Visions Rise.
            </p>
          </div>

          {/* ستون راست: لینک‌های واقعی صفحات سایت */}
          <div className="md:col-span-4 flex justify-center md:justify-end text-xs sm:text-[13px] tracking-wider font-medium text-[#FAF4E8]">
            <ul className="space-y-3 text-center md:text-left">
              <li>
                <Link to="/" className="hover:text-[#EAD2AA] transition">
                  HOME
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#EAD2AA] transition">
                  ABOUT US
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="hover:text-[#EAD2AA] transition"
                >
                  SERVICES
                </Link>
              </li>
              <li>
                <Link
                  to="/portfolio"
                  className="hover:text-[#EAD2AA] transition"
                >
                  PORTFOLIO
                </Link>
              </li>
              <li>
                <Link to="/support" className="hover:text-[#EAD2AA] transition">
                  SUPPORT US
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* نوار کپی‌رایت پایین */}
      <div className="bg-[#566540] text-[#FAF4E8]/90 text-center py-3 text-xs tracking-wide">
        Copyright © 2026 EchoRise. All Rights Reserved
      </div>
    </footer>
  );
}
