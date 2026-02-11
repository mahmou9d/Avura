import { AiOutlineCheckCircle } from "react-icons/ai";
import { GiPerfumeBottle } from "react-icons/gi";
import { FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";

const Ordercomplete = () => {
  return (
    <div
      dir="rtl"
      className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-[#2c1810] via-[#1a0f0a] to-[#0a0503] p-4 relative overflow-hidden"
    >
      {/* الحاوية الرئيسية */}
      <div className="relative z-10 max-w-2xl w-full bg-gradient-to-br from-[#2c1810] to-[#1a0f0a] rounded-3xl border-2 border-[#d4af37] p-12 shadow-2xl shadow-[#d4af37]/20">
        {/* أيقونة النجاح */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            {/* دائرة خلفية متوهجة */}
            <div className="absolute inset-0 bg-[#d4af37] rounded-full opacity-30 animate-pulse"></div>

            {/* أيقونة العلامة */}
            <div className="relative bg-gradient-to-br from-green-500 to-green-600 rounded-full p-8 shadow-lg shadow-green-500/50 animate-bounce-slow">
              <FaCheckCircle className="text-white text-7xl" />
            </div>

            {/* أيقونات عطر صغيرة طائفة */}
            <GiPerfumeBottle className="absolute -top-4 -right-4 text-[#d4af37] text-3xl animate-float" />
            <GiPerfumeBottle className="absolute -bottom-2 -left-6 text-[#8b6914] text-2xl animate-float delay-500" />
          </div>
        </div>

        {/* رسالة النجاح */}
        <div className="text-center mb-8">
          <h1 className="text-4xl xl:text-5xl font-bold mb-4">
            <span className="text-transparent bg-gradient-to-r from-[#d4af37] to-[#ffd700] bg-clip-text">
              تم تأكيد طلبك بنجاح!
            </span>
          </h1>

          <p className="text-gray-300 text-lg mb-6">
            شكراً لثقتك بنا. طلبك قيد المعالجة وسيصلك قريباً
          </p>

          {/* خط فاصل */}
          <div className="flex items-center justify-center gap-4 my-8">
            <div className="h-px w-24 bg-gradient-to-r from-transparent to-[#d4af37]/50"></div>
            <GiPerfumeBottle className="text-[#d4af37] text-2xl" />
            <div className="h-px w-24 bg-gradient-to-l from-transparent to-[#d4af37]/50"></div>
          </div>
        </div>

        {/* معلومات إضافية */}
        <div className="bg-white/5 border border-[#d4af37]/30 rounded-2xl p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-[#d4af37] mt-2"></div>
              <div>
                <h3 className="text-white font-bold mb-1">رقم الطلب</h3>
                <p className="text-gray-400 text-sm">
                  سيصلك عبر البريد الإلكتروني
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-[#d4af37] mt-2"></div>
              <div>
                <h3 className="text-white font-bold mb-1">موعد التوصيل</h3>
                <p className="text-gray-400 text-sm">من 3-5 أيام عمل</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-[#d4af37] mt-2"></div>
              <div>
                <h3 className="text-white font-bold mb-1">تتبع الشحنة</h3>
                <p className="text-gray-400 text-sm">ستصلك رسالة برقم التتبع</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-[#d4af37] mt-2"></div>
              <div>
                <h3 className="text-white font-bold mb-1">خدمة العملاء</h3>
                <p className="text-gray-400 text-sm">متاحون 24/7 لمساعدتك</p>
              </div>
            </div>
          </div>
        </div>

        {/* رسالة تحفيزية */}
        <div className="bg-gradient-to-r from-[#d4af37]/10 to-[#8b6914]/10 border border-[#d4af37]/30 rounded-2xl p-6 mb-8 text-center">
          <GiPerfumeBottle className="text-[#d4af37] text-4xl mx-auto mb-3" />
          <p className="text-white text-lg font-semibold mb-2">
            استعد لرحلة عطرية لا تُنسى!
          </p>
          <p className="text-gray-400 text-sm">
            لقد اخترت عطراً فاخراً سيضيف لمسة من الأناقة إلى إطلالتك
          </p>
        </div>

        {/* أزرار التنقل */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link to="/orders" className="flex-1">
            <Button className="w-full bg-gradient-to-r from-[#d4af37] to-[#b8941f] hover:shadow-2xl hover:shadow-[#d4af37]/50 text-[#1a0f0a] font-bold py-6 rounded-full text-lg  transform hover:scale-105 border-0">
              عرض طلباتي
            </Button>
          </Link>

          <Link to="/shop" className="flex-1">
            <Button className="w-full bg-transparent border-2 border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-[#1a0f0a] font-bold py-6 rounded-full text-lg ">
              متابعة التسوق
            </Button>
          </Link>
        </div>

        {/* رابط العودة للصفحة الرئيسية */}
        <div className="text-center mt-6">
          <Link
            to="/"
            className="text-gray-400 hover:text-[#d4af37] text-sm ors"
          >
            العودة للصفحة الرئيسية ←
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Ordercomplete;
