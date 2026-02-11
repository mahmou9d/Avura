import React, { useEffect } from "react";
import { CheckCircle, Home, Package, Mail } from "lucide-react";
import { useClearCartMutation } from "../store/cartSlice";
import { GiPerfumeBottle } from "react-icons/gi";
import { FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";

const PaymentSuccess = () => {
  const [clearCart] = useClearCartMutation();

  useEffect(() => {
    const handleClearCart = async () => {
      try {
        if (window.location.pathname === "/payment-success") {
          await clearCart();
        }
      } catch (err) {
        console.log("CLEAR CART ERROR:", err);
      }
    };

    handleClearCart();
  }, [clearCart]);

  const goHome = () => {
    window.location.href = "/";
  };

  return (
    <div
      dir="rtl"
      className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-[#2c1810] via-[#1a0f0a] to-[#0a0503] p-4 relative overflow-hidden"
    >
      {/* خلفية متحركة */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-96 h-96 bg-green-500 rounded-full  animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#d4af37] rounded-full  animate-pulse delay-1000"></div>
      </div>

      {/* الحاوية الرئيسية */}
      <div className="relative z-10 max-w-2xl w-full bg-gradient-to-br from-[#2c1810] to-[#1a0f0a] rounded-3xl border-2 border-green-500 p-12 shadow-2xl shadow-green-500/30">
        {/* أيقونة النجاح */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            {/* دائرة خلفية متوهجة */}
            <div className="absolute inset-0 bg-green-500 rounded-full  opacity-40 animate-pulse"></div>

            {/* أيقونة العلامة */}
            <div className="relative bg-gradient-to-br from-green-500 to-green-600 rounded-full p-8 shadow-lg shadow-green-500/50 animate-bounce-slow">
              <FaCheckCircle className="text-white text-7xl" />
            </div>

            {/* أيقونات عطر صغيرة طائفة */}
            <GiPerfumeBottle className="absolute -top-4 -right-4 text-[#d4af37] text-3xl animate-float" />
            <GiPerfumeBottle className="absolute -bottom-2 -left-6 text-green-400 text-2xl animate-float delay-500" />
            
            {/* شرارات */}
            <div className="absolute -top-6 -left-6 w-3 h-3 bg-[#d4af37] rounded-full animate-ping"></div>
            <div className="absolute -bottom-4 -right-4 w-2 h-2 bg-green-400 rounded-full animate-ping delay-300"></div>
          </div>
        </div>

        {/* رسالة النجاح */}
        <div className="text-center mb-8">
          <h1 className="text-4xl xl:text-5xl font-bold mb-4">
            <span className="text-transparent bg-gradient-to-r from-green-400 to-green-600 bg-clip-text">
              تم الدفع بنجاح!
            </span>
          </h1>

          <p className="text-gray-300 text-lg mb-6">
            شكراً لك! تمت عملية الدفع بنجاح وسيتم شحن طلبك قريباً
          </p>

          {/* خط فاصل */}
          <div className="flex items-center justify-center gap-4 my-8">
            <div className="h-px w-24 bg-gradient-to-r from-transparent to-green-500/50"></div>
            <CheckCircle className="text-green-500 w-6 h-6" />
            <div className="h-px w-24 bg-gradient-to-l from-transparent to-green-500/50"></div>
          </div>
        </div>

        {/* معلومات الطلب */}
        <div className="bg-gradient-to-r from-green-500/10 to-[#d4af37]/10 border border-green-500/30 rounded-2xl p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-green-500/20 border border-green-500 flex items-center justify-center mb-3">
                <Mail className="text-green-400 w-6 h-6" />
              </div>
              <h3 className="text-white font-bold mb-1">بريد التأكيد</h3>
              <p className="text-gray-400 text-sm">
                سيصلك خلال دقائق
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-[#d4af37]/20 border border-[#d4af37] flex items-center justify-center mb-3">
                <Package className="text-[#d4af37] w-6 h-6" />
              </div>
              <h3 className="text-white font-bold mb-1">التجهيز</h3>
              <p className="text-gray-400 text-sm">
                يبدأ خلال 24 ساعة
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-green-500/20 border border-green-500 flex items-center justify-center mb-3">
                <GiPerfumeBottle className="text-green-400 text-2xl" />
              </div>
              <h3 className="text-white font-bold mb-1">التوصيل</h3>
              <p className="text-gray-400 text-sm">
                من 3-5 أيام عمل
              </p>
            </div>
          </div>
        </div>

        {/* معلومات إضافية */}
        <div className="bg-white/5 border border-[#d4af37]/30 rounded-2xl p-6 mb-8">
          <h3 className="text-[#d4af37] font-bold mb-4 flex items-center gap-2">
            <CheckCircle className="w-5 h-5" />
            ماذا بعد؟
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 text-gray-300 text-sm">
              <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
              <span>ستصلك رسالة تأكيد عبر البريد الإلكتروني</span>
            </li>
            <li className="flex items-start gap-3 text-gray-300 text-sm">
              <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
              <span>يمكنك متابعة طلبك من خلال قسم "طلباتي"</span>
            </li>
            <li className="flex items-start gap-3 text-gray-300 text-sm">
              <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
              <span>سيتم إرسال رقم التتبع عند الشحن</span>
            </li>
            <li className="flex items-start gap-3 text-gray-300 text-sm">
              <div className="w-2 h-2 rounded-full bg-green-500 mt-2"></div>
              <span>خدمة العملاء متاحة 24/7 لمساعدتك</span>
            </li>
          </ul>
        </div>

        {/* رسالة تحفيزية */}
        <div className="bg-gradient-to-r from-[#d4af37]/10 to-[#8b6914]/10 border border-[#d4af37]/30 rounded-2xl p-6 mb-8 text-center">
          <div className="flex justify-center gap-2 mb-4">
            <GiPerfumeBottle className="text-[#d4af37] text-4xl animate-float" />
            <GiPerfumeBottle className="text-[#d4af37] text-4xl animate-float delay-300" />
            <GiPerfumeBottle className="text-[#d4af37] text-4xl animate-float delay-500" />
          </div>
          <p className="text-white text-xl font-bold mb-2">
            🎉 استعد لتجربة عطرية استثنائية!
          </p>
          <p className="text-gray-400 text-sm">
            اخترت الأفضل، وستحصل على عطر فاخر يليق بك
          </p>
        </div>

        {/* أزرار التنقل */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link to="/orders" className="flex-1">
            <Button className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:shadow-2xl hover:shadow-green-500/50 text-white font-bold py-6 rounded-full text-lg -all transform hover:scale-105 border-0 flex items-center justify-center gap-2">
              <Package className="w-5 h-5" />
              متابعة الطلب
            </Button>
          </Link>

          <button
            onClick={goHome}
            className="flex-1 bg-gradient-to-r from-[#d4af37] to-[#b8941f] hover:shadow-2xl hover:shadow-[#d4af37]/50 text-[#1a0f0a] font-bold py-6 rounded-full text-lg -all transform hover:scale-105 flex items-center justify-center gap-2"
          >
            <Home className="w-5 h-5" />
            الصفحة الرئيسية
          </button>
        </div>

        {/* رابط متابعة التسوق */}
        <div className="text-center mt-6">
          <Link
            to="/shop"
            className="text-gray-400 hover:text-[#d4af37] text-sm -colors inline-flex items-center gap-2"
          >
            متابعة التسوق
            <GiPerfumeBottle className="text-lg" />
          </Link>
        </div>

        {/* معلومات الاتصال */}
        <div className="mt-8 text-center border-t border-[#d4af37]/20 pt-6">
          <p className="text-gray-400 text-sm mb-4">هل تحتاج مساعدة؟</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm">
            <a
              href="tel:0500000000"
              className="text-[#d4af37] hover:text-[#ffd700] -colors flex items-center gap-2"
            >
              📞 0500000000
            </a>
            <span className="hidden sm:inline text-gray-600">|</span>
            <a
              href="mailto:support@perfumes.sa"
              className="text-[#d4af37] hover:text-[#ffd700] -colors flex items-center gap-2"
            >
              ✉️ support@perfumes.sa
            </a>
          </div>
        </div>
      </div>

      {/* كونفيتي ديكوري */}
      <div className="absolute top-10 right-10 w-4 h-4 bg-green-500 rounded-full animate-ping"></div>
      <div className="absolute top-20 right-32 w-3 h-3 bg-[#d4af37] rounded-full animate-ping delay-300"></div>
      <div className="absolute top-16 right-64 w-2 h-2 bg-green-400 rounded-full animate-ping delay-500"></div>
      
      <div className="absolute bottom-10 left-10 w-4 h-4 bg-[#d4af37] rounded-full animate-ping"></div>
      <div className="absolute bottom-20 left-32 w-3 h-3 bg-green-500 rounded-full animate-ping delay-300"></div>
      <div className="absolute bottom-16 left-64 w-2 h-2 bg-green-400 rounded-full animate-ping delay-500"></div>

      {/* عناصر ديكورية كبيرة */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-green-500/10 rounded-full animate-bounce-slow"></div>
      <div className="absolute bottom-10 right-10 w-16 h-16 bg-[#d4af37]/10 rounded-full animate-bounce-slow delay-500"></div>
    </div>
  );
};

export default PaymentSuccess;