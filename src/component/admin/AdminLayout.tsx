import { Link, Outlet, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  PlusSquare,
  BarChart,
  ClipboardList,
  XIcon,
  MenuIcon,
  LogOut,
  User,
} from "lucide-react";
import { useState } from "react";
import { GiPerfumeBottle } from "react-icons/gi";

export default function AdminLayout() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menu = [
    {
      name: "لوحة التحكم",
      icon: <LayoutDashboard size={20} />,
      path: "/admin",
    },
    {
      name: "الإحصائيات",
      icon: <BarChart size={20} />,
      path: "/admin/stats",
    },
    {
      name: "إدارة المنتجات",
      icon: <PlusSquare size={20} />,
      path: "/admin/add",
    },
    {
      name: "الطلبات",
      icon: <ClipboardList size={20} />,
      path: "/admin/orders",
    },
    {
      name: "التقييمات",
      icon: <Package size={20} />,
      path: "/admin/reviews",
    },
  ];

  return (
    <div
      dir="rtl"
      className="md:flex md:flex-1 min-h-screen bg-gradient-to-br from-[#2c1810] via-[#1a0f0a] to-[#0a0503]"
    >
      {/* Mobile Header */}
      <header className="md:hidden bg-gradient-to-r from-[#2c1810] to-[#1a0f0a] shadow-2xl p-4 border-b-2 border-[#d4af37]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#d4af37] to-[#b8941f] rounded-xl flex items-center justify-center shadow-lg shadow-[#d4af37]/30">
              <GiPerfumeBottle className="text-[#1a0f0a] text-xl" />
            </div>
            <h1 className="text-xl font-black bg-gradient-to-r from-[#d4af37] to-[#ffd700] bg-clip-text text-transparent">
              لوحة التحكم
            </h1>
          </div>
          <button
            onClick={() => setSidebarOpen(true)}
            className="w-10 h-10 bg-[#d4af37]/20 border border-[#d4af37] rounded-xl flex items-center justify-center hover:bg-[#d4af37]/30 transition-all"
          >
            <MenuIcon className="h-6 w-6 text-[#d4af37]" />
          </button>
        </div>
      </header>

      {/* Sidebar */}
      <section
        className={`
          fixed inset-y-0 right-0 z-50 w-80
          bg-gradient-to-b from-[#2c1810] to-[#1a0f0a] shadow-2xl
          transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? "translate-x-0" : "translate-x-full"}
          md:translate-x-0 md:static md:flex-shrink-0
          overflow-hidden border-l-2 border-[#d4af37]/30
        `}
      >
        <div className="relative z-10 h-full flex flex-col">
          {/* Mobile Close Button & Header */}
          <div className="flex justify-between items-center p-6 md:hidden border-b-2 border-[#d4af37]/30">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#d4af37] to-[#b8941f] rounded-2xl flex items-center justify-center shadow-lg shadow-[#d4af37]/30">
                <GiPerfumeBottle className="text-[#1a0f0a] text-2xl" />
              </div>
              <div>
                <h1 className="text-xl font-black bg-gradient-to-r from-[#d4af37] to-[#ffd700] bg-clip-text text-transparent">
                  لوحة التحكم
                </h1>
                <p className="text-xs text-gray-400">عطور افورا</p>
              </div>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="w-10 h-10 bg-red-500/20 border border-red-500 rounded-xl flex items-center justify-center hover:bg-red-500/30 transition-all"
            >
              <XIcon className="h-6 w-6 text-red-500" />
            </button>
          </div>

          {/* Desktop Header */}
          <div className="hidden md:block p-6 border-b border-[#d4af37]/20">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#d4af37] to-[#b8941f] rounded-2xl flex items-center justify-center shadow-lg shadow-[#d4af37]/20">
                <GiPerfumeBottle className="text-[#1a0f0a] text-4xl" />
              </div>
              <div className="flex-1">
                <h1 className="text-3xl font-black text-[#d4af37] mb-1">
                  لوحة التحكم
                </h1>
                <p className="text-sm text-gray-400">إدارة متجر عطور افورا</p>
              </div>
            </div>
          </div>

          <div className="p-6 border-b border-[#d4af37]/20">
            <Link
              to="/"
              className="text-xl font-bold text-[#d4af37] hover:text-[#f4d03f] transition-colors"
            >
              القائمة الرئيسية
            </Link>
          </div>

          {/* Menu Navigation */}
          <nav className="flex-1 p-4 space-y-1">
            {menu.map((item, index) => {
              const isActive = location.pathname === item.path;

              return (
                <div key={item.path}>
                  <Link
                    to={item.path}
                    onClick={() => setSidebarOpen(false)}
                    className="block"
                  >
                    <div
                      className={`
              flex items-center gap-3 p-3.5 rounded-xl font-semibold transition-all duration-300
              ${
                isActive
                  ? "bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-[#1a0f0a] shadow-lg shadow-[#d4af37]/20"
                  : "text-gray-300 hover:bg-[#d4af37]/10 hover:text-white border border-[#d4af37]/10 hover:border-[#d4af37]/30"
              }
            `}
                    >
                      <div
                        className={`
                w-9 h-9 rounded-lg flex items-center justify-center transition-all
                ${isActive ? "bg-[#1a0f0a]/20" : "bg-[#d4af37]/10"}
              `}
                      >
                        {item.icon}
                      </div>
                      <span className="text-sm tracking-wide flex-1">
                        {item.name}
                      </span>

                      {isActive && (
                        <div className="w-2 h-2 bg-[#1a0f0a] rounded-full animate-pulse" />
                      )}
                    </div>
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* Footer Section */}
          <div className="p-6 border-t-2 border-[#d4af37]/30">
            {/* User Info */}
            <div className="bg-gradient-to-r from-[#d4af37]/10 to-[#8b6914]/10 rounded-2xl p-4 border border-[#d4af37]/30 mb-3">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#d4af37] to-[#b8941f] rounded-full flex items-center justify-center shadow-lg">
                  <User className="text-[#1a0f0a] w-5 h-5" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-white">
                    المسؤول الرئيسي
                  </p>
                  <p className="text-xs text-[#d4af37]">متصل الآن</p>
                </div>
              </div>
            </div>

            {/* Logout Button */}
            <Link to="/">
              <button className="w-full flex items-center justify-center gap-3 p-3 bg-red-500/20 border border-red-500 rounded-xl text-red-400 hover:bg-red-500/30 transition-all font-semibold">
                <LogOut size={18} />
                <span>تسجيل الخروج</span>
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="px-4 md:px-8 pb-8 pt-4 md:pt-8 md:flex-1 overflow-auto">
        <div className="min-h-full">
          {/* Content Outlet */}
          <Outlet />
        </div>
      </main>
    </div>
  );
}
