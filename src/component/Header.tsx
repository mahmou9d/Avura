import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { HiX } from "react-icons/hi";
import { FaShoppingCart } from "react-icons/fa";
import { IoMdHeartEmpty } from "react-icons/io";
import { GoPerson } from "react-icons/go";
import { MdOutlineMenu } from "react-icons/md";
import { GiPerfumeBottle } from "react-icons/gi";

import "./Header.css";
import { Sheet, SheetTrigger, SheetContent } from "../components/ui/sheet";
import { useGetCartQuery, useRemoveFromCartMutation } from "../store/cartSlice";
import {
  useGetRoleQuery,
  useLoginMutation,
  useLogoutMutation,
} from "../store/authSlice";
import { useGetWishlistQuery } from "../store/wishlistSlice";
import { useToast } from "../hooks/use-toast";

const Header = () => {
  const { toast } = useToast();
  const navigate = useNavigate();

  // =============================
  // States
  // =============================
  const [access, setAccess] = useState(localStorage.getItem("access"));
  const [showCart, setShowCart] = useState(false);
  const cartRef = useRef<HTMLDivElement>(null);

  // =============================
  // API Hooks
  // =============================
  const { data: cart } = useGetCartQuery();
  const { data: user } = useGetRoleQuery(undefined, {
    skip: !access,
  });
  const { data: wishlist = [] } = useGetWishlistQuery();
  const [removeFromCart] = useRemoveFromCartMutation();
  const [logout] = useLogoutMutation();
  const [login] = useLoginMutation();

  // =============================
  // Variables
  // =============================
  const isLoggedIn = !!access;
  const items = cart?.items || [];
  const total = items.reduce(
    (sum, item) => sum + Number(item.subtotal || 0),
    0,
  );
  const count = items.reduce(
    (sum, item) => sum + Number(item.quantity || 0),
    0,
  );

  // =============================
  // Auto Login (Once Only)
  // =============================
  useEffect(() => {
    const hasLoggedIn = localStorage.getItem("hasLoggedIn");

    if (!access && hasLoggedIn !== "true") {
      const autoLogin = async () => {
        try {
          const result = await login({
            email: "user@admin.com",
            password: "123456",
          }).unwrap();

          if (result?.access) {
            localStorage.setItem("access", result.access);
            localStorage.setItem("hasLoggedIn", "true");
            setAccess(result.access);

            toast({
              title: "تم تسجيل الدخول بنجاح 🎉",
            });
          }
        } catch (error) {
          console.error("Auto-login failed:", error);
        }
      };

      autoLogin();
    }
  }, []);

  // =============================
  // Close cart when clicking outside
  // =============================
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (cartRef.current && !cartRef.current.contains(event.target as Node)) {
        setShowCart(false);
      }
    };

    if (showCart) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showCart]);

  // =============================
  // Handlers
  // =============================
  const onLogout = async () => {
    try {
      await logout().unwrap();

      localStorage.removeItem("access");
      localStorage.removeItem("refresh");
      // Keep hasLoggedIn to prevent re-login

      setAccess(null);

      toast({ title: "تم تسجيل الخروج" });
      navigate("/");
    } catch (error) {
      toast({ title: "خطأ في تسجيل الخروج" });
    }
  };

  const onRemove = (id: number) => {
    removeFromCart({ product_id: id })
      .unwrap()
      .then(() => toast({ title: "تم الحذف" }));
  };

  return (
    <div
      dir="rtl"
      className="bg-gradient-to-b from-[#2c1810] to-[#1a0f0a] sticky top-0 z-50"
    >
      {/* Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <GiPerfumeBottle className="text-[#d4af37] text-5xl" />
            <div className="hidden sm:block">
              <h1 className="text-3xl font-bold text-[#d4af37]">عطور افورا</h1>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link
              to="/"
              className="text-white hover:text-[#d4af37] font-medium "
            >
              الرئيسية
            </Link>
            <Link
              to="/shop"
              className="text-white hover:text-[#d4af37] font-medium "
            >
              المنتجات
            </Link>
            <Link
              to="/bestsellers"
              className="text-white hover:text-[#d4af37] font-medium "
            >
              الأكثر مبيعاً
            </Link>
            <Link
              to="/offers"
              className="text-white hover:text-[#d4af37] font-medium "
            >
              العروض
            </Link>
            <Link
              to="/about"
              className="text-white hover:text-[#d4af37] font-medium "
            >
              من نحن
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Wishlist */}
            <Link
              to={isLoggedIn ? "/wishlist" : "/login"}
              className="relative p-3 bg-white/10 hover:bg-white/20 rounded-full"
            >
              <IoMdHeartEmpty className="text-white text-2xl" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -left-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <div className="relative" ref={cartRef}>
              <button
                onClick={() =>
                  isLoggedIn ? setShowCart(!showCart) : navigate("/login")
                }
                className="relative p-3 bg-white/10 hover:bg-white/20 rounded-full"
              >
                <FaShoppingCart className="text-white text-2xl" />
                {count > 0 && (
                  <span className="absolute -top-1 -left-1 bg-[#d4af37] text-[#1a0f0a] text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold">
                    {count}
                  </span>
                )}
              </button>

              {/* Cart Dropdown */}
              {isLoggedIn && showCart && (
                <div className="absolute left-0 top-full mt-4 w-96 bg-gradient-to-br from-[#2c1810] to-[#1a0f0a] rounded-2xl shadow-2xl border-2 border-[#d4af37]/20 overflow-hidden">
                  {items.length > 0 ? (
                    <>
                      <div className="max-h-80 overflow-y-auto p-4 space-y-3">
                        {items.map((item) => (
                          <div
                            key={item.product_id}
                            className="flex items-center gap-3 p-3 bg-[#1a0f0a]/50 backdrop-blur-sm border border-[#d4af37]/10 rounded-xl hover:border-[#d4af37]/30 transition-all"
                          >
                            <img
                              src={item.img_url}
                              alt=""
                              className="w-16 h-16 object-cover rounded-lg"
                            />
                            <div className="flex-1">
                              <h4 className="font-bold text-sm text-white">
                                {item.product_name}
                              </h4>
                              <p className="text-xs text-gray-400">
                                {item.quantity} × {item.price} ر.س
                              </p>
                            </div>
                            <button
                              onClick={() => onRemove(item.product_id)}
                              className="p-2 hover:bg-red-500/20 rounded-full transition-colors"
                            >
                              <HiX className="text-red-400 hover:text-red-300" />
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="p-4 bg-[#1a0f0a]/80 backdrop-blur-sm border-t border-[#d4af37]/20">
                        <div className="flex justify-between mb-4">
                          <span className="text-gray-300">المجموع</span>
                          <span className="font-bold text-xl text-[#d4af37]">
                            {total.toFixed(2)} ر.س
                          </span>
                        </div>
                        <Link
                          to="/cart"
                          onClick={() => setShowCart(false)}
                          className="block w-full bg-gradient-to-r from-[#d4af37] to-[#b8941f] hover:shadow-xl hover:shadow-[#d4af37]/30 text-[#1a0f0a] font-bold py-3 rounded-full text-center transition-all duration-300 hover:scale-105"
                        >
                          إتمام الطلب
                        </Link>
                      </div>
                    </>
                  ) : (
                    <div className="p-8 text-center">
                      <FaShoppingCart className="text-5xl text-[#d4af37]/30 mx-auto mb-3" />
                      <p className="text-gray-400">السلة فارغة</p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* User */}
            {isLoggedIn ? (
              <div className="hidden md:block relative group">
                <button className="p-3 bg-white/10 hover:bg-white/20 rounded-full">
                  <GoPerson className="text-white text-2xl" />
                </button>
                <div className="absolute left-0 top-full mt-2 w-48 bg-gradient-to-br from-[#2c1810] to-[#1a0f0a] rounded-xl shadow-xl border-2 border-[#d4af37]/20 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all overflow-hidden">
                  {access && user?.is_admin && (
                    <Link
                      to="/admin"
                      className="block px-4 py-3 text-white hover:bg-[#d4af37]/10 border-b border-[#d4af37]/20 transition-colors"
                    >
                      الإدارة
                    </Link>
                  )}
                  <button
                    onClick={onLogout}
                    className="w-full text-right px-4 py-3 text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors"
                  >
                    خروج
                  </button>
                </div>
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden md:block px-6 py-2 bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-[#1a0f0a] font-bold rounded-full"
              >
                دخول
              </Link>
            )}

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <button className="lg:hidden p-3 bg-white/10 rounded-full">
                  <MdOutlineMenu className="text-white text-2xl" />
                </button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-80 bg-gradient-to-b from-[#2c1810] to-[#1a0f0a] border-none"
              >
                <div className="p-6">
                  <h2 className="text-2xl font-bold text-[#d4af37] mb-6">
                    القائمة
                  </h2>
                  <nav className="space-y-3">
                    <Link
                      to="/"
                      className="block text-white hover:text-[#d4af37] py-2"
                    >
                      الرئيسية
                    </Link>
                    <Link
                      to="/shop"
                      className="block text-white hover:text-[#d4af37] py-2"
                    >
                      المنتجات
                    </Link>
                    <Link
                      to="/bestsellers"
                      className="block text-white hover:text-[#d4af37] py-2"
                    >
                      الأكثر مبيعاً
                    </Link>
                    <Link
                      to="/offers"
                      className="block text-white hover:text-[#d4af37] py-2"
                    >
                      العروض
                    </Link>
                    <Link
                      to="/about"
                      className="block text-white hover:text-[#d4af37] py-2"
                    >
                      من نحن
                    </Link>
                    <Link
                      to="/contact"
                      className="block text-white hover:text-[#d4af37] py-2"
                    >
                      اتصل بنا
                    </Link>
                  </nav>
                  {isLoggedIn && (
                    <button
                      onClick={onLogout}
                      className="w-full mt-6 bg-red-500/20 text-red-400 py-3 rounded-lg"
                    >
                      تسجيل الخروج
                    </button>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
