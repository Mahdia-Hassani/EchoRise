import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";

// اسکرول خودکار به بالای صفحه هنگام تغییر مسیر
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-white text-[#2C3524] flex flex-col justify-between overflow-x-hidden">
        {/* منوی بالا در همه صفحات ثابت است */}
        <Navbar />

        {/* محتوای متغیر هر صفحه */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>

        {/* فوتر در همه صفحات ثابت است */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}
