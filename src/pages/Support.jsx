import React, { useState } from "react";
import {
  Heart,
  Clapperboard,
  Handshake,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const supportWays = [
  {
    id: "sponsor",
    title: "Sponsor a Community Story",
    subtitle: "FUND IMPACT DOCUMENTARIES",
    description:
      "Help us produce mini-documentaries for grassroots educators, youth initiatives, and changemakers who have powerful stories but lack production resources.",
    icon: Heart,
    theme: "olive",
  },
  {
    id: "commission",
    title: "Commission a Film Project",
    subtitle: "HIRE US FOR YOUR STORY",
    description:
      "Every brand, personal, or organizational film you commission directly sustains EchoRise and enables us to keep telling meaningful human stories.",
    icon: Clapperboard,
    theme: "brown",
  },
  {
    id: "partner",
    title: "Creative & Media Partnership",
    subtitle: "COLLABORATE WITH US",
    description:
      "Partner with us through film festivals, distribution platforms, equipment grants, or joint storytelling campaigns across borders.",
    icon: Handshake,
    theme: "olive",
  },
];

const inquiryTopics = [
  "Sponsor a Documentary Story",
  "Start a Video Project",
  "Media / Creative Partnership",
  "General Inquiry",
];

export default function Support() {
  const [selectedTopic, setSelectedTopic] = useState(inquiryTopics[0]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setIsSubmitted(true);
    }
  };

  const handleCardSelect = (topicName) => {
    setSelectedTopic(topicName);
    const formElement = document.getElementById("support-form");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bg-white text-[#2C3524] overflow-x-hidden">
      {/* ================= بخش ۱: بنر بالای صفحه ================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F5E6CA] via-[#EAD2AA] to-[#DEC08F] pt-36 sm:pt-44 pb-24 sm:pb-32">
        <div className="animate-circle-lg absolute -top-16 right-[8%] w-64 h-64 sm:w-[400px] sm:h-[400px] rounded-full bg-white/30 backdrop-blur-md border border-white/40 pointer-events-none" />
        <div className="animate-circle-md absolute bottom-8 -left-12 w-56 h-56 sm:w-80 sm:h-80 rounded-full bg-[#D4B37D]/45 backdrop-blur-md border border-white/35 pointer-events-none" />
        <div className="animate-circle-sm absolute top-1/3 left-[38%] w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-white/35 backdrop-blur-sm border border-white/50 pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <p className="text-xs sm:text-sm md:text-base font-semibold tracking-[0.22em] text-[#7E5942] uppercase mb-3">
            AMPLIFY VOICES TOGETHER
          </p>

          <h1 className="font-cinzel text-4xl sm:text-5xl md:text-6xl lg:text-[62px] font-semibold text-[#3E4732] tracking-[0.12em] sm:tracking-[0.16em] uppercase mb-5 leading-tight">
            Support Us
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-[#3E4536] max-w-2xl mx-auto leading-relaxed px-2">
            Whether you sponsor a community documentary, commission a visual
            story, or partner with our team, your support helps meaningful
            voices rise.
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

      {/* ================= بخش ۲: ۳ روش حمایت و همکاری ================= */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#7E5942] uppercase mb-1.5">
            WAYS TO GET INVOLVED
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#68794E] uppercase tracking-wide">
            How You Can Make a Difference
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {supportWays.map((way) => {
            const IconComponent = way.icon;
            const isOlive = way.theme === "olive";

            return (
              <div
                key={way.id}
                className={`group relative overflow-hidden rounded-[32px] p-7 sm:p-8 text-white shadow-lg transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between ${
                  isOlive
                    ? "bg-gradient-to-br from-[#68794E] to-[#54633E]"
                    : "bg-gradient-to-br from-[#7E5942] to-[#664633]"
                }`}
              >
                {/* حباب شیشه‌ای متحرک داخل کارت */}
                <div className="animate-circle-lg absolute -top-10 -right-8 w-36 h-36 rounded-full bg-white/10 border border-white/20 pointer-events-none" />

                <div className="relative z-10">
                  <div
                    className={`w-13 h-13 rounded-2xl bg-[#FAF4E8] flex items-center justify-center mb-6 shadow-md ${
                      isOlive ? "text-[#68794E]" : "text-[#7E5942]"
                    }`}
                  >
                    <IconComponent size={24} />
                  </div>

                  <p className="text-[11px] font-semibold tracking-[0.18em] text-[#EAD2AA] uppercase mb-1">
                    {way.subtitle}
                  </p>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {way.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#FAF4E8]/90 leading-relaxed mb-6">
                    {way.description}
                  </p>
                </div>

                <button
                  onClick={() =>
                    handleCardSelect(
                      way.id === "sponsor"
                        ? "Sponsor a Documentary Story"
                        : way.id === "commission"
                          ? "Start a Video Project"
                          : "Media / Creative Partnership",
                    )
                  }
                  className={`relative z-10 w-full py-3 rounded-full bg-[#FAF4E8] hover:bg-white text-xs font-bold uppercase tracking-wider transition shadow-sm cursor-pointer ${
                    isOlive ? "text-[#54633E]" : "text-[#7E5942]"
                  }`}
                >
                  Choose This Option →
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= بخش ۳: فرم تعاملی ارتباط، حمایت و سفارش پروژه ================= */}
      <section
        id="support-form"
        className="bg-gradient-to-b from-[#FAF5EC] via-[#F2E5D2] to-[#FAF5EC] py-16 sm:py-24"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* ستون چپ: اطلاعات تماس و دعوت به همکاری */}
            <div className="lg:col-span-5 space-y-6 text-left">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-[#7E5942] uppercase mb-1.5">
                  LET’S CONNECT
                </p>
                <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#68794E] uppercase tracking-wide leading-tight">
                  Start a Conversation With EchoRise
                </h2>
              </div>

              <p className="text-sm sm:text-base text-[#3E4536] leading-relaxed">
                Have a story idea, want to fund a community documentary, or
                ready to book a shoot? Fill out the form and our team will
                respond within 24–48 hours.
              </p>

              {/* کارت‌های اطلاعات تماس مستقیم */}
              <div className="space-y-4 pt-2">
                <div className="bg-white/90 rounded-2xl p-4 sm:p-5 border border-[#EAD7B7] flex items-center gap-4 shadow-xs">
                  <div className="w-11 h-11 rounded-full bg-[#68794E]/15 text-[#68794E] flex items-center justify-center shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7E5942]">
                      Email Us Directly
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-[#2C3524]">
                      hello@echorise.studio
                    </p>
                  </div>
                </div>

                <div className="bg-white/90 rounded-2xl p-4 sm:p-5 border border-[#EAD7B7] flex items-center gap-4 shadow-xs">
                  <div className="w-11 h-11 rounded-full bg-[#7E5942]/15 text-[#7E5942] flex items-center justify-center shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7E5942]">
                      Based In
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-[#2C3524]">
                      Kabul, Afghanistan • Working Globally
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* ستون راست: باکس فرم ارسال پیام */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-[34px] p-7 sm:p-10 shadow-xl border border-[#EAD7B7]/80">
                {isSubmitted ? (
                  <div className="py-12 text-center space-y-4 animate-text-fade">
                    <div className="w-16 h-16 rounded-full bg-[#68794E]/15 text-[#68794E] flex items-center justify-center mx-auto">
                      <CheckCircle2 size={36} />
                    </div>
                    <h3 className="text-2xl font-bold text-[#2C3524]">
                      Message Received!
                    </h3>
                    <p className="text-sm sm:text-base text-[#4A5243] max-w-md mx-auto leading-relaxed">
                      Thank you,{" "}
                      <span className="font-semibold text-[#68794E]">
                        {formData.name}
                      </span>
                      . We appreciate your interest in{" "}
                      <span className="font-semibold">{selectedTopic}</span> and
                      will get back to you shortly.
                    </p>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: "",
                          email: "",
                          organization: "",
                          message: "",
                        });
                      }}
                      className="mt-4 px-6 py-2.5 rounded-full bg-[#68794E] text-white text-xs sm:text-sm font-medium hover:bg-[#54633E] transition cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* انتخاب موضوع همکاری */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#4F5841] mb-2.5">
                        I would like to:
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {inquiryTopics.map((topic) => (
                          <button
                            type="button"
                            key={topic}
                            onClick={() => setSelectedTopic(topic)}
                            className={`px-4 py-2 rounded-full text-xs font-medium transition cursor-pointer ${
                              selectedTopic === topic
                                ? "bg-[#68794E] text-white shadow-sm"
                                : "bg-[#FAF4E8] text-[#3E4536] border border-[#EAD7B7] hover:bg-[#EAD7B7]/50"
                            }`}
                          >
                            {topic}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* نام و ایمیل */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#3E4536] mb-1.5">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="e.g. Sara Ahmadi"
                          className="w-full px-4 py-3 rounded-2xl bg-[#FAF5EC] border border-[#EAD7B7] text-sm text-[#2C3524] focus:outline-none focus:ring-2 focus:ring-[#68794E]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#3E4536] mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                          className="w-full px-4 py-3 rounded-2xl bg-[#FAF5EC] border border-[#EAD7B7] text-sm text-[#2C3524] focus:outline-none focus:ring-2 focus:ring-[#68794E]"
                        />
                      </div>
                    </div>

                    {/* نام سازمان یا پروژه (اختیاری) */}
                    <div>
                      <label className="block text-xs font-semibold text-[#3E4536] mb-1.5">
                        Organization / Brand Name (Optional)
                      </label>
                      <input
                        type="text"
                        name="organization"
                        value={formData.organization}
                        onChange={handleChange}
                        placeholder="Your company, NGO, or creative project"
                        className="w-full px-4 py-3 rounded-2xl bg-[#FAF5EC] border border-[#EAD7B7] text-sm text-[#2C3524] focus:outline-none focus:ring-2 focus:ring-[#68794E]"
                      />
                    </div>

                    {/* متن پیام */}
                    <div>
                      <label className="block text-xs font-semibold text-[#3E4536] mb-1.5">
                        Tell Us About Your Story or Support *
                      </label>
                      <textarea
                        name="message"
                        rows="4"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Share a few details about your idea, timeline, or how you'd like to support EchoRise..."
                        className="w-full px-4 py-3 rounded-2xl bg-[#FAF5EC] border border-[#EAD7B7] text-sm text-[#2C3524] focus:outline-none focus:ring-2 focus:ring-[#68794E] resize-none"
                      />
                    </div>

                    {/* دکمه ارسال */}
                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#68794E] to-[#7E5942] text-white text-sm font-semibold tracking-wide hover:opacity-95 transition shadow-md flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send size={16} />
                      <span>Send Message</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
