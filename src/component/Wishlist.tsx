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
      className="bg-gradient-to-b from-[#f5f0e8] to-white min-h-screen"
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
              fill="#f5f0e8"
            ></path>
          </svg>
        </div>
      </div>

      {/* ==================== Main Content ==================== */}
      <div className="container mx-auto px-5 py-12">
        {/* If wishlist has items */}
        {Array.isArray(items) && items?.length !== 0 ? (
          <>
            {/* Items Count */}
            <div className="mb-8 text-center">
              <div className="inline-flex items-center gap-3 px-8 py-4 bg-white/80  rounded-full shadow-lg border-2 border-[#d4af37]/20">
                <GiSparkles className="text-[#d4af37] text-2xl" />
                <p className="text-xl font-bold text-[#2c1810]">
                  لديك {items.length} منتج في المفضلة
                </p>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {items.map((product, i) => (
                <div
                  key={i}
                  className="group relative bg-white/80  rounded-3xl shadow-xl border-2 border-[#d4af37]/20 overflow-hidden hover:shadow-2xl -all -500 hover:-translate-y-2"
                >
                  {/* Remove Button */}
                  <button
                    onClick={() => removeItem(Number(product.product_id))}
                    className="absolute top-4 left-4 z-20 w-12 h-12 rounded-full bg-white border-2 border-red-500/30 hover:bg-red-500 text-red-500 hover:text-white shadow-lg -all -300 flex items-center justify-center group/btn"
                  >
                    <RiDeleteBin6Line className="text-xl group-hover/btn:scale-110 -transform" />
                  </button>

                  {/* Favorite Badge */}
                  <div className="absolute top-4 right-4 z-20">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#d4af37] to-[#b8941f] flex items-center justify-center shadow-lg animate-pulse">
                      <BsHeartFill className="text-white text-xl" />
                    </div>
                  </div>

                  {/* Product Image Container */}
                  <div className="relative h-80 overflow-hidden rounded-t-3xl bg-gradient-to-br from-[#f5f0e8] to-white p-8">
                    {/* Decorative Background */}
                    <div className="absolute inset-0 opacity-10">
                      <GiPerfumeBottle className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[#d4af37] text-9xl rotate-12" />
                    </div>

                    {/* Product Image */}
                    <img
                      className="relative z-10 w-full h-full object-contain group-hover:scale-110 -transform -500"
                      src={product.img_url}
                      alt={product.name}
                      loading="lazy"
                    />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2c1810]/80 to-transparent opacity-0 group-hover:opacity-100 -opacity -300 flex items-end justify-center pb-6">
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="px-8 py-4 bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-[#1a0f0a] font-bold rounded-full shadow-2xl flex items-center gap-3 hover:scale-105 -transform text-lg"
                      >
                        <RiShoppingCartLine className="text-2xl" />
                        أضف للسلة
                      </button>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="p-6 space-y-4">
                    {/* Product Name */}
                    <h3 className="text-xl font-bold text-[#2c1810] group-hover:text-[#d4af37] -colors line-clamp-2 min-h-[3.5rem]">
                      {product.name}
                    </h3>

                    {/* Rating */}
                    <div className="flex items-center gap-2">
                      <Rating value={product.average_rating} readOnly>
                        {Array.from({ length: 5 }).map((_, index) => (
                          <RatingButton
                            className="text-[#d4af37] text-lg"
                            key={index}
                          />
                        ))}
                      </Rating>
                      <span className="text-sm text-[#8b6914] font-medium">
                        ({product.average_rating})
                      </span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center justify-between pt-4 border-t-2 border-[#d4af37]/20">
                      <div className="flex items-center gap-2">
                        <GiPerfumeBottle className="text-[#d4af37] text-2xl" />
                        <div>
                          <p className="text-xs text-[#8b6914]">السعر</p>
                          <p className="text-3xl font-bold bg-gradient-to-r from-[#d4af37] to-[#b8941f] bg-clip-text text-transparent">
                            {product.final_price} ر.س
                          </p>
                        </div>
                      </div>

                      {/* Add to Cart Icon Button */}
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="w-14 h-14 rounded-full bg-gradient-to-br from-[#d4af37] to-[#b8941f] hover:from-[#b8941f] hover:to-[#d4af37] text-[#1a0f0a] flex items-center justify-center shadow-lg hover:shadow-xl -all hover:scale-110"
                      >
                        <RiShoppingCartLine className="text-2xl" />
                      </button>
                    </div>
                  </div>

                  {/* Bottom Shine Effect */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent opacity-0 group-hover:opacity-100 -opacity"></div>
                </div>
              ))}
            </div>

            {/* Continue Shopping */}
            <div className="mt-16 text-center">
              <Link to="/shop">
                <Button className="px-12 py-8 text-xl font-bold rounded-full bg-white border-2 border-[#d4af37]/30 text-[#2c1810] hover:bg-gradient-to-r hover:from-[#d4af37] hover:to-[#b8941f] hover:text-[#1a0f0a] hover:border-[#d4af37] -all shadow-lg hover:shadow-xl flex items-center gap-3 mx-auto">
                  <FaShoppingBag className="text-2xl" />
                  متابعة التسوق
                </Button>
              </Link>
            </div>
          </>
        ) : (
          // ==================== Empty Wishlist ====================
          <div className="max-w-3xl mx-auto py-20">
            <div className="bg-white/80  rounded-3xl shadow-xl border-2 border-[#d4af37]/20 p-12 text-center">
              {/* Empty Icon */}
              <div className="relative inline-block mb-8">
                <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37]/20 to-[#b8941f]/20 rounded-full"></div>
                <div className="relative">
                  <BsHeart className="text-[200px] text-[#d4af37]/30 mx-auto" />
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <GiSparkles className="text-[#d4af37]/50 text-6xl animate-pulse" />
                  </div>
                </div>
              </div>

              {/* Text */}
              <h2 className="text-4xl font-bold text-[#2c1810] mb-4">
                قائمة المفضلة فارغة!
              </h2>
              <p className="text-xl text-[#8b6914] mb-8">
                ابدأ بإضافة عطورك المفضلة إلى هنا
              </p>

              {/* Icon Features */}
              <div className="grid grid-cols-3 gap-6 mb-10">
                <div className="p-6 rounded-2xl bg-gradient-to-br from-[#d4af37]/10 to-transparent border border-[#d4af37]/20">
                  <GiPerfumeBottle className="text-5xl text-[#d4af37] mx-auto mb-3" />
                  <p className="text-sm text-[#2c1810] font-medium">
                    عطور فاخرة
                  </p>
                </div>
                <div className="p-6 rounded-2xl bg-gradient-to-br from-[#d4af37]/10 to-transparent border border-[#d4af37]/20">
                  <BsHeartFill className="text-5xl text-[#d4af37] mx-auto mb-3" />
                  <p className="text-sm text-[#2c1810] font-medium">
                    احفظ المفضلة
                  </p>
                </div>
                <div className="p-6 rounded-2xl bg-gradient-to-br from-[#d4af37]/10 to-transparent border border-[#d4af37]/20">
                  <FaStar className="text-5xl text-[#d4af37] mx-auto mb-3" />
                  <p className="text-sm text-[#2c1810] font-medium">
                    أفضل الأسعار
                  </p>
                </div>
              </div>

              {/* Back to Shop Button */}
              <Link to="/shop">
                <Button className="px-12 py-8 text-xl font-bold rounded-full bg-gradient-to-r from-[#d4af37] to-[#b8941f] hover:from-[#b8941f] hover:to-[#d4af37] text-[#1a0f0a] shadow-2xl hover:shadow-3xl -all -300 flex items-center justify-center gap-3 mx-auto">
                  <GiPerfumeBottle className="text-2xl" />
                  تسوق الآن
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
