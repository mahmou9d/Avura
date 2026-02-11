import React from "react";
import { XCircle, AlertCircle, Home, ShoppingBag } from "lucide-react";
import { GiPerfumeBottle } from "react-icons/gi";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";

const PaymentCancel = () => {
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
        <div className="absolute top-20 right-20 w-96 h-96 bg-red-500 rounded-full  animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#8b6914] rounded-full  animate-pulse delay-1000"></div>
      </div>

      {/* الحاوية الرئيسية */}
      <div className="relative z-10 max-w-2xl w-full bg-gradient-to-br from-[#2c1810] to-[#1a0f0a] rounded-3xl border-2 border-red-500/50 p-12 shadow-2xl shadow-red-500/20">
        {/* أيقونة الإلغاء */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            {/* دائرة خلفية متوهجة */}
            <div className="absolute inset-0 bg-red-500 rounded-full  opacity-30 animate-pulse"></div>

            {/* أيقونة X */}
            <div className="relative bg-gradient-to-br from-red-500 to-red-600 rounded-full p-8 shadow-lg shadow-red-500/50 animate-pulse">
              <XCircle className="text-white w-20 h-20" strokeWidth={2.5} />
            </div>

            {/* أيقونات عطر حزينة */}
            <div className="absolute -top-6 -right-6 bg-white/10 rounded-full p-3">
              <GiPerfumeBottle className="text-gray-400 text-2xl opacity-50" />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white/10 rounded-full p-2">
              <AlertCircle className="text-yellow-500 w-6 h-6" />
            </div>
          </div>
        </div>

        {/* رسالة الإلغاء */}
        <div className="text-center mb-8">
          <h1 className="text-4xl xl:text-5xl font-bold mb-4">
            <span className="text-transparent bg-gradient-to-r from-red-400 to-red-600 bg-clip-text">
              تم إلغاء عملية الدفع
            </span>
          </h1>

          <p className="text-gray-300 text-lg mb-6">
            لم يتم إتمام عملية الدفع. لا تقلق، يمكنك المحاولة مرة أخرى
          </p>

          {/* خط فاصل */}
          <div className="flex items-center justify-center gap-4 my-8">
            <div className="h-px w-24 bg-gradient-to-r from-transparent to-red-500/50"></div>
            <XCircle className="text-red-500 w-6 h-6" />
            <div className="h-px w-24 bg-gradient-to-l from-transparent to-red-500/50"></div>
          </div>
        </div>

        {/* أسباب محتملة */}
        <div className="bg-white/5 border border-red-500/30 rounded-2xl p-6 mb-8">
          <h3 className="text-white font-bold mb-4 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-yellow-500" />
            أسباب محتملة لإلغاء الدفع:
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3 text-gray-400 text-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2"></div>
              <span>إلغاء العملية من قبلك</span>
            </li>
            <li className="flex items-start gap-3 text-gray-400 text-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2"></div>
              <span>مشكلة في معلومات الدفع</span>
            </li>
            <li className="flex items-start gap-3 text-gray-400 text-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2"></div>
              <span>انقطاع في الاتصال بالإنترنت</span>
            </li>
            <li className="flex items-start gap-3 text-gray-400 text-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2"></div>
              <span>رصيد غير كافٍ في البطاقة</span>
            </li>
          </ul>
        </div>

        {/* رسالة مطمئنة */}
        <div className="bg-gradient-to-r from-[#d4af37]/10 to-[#8b6914]/10 border border-[#d4af37]/30 rounded-2xl p-6 mb-8 text-center">
          <GiPerfumeBottle className="text-[#d4af37] text-4xl mx-auto mb-3" />
          <p className="text-white text-lg font-semibold mb-2">
            عطورك المفضلة في انتظارك!
          </p>
          <p className="text-gray-400 text-sm">
            منتجاتك محفوظة في السلة. يمكنك إتمام الطلب في أي وقت
          </p>
        </div>

        {/* أزرار التنقل */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link to="/cart" className="flex-1">
            <Button className="w-full bg-gradient-to-r from-[#d4af37] to-[#b8941f] hover:shadow-2xl hover:shadow-[#d4af37]/50 text-[#1a0f0a] font-bold py-6 rounded-full text-lg -all transform hover:scale-105 border-0 flex items-center justify-center gap-2">
              <ShoppingBag className="w-5 h-5" />
              العودة للسلة
            </Button>
          </Link>

          <button
            onClick={goHome}
            className="flex-1 bg-transparent border-2 border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-[#1a0f0a] font-bold py-6 rounded-full text-lg -all flex items-center justify-center gap-2"
          >
            <Home className="w-5 h-5" />
            الصفحة الرئيسية
          </button>
        </div>

        {/* معلومات إضافية */}
        <div className="mt-8 text-center">
          <p className="text-gray-400 text-sm mb-4">هل تحتاج مساعدة؟</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm">
            <a
              href="tel:0500000000"
              className="text-[#d4af37] hover:text-[#ffd700] -colors flex items-center gap-2"
            >
              📞 اتصل بنا: 0500000000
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

        {/* ملاحظة */}
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-xs">
            * لم يتم خصم أي مبلغ من حسابك
          </p>
        </div>
      </div>

      {/* عناصر ديكورية */}
      <div className="absolute top-10 right-10 w-20 h-20 bg-red-500/10 rounded-full animate-bounce-slow"></div>
      <div className="absolute bottom-10 left-10 w-16 h-16 bg-[#8b6914]/10 rounded-full animate-bounce-slow delay-500"></div>
      <div className="absolute top-1/2 left-20 w-12 h-12 bg-red-500/10 rounded-full animate-pulse"></div>
    </div>
  );
};

export default PaymentCancel;