import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "HOME", path: "/" },
  { name: "ABOUT US", path: "/about" },
  { name: "SERVICES", path: "/services" },
  { name: "PORTFOLIO", path: "/portfolio" },
  { name: "SUPPORT US", path: "/support" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full relative z-30">
      {/* کانتینر اصلی با چیدمان لوگو در چپ و منو در راست */}
      <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-5 flex items-center justify-between">
        {/* لوگوی دایره‌ای بزرگ‌تر در سمت چپ */}
        <Link to="/" className="flex items-center group shrink-0">
          <img
            src="/logo.png"
            alt="EchoRise Logo"
            className="w-16 h-16 sm:w-16 sm:h-16 md:w-18 md:h-18 rounded-full object-cover shadow-md transition-transform group-hover:scale-105"
          />
        </Link>

        {/* منوی دسکتاپ در سمت راست */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10 text-sm lg:text-base font-medium tracking-wider text-[#3A4430]">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                isActive
                  ? "border-b-2 border-[#68794E] pb-1 text-[#68794E] font-semibold"
                  : "hover:text-[#68794E] transition pb-1"
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* دکمه منوی موبایل دقیقاً در گوشه سمت راست */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-[#3A4430] p-2 rounded-lg hover:bg-black/5 transition cursor-pointer"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* منوی کشویی تمام‌عرض موبایل */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 w-full bg-[#F5E6CA]/98 backdrop-blur-md px-6 py-6 space-y-4 border-y border-[#68794E]/20 shadow-xl">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block py-1.5 text-base tracking-wider ${
                  isActive
                    ? "font-bold text-[#68794E] border-l-4 border-[#68794E] pl-3"
                    : "font-medium text-[#3A4430] hover:text-[#68794E] pl-3"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
