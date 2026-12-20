import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HeroBackground from "./components/HeroBackground";
import TeamSection from "./components/TeamSection";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#2C3524] overflow-x-hidden">
      <div className="relative overflow-hidden">
        <HeroBackground />
        <Navbar />
        <Hero />
      </div>
      <TeamSection />
    </div>
  );
}
