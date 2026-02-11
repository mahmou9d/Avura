import { Button } from "../components/ui/button";
import Product from "./Product";
import { useNavigate } from "react-router";
import { useGetProductsQuery } from "../store/UpdataProductSlice";
import { FaArrowLeft } from "react-icons/fa";
import { GiPerfumeBottle } from "react-icons/gi";
import { Loader } from "../Layout";

// Component for displaying Home Products
const HomeProduct = () => {
  const nav = useNavigate();

  // Fetch products from API
  const { data: products = [], isLoading, refetch } = useGetProductsQuery();

  return (
    <div className="container mx-auto mt-32 px-4" dir="rtl">
      {/* القسم الرأسي */}
      <div className="flex items-center flex-col xl:flex-row justify-between mb-12">
        {/* العنوان */}
        <div>
          <span className="text-[#d4af37] text-sm font-semibold uppercase tracking-wider flex items-center gap-2 mb-3">
            <GiPerfumeBottle className="text-xl" />
            منتجاتنا المميزة
          </span>
          <h2 className="text-4xl xl:text-5xl font-bold text-white">
            الأكثر
            <span className="relative text-transparent bg-gradient-to-r from-[#d4af37] to-[#ffd700] bg-clip-text mx-3">
              مبيعاً
              <span className="absolute bottom-2 right-0 w-full h-3 bg-[#d4af37] opacity-20 -z-10"></span>
            </span>
          </h2>
          <p className="text-gray-400 text-lg mt-3">
            اكتشف العطور الأكثر طلباً من عملائنا
          </p>
        </div>

        {/* زر عرض جميع المنتجات */}
        <Button
          onClick={() => {
            nav("/shop");
            window.scrollTo(0, 0);
          }}
          className="mt-6 xl:mt-0 bg-gradient-to-r from-[#d4af37] to-[#b8941f] hover:shadow-2xl hover:shadow-[#d4af37]/50 text-[#1a0f0a] font-bold rounded-full px-8 py-6 text-lg  transform hover:scale-105 border-0"
        >
          عرض جميع المنتجات
          <FaArrowLeft className="mr-2" />
        </Button>
      </div>

      {/* حالة التحميل */}
      {isLoading ? (
<Loader />
      ) : products.length === 0 ? (
        // حالة عدم وجود منتجات
        <div className="text-center py-20">
          <GiPerfumeBottle className="text-[#d4af37]/30 text-9xl mx-auto mb-6" />
          <h3 className="text-2xl font-bold text-white mb-3">
            لا توجد منتجات حالياً
          </h3>
          <p className="text-gray-400">سيتم إضافة منتجات جديدة قريباً</p>
        </div>
      ) : (
        // قائمة المنتجات
        <div>
          {/* شبكة المنتجات */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.slice(0, 8).map((product, i) => (
              <Product key={i} item={product} />
            ))}
          </div>

          {/* عداد المنتجات */}
          {products.length > 8 && (
            <div className="mt-12 text-center">
              <p className="text-gray-400 mb-6">
                عرض 8 من أصل {products.length} منتج
              </p>
              <Button
                onClick={() => {
                  nav("/shop");
                  window.scrollTo(0, 0);
                }}
                className="bg-transparent border-2 border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-[#1a0f0a] rounded-full px-10 py-6 text-lg font-bold "
              >
                تصفح المزيد من المنتجات
                <FaArrowLeft className="mr-2" />
              </Button>
            </div>
          )}
        </div>
      )}

      {/* خط فاصل ديكوري */}
      <div className="mt-20 flex items-center justify-center gap-4">
        <div className="h-px w-32 bg-gradient-to-r from-transparent to-[#d4af37]/50"></div>
        <GiPerfumeBottle className="text-[#d4af37] text-2xl" />
        <div className="h-px w-32 bg-gradient-to-l from-transparent to-[#d4af37]/50"></div>
      </div>
    </div>
  );
};

export default HomeProduct;
