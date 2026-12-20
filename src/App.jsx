import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HeroBackground from "./components/HeroBackground";
import TeamSection from "./components/TeamSection";
import ServicesSection from "./components/ServicesSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#2C3524] overflow-x-hidden">
      {/* بخش ۱: Hero همراه با پس‌زمینه انیمیشن‌دار */}
      <div className="relative overflow-hidden">
        <HeroBackground />
        <Navbar />
        <Hero />
      </div>

      {/* بخش ۲: اسلایدر معرفی اعضای تیم و بنیان‌گذار */}
      <TeamSection />

      {/* بخش ۳: کارت‌های خدمات (What We Do) */}
      <ServicesSection />

      {/* بخش ۴: باکس تماس و فوتر موج‌دار */}
      <Footer />
    </div>
  );
}
