import { Card, CardContent } from "../../components/ui/card";
import { useEffect, useMemo, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
  CartesianGrid,
} from "recharts";
import { useGetProductsQuery } from "../../store/UpdataProductSlice";
import { useGetTopSellingQuery } from "../../store/SalesOrdersSlice";
import { motion } from "framer-motion";

export default function DashboardStats() {
  const { data: products = [], isLoading, refetch } = useGetProductsQuery();
  const { data: items = [], isLoading: l5 } = useGetTopSellingQuery();

  const [tickFontSize, setTickFontSize] = useState(14);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setTickFontSize(10);
      } else if (window.innerWidth < 1024) {
        setTickFontSize(12);
      } else {
        setTickFontSize(14);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const lowStockProducts = products.filter((p) => p.stock < 20);
  const totalProducts = products.length;
  const [page, setPage] = useState(0);
  const itemsPerPage = 4;

  const paginatedProducts = lowStockProducts.slice(
    page * itemsPerPage,
    (page + 1) * itemsPerPage,
  );

  const totalPages = Math.ceil(lowStockProducts.length / itemsPerPage);
  const totalStock = useMemo(
    () => products.reduce((acc, item) => acc + item.stock, 0),
    [products],
  );

  const [pageSec, setPageSec] = useState(0);
  const itemsPerPageSec = 5;

  const paginatedProductsSec = products.slice(
    pageSec * itemsPerPageSec,
    (pageSec + 1) * itemsPerPageSec,
  );

  const totalPagesSec = Math.ceil(products.length / itemsPerPageSec);

  const avgPrice = useMemo(() => {
    return products.length > 0
      ? products.reduce((acc, item) => acc + Number(item.final_price), 0) /
          products.length
      : 0;
  }, [products]);

  return (
    <div className="min-h-screen  relative overflow-hidden" dir="rtl">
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
                  إحصائيات المنتجات
                </span>
                <div className="absolute -bottom-3 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent rounded-full"></div>
              </h1>
            </div>
          </div>

          <p
            className="text-xl lg:text-2xl text-[#d4af37]/80 font-medium"
            style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
          >
            نظرة شاملة ومتكاملة على مخزونك
          </p>
        </div>

        {/* ======= STATS CARDS ======= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            {
              title: "إجمالي المنتجات",
              value: totalProducts,
              icon: "📦",
              gradient: "from-[#d4af37] via-[#c9a647] to-[#b8941f]",
              delay: 0,
            },
            {
              title: "إجمالي المخزون",
              value: totalStock,
              icon: "📊",
              gradient: "from-[#b8941f] via-[#a68619] to-[#8b6914]",
              delay: 0.1,
            },
            {
              title: "متوسط سعر المنتج",
              value: `${Number(avgPrice).toFixed(2)} ر.س`,
              icon: "💰",
              gradient: "from-[#8b6914] via-[#a68619] to-[#d4af37]",
              delay: 0.2,
            },
          ].map((card, index) => (
            <div key={index}>
              <Card
                className={`relative p-8 rounded-3xl bg-gradient-to-br ${card.gradient} shadow-2xl hover:shadow-[#d4af37]/30 -all -500 border-0 overflow-hidden group cursor-pointer`}
              >
                <CardContent className="relative z-10 p-0">
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-16 h-16 bg-white/20  rounded-2xl flex items-center justify-center shadow-lg group-hover:rotate-12 -transform -300">
                      <span className="text-4xl">{card.icon}</span>
                    </div>
                  </div>

                  <h2
                    className="text-white/95 text-lg lg:text-xl font-bold mb-4 tracking-wide"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  >
                    {card.title}
                  </h2>

                  <p
                    className="text-5xl lg:text-6xl font-black text-white drop-shadow-lg"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  >
                    {card.value}
                  </p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* ======= CHARTS SECTION ======= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Top Selling Products */}
          <div>
            <Card className="rounded-3xl shadow-2xl bg-[#1a0f0a]/80 border-2 border-[#d4af37]/30 overflow-hidden h-full hover:border-[#d4af37]/60 -colors -500">
              <div className="relative bg-gradient-to-r from-[#d4af37] via-[#c9a647] to-[#b8941f] p-8 overflow-hidden">
                <h2
                  className="relative z-10 text-3xl lg:text-4xl font-black text-[#1a0f0a] flex items-center gap-4"
                  style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                >
                  <span className="w-14 h-14 bg-white/30  rounded-2xl flex items-center justify-center shadow-lg">
                    🏆
                  </span>
                  <span>المنتجات الأكثر مبيعاً</span>
                </h2>
              </div>

              <CardContent className="p-8 lg:p-10">
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart
                    data={items}
                    margin={{ top: 20, right: 20, left: 0, bottom: 20 }}
                  >
                    <defs>
                      <linearGradient
                        id="goldGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#d4af37" stopOpacity={1} />
                        <stop
                          offset="100%"
                          stopColor="#b8941f"
                          stopOpacity={0.8}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="5 5"
                      stroke="#d4af37"
                      strokeOpacity={0.1}
                      vertical={false}
                    />
                    <XAxis
                      dataKey="name"
                      tick={{
                        fontSize: tickFontSize,
                        fill: "#d4af37",
                        fontWeight: 700,
                        fontFamily: '"Cairo", "Tajawal", sans-serif',
                      }}
                      tickLine={false}
                      axisLine={{ stroke: "#d4af37", strokeWidth: 2 }}
                    />
                    <YAxis
                      tick={{
                        fontSize: 14,
                        fill: "#d4af37",
                        fontWeight: 700,
                        fontFamily: '"Cairo", "Tajawal", sans-serif',
                      }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1a0f0a",
                        border: "2px solid #d4af37",
                        borderRadius: "16px",
                        boxShadow: "0 8px 16px rgba(212, 175, 55, 0.3)",
                        fontFamily: '"Cairo", "Tajawal", sans-serif',
                      }}
                      itemStyle={{
                        color: "#d4af37",
                        fontWeight: "bold",
                      }}
                      labelStyle={{
                        color: "#fff",
                        fontWeight: "bold",
                      }}
                    />
                    <Bar
                      dataKey="sales"
                      fill="url(#goldGradient)"
                      radius={[12, 12, 0, 0]}
                      barSize={40}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Low Stock Products */}
          <div>
            <Card className="rounded-3xl shadow-2xl bg-[#1a0f0a]/80 border-2 border-red-500/30 overflow-hidden h-full hover:border-red-500/60 -colors -500">
              <div className="relative bg-gradient-to-r from-red-600 via-red-500 to-pink-600 p-8 overflow-hidden">
                <h2
                  className="relative z-10 text-3xl lg:text-4xl font-black text-white flex items-center justify-between flex-wrap gap-4"
                  style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                >
                  <span className="flex items-center gap-4">
                    <span className="w-14 h-14 bg-white/30  rounded-2xl flex items-center justify-center shadow-lg">
                      ⚠️
                    </span>
                    <span>تنبيه مخزون منخفض</span>
                  </span>
                  <span className="text-base lg:text-lg bg-white/20  px-4 py-2 rounded-full font-bold shadow-lg">
                    مخزون &lt; 20
                  </span>
                </h2>
              </div>

              <CardContent className="p-8 lg:p-10">
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart
                    data={paginatedProducts}
                    margin={{ top: 20, right: 20, left: 0, bottom: 20 }}
                  >
                    <defs>
                      <linearGradient
                        id="redGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#ef4444" stopOpacity={1} />
                        <stop
                          offset="100%"
                          stopColor="#dc2626"
                          stopOpacity={0.8}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="5 5"
                      stroke="#ef4444"
                      strokeOpacity={0.1}
                      vertical={false}
                    />
                    <XAxis
                      dataKey="name"
                      tick={{
                        fontSize: tickFontSize,
                        fill: "#ef4444",
                        fontWeight: 700,
                        fontFamily: '"Cairo", "Tajawal", sans-serif',
                      }}
                      tickLine={false}
                      axisLine={{ stroke: "#ef4444", strokeWidth: 2 }}
                      interval={0}
                    />
                    <YAxis
                      tick={{
                        fontSize: 14,
                        fill: "#ef4444",
                        fontWeight: 700,
                        fontFamily: '"Cairo", "Tajawal", sans-serif',
                      }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1a0f0a",
                        border: "2px solid #ef4444",
                        borderRadius: "16px",
                        boxShadow: "0 8px 16px rgba(239, 68, 68, 0.3)",
                        fontFamily: '"Cairo", "Tajawal", sans-serif',
                      }}
                      itemStyle={{
                        color: "#ef4444",
                        fontWeight: "bold",
                      }}
                      labelStyle={{
                        color: "#fff",
                        fontWeight: "bold",
                      }}
                    />
                    <Bar
                      dataKey="stock"
                      fill="url(#redGradient)"
                      radius={[12, 12, 0, 0]}
                      barSize={40}
                    />
                  </BarChart>
                </ResponsiveContainer>

                {/* Pagination */}
                <div className="flex justify-center items-center gap-4 mt-8">
                  <button
                    className="px-6 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl disabled:opacity-40 disabled:cursor-not-allowed -all"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                    onClick={() => setPage((prev) => Math.max(prev - 1, 0))}
                    disabled={page === 0}
                  >
                    ← السابق
                  </button>
                  <span
                    className="px-6 py-3 bg-red-500/20 text-red-400 rounded-2xl font-bold border-2 border-red-500/40 min-w-[100px] text-center"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  >
                    {page + 1} / {totalPages}
                  </span>
                  <button
                    className="px-6 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl disabled:opacity-40 disabled:cursor-not-allowed -all"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                    onClick={() =>
                      setPage((prev) => Math.min(prev + 1, totalPages - 1))
                    }
                    disabled={page === totalPages - 1}
                  >
                    التالي →
                  </button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* ======= PRODUCTS STOCK CHART ======= */}
        <div>
          <Card className="rounded-3xl shadow-2xl bg-[#1a0f0a]/80 border-2 border-[#d4af37]/30 overflow-hidden hover:border-[#d4af37]/60 -colors -500">
            <div className="relative bg-gradient-to-r from-[#b8941f] via-[#a68619] to-[#8b6914] p-8 overflow-hidden">
              <h2
                className="relative z-10 text-3xl lg:text-4xl font-black text-white flex items-center gap-4"
                style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
              >
                <span className="w-14 h-14 bg-white/30  rounded-2xl flex items-center justify-center shadow-lg">
                  📈
                </span>
                <span>نظرة عامة على مخزون المنتجات</span>
              </h2>
            </div>

            <CardContent className="p-8 lg:p-10">
              <ResponsiveContainer width="100%" height={350}>
                <BarChart
                  data={paginatedProductsSec}
                  margin={{ top: 20, right: 20, left: 0, bottom: 20 }}
                >
                  <defs>
                    <linearGradient
                      id="brownGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#b8941f" stopOpacity={1} />
                      <stop
                        offset="100%"
                        stopColor="#8b6914"
                        stopOpacity={0.8}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="5 5"
                    stroke="#b8941f"
                    strokeOpacity={0.1}
                    vertical={false}
                  />
                  <XAxis
                    dataKey="name"
                    tick={{
                      fontSize: tickFontSize,
                      fill: "#b8941f",
                      fontWeight: 700,
                      fontFamily: '"Cairo", "Tajawal", sans-serif',
                    }}
                    tickLine={false}
                    axisLine={{ stroke: "#b8941f", strokeWidth: 2 }}
                  />
                  <YAxis
                    tick={{
                      fontSize: 14,
                      fill: "#b8941f",
                      fontWeight: 700,
                      fontFamily: '"Cairo", "Tajawal", sans-serif',
                    }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1a0f0a",
                      border: "2px solid #b8941f",
                      borderRadius: "16px",
                      boxShadow: "0 8px 16px rgba(184, 148, 31, 0.3)",
                      fontFamily: '"Cairo", "Tajawal", sans-serif',
                    }}
                    itemStyle={{
                      color: "#d4af37",
                      fontWeight: "bold",
                    }}
                    labelStyle={{
                      color: "#fff",
                      fontWeight: "bold",
                    }}
                  />
                  <Bar
                    dataKey="stock"
                    fill="url(#brownGradient)"
                    radius={[12, 12, 0, 0]}
                    barSize={40}
                  />
                </BarChart>
              </ResponsiveContainer>

              {/* Pagination */}
              <div className="flex justify-center items-center gap-4 mt-8">
                <button
                  className="px-6 py-3 bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-[#1a0f0a] rounded-2xl font-bold shadow-lg hover:shadow-xl disabled:opacity-40 disabled:cursor-not-allowed -all"
                  style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  onClick={() => setPageSec((prev) => Math.max(prev - 1, 0))}
                  disabled={pageSec === 0}
                >
                  ← السابق
                </button>
                <span
                  className="px-6 py-3 bg-[#d4af37]/20 text-[#d4af37] rounded-2xl font-bold border-2 border-[#d4af37]/40 min-w-[100px] text-center"
                  style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                >
                  {pageSec + 1} / {totalPagesSec}
                </span>
                <button
                  className="px-6 py-3 bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-[#1a0f0a] rounded-2xl font-bold shadow-lg hover:shadow-xl disabled:opacity-40 disabled:cursor-not-allowed -all"
                  style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  onClick={() =>
                    setPageSec((prev) => Math.min(prev + 1, totalPagesSec - 1))
                  }
                  disabled={pageSec === totalPagesSec - 1}
                >
                  التالي →
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
