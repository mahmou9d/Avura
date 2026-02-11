import { Card, CardContent } from "../../components/ui/card";
import { ShoppingCart, Package, Users, DollarSign } from "lucide-react";
import {
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  BarChart,
  Bar,
} from "recharts";
import {
  useGetOrdersCountQuery,
  useGetRecentOrdersQuery,
  useGetSalesOrdersQuery,
  useGetTotalSalesQuery,
  useGetUsersCountQuery,
} from "../../store/SalesOrdersSlice";
import { useGetProductsCountQuery } from "../../store/UpdataProductSlice";
import { Counted } from "../../type/type";

export default function AdminDashboard() {
  const { data: total_sales = 0 } = useGetTotalSalesQuery();
  const { data: orders = {} as Counted } = useGetOrdersCountQuery();
  const { data: total_products = 0 } = useGetProductsCountQuery();
  const { data: users = 0 } = useGetUsersCountQuery();
  const { data, isLoading: l1 } = useGetRecentOrdersQuery();
  const { data: items = [], isLoading: l6 } = useGetSalesOrdersQuery();
  const { orders: orderRecentTopTen = [] } = data ?? {};

  return (
    <div className="min-h-screen relative overflow-hidden" dir="rtl">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700;900&family=Tajawal:wght@400;500;700;800;900&display=swap');
      `}</style>

      <div className="relative container mx-auto px-6 py-12">
        {/* ======= HEADER ======= */}
        <div className="mb-16 text-center relative">
          <h1
            className="text-7xl font-black tracking-tight mb-4 relative inline-block"
            style={{ fontFamily: "'Amiri', serif" }}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 drop-shadow-lg">
              لوحة التحكم
            </span>
            <div className="absolute -bottom-3 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent rounded-full"></div>
          </h1>

          <p
            className="text-amber-200/70 text-xl mt-6"
            style={{ fontFamily: "'Tajawal', sans-serif" }}
          >
            نظرة شاملة على أداء متجرك الفاخر
          </p>
        </div>

        {/* ======= STATS CARDS ======= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            {
              title: "إجمالي المبيعات",
              value: total_sales,
              Icon: DollarSign,
              gradient: "from-amber-700/80 via-amber-600/60 to-amber-800/80",
              glowColor: "amber-600",
              delay: 0,
            },
            {
              title: "الطلبات",
              value: orders.orders ?? 0,
              Icon: ShoppingCart,
              gradient: "from-amber-800/80 via-amber-700/60 to-amber-900/80",
              glowColor: "amber-700",
              delay: 0.1,
            },
            {
              title: "المنتجات",
              value: total_products,
              Icon: Package,
              gradient: "from-yellow-800/80 via-amber-800/60 to-amber-900/80",
              glowColor: "yellow-700",
              delay: 0.2,
            },
            {
              title: "العملاء",
              value: users,
              Icon: Users,
              gradient: "from-amber-600/80 via-amber-700/60 to-amber-900/80",
              glowColor: "amber-500",
              delay: 0.3,
            },
          ].map(({ title, value, Icon, gradient, glowColor, delay }, i) => (
            <div key={i} className="group">
              <div className="relative">
                {/* Card */}
                <Card
                  className={`relative p-8 rounded-[2rem] bg-gradient-to-br ${gradient}  shadow-2xl border-2 border-amber-800/30 group-hover:border-amber-600/50 -all -500 overflow-hidden`}
                >
                  <CardContent className="relative z-10 p-0">
                    {/* Icon & Badge */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="relative">
                        <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-amber-700 rounded-2xl flex items-center justify-center shadow-xl group-hover:rotate-12 -transform -500 border-2 border-amber-400/40">
                          <Icon
                            size={32}
                            className="text-white drop-shadow-lg"
                          />
                        </div>
                        {/* Pulse Ring */}
                        {/* <div className="absolute inset-0 w-16 h-16 border-2 border-amber-400/60 rounded-2xl opacity-0 group-hover:opacity-100 pulse-ring"></div> */}
                      </div>

                      <div className="px-4 py-2 bg-amber-900/40  rounded-xl border border-amber-700/40">
                        <span
                          className="text-amber-300 text-xs font-bold uppercase tracking-widest"
                          style={{ fontFamily: "'Tajawal', sans-serif" }}
                        >
                          مباشر
                        </span>
                      </div>
                    </div>

                    {/* Title */}
                    <h2
                      className="text-amber-100/90 text-lg font-bold mb-4 tracking-wide"
                      style={{ fontFamily: "'Tajawal', sans-serif" }}
                    >
                      {title}
                    </h2>

                    {/* Value */}
                    <div className="flex items-baseline gap-2">
                      <p
                        className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-100 to-amber-300"
                        style={{ fontFamily: "'Amiri', serif" }}
                      >
                        {title === "إجمالي المبيعات" ? value : value}
                      </p>
                      {title === "إجمالي المبيعات" && (
                        <span className="text-amber-300/80 text-xl font-bold">
                          ر.س
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          ))}
        </div>

        {/* ======= CHART SECTION ======= */}
        <div className="mb-16">
          <div className="relative group">
            {/* Card */}
            <Card className="relative rounded-[3rem] shadow-2xl  bg-gradient-to-br from-[#3d2817]/90 via-[#4a3425]/70 to-[#2d1f14]/90 border-2 border-amber-800/30 group-hover:border-amber-600/50 overflow-hidden -all -500">
              {/* Header */}
              <div className="relative bg-gradient-to-r from-amber-700 via-amber-600 to-amber-700 p-8 overflow-hidden">
                <div className="relative flex items-center gap-4">
                  <div className="w-14 h-14 bg-white/20  rounded-2xl flex items-center justify-center border-2 border-white/30 shadow-xl">
                    <span className="text-3xl">📊</span>
                  </div>
                  <h2
                    className="text-4xl font-black text-white"
                    style={{ fontFamily: "'Amiri', serif" }}
                  >
                    رسم بياني للمبيعات والطلبات
                  </h2>
                </div>
              </div>

              <CardContent className="p-10 relative">
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-48 h-48 opacity-5">
                  <Package className="w-full h-full text-amber-500" />
                </div>

                <div className="relative h-96">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={items}
                      margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                      barCategoryGap="20%"
                    >
                      <defs>
                        <linearGradient
                          id="salesGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#f59e0b"
                            stopOpacity={0.9}
                          />
                          <stop
                            offset="50%"
                            stopColor="#d97706"
                            stopOpacity={0.8}
                          />
                          <stop
                            offset="100%"
                            stopColor="#b45309"
                            stopOpacity={0.7}
                          />
                        </linearGradient>
                        <linearGradient
                          id="ordersGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#fbbf24"
                            stopOpacity={0.9}
                          />
                          <stop
                            offset="50%"
                            stopColor="#f59e0b"
                            stopOpacity={0.8}
                          />
                          <stop
                            offset="100%"
                            stopColor="#d97706"
                            stopOpacity={0.7}
                          />
                        </linearGradient>
                      </defs>
                      <CartesianGrid
                        strokeDasharray="5 5"
                        stroke="#78350f"
                        opacity={0.2}
                        vertical={false}
                      />
                      <XAxis
                        dataKey="month"
                        tick={{
                          fontSize: 14,
                          fill: "#fbbf24",
                          fontWeight: 700,
                          fontFamily: "'Tajawal', sans-serif",
                        }}
                        tickLine={false}
                        axisLine={{ stroke: "#78350f", strokeWidth: 2 }}
                      />
                      <YAxis
                        tick={{
                          fontSize: 14,
                          fill: "#fbbf24",
                          fontWeight: 700,
                        }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "rgba(45, 31, 20, 0.95)",
                          border: "2px solid #d97706",
                          borderRadius: "1rem",
                          boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
                          
                          color: "#fbbf24",
                          fontFamily: "'Tajawal', sans-serif",
                          fontWeight: 700,
                        }}
                        cursor={{ fill: "rgba(251, 191, 36, 0.1)" }}
                      />
                      <Legend
                        verticalAlign="top"
                        height={50}
                        iconType="circle"
                        wrapperStyle={{
                          paddingBottom: "30px",
                          fontFamily: "'Tajawal', sans-serif",
                          fontWeight: 700,
                          color: "#fbbf24",
                        }}
                      />
                      <Bar
                        dataKey="sales"
                        fill="url(#salesGradient)"
                        radius={[12, 12, 0, 0]}
                        barSize={40}
                      />
                      <Bar
                        dataKey="orders"
                        fill="url(#ordersGradient)"
                        radius={[12, 12, 0, 0]}
                        barSize={40}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* ======= RECENT ORDERS TABLE ======= */}
        <div>
          <div className="relative group">
            {/* Card */}
            <Card className="relative rounded-[3rem] shadow-2xl  bg-gradient-to-br from-[#3d2817]/90 via-[#4a3425]/70 to-[#2d1f14]/90 border-2 border-amber-800/30 group-hover:border-amber-600/50 overflow-hidden -all -500">
              {/* Header */}
              <div className="relative bg-gradient-to-r from-amber-700 via-amber-600 to-amber-700 p-8 overflow-hidden">
                <div className="relative flex items-center gap-4">
                  <div className="w-14 h-14 bg-white/20  rounded-2xl flex items-center justify-center border-2 border-white/30 shadow-xl">
                    <span className="text-3xl">🛒</span>
                  </div>
                  <h2
                    className="text-4xl font-black text-white"
                    style={{ fontFamily: "'Amiri', serif" }}
                  >
                    الطلبات الأخيرة
                  </h2>
                </div>
              </div>

              <CardContent className="p-10 relative">
                {/* Background Pattern */}
                <div className="absolute bottom-0 left-0 w-48 h-48 opacity-5">
                  <ShoppingCart className="w-full h-full text-amber-500" />
                </div>

                <div className="relative overflow-x-auto">
                  <table className="min-w-full w-full">
                    <thead>
                      <tr className="border-b-2 border-amber-700/40">
                        <th className="py-5 px-6 text-right">
                          <div className="flex items-center gap-3 justify-end">
                            <span
                              className="text-amber-400 font-black text-sm uppercase tracking-widest"
                              style={{ fontFamily: "'Tajawal', sans-serif" }}
                            >
                              رقم الطلب
                            </span>
                            <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                          </div>
                        </th>
                        <th className="py-5 px-6 text-right">
                          <div className="flex items-center gap-3 justify-end">
                            <span
                              className="text-amber-400 font-black text-sm uppercase tracking-widest"
                              style={{ fontFamily: "'Tajawal', sans-serif" }}
                            >
                              العميل
                            </span>
                            <div className="w-3 h-3 bg-amber-600 rounded-full"></div>
                          </div>
                        </th>
                        <th className="py-5 px-6 text-right">
                          <div className="flex items-center gap-3 justify-end">
                            <span
                              className="text-amber-400 font-black text-sm uppercase tracking-widest"
                              style={{ fontFamily: "'Tajawal', sans-serif" }}
                            >
                              الإجمالي
                            </span>
                            <div className="w-3 h-3 bg-amber-700 rounded-full"></div>
                          </div>
                        </th>
                        <th className="py-5 px-6 text-right">
                          <div className="flex items-center gap-3 justify-end">
                            <span
                              className="text-amber-400 font-black text-sm uppercase tracking-widest"
                              style={{ fontFamily: "'Tajawal', sans-serif" }}
                            >
                              الحالة
                            </span>
                            <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                          </div>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <>
                        {orderRecentTopTen.map((orderRecent, index) => (
                          <tr
                            key={orderRecent.id}
                            className="relative group/row hover:bg-gradient-to-r hover:from-amber-900/20 hover:via-amber-800/10 hover:to-transparent -all -300 border-b border-amber-800/20 last:border-none"
                          >
                            <td className="py-5 px-6 text-right relative">
                              <span
                                className="inline-flex items-center gap-2 font-bold text-amber-300 bg-amber-900/30 px-4 py-2 rounded-xl border border-amber-700/40 "
                                style={{ fontFamily: "'Tajawal', sans-serif" }}
                              >
                                <span className="w-1.5 h-1.5 bg-amber-500 rounded-full pulse-ring"></span>
                                #{orderRecent.id}
                              </span>
                            </td>
                            <td
                              className="py-5 px-6 font-bold text-amber-100 text-right relative"
                              style={{ fontFamily: "'Tajawal', sans-serif" }}
                            >
                              {orderRecent.customer}
                            </td>
                            <td className="py-5 px-6 text-right relative">
                              <span
                                className="font-black text-2xl text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600"
                                style={{ fontFamily: "'Amiri', serif" }}
                              >
                                {orderRecent.total_price}
                              </span>
                              <span className="text-amber-400/80 text-sm font-bold mr-1">
                                ر.س
                              </span>
                            </td>
                            <td className="py-5 px-6 text-right relative">
                              <span
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-lg border-2 border-amber-400/40"
                                style={{ fontFamily: "'Tajawal', sans-serif" }}
                              >
                                <span className="text-lg">✓</span>
                                {orderRecent.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
