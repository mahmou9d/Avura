import { TiHome } from "react-icons/ti";
import Product from "./Product";
import { IoIosArrowForward } from "react-icons/io";
import { Rating, RatingButton } from "../components/ui/shadcn-io/rating";
import { Button } from "../components/ui/button";
import { Slider } from "../components/ui/slider";
import { useCallback, useMemo, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../components/ui/pagination";
import React from "react";
// import { TProduct } from "../store/UpdataProductSlice";
import { GiPerfumeBottle, GiSparkles } from "react-icons/gi";
import { FaFilter, FaStar } from "react-icons/fa";
import { TProduct } from "@/type/type";
// import { BsSparkle } from "react-icons/bs";

// ---------------------------
// فئات العطور
// ---------------------------
const perfumeCategories = [
  "عطور رجالية",
  "عطور نسائية",
  "عطور شرقية",
  "عطور فرنسية",
  "عطور عود",
  "مجموعات هدايا",
  "عطور مسك",
  "عطور عنبر",
  "الكل",
];

// ---------------------------
// Categories Component
// ---------------------------
const Categories = ({
  products,
  title,
}: {
  products: TProduct[];
  title: string;
}) => {
  const [range, setRange] = useState([0, 5000]);
  const [perPage, setPerPage] = useState(12);
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState("الافتراضي");

  // ✅ Memoized filtered products (by price)
  const filteredProducts = useMemo(() => {
    return products.filter(
      (item) =>
        Number(item.final_price) >= range[0] &&
        Number(item.final_price) <= range[1],
    );
  }, [products, range]);

  // ✅ Memoized sorted products
  const sortedProducts = useMemo(() => {
    return [...filteredProducts].sort((a, b) => {
      if (sortBy === "الأعلى تقييماً")
        return (b.average_rating as number) - (a.average_rating ?? 0);
      if (sortBy === "الأكثر مبيعاً") return b.stock - a.stock;
      if (sortBy === "الأحدث") return a.discount - b.discount;
      if (sortBy === "السعر: من الأقل للأعلى")
        return Number(a.final_price) - Number(b.final_price);
      if (sortBy === "السعر: من الأعلى للأقل")
        return Number(b.final_price) - Number(a.final_price);
      return 0;
    });
  }, [filteredProducts, sortBy]);

  // ✅ Pagination
  const totalPages = Math.ceil(sortedProducts.length / perPage);

  const visibleProducts = useMemo(() => {
    const startIndex = (page - 1) * perPage;
    return sortedProducts.slice(startIndex, startIndex + perPage);
  }, [sortedProducts, page, perPage]);

  // ✅ Showing text
  const showingText = useMemo(() => {
    if (visibleProducts.length === 0) return "لا توجد نتائج";
    if (sortedProducts.length <= perPage)
      return `عرض جميع النتائج ${sortedProducts.length}`;
    const startIndex = (page - 1) * perPage;
    return `عرض ${startIndex + 1}–${
      startIndex + visibleProducts.length
    } من ${sortedProducts.length} منتج`;
  }, [visibleProducts, sortedProducts, perPage, page]);

  // ✅ Handlers with useCallback
  const handleChangePage = useCallback((newPage: number) => {
    setPage(newPage);
  }, []);

  const handleFilter = useCallback(() => {
    setPage(1);
  }, []);

  return (
    <div
      dir="rtl"
      className="bg-gradient-to-b from-[#f5f0e8] to-white min-h-screen"
    >
      {/* Header Breadcrumb Section - Luxury Design */}
      <div className="relative bg-gradient-to-r from-[#2c1810] via-[#1a0f0a] to-[#2c1810] pt-32 pb-16 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10">
            <GiPerfumeBottle className="text-[#d4af37] text-9xl rotate-12" />
          </div>
          <div className="absolute bottom-10 left-10">
            <GiPerfumeBottle className="text-[#d4af37] text-7xl -rotate-12" />
          </div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <GiSparkles className="text-[#d4af37] text-6xl" />
          </div>
        </div>

        <div className="container px-5 mx-auto relative z-10">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-16 bg-gradient-to-r from-transparent to-[#d4af37]"></div>
              <GiPerfumeBottle className="text-[#d4af37] text-5xl" />
              <div className="h-[2px] w-16 bg-gradient-to-l from-transparent to-[#d4af37]"></div>
            </div>
            <h1 className="text-5xl md:text-6xl text-[#d4af37] font-bold mb-4 font-arabic">
              {title}
            </h1>
            <p className="text-[#8b6914] text-lg">
              اكتشف أرقى وأجود أنواع العطور افورا
            </p>
          </div>

          {/* Breadcrumb */}
          <div className="flex items-center justify-center gap-3 text-white/80 text-sm">
            <TiHome className="text-[#d4af37]" />
            <IoIosArrowForward className="text-[#8b6914]" />
            <span className="hover:text-[#d4af37]  cursor-pointer">
              المنتجات
            </span>
            <IoIosArrowForward className="text-[#8b6914]" />
            <span className="text-[#d4af37]">{title}</span>
          </div>
        </div>

        {/* Decorative Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="w-full h-16 "
          >
            <path
              d="M0,0 C300,80 900,80 1200,0 L1200,120 L0,120 Z"
              fill="url(#footerGradient)"
            ></path>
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
      </div>

      {/* Main Content Wrapper */}
      <div className="relative min-h-screen overflow-hidden ">
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Tajawal:wght@400;500;700;800&display=swap');
        `}</style>

        {/* Atmospheric Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a0f0a] via-[#2d1810] to-[#3d2415]">
          {/* Decorative Floating Elements */}
          <div className="absolute top-32 right-1/4 text-amber-800/5 float-gentle">
            <GiPerfumeBottle className="text-[120px]" />
          </div>
        </div>

        <div className="relative container mx-auto px-5 py-12">
          <div className="flex flex-col xl:flex-row gap-8">
            {/* Sidebar - Right Side */}
            <div className="xl:w-1/4 flex flex-col gap-6">
              {/* Filter by Price */}
              <div className="relative group shimmer-effect bg-gradient-to-br from-[#3d2817]/80 via-[#4a3425]/60 to-[#2d1f14]/80 rounded-[2rem] shadow-2xl border-2 border-amber-800/30 hover:border-amber-600/50 p-8  -500 overflow-hidden">
                {/* Header */}
                <div className="flex items-center gap-4 mb-8 pb-6 border-b-2 border-amber-700/30 relative">
                  <div className="w-14 h-14 bg-gradient-to-br from-amber-600 to-amber-800 rounded-2xl flex items-center justify-center shadow-lg group-hover:rotate-12 -transform -500">
                    <FaFilter className="text-white text-xl" />
                  </div>
                  <h2
                    className="text-2xl font-bold text-amber-100"
                    style={{ fontFamily: "'Amiri', serif" }}
                  >
                    تصفية حسب السعر
                  </h2>
                </div>

                <div className="space-y-6 relative z-10">
                  <Slider
                    defaultValue={[0, 5000]}
                    value={range}
                    onValueChange={setRange}
                    min={0}
                    max={5000}
                    step={50}
                    className="w-full [&_.range-track]:bg-amber-900/30 [&_.range-fill]:bg-gradient-to-r [&_.range-fill]:from-amber-600 [&_.range-fill]:to-amber-500 [&_.range-thumb]:bg-amber-500 [&_.range-thumb]:border-amber-400 [&_.range-thumb]:shadow-lg"
                  />
                  <div className="bg-gradient-to-r from-amber-900/30 via-amber-800/20 to-amber-900/30 rounded-2xl p-5 border border-amber-700/30 ">
                    <p
                      className="text-center text-amber-100 font-bold text-lg"
                      style={{ fontFamily: "'Tajawal', sans-serif" }}
                    >
                      السعر: <span className="text-amber-400">{range[0]}</span>{" "}
                      ر.س — <span className="text-amber-400">{range[1]}</span>{" "}
                      ر.س
                    </p>
                  </div>
                  <button
                    onClick={handleFilter}
                    className="w-full relative overflow-hidden text-lg rounded-2xl bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 hover:from-amber-500 hover:via-amber-400 hover:to-amber-500 text-amber-950 font-bold py-4 shadow-xl hover:shadow-2xl hover:shadow-amber-600/40  -500 group/btn border-2 border-amber-400/40 flex items-center justify-center gap-3"
                    style={{ fontFamily: "'Tajawal', sans-serif" }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full -transform -700"></div>
                    <FaFilter className="relative z-10" />
                    <span className="relative z-10">تطبيق التصفية</span>
                  </button>
                </div>
              </div>

              {/* Product Categories */}
              <div className="hidden xl:block relative group shimmer-effect bg-gradient-to-br from-[#3d2817]/80 via-[#4a3425]/60 to-[#2d1f14]/80 rounded-[2rem] shadow-2xl border-2 border-amber-800/30 hover:border-amber-600/50 p-8  -500 overflow-hidden">
                {/* Header */}
                <div className="flex items-center gap-4 mb-8 pb-6 border-b-2 border-amber-700/30 relative">
                  <div className="w-14 h-14 bg-gradient-to-br from-amber-600 to-amber-800 rounded-2xl flex items-center justify-center shadow-lg group-hover:rotate-12 -transform -500">
                    <GiPerfumeBottle className="text-white text-xl" />
                  </div>
                  <h2
                    className="text-2xl font-bold text-amber-100"
                    style={{ fontFamily: "'Amiri', serif" }}
                  >
                    فئات العطور
                  </h2>
                </div>

                <ul className="space-y-3 relative z-10">
                  {perfumeCategories.map((item, i) => (
                    <li
                      key={i}
                      className="group/item flex items-center gap-4 p-4 rounded-xl hover:bg-gradient-to-r hover:from-amber-800/30 hover:to-amber-900/20  -300 cursor-pointer border-2 border-transparent hover:border-amber-700/40 relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-amber-600/0 via-amber-600/5 to-amber-600/0 opacity-0 group-hover/item:opacity-100 -opacity"></div>
                      <div className="relative flex items-center justify-center w-3 h-3 rounded-full bg-amber-700/50 border-2 border-amber-600/60 group-hover/item:scale-150 group-hover/item:bg-amber-500  -300">
                        <div className="w-1 h-1 rounded-full bg-amber-400 group-hover/item:animate-pulse"></div>
                      </div>
                      <span
                        className="relative text-amber-100/80 font-semibold group-hover/item:text-amber-300 group-hover/item:translate-x-2  -300"
                        style={{ fontFamily: "'Tajawal', sans-serif" }}
                      >
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Featured Products */}
              <div className="hidden xl:block relative group shimmer-effect bg-gradient-to-br from-[#3d2817]/80 via-[#4a3425]/60 to-[#2d1f14]/80 rounded-[2rem] shadow-2xl border-2 border-amber-800/30 hover:border-amber-600/50 p-8  -500 overflow-hidden">
                {/* Decorative Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
                  <GiPerfumeBottle className="text-amber-500 text-9xl rotate-12" />
                </div>

                {/* Header */}
                <div className="flex items-center gap-4 mb-8 pb-6 border-b-2 border-amber-700/30 relative">
                  <div className="w-14 h-14 bg-gradient-to-br from-amber-600 to-amber-800 rounded-2xl flex items-center justify-center shadow-lg group-hover:rotate-12 -transform -500">
                    <FaStar className="text-white text-xl" />
                  </div>
                  <h2
                    className="text-2xl font-bold text-amber-100"
                    style={{ fontFamily: "'Amiri', serif" }}
                  >
                    منتجات مميزة
                  </h2>
                </div>

                <div className="space-y-5 relative z-10">
                  {products.slice(0, 3).map((item) => (
                    <div
                      key={item.id}
                      className="group/product flex gap-4 p-4 rounded-2xl border-2 border-transparent hover:border-amber-700/40 hover:bg-gradient-to-r hover:from-amber-800/20 hover:to-transparent  -500 cursor-pointer relative overflow-hidden"
                    >
                      <div className="relative">
                        <div className="relative w-24 h-24 rounded-xl overflow-hidden border-2 border-amber-800/30 group-hover/product:border-amber-600/50 -colors">
                          <img
                            className="w-full h-full object-cover group-hover/product:scale-110 -transform -500"
                            src={item.img_url}
                            alt={item.name}
                            loading="lazy"
                          />
                        </div>
                        <div className="absolute -top-2 -right-2 bg-gradient-to-r from-amber-600 to-amber-700 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg border border-amber-400/50">
                          مميز
                        </div>
                      </div>

                      <div className="flex-1 relative">
                        <p
                          className="font-bold text-amber-100 mb-2 group-hover/product:text-amber-300 -colors line-clamp-2"
                          style={{ fontFamily: "'Tajawal', sans-serif" }}
                        >
                          {item.name}
                        </p>
                        <div className="mb-2">
                          <Rating value={item.average_rating} readOnly>
                            {Array.from({ length: 5 }).map((_, index) => (
                              <RatingButton
                                className="text-amber-500 text-sm"
                                key={index}
                                style={{
                                  filter:
                                    "drop-shadow(0 0 2px rgba(245, 158, 11, 0.3))",
                                }}
                              />
                            ))}
                          </Rating>
                        </div>
                        <p className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
                          {item.final_price} ر.س
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Main Content - Left Side */}
            <div className="xl:w-3/4">
              {/* Top Controls Bar */}
              <div className="relative shimmer-effect bg-gradient-to-r from-[#3d2817]/80 via-[#4a3425]/60 to-[#3d2817]/80 rounded-[2rem] shadow-2xl border-2 border-amber-800/30 p-6 mb-8 overflow-hidden">
                <div className="relative flex flex-col md:flex-row items-center justify-between gap-4">
                  {/* Results Count */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-amber-800 rounded-2xl flex items-center justify-center shadow-lg">
                      <GiSparkles className="text-white text-xl" />
                    </div>
                    <p
                      className="text-amber-100 font-bold text-lg"
                      style={{ fontFamily: "'Tajawal', sans-serif" }}
                    >
                      {showingText}
                    </p>
                  </div>

                  {/* Controls */}
                  <div className="flex flex-wrap gap-3 w-full md:w-auto">
                    {/* Per Page Select */}
                    <Select
                      defaultValue="12"
                      onValueChange={(value) => {
                        setPerPage(Number(value));
                        setPage(1);
                      }}
                    >
                      <SelectTrigger
                        className="w-[180px] h-12 rounded-2xl border-2 border-amber-700/40 bg-[#2d1f14]/60 hover:border-amber-600 -colors font-bold text-amber-100 "
                        style={{ fontFamily: "'Tajawal', sans-serif" }}
                      >
                        <SelectValue placeholder="12 منتج" />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl bg-[#2d1f14]/95 border-2 border-amber-700/40 ">
                        <SelectItem
                          value="12"
                          className="text-amber-100 hover:bg-amber-800/30"
                        >
                          12 منتج
                        </SelectItem>
                        <SelectItem
                          value="24"
                          className="text-amber-100 hover:bg-amber-800/30"
                        >
                          24 منتج
                        </SelectItem>
                        <SelectItem
                          value="36"
                          className="text-amber-100 hover:bg-amber-800/30"
                        >
                          36 منتج
                        </SelectItem>
                        <SelectItem
                          value="48"
                          className="text-amber-100 hover:bg-amber-800/30"
                        >
                          48 منتج
                        </SelectItem>
                      </SelectContent>
                    </Select>

                    {/* Sort Select */}
                    <Select
                      onValueChange={(value) => setSortBy(value)}
                      defaultValue="الافتراضي"
                    >
                      <SelectTrigger
                        className="w-[220px] h-12 rounded-2xl border-2 border-amber-700/40 bg-[#2d1f14]/60 hover:border-amber-600 -colors font-bold text-amber-100 "
                        style={{ fontFamily: "'Tajawal', sans-serif" }}
                      >
                        <SelectValue placeholder="ترتيب حسب" />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl bg-[#2d1f14]/95 border-2 border-amber-700/40 ">
                        <SelectItem
                          value="الافتراضي"
                          className="text-amber-100 hover:bg-amber-800/30"
                        >
                          الافتراضي
                        </SelectItem>
                        <SelectItem
                          value="الأعلى تقييماً"
                          className="text-amber-100 hover:bg-amber-800/30"
                        >
                          الأعلى تقييماً
                        </SelectItem>
                        <SelectItem
                          value="الأكثر مبيعاً"
                          className="text-amber-100 hover:bg-amber-800/30"
                        >
                          الأكثر مبيعاً
                        </SelectItem>
                        <SelectItem
                          value="الأحدث"
                          className="text-amber-100 hover:bg-amber-800/30"
                        >
                          الأحدث
                        </SelectItem>
                        <SelectItem
                          value="السعر: من الأقل للأعلى"
                          className="text-amber-100 hover:bg-amber-800/30"
                        >
                          السعر: من الأقل للأعلى
                        </SelectItem>
                        <SelectItem
                          value="السعر: من الأعلى للأقل"
                          className="text-amber-100 hover:bg-amber-800/30"
                        >
                          السعر: من الأعلى للأقل
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Products Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {visibleProducts.length > 0 ? (
                  visibleProducts.map((product) => (
                    <Product key={product.id} item={product} />
                  ))
                ) : (
                  <div className="col-span-full relative">
                    {/* Empty State Card */}
                    <div className="relative shimmer-effect bg-gradient-to-br from-[#3d2817]/60 via-[#4a3425]/40 to-[#2d1f14]/60 rounded-[3rem] border-2 border-amber-800/30 p-20 text-center overflow-hidden">
                      {/* Background Pattern */}
                      <div className="absolute inset-0 opacity-5">
                        <GiPerfumeBottle className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[300px] text-amber-500 rotate-12" />
                      </div>

                      {/* Content */}
                      <div className="relative">
                        <div className="inline-flex items-center justify-center w-32 h-32 bg-gradient-to-br from-amber-800/30 to-amber-900/20 rounded-full border-2 border-amber-700/40 mb-8 mx-auto">
                          <GiPerfumeBottle className="text-amber-600/50 text-7xl" />
                        </div>
                        <h3
                          className="text-4xl font-bold text-amber-100 mb-4"
                          style={{ fontFamily: "'Amiri', serif" }}
                        >
                          لا توجد منتجات
                        </h3>
                        <p
                          className="text-amber-400/70 text-xl"
                          style={{ fontFamily: "'Tajawal', sans-serif" }}
                        >
                          جرب تعديل الفلاتر للحصول على نتائج أفضل
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Pagination */}
              {products.length > perPage && (
                <div className="relative shimmer-effect bg-gradient-to-r from-[#3d2817]/80 via-[#4a3425]/60 to-[#3d2817]/80 rounded-[2rem] shadow-2xl border-2 border-amber-800/30 p-6 overflow-hidden">
                  <Pagination>
                    <PaginationContent className="flex-wrap gap-3 relative z-10">
                      {page > 1 && (
                        <PaginationItem>
                          <PaginationPrevious
                            href="#"
                            onClick={() => handleChangePage(page - 1)}
                            className="rounded-2xl w-12 h-12 border-2 border-amber-700/40 bg-[#2d1f14]/60 text-amber-100 hover:bg-gradient-to-r hover:from-amber-600 hover:to-amber-700 hover:text-white hover:border-amber-500  -300 font-bold  shadow-lg hover:shadow-xl hover:shadow-amber-600/30 hover:scale-110"
                          />
                        </PaginationItem>
                      )}

                      {Array.from({ length: totalPages }).map((_, i) => (
                        <PaginationItem key={i}>
                          <PaginationLink
                            href="#"
                            isActive={page === i + 1}
                            onClick={() => handleChangePage(i + 1)}
                            className={`rounded-2xl w-12 h-12 border-2  -300 font-bold  ${
                              page === i + 1
                                ? "bg-gradient-to-r from-amber-600 to-amber-700 text-white border-amber-500 shadow-xl shadow-amber-600/40 scale-110"
                                : "border-amber-700/40 bg-[#2d1f14]/60 text-amber-100 hover:bg-gradient-to-r hover:from-amber-800/40 hover:to-amber-900/30 hover:border-amber-600/60 hover:scale-105 shadow-lg"
                            }`}
                          >
                            {i + 1}
                          </PaginationLink>
                        </PaginationItem>
                      ))}

                      {page < totalPages && (
                        <PaginationItem>
                          <PaginationNext
                            href="#"
                            onClick={() => handleChangePage(page + 1)}
                            className="rounded-2xl w-12 h-12 border-2 border-amber-700/40 bg-[#2d1f14]/60 text-amber-100 hover:bg-gradient-to-r hover:from-amber-600 hover:to-amber-700 hover:text-white hover:border-amber-500  -300 font-bold  shadow-lg hover:shadow-xl hover:shadow-amber-600/30 hover:scale-110"
                          />
                        </PaginationItem>
                      )}
                    </PaginationContent>
                  </Pagination>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ✅ Memoize component itself
export default React.memo(Categories);
