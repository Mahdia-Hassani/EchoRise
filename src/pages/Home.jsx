import React from "react";
import Hero from "../components/Hero";
import HeroBackground from "../components/HeroBackground";
import TeamSection from "../components/TeamSection";
import ServicesSection from "../components/ServicesSection";

export default function Home() {
  return (
    <>
      {/* کشیدن پس‌زمینه Hero به پشت منوی بالا با -mt-28 pt-28 */}
      <div className="relative overflow-hidden -mt-28 pt-28">
        <HeroBackground />
        <Hero />
      </div>

      {/* اسلایدر معرفی اعضای تیم و بنیان‌گذار */}
      <TeamSection />

      {/* کارت‌های خدمات */}
      <ServicesSection />
    </>
  );
}
