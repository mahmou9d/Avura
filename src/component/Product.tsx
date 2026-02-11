import { useEffect, useMemo, useCallback, useState } from "react";
import { useNavigate } from "react-router";
import { GoHeart, GoHeartFill } from "react-icons/go";
import { RiShoppingCartLine } from "react-icons/ri";
import { GiPerfumeBottle } from "react-icons/gi";
import {
  useAddToWishlistMutation,
  useGetWishlistQuery,
  useRemoveFromWishlistMutation,
} from "../store/wishlistSlice";
import { Rating, RatingButton } from "../components/ui/shadcn-io/rating";
import { useToast } from "../hooks/use-toast";
import React from "react";
import { useAddToCartMutation, useGetCartQuery } from "../store/cartSlice";
import { TProduct } from "@/type/type";
import { Loader } from "../Layout";

const ProductComponent = ({ item }: { item: TProduct }) => {
  const { toast } = useToast();
  const nav = useNavigate();

  const { data: getwishlist = [], isLoading: loadingwish } =
    useGetWishlistQuery();
  const [removeFromWishlist] = useRemoveFromWishlistMutation();
  const [addToWishlist] = useAddToWishlistMutation();
  const { data: items } = useGetCartQuery();
  const [addToCart] = useAddToCartMutation();

  const [wishlistBtnLoading, setWishlistBtnLoading] = useState(false);
  const [cartBtnLoading, setCartBtnLoading] = useState(false);
  const [inWishlistState, setInWishlistState] = useState(false);
  const access = localStorage.getItem("access");

  useEffect(() => {
    if (item.id) {
      setInWishlistState(getwishlist.some((w) => w.product_id === item.id));
    }
  }, [item.id, getwishlist]);

  const handleAddToCart = useCallback(async () => {
    if (!item.id) return;
    setCartBtnLoading(true);

    try {
      await addToCart({ product_id: item.id, quantity: 1 }).unwrap();
      toast({
        title: "تمت الإضافة 🛒",
        description: `تم إضافة ${item.name} إلى السلة`,
      });
    } catch (err) {
      toast({
        title: "خطأ ❌",
        description: access
          ? "فشلت إضافة المنتج للسلة"
          : "الرجاء تسجيل الدخول أولاً",
      });
    } finally {
      setCartBtnLoading(false);
    }
  }, [item, items, toast, access, addToCart]);

  const toggleWishlist = async () => {
    if (!item.id) return;
    setWishlistBtnLoading(true);

    try {
      if (inWishlistState) {
        await removeFromWishlist(item.id).unwrap();
        toast({
          title: "تم الحذف ❤️",
          description: `تم حذف ${item.name} من المفضلة`,
        });
      } else {
        await addToWishlist(item.id).unwrap();
        toast({
          title: "تمت الإضافة ❤️",
          description: `تم إضافة ${item.name} للمفضلة`,
        });
      }
    } catch {
      toast({
        title: "خطأ ❌",
        description: access ? "فشل تحديث المفضلة" : "الرجاء تسجيل الدخول أولاً",
      });
    } finally {
      setWishlistBtnLoading(false);
    }
  };

  return (
    <div dir="rtl" className="group/card relative h-full">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Tajawal:wght@400;500;700&display=swap');
        
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(2deg); }
        }
        
        @keyframes glow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.8; }
        }
        
        .shimmer-border {
          background: linear-gradient(90deg, transparent, rgba(218, 165, 32, 0.4), transparent);
          background-size: 200% 100%;
          animation: shimmer 3s infinite;
        }
        
        .float-anim {
          animation: float 6s ease-in-out infinite;
        }
        
        .glow-pulse {
          animation: glow 2s ease-in-out infinite;
        }
      `}</style>

      {/* Main Card Container */}
      <div className="relative h-full bg-gradient-to-br from-[#3d2817] via-[#4a3425] to-[#2d1f14] rounded-[2rem] overflow-hidden border-2 border-amber-900/30 hover:border-amber-600/60 -all -700 shadow-xl hover:shadow-2xl hover:shadow-amber-900/40">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-radial from-amber-500/20 to-transparent rounded-full -3xl glow-pulse"></div>
          <div
            className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-radial from-amber-700/20 to-transparent rounded-full -2xl glow-pulse"
            style={{ animationDelay: "1s" }}
          ></div>
        </div>

        {/* Decorative Corner Elements */}
        <div className="absolute top-0 right-0 w-32 h-32 border-t-2 border-r-2 border-amber-600/20 rounded-tr-[2rem]"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 border-b-2 border-l-2 border-amber-600/20 rounded-bl-[2rem]"></div>

        {/* Discount Badge - Diagonal */}
        {item.discount > 0 && (
          <div className="absolute -top-2 -right-2 z-30">
            <div className="relative">
              <div className="bg-gradient-to-br from-red-600 via-red-500 to-red-700 text-white px-8 py-3 rotate-12 shadow-2xl shadow-red-900/50 rounded-xl border-2 border-red-400/50">
                <div className="absolute inset-0 shimmer-border rounded-xl"></div>
                <span
                  className="relative font-bold text-sm tracking-wider"
                  style={{ fontFamily: "'Tajawal', sans-serif" }}
                >
                  خصم {item.discount}٪
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Wishlist Button - Floating Design */}
        <div className="absolute top-4 left-4 z-30">
          {wishlistBtnLoading ? (
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-900/80 to-amber-950/90 backdrop--md flex items-center justify-center border border-amber-600/30 shadow-lg">
              <div className="w-5 h-5 border-3 border-amber-200/30 border-t-amber-400 rounded-full animate-spin"></div>
            </div>
          ) : (
            <button
              onClick={toggleWishlist}
              className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-900/80 to-amber-950/90 backdrop--md border border-amber-600/30 hover:border-amber-500 flex items-center justify-center -all -500 hover:scale-110 hover:rotate-12 shadow-lg hover:shadow-xl hover:shadow-red-500/30 group/heart"
            >
              {inWishlistState ? (
                <GoHeartFill
                  className="text-red-500 text-xl drop-shadow-lg"
                  style={{
                    filter: "drop-shadow(0 0 8px rgba(239, 68, 68, 0.6))",
                  }}
                />
              ) : (
                <GoHeart className="text-amber-300 text-xl group-hover/heart:text-red-400 -all -300" />
              )}
            </button>
          )}
        </div>

        {/* Product Image Section - Asymmetric Design */}
        <div
          onClick={() => {
            nav(`/singleProduct/${item.id}`);
            window.scrollTo(0, 0);
          }}
          className="relative pt-12 px-6 pb-8 cursor-pointer"
        >
          {/* Floating Background Shape */}
          <div className="absolute top-8 left-1/2 -translate-x-1/2 w-48 h-48 bg-gradient-to-br from-amber-600/10 to-amber-900/5 rounded-full -2xl float-anim"></div>

          {/* Product Image Container - Tilted Design */}
          <div className="relative z-10 mx-auto max-w-[280px] aspect-square">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-900/20 via-transparent to-amber-950/20 rounded-3xl rotate-3 group-hover/card:rotate-6 -transform -700"></div>
            <div className="relative h-full p-8 rounded-3xl bg-gradient-to-br from-[#52392a]/30 to-[#3d2817]/20 backdrop--sm border border-amber-700/20 group-hover/card:border-amber-600/40 -all -700 overflow-hidden">
              {/* Decorative Pattern */}
              <div className="absolute inset-0 opacity-5">
                <GiPerfumeBottle className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[200px] text-amber-500 rotate-12" />
              </div>

              {/* Main Product Image */}
              <img
                className="relative z-10 w-full h-full object-contain drop-shadow-2xl group-hover/card:scale-110 group-hover/card:-rotate-3 -all -700"
                src={item.img_url}
                alt={item.name}
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Product Info Section */}
        <div
          onClick={() => {
            nav(`/singleProduct/${item.id}`);
            window.scrollTo(0, 0);
          }}
          className="relative px-6 pb-6 cursor-pointer"
          style={{ fontFamily: "'Tajawal', sans-serif" }}
        >
          {/* Category Badge */}
          <div className="mb-3 flex justify-end">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-900/40 to-amber-950/40 border border-amber-700/30 backdrop--sm">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-400 glow-pulse"></div>
              <span className="text-amber-200 text-xs font-semibold tracking-widest uppercase">
                {item.categories[0] || "عطور فاخرة"}
              </span>
            </div>
          </div>

          {/* Product Name - Arabic Typography */}
          <h3
            className="text-amber-50 font-bold text-xl mb-3 line-clamp-2 leading-relaxed group-hover/card:text-amber-200 -colors -300 text-right"
            style={{ fontFamily: "'Amiri', serif" }}
          >
            {item.name}
          </h3>

          {/* Rating with Custom Style */}
          <div className="flex items-center justify-end gap-3 mb-4">
            <span className="text-amber-400/80 text-sm font-medium">
              ({item.average_rating?.toFixed(1) || "0.0"})
            </span>
            <Rating value={item.average_rating} readOnly>
              {Array.from({ length: 5 }).map((_, index) => (
                <RatingButton
                  className="text-amber-400 hover:text-amber-300 -colors"
                  key={index}
                  style={{
                    filter: "drop-shadow(0 0 3px rgba(251, 191, 36, 0.3))",
                  }}
                />
              ))}
            </Rating>
          </div>

          {/* Decorative Divider */}
          <div className="relative h-px mb-4 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-600/40 to-transparent shimmer-border"></div>
          </div>

          {/* Price Section - Creative Layout */}
          <div className="mb-5">
            {item.original_price === item.final_price ? (
              <div className="flex items-baseline justify-end gap-2">
                <span className="text-amber-400/70 text-base font-medium">
                  ر.س
                </span>
                <span className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-amber-200 via-amber-300 to-amber-500">
                  {item.final_price}
                </span>
              </div>
            ) : (
              <div className="space-y-1">
                <div className="flex items-baseline justify-end gap-2">
                  <span className="text-amber-400/70 text-base font-medium">
                    ر.س
                  </span>
                  <span className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-amber-200 via-amber-300 to-amber-500">
                    {item.final_price}
                  </span>
                </div>
                <div className="flex items-center justify-end gap-2">
                  <span className="text-sm text-amber-700/60 line-through">
                    {item.original_price} ر.س
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Stock Status - Elegant Design */}
          <div className="mb-4 flex justify-end">
            {item.stock > 0 ? (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-900/30 border border-emerald-600/40">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-emerald-300 text-xs font-semibold">
                  متوفر
                </span>
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-900/30 border border-red-600/40">
                <span className="w-2 h-2 rounded-full bg-red-500"></span>
                <span className="text-red-300 text-xs font-semibold">
                  نفذت الكمية
                </span>
              </div>
            )}
          </div>

          {/* Add to Cart Button - Bold Design */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleAddToCart();
            }}
            disabled={cartBtnLoading || item.stock === 0}
            className="w-full relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 hover:from-amber-500 hover:via-amber-400 hover:to-amber-500 text-amber-950 font-bold py-4 -all -500 transform hover:scale-[1.02] hover:shadow-2xl hover:shadow-amber-600/50 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 group/btn border-2 border-amber-400/50"
          >
            {/* Shimmer Effect */}
            <div className="absolute inset-0 shimmer-border"></div>

            {/* Button Content */}
            <div className="relative flex items-center justify-center gap-3">
              {cartBtnLoading ? (
                <div className="w-6 h-6 border-3 border-amber-950/20 border-t-amber-950 rounded-full animate-spin"></div>
              ) : (
                <>
                  <RiShoppingCartLine className="text-2xl group-hover/btn:animate-bounce" />
                  <span className="text-lg tracking-wide">أضف للسلة</span>
                </>
              )}
            </div>
          </button>
        </div>

        {/* Hover Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-amber-600/0 via-transparent to-transparent opacity-0 group-hover/card:opacity-20 -opacity -700 pointer-events-none rounded-[2rem]"></div>
      </div>
    </div>
  );
};

export default ProductComponent;
