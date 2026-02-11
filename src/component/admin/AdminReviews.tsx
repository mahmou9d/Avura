import React, { useState } from "react";
import {
  Star,
  Search,
  Filter,
  Calendar,
  TrendingUp,
  MessageSquare,
} from "lucide-react";
import { useGetRecentReviewsQuery } from "../../store/reviewSlice";
import { Card, CardContent } from "../../components/ui/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";

const AdminReviews = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRating, setFilterRating] = useState("all");
  const { data: reviews = [], isLoading } = useGetRecentReviewsQuery();

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce((sum, review) => sum + review.rating, 0) /
          reviews.length
        ).toFixed(1)
      : "0.0";

  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const thisMonthCount = reviews.filter((review) => {
    const reviewDate = new Date(review.created);
    return (
      reviewDate.getMonth() === currentMonth &&
      reviewDate.getFullYear() === currentYear
    );
  }).length;

  const stats = [
    {
      label: "إجمالي التقييمات",
      value: reviews.length,
      icon: MessageSquare,
      gradient: "from-[#d4af37] via-[#c9a647] to-[#b8941f]",
      delay: 0,
    },
    {
      label: "متوسط التقييم",
      value: averageRating,
      icon: Star,
      gradient: "from-[#b8941f] via-[#a68619] to-[#8b6914]",
      delay: 0.1,
    },
    {
      label: "هذا الشهر",
      value: thisMonthCount,
      icon: TrendingUp,
      gradient: "from-[#8b6914] via-[#a68619] to-[#d4af37]",
      delay: 0.2,
    },
  ];

  const filteredReviews = reviews.filter((review) => {
    const matchesSearch =
      review.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.product.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRating =
      filterRating === "all" || review.rating === parseInt(filterRating);
    return matchesSearch && matchesRating;
  });

  return (
    <div className="min-h-screen relative overflow-hidden" dir="rtl">
      <div className="relative max-w-[1800px] mx-auto px-6 lg:px-12 py-16">
        {/* ======= HEADER ======= */}
        <div className="mb-16 text-center relative">
          <div className="inline-block mb-6">
            <div className="relative">
              <h1
                className="text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight mb-4"
                style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
              >
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] via-[#f4d03f] to-[#d4af37] bg-[length:200%_auto] animate-gradient">
                  إدارة التقييمات
                </span>
              </h1>
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-48 h-1.5 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent rounded-full"></div>
            </div>
          </div>

          <p
            className="text-xl lg:text-2xl text-[#d4af37]/80 font-medium"
            style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
          >
            إدارة وتحليل جميع تقييمات المنتجات
          </p>
        </div>

        {/* ======= STATS CARDS ======= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index}>
              <Card
                className={`relative p-8 rounded-3xl bg-gradient-to-br ${stat.gradient} shadow-2xl hover:shadow-[#d4af37]/30 -all -500 border-0 overflow-hidden group cursor-pointer`}
              >
                <CardContent className="relative z-10 p-0">
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-16 h-16 bg-white/20  rounded-2xl flex items-center justify-center shadow-lg group-hover:rotate-12 -transform -300">
                      <stat.icon className="text-white" size={32} />
                    </div>
                  </div>

                  <h2
                    className="text-white/95 text-lg lg:text-xl font-bold mb-4 tracking-wide"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  >
                    {stat.label}
                  </h2>

                  <p
                    className="text-5xl lg:text-6xl font-black text-white drop-shadow-lg"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  >
                    {stat.value}
                  </p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* ======= FILTERS SECTION ======= */}
        <div>
          <Card className="rounded-3xl shadow-2xl  bg-[#1a0f0a]/80 border-2 border-[#d4af37]/30 mb-16 overflow-hidden hover:border-[#d4af37]/60 -colors -500">
            <div className="relative bg-gradient-to-r from-[#d4af37] via-[#c9a647] to-[#b8941f] p-8 overflow-hidden">
              <h2
                className="relative z-10 text-3xl lg:text-4xl font-black text-[#1a0f0a] flex items-center gap-4"
                style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
              >
                <span className="w-14 h-14 bg-white/30  rounded-2xl flex items-center justify-center shadow-lg">
                  <Filter size={24} />
                </span>
                فلترة التقييمات
              </h2>
            </div>

            <CardContent className="p-8 lg:p-10">
              <div className="flex flex-col md:flex-row gap-6">
                {/* Search */}
                <div className="flex-1 relative">
                  <Search
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-[#d4af37]"
                    size={24}
                  />
                  <input
                    type="text"
                    placeholder="ابحث عن العميل أو المنتج..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pr-16 pl-6 py-5 border-2 border-[#d4af37]/30 bg-[#0a0503]/50 text-white placeholder:text-gray-500 rounded-2xl focus:ring-2 focus:ring-[#d4af37] focus:border-[#d4af37] -all -200 hover:border-[#d4af37]/60 font-medium text-lg"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  />
                </div>

                {/* Rating Filter */}
                <div className="relative md:w-64">
                  <Select
                    value={filterRating}
                    onValueChange={(value) => setFilterRating(value)}
                  >
                    <SelectTrigger className="w-full h-[64px] rounded-2xl border-2 border-[#d4af37]/30 bg-[#0a0503]/50 text-white hover:border-[#d4af37]/60 focus:ring-2 focus:ring-[#d4af37] -all font-bold text-lg">
                      <div className="flex items-center gap-3">
                        <Filter size={22} className="text-[#d4af37]" />
                        <SelectValue placeholder="كل التقييمات" />
                      </div>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="all" className="font-bold text-lg">
                          كل التقييمات
                        </SelectItem>
                        <SelectItem value="5" className="font-bold text-lg">
                          <div className="flex items-center gap-2">
                            <span>⭐⭐⭐⭐⭐</span>
                            <span>5 نجوم</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="4" className="font-bold text-lg">
                          <div className="flex items-center gap-2">
                            <span>⭐⭐⭐⭐</span>
                            <span>4 نجوم</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="3" className="font-bold text-lg">
                          <div className="flex items-center gap-2">
                            <span>⭐⭐⭐</span>
                            <span>3 نجوم</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="2" className="font-bold text-lg">
                          <div className="flex items-center gap-2">
                            <span>⭐⭐</span>
                            <span>نجمتين</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="1" className="font-bold text-lg">
                          <div className="flex items-center gap-2">
                            <span>⭐</span>
                            <span>نجمة واحدة</span>
                          </div>
                        </SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* ======= REVIEWS CARDS ======= */}
        <div className="space-y-6">
          <>
            {filteredReviews.length === 0 ? (
              <div>
                <Card className="rounded-3xl shadow-2xl p-16 text-center border-2 border-[#d4af37]/30 bg-[#1a0f0a]/70">
                  <div className="w-32 h-32 bg-gradient-to-br from-[#d4af37]/20 to-[#b8941f]/20 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl">
                    <MessageSquare size={64} className="text-[#d4af37]" />
                  </div>
                  <h3
                    className="text-3xl font-black text-[#d4af37] mb-4"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  >
                    لا توجد تقييمات
                  </h3>
                  <p
                    className="text-xl text-[#d4af37]/70"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  >
                    حاول تعديل الفلاتر أو البحث
                  </p>
                </Card>
              </div>
            ) : (
              filteredReviews.map((review, index) => (
                <div key={review.id}>
                  <Card className="rounded-3xl shadow-2xl hover:shadow-[#d4af37]/20 -all -500 p-8 lg:p-10 border-2 border-[#d4af37]/30 bg-[#1a0f0a]/70 hover:border-[#d4af37]/60 overflow-hidden relative group">
                    {/* Decorative glow */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37]/5 via-transparent to-[#b8941f]/5 opacity-0 group-hover:opacity-100 -opacity -500"></div>

                    <CardContent className="relative z-10 p-0">
                      <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                        {/* User Info */}
                        <div className="flex items-center gap-5 lg:w-80 flex-shrink-0">
                          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#d4af37] via-[#c9a647] to-[#b8941f] flex items-center justify-center text-white font-black text-3xl shadow-2xl relative overflow-hidden">
                            <div className="absolute inset-0 bg-white/20 "></div>
                            <span className="relative z-10">
                              {review.customer.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div className="flex-1">
                            <p
                              className="font-black text-xl text-[#d4af37] mb-2"
                              style={{
                                fontFamily: '"Cairo", "Tajawal", sans-serif',
                              }}
                            >
                              {review.customer}
                            </p>
                            <div className="flex items-center gap-2">
                              <div className="w-2.5 h-2.5 bg-gradient-to-r from-[#d4af37] to-[#f4d03f] rounded-full shadow-lg"></div>
                              <span
                                className="text-sm text-[#d4af37]/80 font-semibold"
                                style={{
                                  fontFamily: '"Cairo", "Tajawal", sans-serif',
                                }}
                              >
                                مشتري موثق
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Review Content */}
                        <div className="flex-1 space-y-5">
                          <div className="flex flex-wrap items-center gap-4">
                            <p
                              className="font-black text-xl lg:text-2xl text-white bg-[#d4af37]/10 px-6 py-3 rounded-2xl border-2 border-[#d4af37]/30"
                              style={{
                                fontFamily: '"Cairo", "Tajawal", sans-serif',
                              }}
                            >
                              {review.product}
                            </p>
                            <div className="flex items-center gap-3 bg-gradient-to-r from-[#d4af37]/20 to-[#b8941f]/20 px-6 py-3 rounded-2xl border-2 border-[#d4af37]/40 ">
                              <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <div key={i}>
                                    <Star
                                      size={22}
                                      className={
                                        i < review.rating
                                          ? "fill-[#d4af37] text-[#d4af37]"
                                          : "fill-gray-600 text-gray-600"
                                      }
                                    />
                                  </div>
                                ))}
                              </div>
                              <span
                                className="text-lg font-black text-[#d4af37]"
                                style={{
                                  fontFamily: '"Cairo", "Tajawal", sans-serif',
                                }}
                              >
                                {review.rating}.0
                              </span>
                            </div>
                          </div>

                          <div className="bg-gradient-to-br from-[#0a0503]/50 to-[#d4af37]/5 p-6 rounded-2xl border-2 border-[#d4af37]/20">
                            <p
                              className="text-gray-300 leading-relaxed text-lg font-medium"
                              style={{
                                fontFamily: '"Cairo", "Tajawal", sans-serif',
                              }}
                            >
                              "{review.comment}"
                            </p>
                          </div>

                          <div className="flex items-center gap-3 bg-[#d4af37]/10 px-5 py-3 rounded-2xl w-fit border border-[#d4af37]/30">
                            <div className="w-10 h-10 bg-[#d4af37]/20  rounded-xl flex items-center justify-center">
                              <Calendar size={20} className="text-[#d4af37]" />
                            </div>
                            <span
                              className="font-bold text-[#d4af37] text-base"
                              style={{
                                fontFamily: '"Cairo", "Tajawal", sans-serif',
                              }}
                            >
                              {new Date(review.created).toLocaleDateString(
                                "ar-SA",
                                {
                                  year: "numeric",
                                  month: "long",
                                  day: "numeric",
                                },
                              )}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))
            )}
          </>
        </div>
      </div>
    </div>
  );
};

export default AdminReviews;
