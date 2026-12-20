import React from "react";
import Hero from "../components/Hero";
import HeroBackground from "../components/HeroBackground";
import TeamSection from "../components/TeamSection";
import ServicesSection from "../components/ServicesSection";

export default function Home() {
  return (
    <>
      <div className="relative overflow-hidden -mt-28 pt-28">
        <HeroBackground />
        <Hero />
      </div>
      <TeamSection />
      <ServicesSection />
    </>
  );
}
