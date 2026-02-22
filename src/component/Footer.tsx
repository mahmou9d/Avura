import React from "react";
import { GiPerfumeBottle } from "react-icons/gi";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaTiktok,
  FaSnapchat,
} from "react-icons/fa";
import { IoSparkles } from "react-icons/io5";
import { BsTelephone, BsEnvelope } from "react-icons/bs";
import { HiOutlineLocationMarker } from "react-icons/hi";

// ==================== Footer Component ====================
const Footer = () => {
  return (
    <div
      dir="rtl"
      className="relative overflow-hidden bg-gradient-to-b from-[#1a0f0a] via-[#2c1810] to-[#1a0f0a]"
    >
      {/* ==================== Wavy Top Section ==================== */}
      <div className="relative">
        {/* Wave SVG */}
        <svg
          className="w-full h-24"
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
        >
          <path
            d="M0,50 Q360,0 720,50 T1440,50 L1440,100 L0,100 Z"
            fill="url(#footerGradient)"
          />
          <defs>
            <linearGradient
              id="footerGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#d4af37" />
              <stop offset="50%" stopColor="#b8941f" />
              <stop offset="100%" stopColor="#8b6914" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* ==================== Main Footer Background ==================== */}
      <div className="bg-gradient-to-b from-[#1a0f0a] via-[#2c1810] to-[#1a0f0a] -mt-1">
        <div className="relative container mx-auto px-4 py-16">
          {/* ==================== Top Section: Brand Showcase ==================== */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center justify-center gap-4 mb-6">
              <div className="relative">
                {/* <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37] to-[#8b6914] -2xl opacity-50"></div> */}
                <GiPerfumeBottle className="relative text-[#d4af37] text-7xl" />
              </div>
            </div>

            <h2 className="text-5xl font-bold text-white mb-4">عطور افورا</h2>

            <p className="text-[#8b6914] text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
              رحلة عبر أرقى العطور العالمية والشرقية الأصيلة
              <br />
              نقدم لك تجربة استثنائية في عالم الروائح افورا
            </p>

            {/* Decorative Line */}
            <div className="flex items-center justify-center gap-4 mb-12">
              <div className="h-px w-32 bg-gradient-to-r from-transparent to-[#d4af37]"></div>
              <IoSparkles className="text-[#d4af37] text-2xl" />
              <div className="h-px w-32 bg-gradient-to-l from-transparent to-[#d4af37]"></div>
            </div>

            {/* Social Media - Circular Design */}
            <div className="flex justify-center gap-4">
              <a href="#" className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37] to-[#8b6914] rounded-full -lg opacity-0 group-hover:opacity-50 -opacity -300"></div>
                <div className="relative w-14 h-14 bg-gradient-to-br from-[#2c1810] to-[#1a0f0a] border-2 border-[#8b6914] group-hover:border-[#d4af37] rounded-full flex items-center justify-center -all -300 group-hover:scale-110">
                  <FaFacebook className="text-[#8b6914] group-hover:text-[#d4af37] text-xl -colors" />
                </div>
              </a>

              <a href="#" className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37] to-[#8b6914] rounded-full -lg opacity-0 group-hover:opacity-50 -opacity -300"></div>
                <div className="relative w-14 h-14 bg-gradient-to-br from-[#2c1810] to-[#1a0f0a] border-2 border-[#8b6914] group-hover:border-[#d4af37] rounded-full flex items-center justify-center -all -300 group-hover:scale-110">
                  <FaTwitter className="text-[#8b6914] group-hover:text-[#d4af37] text-xl -colors" />
                </div>
              </a>

              <a href="#" className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37] to-[#8b6914] rounded-full -lg opacity-0 group-hover:opacity-50 -opacity -300"></div>
                <div className="relative w-14 h-14 bg-gradient-to-br from-[#2c1810] to-[#1a0f0a] border-2 border-[#8b6914] group-hover:border-[#d4af37] rounded-full flex items-center justify-center -all -300 group-hover:scale-110">
                  <FaInstagram className="text-[#8b6914] group-hover:text-[#d4af37] text-xl -colors" />
                </div>
              </a>

              <a href="#" className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37] to-[#8b6914] rounded-full -lg opacity-0 group-hover:opacity-50 -opacity -300"></div>
                <div className="relative w-14 h-14 bg-gradient-to-br from-[#2c1810] to-[#1a0f0a] border-2 border-[#8b6914] group-hover:border-[#d4af37] rounded-full flex items-center justify-center -all -300 group-hover:scale-110">
                  <FaTiktok className="text-[#8b6914] group-hover:text-[#d4af37] text-xl -colors" />
                </div>
              </a>

              <a href="#" className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37] to-[#8b6914] rounded-full -lg opacity-0 group-hover:opacity-50 -opacity -300"></div>
                <div className="relative w-14 h-14 bg-gradient-to-br from-[#2c1810] to-[#1a0f0a] border-2 border-[#8b6914] group-hover:border-[#d4af37] rounded-full flex items-center justify-center -all -300 group-hover:scale-110">
                  <FaSnapchat className="text-[#8b6914] group-hover:text-[#d4af37] text-xl -colors" />
                </div>
              </a>
            </div>
          </div>

          {/* ==================== Middle Section: Contact Cards ==================== */}
          <div className="grid md:grid-cols-3 gap-6 mb-20">
            {/* Phone Card */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#d4af37]/20 to-transparent rounded-2xl -xl opacity-0 group-hover:opacity-100 -opacity -500"></div>
              <div className="relative bg-gradient-to-br from-[#2c1810] to-[#1a0f0a] border border-[#8b6914]/40 group-hover:border-[#d4af37]/60 rounded-2xl p-8 -all -500 h-full">
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#d4af37] to-[#8b6914] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 -transform -300 shadow-lg">
                    <BsTelephone className="text-white text-3xl" />
                  </div>
                  <h3 className="text-white text-xl font-bold mb-3">
                    اتصل بنا
                  </h3>
                  <p className="text-[#8b6914] text-sm mb-4">
                    متاحون على مدار الساعة
                  </p>
                  <a
                    href="tel:01153032052"
                    className="text-[#d4af37] text-2xl font-bold hover:text-white -colors"
                  >
                    01153032052
                  </a>
                </div>
              </div>
            </div>

            {/* Email Card */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#d4af37]/20 to-transparent rounded-2xl -xl opacity-0 group-hover:opacity-100 -opacity -500"></div>
              <div className="relative bg-gradient-to-br from-[#2c1810] to-[#1a0f0a] border border-[#8b6914]/40 group-hover:border-[#d4af37]/60 rounded-2xl p-8 -all -500 h-full">
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#d4af37] to-[#8b6914] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 -transform -300 shadow-lg">
                    <BsEnvelope className="text-white text-3xl" />
                  </div>
                  <h3 className="text-white text-xl font-bold mb-3">راسلنا</h3>
                  <p className="text-[#8b6914] text-sm mb-4">
                    نرد خلال 24 ساعة
                  </p>
                  <a
                    href="mailto:mfb4010@gmail.com"
                    className="text-[#d4af37] text-lg font-bold hover:text-white -colors break-all"
                  >
                    mfb4010@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Location Card */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#d4af37]/20 to-transparent rounded-2xl -xl opacity-0 group-hover:opacity-100 -opacity -500"></div>
              <div className="relative bg-gradient-to-br from-[#2c1810] to-[#1a0f0a] border border-[#8b6914]/40 group-hover:border-[#d4af37]/60 rounded-2xl p-8 -all -500 h-full">
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#d4af37] to-[#8b6914] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 -transform -300 shadow-lg">
                    <HiOutlineLocationMarker className="text-white text-3xl" />
                  </div>
                  <h3 className="text-white text-xl font-bold mb-3">موقعنا</h3>
                  <p className="text-[#8b6914] text-sm mb-4">
                    زوروا متجرنا الرئيسي
                  </p>
                  <p className="text-[#d4af37] text-lg font-bold">
                    الرياض، المملكة العربية السعودية
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ==================== Links Section - Hexagon Style ==================== */}
          <div className="mb-16">
            <div className="flex flex-wrap justify-center gap-4">
              {[
                "الرئيسية",
                "المنتجات",
                "من نحن",
                "العروض",
                "المدونة",
                "الأسئلة الشائعة",
                "سياسة الاسترجاع",
                "اتصل بنا",
              ].map((link, index) => (
                <a
                  key={index}
                  href="#"
                  className="group relative px-8 py-4 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37] to-[#8b6914] opacity-0 group-hover:opacity-100 -opacity -300 clip-hexagon"></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-[#2c1810] to-[#1a0f0a] border-2 border-[#8b6914]/40 group-hover:border-[#d4af37] -all -300 clip-hexagon"></div>
                  <span className="relative text-white/70 group-hover:text-white font-bold text-sm -colors -300">
                    {link}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* ==================== Bottom Section ==================== */}
          <div className="relative">
            {/* Gradient Line */}
            <div className="h-px bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mb-8"></div>

            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              {/* Copyright */}
              <div className="text-center md:text-right">
                <p className="text-white/60 text-sm mb-2">
                  © 2026 عطور افورا - جميع الحقوق محفوظة
                </p>
                <p className="text-[#8b6914] text-xs">
                  صُنع بكل فخر في المملكة العربية السعودية
                </p>
              </div>

              {/* Payment Icons */}
              <div className="flex items-center gap-3">
                <span className="text-white/40 text-sm ml-3">طرق الدفع:</span>
                {["VISA", "MADA", "MASTER", "STC"].map((payment, index) => (
                  <div
                    key={index}
                    className="w-16 h-10 bg-gradient-to-br from-[#2c1810] to-[#1a0f0a] border border-[#8b6914]/40 hover:border-[#d4af37] rounded-lg flex items-center justify-center -all -300 hover:scale-110 group"
                  >
                    <span className="text-[#8b6914] group-hover:text-[#d4af37] text-xs font-bold -colors">
                      {payment}
                    </span>
                  </div>
                ))}
              </div>

              {/* Trust Badges */}
              <div className="flex items-center gap-2">
                <div className="px-4 py-2 bg-gradient-to-r from-[#d4af37]/10 to-[#8b6914]/10 border border-[#d4af37]/30 rounded-full">
                  <span className="text-[#d4af37] text-xs font-bold">
                    ✓ منتجات أصلية
                  </span>
                </div>
                <div className="px-4 py-2 bg-gradient-to-r from-[#d4af37]/10 to-[#8b6914]/10 border border-[#d4af37]/30 rounded-full">
                  <span className="text-[#d4af37] text-xs font-bold">
                    ✓ شحن مجاني
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom CSS for hexagon shape */}
      <style>{`
        .clip-hexagon {
          clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%);
        }
      `}</style>
    </div>
  );
};

export default Footer;
