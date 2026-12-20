import React, { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between relative z-30">
      {/* Real Brand Logo */}
      <a href="#home" className="flex items-center group">
        <img
          src="/logo.png"
          alt="EchoRise Logo"
          className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover shadow-sm transition-transform group-hover:scale-105"
        />
      </a>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wider text-[#3A4430]">
        <a href="#home" className="border-b-2 border-[#5F6F4E] pb-1">
          HOME
        </a>
        <a href="#about" className="hover:text-[#5F6F4E] transition">
          ABOUT US
        </a>
        <a href="#services" className="hover:text-[#5F6F4E] transition">
          SERVICES
        </a>
        <a href="#portfolio" className="hover:text-[#5F6F4E] transition">
          PORTFOLIO
        </a>
        <a href="#contact" className="hover:text-[#5F6F4E] transition">
          SUPPORT US
        </a>
      </nav>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="md:hidden text-[#3A4430] p-1"
      >
        {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-20 left-0 w-full bg-[#F4ECE0] px-6 py-5 space-y-4 border-b border-[#5F6F4E]/20 shadow-lg md:hidden">
          <a
            href="#home"
            onClick={() => setMobileMenuOpen(false)}
            className="block font-medium text-[#5F6F4E]"
          >
            HOME
          </a>
          <a
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
            className="block font-medium"
          >
            ABOUT US
          </a>
          <a
            href="#services"
            onClick={() => setMobileMenuOpen(false)}
            className="block font-medium"
          >
            SERVICES
          </a>
          <a
            href="#portfolio"
            onClick={() => setMobileMenuOpen(false)}
            className="block font-medium"
          >
            PORTFOLIO
          </a>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block font-medium"
          >
            SUPPORT US
          </a>
        </div>
      )}
    </header>
  );
}
