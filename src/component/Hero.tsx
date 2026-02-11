import { Button } from "../components/ui/button";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <div
      dir="rtl"
      className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden"
    >
      {/* Background Image with Strong Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1541643600914-78b084683601?w=1920&h=1080&fit=crop"
          alt="عطور فاخرة"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Subtle Golden Glow - Static */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-[#d4af37]/10 rounded-full -3xl"></div>

      {/* Content Container */}
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Main Heading - Extra Bold & Large */}
          <h1
            className="text-6xl md:text-8xl lg:text-9xl font-black text-[#d4af37] leading-[0.9] tracking-tight mb-12"
            style={{ fontFamily: "serif" }}
          >
            افورا المطلقة
          </h1>

          {/* Elegant Separator */}
          <div className="flex items-center justify-center gap-6 my-12">
            <div className="h-[2px] w-32 bg-[#d4af37]"></div>
            <div className="w-3 h-3 bg-[#d4af37] rotate-45"></div>
            <div className="h-[2px] w-32 bg-[#d4af37]"></div>
          </div>

          {/* Subtitle */}
          <p className="text-3xl md:text-4xl text-[#d4af37] font-serif mb-8 tracking-wider">
            عطور استثنائية من أرقى العلامات العالمية
          </p>

          {/* Description - Large & Refined */}
          <p className="text-xl md:text-2xl text-gray-400 leading-relaxed max-w-3xl mx-auto mb-6 font-light">
            اكتشف عالماً من الروائح افورا والعطور الشرقية الأصلية
          </p>

          <p className="text-lg md:text-xl text-gray-500 leading-relaxed max-w-2xl mx-auto mb-6 font-light">
            كل عطر يروي قصة... كل قطرة تحمل إبداعاً لا مثيل له
          </p>

          {/* CTA Button - Premium Unique Design */}
          <div className="pt-8">
            <Link to="/shop">
              <div className="group relative inline-block">
                {/* Golden border animation */}
                <div className="absolute -inset-1 bg-gradient-to-r from-[#d4af37] via-[#f4d03f] to-[#d4af37] rounded opacity-75 group-hover:opacity-100  group-hover:-md   animate-pulse-slow"></div>

                <Button className="relative bg-black hover:bg-[#1a1a1a] text-[#d4af37] border-2 border-[#d4af37] font-bold text-xl md:text-2xl px-16 py-7 -all  group-hover:border-[#f4d03f] tracking-widest uppercase">
                  <span className="flex items-center gap-4">
                    <span className="group-hover:tracking-[0.3em] -all ">
                      تسوق الآن
                    </span>
                    <FaArrowLeft className="text-xl group-hover:rotate-[-45deg] group-hover:scale-125 -all " />
                  </span>
                </Button>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
