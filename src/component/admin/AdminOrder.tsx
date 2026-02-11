import React, { useState, useEffect } from "react";
import {
  Search,
  Eye,
  Package,
  Clock,
  CheckCircle,
  XCircle,
  Truck,
  LucideIcon,
  Filter,
  Calendar,
  User,
  Mail,
  Phone,
  MapPin,
  ShoppingBag,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import {
  useGetOrdersCountQuery,
  useGetRecentOrdersQuery,
  usePatchOrdersMutation,
} from "../../store/SalesOrdersSlice";
import { Counted, OrderRecent } from "../../type/type";
import { Card, CardContent } from "../../components/ui/card";
import { Loader } from "../../Layout";

// Types
interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

interface Order {
  id: number;
  orderNumber: string;
  customerName: string;
  email: string;
  phone: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  date: string;
  address: string;
}

type OrderStatus = "pending" | "paid" | "shipped" | "delivered" | "cancelled";

interface StatusOption {
  value: OrderStatus;
  label: string;
  color: string;
  bgColor: string;
  icon: LucideIcon;
}

const AdminOrder: React.FC = () => {
  const [page, setPage] = useState(1);
  const { data: Counted = {} as Counted } = useGetOrdersCountQuery();
  const { data, isLoading } = useGetRecentOrdersQuery(page);
  const [patchOrders] = usePatchOrdersMutation();

  const [selectedOrder, setSelectedOrder] = useState<OrderRecent | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [filterStatus, setFilterStatus] = useState<OrderStatus | "all">("all");
  const [status, setStatus] = useState<OrderStatus>("pending");

  useEffect(() => {
    if (selectedOrder) {
      setStatus(selectedOrder.status as OrderStatus);
    }
  }, [selectedOrder]);

  const statusOptions: StatusOption[] = [
    {
      value: "pending",
      label: "Pending",
      color: "text-amber-700",
      bgColor: "bg-amber-900/30 border-amber-700/40",
      icon: Clock,
    },
    {
      value: "paid",
      label: "paid",
      color: "text-blue-400",
      bgColor: "bg-blue-900/30 border-blue-700/40",
      icon: Package,
    },
    {
      value: "shipped",
      label: "Shipped",
      color: "text-purple-400",
      bgColor: "bg-purple-900/30 border-purple-700/40",
      icon: Truck,
    },
    {
      value: "delivered",
      label: "Delivered",
      color: "text-green-400",
      bgColor: "bg-green-900/30 border-green-700/40",
      icon: CheckCircle,
    },
    {
      value: "cancelled",
      label: "Cancelled",
      color: "text-red-400",
      bgColor: "bg-red-900/30 border-red-700/40",
      icon: XCircle,
    },
  ];

  const getStatusInfo = (status: OrderStatus): StatusOption => {
    return statusOptions.find((s) => s.value === status) || statusOptions[0];
  };

  const handleStatusChange = async (id: number, newStatus: OrderStatus) => {
    try {
      await patchOrders({
        id,
        status: newStatus,
      }).unwrap();

      setTimeout(() => {
        const orderElement = document.getElementById(`order-${id}`);
        if (orderElement) {
          orderElement.scrollIntoView({
            behavior: "smooth",
            block: "center",
          });
        }
      }, 300);
    } catch (error) {
      console.error("Failed to update order status:", error);
    }
  };

  if (isLoading) {
    return <Loader />;
  }

  if (!data) return null;

  const { orders, count, next, previous } = data;

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      filterStatus === "all" || order.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen relative overflow-hidden">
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
              إدارة الطلبات
            </span>
            <div className="absolute -bottom-3 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent rounded-full"></div>
          </h1>

          <p
            className="text-amber-200/70 text-xl mt-6"
            style={{ fontFamily: "'Tajawal', sans-serif" }}
          >
            تتبع وإدارة جميع الطلبات في مكان واحد
          </p>
        </div>

        {/* ======= STATS CARDS ======= */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {[
            {
              label: "إجمالي الطلبات",
              value: Counted.orders,
              gradient: "from-amber-700/80 via-amber-600/60 to-amber-800/80",
              icon: "📦",
              glowColor: "amber-600",
            },
            {
              label: "قيد الانتظار",
              value: Counted.pending,
              gradient: "from-amber-800/80 via-amber-700/60 to-amber-900/80",
              icon: "⏳",
              glowColor: "amber-700",
            },
            {
              label: "مدفوعة",
              value: Counted.paid as string,
              gradient: "from-yellow-800/80 via-amber-800/60 to-amber-900/80",
              icon: "💳",
              glowColor: "yellow-700",
            },
            {
              label: "تم التوصيل",
              value: Counted.delivered,
              gradient: "from-amber-600/80 via-amber-700/60 to-amber-900/80",
              icon: "✓",
              glowColor: "amber-500",
            },
          ].map((stat, idx) => (
            <div key={idx} className="group">
              <div className="relative">
                <Card
                  className={`relative p-8 rounded-[2rem] bg-gradient-to-br ${stat.gradient}  shadow-2xl border-2 border-amber-800/30 group-hover:border-amber-600/50 -all overflow-hidden`}
                >
                  <CardContent className="relative z-10 p-0">
                    <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-amber-700 rounded-2xl flex items-center justify-center shadow-xl mb-4 group-hover:rotate-12 -transform border-2 border-amber-400/40">
                      <span className="text-3xl">{stat.icon}</span>
                    </div>

                    <div
                      className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-100 to-amber-300 mb-2"
                      style={{ fontFamily: "'Amiri', serif" }}
                    >
                      {stat.value}
                    </div>
                    <div
                      className="text-sm text-amber-300/80 font-bold uppercase tracking-wide"
                      style={{ fontFamily: "'Tajawal', sans-serif" }}
                    >
                      {stat.label}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          ))}
        </div>

        {/* ======= FILTERS SECTION ======= */}
        <div className="mb-16">
          <div className="relative group">
            <Card className="relative rounded-[3rem] shadow-2xl  bg-gradient-to-br from-[#3d2817]/90 via-[#4a3425]/70 to-[#2d1f14]/90 border-2 border-amber-800/30 group-hover:border-amber-600/50 overflow-hidden -all">
              <div className="relative bg-gradient-to-r from-amber-700 via-amber-600 to-amber-700 p-8 overflow-hidden">
                <div className="relative flex items-center gap-4">
                  <div className="w-14 h-14 bg-white/20  rounded-2xl flex items-center justify-center border-2 border-white/30 shadow-xl">
                    <Filter size={22} className="text-white" />
                  </div>
                  <h2
                    className="text-4xl font-black text-white"
                    style={{ fontFamily: "'Amiri', serif" }}
                  >
                    تصفية الطلبات
                  </h2>
                </div>
              </div>

              <CardContent className="p-10 relative">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-1 relative">
                    <Search
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-amber-400"
                      size={22}
                    />
                    <input
                      type="text"
                      placeholder="ابحث عن الطلبات، العملاء، أو البريد الإلكتروني..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pr-14 pl-4 py-4 border-2 border-amber-700/40 bg-[#2d1f14]/60 rounded-2xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 -all  hover:border-amber-600 font-semibold text-amber-100 placeholder-amber-500/50"
                      style={{ fontFamily: "'Tajawal', sans-serif" }}
                      dir="rtl"
                    />
                  </div>

                  <Select
                    value={filterStatus}
                    onValueChange={(value: string) =>
                      setFilterStatus(value as OrderStatus | "all")
                    }
                  >
                    <SelectTrigger
                      className="md:w-64 h-[56px] rounded-2xl border-2 border-amber-700/40 bg-[#2d1f14]/60 hover:border-amber-600 -all font-bold text-amber-100 "
                      style={{ fontFamily: "'Tajawal', sans-serif" }}
                    >
                      <SelectValue placeholder="كل الحالات" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#2d1f14]/95 border-2 border-amber-700/40  rounded-2xl">
                      <SelectGroup>
                        <SelectItem
                          value="all"
                          className="text-amber-100 hover:bg-amber-800/30"
                        >
                          كل الحالات
                        </SelectItem>
                        {statusOptions.map((status) => (
                          <SelectItem
                            key={status.value}
                            value={status.value}
                            className="text-amber-100 hover:bg-amber-800/30"
                          >
                            <div className="flex items-center gap-2">
                              <status.icon size={16} className={status.color} />
                              {status.label}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* ======= ORDERS GRID ======= */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Orders List */}
          <div className="lg:col-span-2 space-y-6">
            {filteredOrders.length === 0 ? (
              <div>
                <Card className="rounded-[3rem] shadow-2xl p-16 text-center border-2 border-amber-800/30 bg-gradient-to-br from-[#3d2817]/80 to-[#2d1f14]/90 ">
                  <div className="w-32 h-32 bg-gradient-to-br from-amber-800/30 to-amber-900/20 rounded-full flex items-center justify-center mx-auto mb-8 border-2 border-amber-700/40">
                    <Package className="text-amber-600/50" size={64} />
                  </div>
                  <p
                    className="text-amber-100 text-2xl font-bold mb-3"
                    style={{ fontFamily: "'Amiri', serif" }}
                  >
                    لا توجد طلبات
                  </p>
                  <p
                    className="text-amber-400/70 text-lg"
                    style={{ fontFamily: "'Tajawal', sans-serif" }}
                  >
                    جرب تعديل الفلاتر
                  </p>
                </Card>
              </div>
            ) : (
              <>
                {filteredOrders.map((order, index) => {
                  const statusInfo = getStatusInfo(
                    order?.status as OrderStatus,
                  );
                  const StatusIcon = statusInfo.icon;
                  const isSelected = selectedOrder?.id === order.id;

                  return (
                    <div key={order.id} id={`order-${order.id}`}>
                      <div className="relative group">
                        {isSelected && (
                          <div className="absolute -inset-1 bg-gradient-to-r from-amber-600/40 via-amber-500/50 to-amber-600/40 rounded-[2rem] -xl"></div>
                        )}

                        <Card
                          className={`relative rounded-[2rem] shadow-2xl p-8 cursor-pointer -all border-2  ${
                            isSelected
                              ? "border-amber-500/80 bg-gradient-to-br from-amber-900/40 via-amber-800/30 to-amber-900/40"
                              : "border-amber-800/30 hover:border-amber-600/50 bg-gradient-to-br from-[#3d2817]/80 to-[#2d1f14]/90"
                          }`}
                          onClick={() => {
                            setSelectedOrder(order);
                            window.scrollTo(0, 666);
                          }}
                        >
                          <CardContent className="relative p-0">
                            <div className="flex items-start justify-between mb-6">
                              <div className="flex-1">
                                <div className="flex items-center gap-3 mb-4">
                                  <span
                                    className="text-xl font-black text-amber-100 bg-amber-900/40 px-4 py-2 rounded-xl border border-amber-700/40"
                                    style={{
                                      fontFamily: "'Tajawal', sans-serif",
                                    }}
                                  >
                                    #{order.id}
                                  </span>
                                  <span
                                    className={`px-4 py-2 rounded-xl text-sm font-bold border-2 flex items-center gap-2 ${statusInfo.bgColor} ${statusInfo.color} `}
                                    style={{
                                      fontFamily: "'Tajawal', sans-serif",
                                    }}
                                  >
                                    <StatusIcon size={16} />
                                    {statusInfo.label}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-amber-100 mb-3 bg-amber-900/30 px-4 py-2 rounded-xl w-fit  border border-amber-700/30">
                                  <User size={16} className="text-amber-400" />
                                  <span
                                    className="font-bold"
                                    style={{
                                      fontFamily: "'Tajawal', sans-serif",
                                    }}
                                  >
                                    {order.customer}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-amber-300/70 bg-amber-950/30 px-3 py-2 rounded-lg w-fit">
                                  <Calendar size={14} />
                                  <span className="font-semibold">
                                    {order.created}
                                  </span>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center justify-between pt-6 border-t-2 border-amber-800/30">
                              <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-amber-900/40 rounded-xl flex items-center justify-center border border-amber-700/40">
                                  <Package
                                    size={20}
                                    className="text-amber-400"
                                  />
                                </div>
                                <span
                                  className="font-bold text-amber-100"
                                  style={{
                                    fontFamily: "'Tajawal', sans-serif",
                                  }}
                                >
                                  {order.items.length} منتج
                                </span>
                              </div>
                              <div className="flex items-baseline gap-2">
                                <span
                                  className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500"
                                  style={{ fontFamily: "'Amiri', serif" }}
                                >
                                  {order.total_price}
                                </span>
                                <span className="text-amber-400/80 text-lg font-bold">
                                  ر.س
                                </span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  );
                })}
              </>
            )}

            {/* Pagination */}
            <div className="flex justify-center items-center gap-4 mt-8">
              <button
                disabled={!previous}
                onClick={() => {
                  setPage((p) => p - 1);
                  setTimeout(() => {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }, 100);
                }}
                className="px-8 py-4 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-2xl font-bold shadow-xl hover:shadow-2xl disabled:opacity-40 disabled:cursor-not-allowed -all border-2 border-amber-400/40"
                style={{ fontFamily: "'Tajawal', sans-serif" }}
              >
                ← السابق
              </button>

              <span
                className="px-8 py-4 bg-amber-900/40 text-amber-200 rounded-2xl font-black border-2 border-amber-700/40 "
                style={{ fontFamily: "'Tajawal', sans-serif" }}
              >
                صفحة {page}
              </span>

              <button
                disabled={!next}
                onClick={() => {
                  setPage((p) => p + 1);
                  setTimeout(() => {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }, 100);
                }}
                className="px-8 py-4 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-2xl font-bold shadow-xl hover:shadow-2xl disabled:opacity-40 disabled:cursor-not-allowed -all border-2 border-amber-400/40"
                style={{ fontFamily: "'Tajawal', sans-serif" }}
              >
                التالي →
              </button>
            </div>
          </div>

          {/* Order Details */}
          <div className="lg:col-span-1">
            <>
              {selectedOrder ? (
                <div key={selectedOrder.id}>
                  <div className="sticky top-6 relative group">
                    <div className="absolute -inset-2 bg-gradient-to-r from-amber-600/20 via-amber-500/30 to-amber-600/20 rounded-[3rem] opacity-0 group-hover:opacity-100 -2xl -opacity"></div>

                    <Card className="relative overflow-y-auto max-h-[calc(100vh-3rem)] rounded-[3rem] shadow-2xl border-2 border-amber-800/30 group-hover:border-amber-600/50 bg-gradient-to-br from-[#3d2817]/90 via-[#4a3425]/70 to-[#2d1f14]/90  -all">
                      <div className="relative bg-gradient-to-r from-amber-700 via-amber-600 to-amber-700 p-8 overflow-hidden">
                        <div className="relative flex items-center gap-4">
                          <div className="w-14 h-14 bg-white/20  rounded-2xl flex items-center justify-center border-2 border-white/30 shadow-xl">
                            <Eye size={22} className="text-white" />
                          </div>
                          <h2
                            className="text-4xl font-black text-white"
                            style={{ fontFamily: "'Amiri', serif" }}
                          >
                            تفاصيل الطلب
                          </h2>
                        </div>
                      </div>

                      <CardContent className="p-8 space-y-6 relative">
                        {/* Order Info */}
                        <div className="space-y-4">
                          <div className="bg-gradient-to-br from-amber-900/30 to-amber-950/20 p-6 rounded-2xl border-2 border-amber-700/40 ">
                            <label
                              className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-3 flex items-center gap-2"
                              style={{ fontFamily: "'Tajawal', sans-serif" }}
                            >
                              <span className="w-2 h-2 bg-amber-500 rounded-full pulse-ring"></span>
                              رقم الطلب
                            </label>
                            <p
                              className="font-black text-3xl text-amber-100"
                              style={{ fontFamily: "'Amiri', serif" }}
                            >
                              #{selectedOrder.id}
                            </p>
                          </div>

                          <div className="flex items-center gap-3 p-5 bg-amber-950/30 rounded-2xl border border-amber-800/30 ">
                            <div className="w-12 h-12 bg-amber-900/40 rounded-xl flex items-center justify-center border border-amber-700/40">
                              <Calendar size={20} className="text-amber-400" />
                            </div>
                            <div className="flex-1">
                              <label
                                className="text-xs font-bold text-amber-500/80 uppercase tracking-wide block"
                                style={{ fontFamily: "'Tajawal', sans-serif" }}
                              >
                                التاريخ
                              </label>
                              <p
                                className="font-bold text-amber-100"
                                style={{ fontFamily: "'Tajawal', sans-serif" }}
                              >
                                {selectedOrder.created}
                              </p>
                            </div>
                          </div>

                          <div className="pt-4 border-t-2 border-amber-800/30 space-y-3">
                            {[
                              {
                                icon: User,
                                label: "اسم العميل",
                                value: selectedOrder.full_name,
                                color: "amber",
                              },
                              {
                                icon: Mail,
                                label: "البريد الإلكتروني",
                                value: selectedOrder.email,
                                color: "blue",
                              },
                              {
                                icon: Phone,
                                label: "رقم الهاتف",
                                value: selectedOrder.phone_number,
                                color: "purple",
                              },
                              {
                                icon: MapPin,
                                label: "العنوان",
                                value: selectedOrder.full_address,
                                color: "red",
                              },
                            ].map((item, idx) => {
                              const Icon = item.icon;
                              return (
                                <div
                                  key={idx}
                                  className="flex items-start gap-3 p-5 bg-amber-950/30 rounded-2xl hover:bg-gradient-to-r hover:from-amber-900/30 hover:to-amber-950/20 -all border border-amber-800/30 "
                                >
                                  <div
                                    className={`w-12 h-12 bg-${item.color}-900/40 rounded-xl flex items-center justify-center flex-shrink-0 border border-${item.color}-700/40`}
                                  >
                                    <Icon
                                      size={20}
                                      className={`text-${item.color}-400`}
                                    />
                                  </div>
                                  <div className="flex-1">
                                    <label
                                      className="text-xs font-bold text-amber-500/80 uppercase tracking-wide block"
                                      style={{
                                        fontFamily: "'Tajawal', sans-serif",
                                      }}
                                    >
                                      {item.label}
                                    </label>
                                    <p
                                      className="font-semibold text-amber-100 text-sm break-all"
                                      style={{
                                        fontFamily: "'Tajawal', sans-serif",
                                      }}
                                    >
                                      {item.value}
                                    </p>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Items */}
                        <div className="border-t-2 border-amber-800/30 pt-6">
                          <h3
                            className="font-black text-amber-100 mb-6 flex items-center gap-3 text-xl"
                            style={{ fontFamily: "'Amiri', serif" }}
                          >
                            <div className="w-10 h-10 bg-amber-900/40 rounded-xl flex items-center justify-center border border-amber-700/40">
                              <Package size={18} className="text-amber-400" />
                            </div>
                            المنتجات
                          </h3>
                          <div className="space-y-3">
                            {selectedOrder.items.map((item, index) => (
                              <div key={index}>
                                <div className="flex justify-between items-center p-5 bg-gradient-to-br from-amber-900/30 to-amber-950/20 rounded-2xl border-2 border-amber-700/40 hover:shadow-xl -all ">
                                  <div>
                                    <p
                                      className="font-bold text-amber-100 mb-2"
                                      style={{
                                        fontFamily: "'Tajawal', sans-serif",
                                      }}
                                    >
                                      {item.product_name}
                                    </p>
                                    <p className="text-sm text-amber-300/70 bg-amber-950/40 px-3 py-1 rounded-lg w-fit font-semibold border border-amber-800/30">
                                      الكمية: {item.quantity}
                                    </p>
                                  </div>
                                  <div className="flex items-baseline gap-1">
                                    <p
                                      className="font-black text-2xl text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600"
                                      style={{ fontFamily: "'Amiri', serif" }}
                                    >
                                      {(+item.price * item.quantity).toFixed(2)}
                                    </p>
                                    <span className="text-amber-400/80 text-sm font-bold">
                                      ر.س
                                    </span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                          <div className="flex justify-between items-center mt-6 pt-6 border-t-2 border-amber-700/40 bg-gradient-to-r from-amber-900/40 to-amber-950/30 p-6 rounded-2xl border-2 border-amber-600/40 ">
                            <span
                              className="font-black text-amber-100 text-2xl"
                              style={{ fontFamily: "'Amiri', serif" }}
                            >
                              الإجمالي
                            </span>
                            <div className="flex items-baseline gap-2">
                              <span
                                className="font-black text-4xl text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500"
                                style={{ fontFamily: "'Amiri', serif" }}
                              >
                                {selectedOrder.total_price}
                              </span>
                              <span className="text-amber-400/80 text-xl font-bold">
                                ر.س
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Status Update */}
                        <div className="bg-gradient-to-br from-amber-900/40 to-amber-950/30 p-8 rounded-2xl border-2 border-amber-700/40 ">
                          <label
                            className="block text-lg font-black text-amber-100 mb-6 flex items-center gap-3"
                            style={{ fontFamily: "'Amiri', serif" }}
                          >
                            <div className="w-10 h-10 bg-amber-600 rounded-xl flex items-center justify-center border-2 border-amber-400/40">
                              <Package size={18} className="text-white" />
                            </div>
                            تحديث حالة الطلب
                          </label>

                          <Select
                            value={status}
                            onValueChange={(value) =>
                              setStatus(value as OrderStatus)
                            }
                          >
                            <SelectTrigger
                              className="w-full h-[56px] rounded-2xl border-2 border-amber-700/40 hover:border-amber-600 focus:ring-2 focus:ring-amber-500 -all font-bold bg-[#2d1f14]/60 text-amber-100  mb-4"
                              style={{ fontFamily: "'Tajawal', sans-serif" }}
                            >
                              <SelectValue placeholder="اختر الحالة" />
                            </SelectTrigger>
                            <SelectContent className="bg-[#2d1f14]/95 border-2 border-amber-700/40  rounded-2xl">
                              <SelectGroup>
                                {statusOptions.map((statusOption) => (
                                  <SelectItem
                                    key={statusOption.value}
                                    value={statusOption.value}
                                    className="font-bold text-amber-100 hover:bg-amber-800/30"
                                  >
                                    <div className="flex items-center gap-2">
                                      <statusOption.icon size={18} />
                                      {statusOption.label}
                                    </div>
                                  </SelectItem>
                                ))}
                              </SelectGroup>
                            </SelectContent>
                          </Select>

                          <button
                            onClick={() =>
                              selectedOrder &&
                              handleStatusChange(selectedOrder.id, status)
                            }
                            className="w-full px-6 py-5 bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-2xl hover:from-amber-500 hover:to-amber-600 -all font-black text-xl shadow-xl hover:shadow-2xl border-2 border-amber-400/40 relative overflow-hidden"
                            style={{ fontFamily: "'Tajawal', sans-serif" }}
                          >
                            <span className="relative">✓ حفظ التغييرات</span>
                          </button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ) : (
                <div>
                  <Card className="rounded-[3rem] shadow-2xl p-16 text-center sticky top-6 border-2 border-amber-800/30 bg-gradient-to-br from-[#3d2817]/80 to-[#2d1f14]/90 ">
                    <div className="w-32 h-32 bg-gradient-to-br from-amber-800/30 to-amber-900/20 rounded-full flex items-center justify-center mx-auto mb-8 border-4 border-amber-700/40">
                      <Eye className="text-amber-600/50" size={64} />
                    </div>
                    <p
                      className="text-amber-100 font-black text-2xl mb-3"
                      style={{ fontFamily: "'Amiri', serif" }}
                    >
                      لم يتم اختيار طلب
                    </p>
                    <p
                      className="text-amber-400/70 text-lg font-semibold"
                      style={{ fontFamily: "'Tajawal', sans-serif" }}
                    >
                      اضغط على طلب لعرض التفاصيل
                    </p>
                  </Card>
                </div>
              )}
            </>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOrder;
