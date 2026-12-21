import React, { useState } from "react";
import { Play, X, Film, Calendar, MapPin } from "lucide-react";

const portfolioProjects = [
  {
    id: 1,
    title: "Voices of Resilience",
    category: "Documentary",
    duration: "08:45",
    year: "2026",
    location: "Kabul, Afghanistan",
    featured: true,
    description:
      "An intimate documentary capturing community-led education initiatives and the young women turning quiet determination into lasting social change.",
    thumbnail: "/member-1.jpg",
    videoUrl: "https://youtube.com",
  },
  {
    id: 2,
    title: "The Artisan’s Hands",
    category: "Personal",
    duration: "04:20",
    year: "2026",
    location: "Herat, Afghanistan",
    featured: false,
    description:
      "A personal portrait of a local craftsman preserving centuries-old artistic traditions while mentoring a new generation of creators.",
    thumbnail: "/member-2.jpg",
    videoUrl: "https://youtube.com",
  },
  {
    id: 3,
    title: "Crafting Purposeful Brands",
    category: "Brand",
    duration: "02:15",
    year: "2025",
    location: "Kabul, Afghanistan",
    featured: false,
    description:
      "A visual brand story highlighting sustainable craftsmanship, ethical entrepreneurship, and human connection behind modern products.",
    thumbnail: "/member-3.jpg",
    videoUrl: "https://youtube.com",
  },
  {
    id: 4,
    title: "Beyond the Classroom",
    category: "Documentary",
    duration: "12:10",
    year: "2025",
    location: "Bamyan, Afghanistan",
    featured: false,
    description:
      "Exploring grassroots mentorship programs that empower rural youth with digital literacy and creative storytelling skills.",
    thumbnail: "/member-1.jpg",
    videoUrl: "https://youtube.com",
  },
  {
    id: 5,
    title: "Rhythm of Determination",
    category: "Personal",
    duration: "05:30",
    year: "2025",
    location: "Kabul, Afghanistan",
    featured: false,
    description:
      "Following the inspiring journey of young female athletes overcoming barriers through teamwork, discipline, and leadership.",
    thumbnail: "/member-2.jpg",
    videoUrl: "https://youtube.com",
  },
  {
    id: 6,
    title: "Bloom Creative Collective",
    category: "Brand",
    duration: "01:50",
    year: "2026",
    location: "Mazar-i-Sharif, Afghanistan",
    featured: false,
    description:
      "A cinematic showcase introducing a women-led creative studio to international partners and audiences.",
    thumbnail: "/member-3.jpg",
    videoUrl: "https://youtube.com",
  },
];

const categories = ["All", "Documentary", "Personal", "Brand"];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeVideo, setActiveVideo] = useState(null);

  const featuredProject = portfolioProjects.find((p) => p.featured);

  const filteredProjects =
    selectedCategory === "All"
      ? portfolioProjects.filter((p) => !p.featured)
      : portfolioProjects.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-white text-[#2C3524] overflow-x-hidden">
      {/* ================= بخش ۱: بنر بالای صفحه ================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F5E6CA] via-[#EAD2AA] to-[#DEC08F] pt-36 sm:pt-44 pb-24 sm:pb-32">
        <div className="animate-circle-lg absolute -top-16 -left-16 w-64 h-64 sm:w-[420px] sm:h-[420px] rounded-full bg-white/30 backdrop-blur-md border border-white/40 pointer-events-none" />
        <div className="animate-circle-md absolute bottom-8 right-[6%] w-52 h-52 sm:w-76 sm:h-76 rounded-full bg-[#D4B37D]/45 backdrop-blur-md border border-white/35 pointer-events-none" />
        <div className="animate-circle-sm absolute top-1/3 left-[40%] w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-white/35 backdrop-blur-sm border border-white/50 pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <p className="text-xs sm:text-sm md:text-base font-semibold tracking-[0.22em] text-[#7E5942] uppercase mb-3">
            OUR SELECTED WORK
          </p>

          <h1 className="font-cinzel text-4xl sm:text-5xl md:text-6xl lg:text-[62px] font-semibold text-[#3E4732] tracking-[0.12em] sm:tracking-[0.16em] uppercase mb-5 leading-tight">
            Portfolio
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-[#3E4536] max-w-2xl mx-auto leading-relaxed px-2">
            Explore our collection of documentaries, personal portraits, and
            brand films crafted with heart and cinematic precision.
          </p>
        </div>

        {/* برش موج‌دار پایین بنر */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
          <svg
            className="relative block w-full h-12 sm:h-22"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M0,45 C320,135 480,0 750,65 C980,115 1100,40 1200,55 L1200,120 L0,120 Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      </section>

      {/* ================= بخش ۲: فیلم ویژه (Featured Story) در حالت All ================= */}
      {selectedCategory === "All" && featuredProject && (
        <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pt-12 sm:pt-16">
          <div
            onClick={() => setActiveVideo(featuredProject)}
            className="group relative overflow-hidden rounded-[36px] bg-[#2C3524] text-white shadow-2xl cursor-pointer grid grid-cols-1 lg:grid-cols-12 border-2 border-[#EAD7B7]/60"
          >
            {/* تصویر کاور بزرگ */}
            <div className="lg:col-span-7 relative h-72 sm:h-96 lg:h-[420px] overflow-hidden">
              <img
                src={featuredProject.thumbnail}
                alt={featuredProject.title}
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#FAF4E8]/95 text-[#68794E] flex items-center justify-center shadow-2xl transition-transform duration-300 group-hover:scale-110">
                  <Play size={28} className="fill-[#68794E] ml-1" />
                </div>
              </div>
              <span className="absolute top-5 left-5 px-4 py-1.5 rounded-full bg-[#7E5942] text-white text-xs font-semibold tracking-widest uppercase shadow-md">
                Featured Film
              </span>
            </div>

            {/* توضیحات فیلم ویژه */}
            <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between bg-gradient-to-br from-[#68794E] to-[#52613C]">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#EAD2AA] font-medium">
                  <span className="px-3 py-1 rounded-full bg-white/15 uppercase tracking-wider">
                    {featuredProject.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={14} /> {featuredProject.year}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={14} /> {featuredProject.location}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-[#FAF4E8] leading-snug">
                  {featuredProject.title}
                </h2>

                <p className="text-xs sm:text-sm md:text-base text-[#FAF4E8]/90 leading-relaxed">
                  {featuredProject.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-white/20 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-white group-hover:translate-x-1 transition-transform">
                  <Play size={16} className="fill-white" /> Watch Full Film (
                  {featuredProject.duration})
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ================= بخش ۳: فیلتر دسته‌بندی‌ها و گالری ویدیوها ================= */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
        {/* دکمه‌های فیلتر */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2.5 rounded-full text-xs sm:text-sm font-medium tracking-wider uppercase transition-all cursor-pointer ${
                selectedCategory === category
                  ? "bg-[#68794E] text-white shadow-md"
                  : "bg-[#FAF4E8] text-[#3E4536] border border-[#68794E]/30 hover:bg-[#EAD7B7]/60"
              }`}
            >
              {category === "All" ? "All Stories" : `${category} Stories`}
            </button>
          ))}
        </div>

        {/* گرید پروژه‌ها */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setActiveVideo(project)}
              className="group bg-[#FAF5EC] rounded-[30px] overflow-hidden border border-[#EAD7B7]/80 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between"
            >
              {/* تصویر کاور */}
              <div className="relative h-60 overflow-hidden bg-[#D8D2C5]">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/25 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-[#FAF4E8]/95 text-[#68794E] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                    <Play size={22} className="fill-[#68794E] ml-0.5" />
                  </div>
                </div>

                {/* تگ دسته‌بندی و مدت زمان */}
                <span
                  className={`absolute top-4 left-4 px-3.5 py-1 rounded-full text-white text-[11px] font-semibold tracking-wider uppercase ${
                    project.category === "Personal"
                      ? "bg-[#7E5942]/95"
                      : "bg-[#68794E]/95"
                  }`}
                >
                  {project.category}
                </span>
                <span className="absolute bottom-3 right-4 px-2.5 py-0.5 rounded-md bg-black/65 text-white text-xs">
                  {project.duration}
                </span>
              </div>

              {/* توضیحات کارت */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#2C3524] group-hover:text-[#68794E] transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A5243] leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="pt-4 mt-5 border-t border-[#EAD7B7]/70 flex items-center justify-between text-xs font-semibold text-[#7E5942] uppercase tracking-wider">
                  <span className="flex items-center gap-1.5">
                    <Film size={14} /> Watch Film
                  </span>
                  <span className="group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= پنجره پخش سینمایی ویدیو (Video Modal) ================= */}
      {activeVideo && (
        <div
          onClick={() => setActiveVideo(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF4E8] rounded-[28px] overflow-hidden max-w-4xl w-full shadow-2xl border border-white/20 animate-text-fade"
          >
            {/* هدر مودال */}
            <div className="px-6 py-4 flex items-center justify-between border-b border-[#EAD7B7]">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#7E5942]">
                  {activeVideo.category} Story • {activeVideo.year}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-[#2C3524]">
                  {activeVideo.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveVideo(null)}
                aria-label="Close Video"
                className="w-9 h-9 rounded-full bg-[#68794E] text-white flex items-center justify-center hover:bg-[#54633E] transition cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* قاب پخش ویدیو */}
            <div className="aspect-video w-full bg-black">
              <iframe
                src={activeVideo.videoUrl}
                title={activeVideo.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
