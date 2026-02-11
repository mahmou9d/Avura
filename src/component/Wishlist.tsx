import { Rating, RatingButton } from "../components/ui/shadcn-io/rating";
import { IoIosArrowForward } from "react-icons/io";
import { RiShoppingCartLine } from "react-icons/ri";
import { TiHome } from "react-icons/ti";
import { IoClose } from "react-icons/io5";
import { RootState } from "../store";
import {
  useGetWishlistQuery,
  useRemoveFromWishlistMutation,
} from "../store/wishlistSlice";
import { useAddToCartMutation } from "../store/cartSlice";
import { Button } from "../components/ui/button";
import { Link } from "react-router-dom";
import { useToast } from "../hooks/use-toast";
import { GiPerfumeBottle, GiSparkles } from "react-icons/gi";
import { BsHeart, BsHeartFill } from "react-icons/bs";
import { FaShoppingBag, FaStar } from "react-icons/fa";
import { MdFavorite } from "react-icons/md";
import { RiDeleteBin6Line } from "react-icons/ri";

const Wishlist = () => {
  const { toast } = useToast();
  const [addToCart] = useAddToCartMutation();
  const { data: items = [], isLoading } = useGetWishlistQuery();
  const [removeFromWishlist] = useRemoveFromWishlistMutation();

  /**
   * Remove an item from wishlist
   */
  const removeItem = (product_id: number) => {
    removeFromWishlist(product_id)
      .unwrap()
      .then(() => {
        toast({
          title: "تم الحذف من المفضلة ❤️",
          description: "تم حذف المنتج من قائمة المفضلة",
        });
      })
      .catch(() => {
        toast({
          title: "فشل الحذف ❌",
          description: "حاول مرة أخرى",
        });
      });
  };

  /**
   * Add an item from wishlist to cart
   */
  const handleAddToCart = (item: any) => {
    console.log(item);
    addToCart({ product_id: item.product_id, quantity: 1 })
      .unwrap()
      .then(() => {
        toast({
          title: "تمت الإضافة للسلة 🛒",
          description: "تم إضافة المنتج إلى سلة المشتريات",
        });
      })
      .catch(() => {
        toast({
          title: "خطأ ❌",
          description: "فشل في إضافة المنتج للسلة",
        });
      });
  };

  return (
    <div
      dir="rtl"
      className=" bg-gradient-to-b from-[#1a0f0a] via-[#2c1810] to-[#1a0f0a] min-h-screen"
    >
      {/* ==================== Breadcrumb Header ==================== */}
      <div className="relative bg-gradient-to-r from-[#2c1810] via-[#1a0f0a] to-[#2c1810] pt-32 pb-16 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10">
            <BsHeartFill className="text-[#d4af37] text-9xl rotate-12" />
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
              <BsHeartFill className="text-[#d4af37] text-5xl" />
              <div className="h-[2px] w-16 bg-gradient-to-l from-transparent to-[#d4af37]"></div>
            </div>
            <h1 className="text-5xl md:text-6xl text-[#d4af37] font-bold mb-4 font-arabic">
              قائمة المفضلة
            </h1>
            <p className="text-[#8b6914] text-lg">
              العطور التي اخترتها بعناية لتبقى في ذاكرتك
            </p>
          </div>

          {/* Breadcrumb */}
          <div className="flex items-center justify-center gap-3 text-white/80 text-sm">
            <TiHome className="text-[#d4af37]" />
            <IoIosArrowForward className="text-[#8b6914]" />
            <span className="hover:text-[#d4af37]  cursor-pointer">
              الرئيسية
            </span>
            <IoIosArrowForward className="text-[#8b6914]" />
            <span className="text-[#d4af37]">المفضلة</span>
          </div>
        </div>

        {/* Decorative Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="w-full h-16"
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

      {/* ==================== Main Content ==================== */}
      <div className="min-h-screen  bg-gradient-to-b from-[#1a0f0a] via-[#2c1810] to-[#1a0f0a]">
        <div className="container mx-auto px-5 py-12">
          {/* If wishlist has items */}
          {Array.isArray(items) && items?.length !== 0 ? (
            <>
              {/* Items Count */}
              <div className="mb-10 text-center">
                <div className="inline-flex items-center gap-3 px-8 py-4 bg-[#1a0f0a]/80 backdrop-blur-sm rounded-full shadow-xl border-2 border-[#d4af37]/30">
                  <GiSparkles className="text-[#d4af37] text-2xl" />
                  <p
                    className="text-xl font-bold text-[#d4af37]"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  >
                    لديك {items.length} منتج في المفضلة
                  </p>
                </div>
              </div>

              {/* Products Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {items.map((product, i) => (
                  <div
                    key={i}
                    className="group relative bg-[#1a0f0a]/70 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-[#d4af37]/20 overflow-hidden hover:border-[#d4af37]/50 hover:-translate-y-1 transition-all duration-300"
                  >
                    {/* Remove Button */}
                    <button
                      onClick={() => removeItem(Number(product.product_id))}
                      className="absolute top-4 left-4 z-10 w-10 h-10 rounded-full bg-[#0a0503]/80 border border-red-500/50 hover:bg-red-600 text-red-500 hover:text-white shadow-lg transition-all flex items-center justify-center"
                    >
                      <RiDeleteBin6Line className="text-lg" />
                    </button>

                    {/* Product Image */}
                    <div className="relative h-72 bg-[#0a0503]/30 p-6">
                      <img
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                        src={product.img_url}
                        alt={product.name}
                        loading="lazy"
                      />

                      {/* Add to Cart on Hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6">
                        <button
                          onClick={() => handleAddToCart(product)}
                          className="px-6 py-3 bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-[#1a0f0a] font-bold rounded-full shadow-xl flex items-center gap-2 hover:scale-105 transition-transform"
                          style={{
                            fontFamily: '"Cairo", "Tajawal", sans-serif',
                          }}
                        >
                          <RiShoppingCartLine className="text-xl" />
                          أضف للسلة
                        </button>
                      </div>
                    </div>

                    {/* Product Details */}
                    <div className="p-6 space-y-4">
                      {/* Product Name */}
                      <h3
                        className="text-lg font-bold text-white line-clamp-2 min-h-[3rem] group-hover:text-[#d4af37] transition-colors"
                        style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                      >
                        {product.name}
                      </h3>

                      {/* Rating */}
                      <div className="flex items-center gap-2">
                        <Rating value={product.average_rating} readOnly>
                          {Array.from({ length: 5 }).map((_, index) => (
                            <RatingButton
                              className="text-[#d4af37]"
                              key={index}
                            />
                          ))}
                        </Rating>
                        <span
                          className="text-sm text-[#d4af37]/70"
                          style={{
                            fontFamily: '"Cairo", "Tajawal", sans-serif',
                          }}
                        >
                          ({product.average_rating})
                        </span>
                      </div>

                      {/* Price & Cart Button */}
                      <div className="flex items-center justify-between pt-4 border-t border-[#d4af37]/20">
                        <div className="flex items-center gap-2">
                          <GiPerfumeBottle className="text-[#d4af37] text-2xl" />
                          <div>
                            <p
                              className="text-xs text-[#d4af37]/60"
                              style={{
                                fontFamily: '"Cairo", "Tajawal", sans-serif',
                              }}
                            >
                              السعر
                            </p>
                            <p
                              className="text-2xl font-bold text-[#d4af37]"
                              style={{
                                fontFamily: '"Cairo", "Tajawal", sans-serif',
                              }}
                            >
                              {product.final_price} ر.س
                            </p>
                          </div>
                        </div>

                        <button
                          onClick={() => handleAddToCart(product)}
                          className="w-12 h-12 rounded-full bg-gradient-to-r from-[#d4af37] to-[#b8941f] hover:from-[#b8941f] hover:to-[#d4af37] text-[#1a0f0a] flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:scale-110"
                        >
                          <RiShoppingCartLine className="text-xl" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Continue Shopping */}
              <div className="mt-12 text-center">
                <Link to="/shop">
                  <Button
                    className="px-10 py-5 text-lg font-bold rounded-full bg-[#1a0f0a]/70 backdrop-blur-sm border-2 border-[#d4af37]/30 text-[#d4af37] hover:bg-gradient-to-r hover:from-[#d4af37] hover:to-[#b8941f] hover:text-[#1a0f0a] transition-all shadow-lg hover:shadow-xl flex items-center gap-3 mx-auto"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  >
                    <FaShoppingBag className="text-xl" />
                    متابعة التسوق
                  </Button>
                </Link>
              </div>
            </>
          ) : (
            // ==================== Empty Wishlist ====================
            <div className="max-w-2xl mx-auto py-16">
              <div className="bg-[#1a0f0a]/70 backdrop-blur-sm rounded-3xl shadow-xl border-2 border-[#d4af37]/20 p-12 text-center">
                {/* Empty Icon */}
                <div className="mb-8">
                  <BsHeart className="text-[120px] text-[#d4af37]/30 mx-auto" />
                </div>

                {/* Text */}
                <h2
                  className="text-4xl font-bold text-[#d4af37] mb-4"
                  style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                >
                  قائمة المفضلة فارغة!
                </h2>
                <p
                  className="text-lg text-[#d4af37]/60 mb-10"
                  style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                >
                  ابدأ بإضافة عطورك المفضلة إلى هنا
                </p>

                {/* Features */}
                <div className="grid grid-cols-3 gap-4 mb-10">
                  {[
                    { icon: GiPerfumeBottle, text: "عطور فاخرة" },
                    { icon: BsHeartFill, text: "احفظ المفضلة" },
                    { icon: FaStar, text: "أفضل الأسعار" },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/20"
                    >
                      <item.icon className="text-4xl text-[#d4af37] mx-auto mb-2" />
                      <p
                        className="text-sm text-white font-medium"
                        style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                      >
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Shop Button */}
                <Link to="/shop">
                  <Button
                    className="px-12 py-5 text-xl font-bold rounded-full bg-gradient-to-r from-[#d4af37] to-[#b8941f] hover:from-[#b8941f] hover:to-[#d4af37] text-[#1a0f0a] shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-3 mx-auto"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  >
                    <GiPerfumeBottle className="text-2xl" />
                    تسوق الآن
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
