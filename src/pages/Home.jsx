import React from "react";
import Hero from "../components/Hero";
import HeroBackground from "../components/HeroBackground";
import TeamSection from "../components/TeamSection";
import ServicesSection from "../components/ServicesSection";

export default function Home() {
  return (
    <>
      <div className="relative overflow-hidden pt-28 sm:pt-32">
        <HeroBackground />
        <Hero />
      </div>
      <TeamSection />
      <ServicesSection />
    </>
  );
}
