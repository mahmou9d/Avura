import { Button } from "../components/ui/button";
import { Rating, RatingButton } from "../components/ui/shadcn-io/rating";
import { FaPinterest } from "react-icons/fa";
import { RiTwitterXFill } from "react-icons/ri";
import { IoIosArrowForward, IoMdHeartEmpty } from "react-icons/io";
import { RiShoppingCartLine } from "react-icons/ri";
import { TiHome } from "react-icons/ti";
import InnerImageZoom from "react-inner-image-zoom";
import { MdOutlineCheckCircle } from "react-icons/md";
import { LiaFacebookF } from "react-icons/lia";
import { FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaRegCopy } from "react-icons/fa";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../components/ui/tooltip";
import { useEffect, useState } from "react";
import { Textarea } from "../components/ui/textarea";
import { Checkbox } from "../components/ui/checkbox";
import { Label } from "../components/ui/label";
import {
  useAddReviewMutation,
  useGetRecentReviewsQuery,
} from "../store/reviewSlice";
import { useParams } from "react-router-dom";
import { RootState } from "../store";
import {
  useAddToWishlistMutation,
  useGetWishlistQuery,
  useRemoveFromWishlistMutation,
} from "../store/wishlistSlice";
import { GoHeart, GoHeartFill } from "react-icons/go";
import { useAddToCartMutation, useGetCartQuery } from "../store/cartSlice";
import { useToast } from "../hooks/use-toast";
import { useGetProductsQuery } from "../store/UpdataProductSlice";
import { GiPerfumeBottle, GiSparkles } from "react-icons/gi";
import { BsHeartFill, BsHeart } from "react-icons/bs";
import {
  FaShoppingBag,
  FaStar,
  FaBoxOpen,
  FaTruck,
  FaShieldAlt,
  FaCreditCard,
  FaUser,
  FaEnvelope,
} from "react-icons/fa";
import { BiSolidOffer } from "react-icons/bi";

const listfirst = [
  "العلامة التجارية",
  "كود المنتج",
  "الحالة",
  "الوسوم",
  "الفئات",
];
const listsecond = [
  "XTRA",
  "SKU_40",
  "متوفر في المخزون",
  "عطور، فاخرة",
  "عطور شرقية، عطور فرنسية",
];

const description = [
  {
    title: "عطر استثنائي يعكس شخصيتك",
    desc: "مرحباً بك في عالم العطور افورا مع هذا العطر الاستثنائي. تم تصميمه بعناية فائقة باستخدام أجود أنواع الزيوت العطرية الطبيعية، ليمنحك تجربة حسية لا تُنسى. يتميز هذا العطر بتركيبة فريدة تجمع بين النفحات الشرقية الدافئة والنفحات الفرنسية المنعشة، مما يجعله مثالياً لجميع الأوقات والمناسبات.",
  },
  {
    title: "ثبات طويل الأمد وأناقة لا تضاهى",
    desc: "استمتع بعطر يدوم معك طوال اليوم بفضل تركيبته المركزة العالية الجودة. تم اختيار كل مكون بدقة متناهية لضمان تجربة عطرية متوازنة ومتناسقة. من النفحات العلوية المنعشة إلى النفحات القاعدية الدافئة، كل طبقة من هذا العطر تحكي قصة فريدة من افورا والرقي.",
  },
  {
    title: "هدية مثالية لأحبائك",
    desc: "هذا العطر ليس مجرد منتج، بل هو تجربة فاخرة تستحق أن تُهدى. يأتي في عبوة أنيقة ومميزة تعكس قيمة ما بداخلها. سواء كنت تبحث عن هدية لشخص عزيز أو ترغب في تدليل نفسك، فإن هذا العطر هو الخيار الأمثل الذي سيترك انطباعاً لا يُنسى.",
  },
];

const SingleProduct = () => {
  const { toast } = useToast();
  const [edit, setEdit] = useState(1);
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("الوصف");
  const tabs = [
    "الوصف",
    "معلومات إضافية",
    "التقييمات",
    "دليل الأحجام",
    "الأسئلة الشائعة",
    "الشحن والإرجاع",
  ];

  const { data: products = [] } = useGetProductsQuery();
  const [addToCart] = useAddToCartMutation();
  const { data: getwishlist = [] } = useGetWishlistQuery();
  const [addToWishlist] = useAddToWishlistMutation();
  const [removeFromWishlist] = useRemoveFromWishlistMutation();
  const { data: items = [], isLoading } = useGetRecentReviewsQuery();
  const [addReview, { isLoading: isAdding, isSuccess }] =
    useAddReviewMutation();

  const [rating, setRating] = useState(5);
  const [review, setReview] = useState("");

  const filterProduct = products.filter((item) => item?.id?.toString() === id);
  const firstItem = filterProduct[0];

  const filterReview = items.filter(
    (item) => item?.product?.toString() === firstItem?.name,
  );
  const firstReview = filterReview;

  const handleAddReviews = () => {
    const username = localStorage.getItem("username") || "Guest";
    if (!username) {
      toast({
        title: "يجب تسجيل الدخول",
        description: "الرجاء تسجيل الدخول أولاً لإضافة تقييم",
      });
      return;
    }
    const hasReviewed = items.some(
      (item) =>
        item.product.toString() === firstItem?.name &&
        item.customer === username,
    );

    if (hasReviewed) {
      toast({
        title: "❌ تم إرسال التقييم مسبقاً",
        description: "لقد قمت بإرسال تقييم لهذا المنتج من قبل",
      });
      return;
    }

    addReview({
      product_id: firstItem.id as number,
      comment: review,
      rating: rating,
    })
      .unwrap()
      .then(() => {
        toast({
          title: "✅ تم إرسال التقييم",
          description: "شكراً لك على تقييمك",
        });
      })
      .catch((err) => {
        let message = "حدث خطأ غير متوقع";
        if (typeof err === "string") message = err;
        else if (err?.error) message = err.error;

        toast({
          title: "خطأ ❌",
          description: message,
        });
      });
  };

  const inWishlist = id
    ? getwishlist.some((w) => w.product_id === Number(id))
    : false;

  const toggleWishlist = () => {
    if (!id) return;

    if (inWishlist) {
      toast({
        title: "تم الحذف من المفضلة ❤️",
        description: `تم حذف ${firstItem?.name} من المفضلة`,
      });
      removeFromWishlist(Number(id))
        .unwrap()
        .then(() => {});
    } else {
      addToWishlist(Number(id))
        .unwrap()
        .then(() => {
          toast({
            title: "تمت الإضافة للمفضلة 💚",
            description: `تم إضافة ${firstItem?.name} للمفضلة`,
          });
        });
    }
  };

  const handleAddToCart = async () => {
    if (!id) return;
    await addToCart({ product_id: Number(id), quantity: 1 });
  };

  const { data: items3 } = useGetCartQuery();

  const updateQuantity = () => {
    addToCart({ product_id: Number(firstItem.id), quantity: edit })
      .unwrap()
      .then(() => {
        setEdit(1);
        toast({
          title: "تمت الإضافة للسلة 🛒",
          description: `تم إضافة ${firstItem?.name} (×${edit}) إلى السلة`,
        });
      })
      .catch((error) => {
        if (localStorage.getItem("access")) {
          toast({
            title: "خطأ ❌",
            description: "فشل في إضافة المنتج للسلة",
          });
        } else {
          toast({
            title: "خطأ ❌",
            description: "الرجاء تسجيل الدخول أولاً",
          });
        }
      });
  };

  return (
    <div
      dir="rtl"
      className="bg-gradient-to-b from-[#1a0f0a] via-[#2c1810] to-[#1a0f0a] min-h-screen"
    >
      {/* ==================== Breadcrumb Header ==================== */}
      <div className="relative bg-gradient-to-r from-[#2c1810] via-[#1a0f0a] to-[#2c1810] pt-32 pb-16 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10">
            <GiPerfumeBottle className="text-[#d4af37] text-9xl rotate-12" />
          </div>
          <div className="absolute bottom-10 left-10">
            <GiPerfumeBottle className="text-[#d4af37] text-7xl -rotate-12" />
          </div>
        </div>

        <div className="container px-5 mx-auto relative z-10">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl text-[#d4af37] font-bold mb-4 font-arabic">
              {firstItem?.name}
            </h1>
          </div>

          {/* Breadcrumb */}
          <div className="flex items-center justify-center gap-3 text-white/80 text-sm flex-wrap">
            <TiHome className="text-[#d4af37]" />
            <IoIosArrowForward className="text-[#8b6914]" />
            <span className="hover:text-[#d4af37]  cursor-pointer">
              المنتجات
            </span>
            <IoIosArrowForward className="text-[#8b6914]" />
            <span className="hover:text-[#d4af37]  cursor-pointer">
              {firstItem?.categories}
            </span>
            <IoIosArrowForward className="text-[#8b6914]" />
            <span className="text-[#d4af37]">{firstItem?.name}</span>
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

      {/* ==================== Product Details Section ==================== */}
      <div className="container mx-auto px-5 py-12 relative">
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
          <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#d4af37]/10 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-[#8b6914]/15 rounded-full blur-[100px]"></div>
        </div>

        <div className="flex flex-col xl:flex-row gap-12 relative">
          {/* Product Image - Right */}
          <div className="xl:w-1/2">
            <div className="bg-gradient-to-br from-[#1a0f0a]/90 to-[#2c1810]/90 backdrop-blur-xl rounded-3xl shadow-2xl border-2 border-[#d4af37]/30 p-8 sticky top-8 hover:border-[#d4af37]/60 transition-all duration-500">
              <div className="relative">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-5">
                  <GiPerfumeBottle className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[#d4af37] text-9xl animate-pulse" />
                </div>

                {/* Product Image */}
                <div className="relative z-10 group">
                  <img
                    src={firstItem?.img_url}
                    alt={firstItem?.name}
                    className="w-full h-[500px] object-contain group-hover:scale-105 transition-transform duration-500 drop-shadow-2xl"
                    loading="lazy"
                  />
                </div>

                {/* Decorative Corners */}
                <div className="absolute top-4 right-4 animate-float">
                  <GiSparkles className="text-[#d4af37] text-4xl drop-shadow-lg" />
                </div>
                <div className="absolute bottom-4 left-4 animate-float-delayed">
                  <GiSparkles className="text-[#d4af37] text-4xl drop-shadow-lg" />
                </div>
              </div>
            </div>
          </div>

          {/* Product Info - Left */}
          <div className="xl:w-1/2 space-y-6">
            {/* Product Name & Rating */}
            <div className="bg-gradient-to-br from-[#1a0f0a]/90 to-[#2c1810]/90 backdrop-blur-xl rounded-3xl shadow-2xl border-2 border-[#d4af37]/30 p-8 hover:border-[#d4af37]/60 transition-all duration-500">
              <h1
                className="text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] via-[#f4d03f] to-[#d4af37] mb-6"
                style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
              >
                {firstItem?.name}
              </h1>
              <div className="flex items-center gap-4 mb-8">
                <Rating value={firstItem?.average_rating} readOnly>
                  {Array.from({ length: 5 }).map((_, index) => (
                    <RatingButton
                      className="text-[#d4af37] text-2xl"
                      key={index}
                    />
                  ))}
                </Rating>
                <span className="text-[#d4af37] font-bold text-lg">
                  ({firstItem?.average_rating})
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-6 p-8 rounded-2xl bg-gradient-to-r from-[#d4af37]/20 to-transparent border-2 border-[#d4af37]/40 mb-8 backdrop-blur-sm">
                <GiPerfumeBottle className="text-[#d4af37] text-6xl drop-shadow-lg" />
                <div>
                  <p
                    className="text-sm text-[#d4af37]/80 mb-2 font-semibold"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  >
                    السعر
                  </p>
                  <p
                    className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] to-[#f4d03f]"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  >
                    {firstItem?.final_price} ر.س
                  </p>
                </div>
              </div>

              {/* Quantity Controls */}
              <div className="mb-8">
                <p
                  className="text-white font-bold mb-4 flex items-center gap-3 text-lg"
                  style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                >
                  <BiSolidOffer className="text-[#d4af37] text-2xl" />
                  الكمية
                </p>
                <div className="flex items-center gap-4">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setEdit(edit > 1 ? edit - 1 : 1)}
                    className="w-16 h-16 rounded-full border-2 border-[#d4af37]/40 bg-[#0a0503]/50 hover:bg-gradient-to-r hover:from-[#d4af37] hover:to-[#b8941f] hover:text-[#1a0f0a] hover:border-[#d4af37] text-[#d4af37] font-black text-3xl transition-all hover:scale-110"
                  >
                    −
                  </Button>
                  <div className="w-28 h-16 rounded-2xl border-2 border-[#d4af37]/40 flex items-center justify-center bg-gradient-to-r from-[#d4af37]/10 to-transparent backdrop-blur-sm">
                    <span
                      className="text-3xl font-black text-[#d4af37]"
                      style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                    >
                      {edit ?? 1}
                    </span>
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setEdit(edit + 1)}
                    className="w-16 h-16 rounded-full border-2 border-[#d4af37]/40 bg-[#0a0503]/50 hover:bg-gradient-to-r hover:from-[#d4af37] hover:to-[#b8941f] hover:text-[#1a0f0a] hover:border-[#d4af37] text-[#d4af37] font-black text-3xl transition-all hover:scale-110"
                  >
                    +
                  </Button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mb-8">
                <button
                  onClick={updateQuantity}
                  className="flex-1 px-8 py-6 bg-gradient-to-r from-[#d4af37] via-[#c9a647] to-[#b8941f] hover:from-[#f4d03f] hover:to-[#d4af37] text-[#1a0f0a] font-black rounded-full shadow-2xl hover:shadow-[#d4af37]/50 transition-all duration-300 flex items-center justify-center gap-3 text-lg hover:scale-105"
                  style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                >
                  <RiShoppingCartLine className="text-2xl" />
                  أضف إلى السلة
                </button>

                <button
                  onClick={toggleWishlist}
                  className={`w-20 h-20 rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110 ${
                    inWishlist
                      ? "bg-gradient-to-r from-red-600 to-pink-600 text-white border-2 border-red-500"
                      : "bg-[#0a0503]/50 border-2 border-[#d4af37]/40 text-[#d4af37] hover:bg-gradient-to-r hover:from-[#d4af37] hover:to-[#b8941f] hover:text-[#1a0f0a]"
                  }`}
                >
                  {inWishlist ? (
                    <BsHeartFill className="text-3xl" />
                  ) : (
                    <BsHeart className="text-3xl" />
                  )}
                </button>
              </div>

              {/* Stock Info */}
              <div className="p-6 rounded-2xl bg-gradient-to-r from-green-900/30 to-transparent border-2 border-green-500/40 backdrop-blur-sm">
                <div className="flex items-center gap-4 text-green-400">
                  <FaBoxOpen className="text-3xl" />
                  <div>
                    <p
                      className="font-bold text-lg mb-1"
                      style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                    >
                      متوفر في المخزون
                    </p>
                    <p
                      className="text-sm text-green-300"
                      style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                    >
                      أكثر من 110 شخص أضافوا هذا المنتج للسلة
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Details Table */}
            <div className="bg-gradient-to-br from-[#1a0f0a]/90 to-[#2c1810]/90 backdrop-blur-xl rounded-3xl shadow-2xl border-2 border-[#d4af37]/30 p-8 hover:border-[#d4af37]/60 transition-all duration-500">
              <h3
                className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] to-[#f4d03f] mb-6 flex items-center gap-3"
                style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
              >
                <GiPerfumeBottle className="text-[#d4af37] text-4xl drop-shadow-lg" />
                تفاصيل المنتج
              </h3>
              <div className="space-y-3">
                {listfirst.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-5 rounded-xl hover:bg-gradient-to-r hover:from-[#d4af37]/10 hover:to-transparent transition-all border-b border-[#d4af37]/10 last:border-0"
                  >
                    <p
                      className="font-bold text-white text-lg"
                      style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                    >
                      {item}
                    </p>
                    <p
                      className="text-[#d4af37]/80"
                      style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                    >
                      {listsecond[i]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Features */}
            <div className="bg-gradient-to-br from-[#1a0f0a]/90 to-[#2c1810]/90 backdrop-blur-xl rounded-3xl shadow-2xl border-2 border-[#d4af37]/30 p-8 hover:border-[#d4af37]/60 transition-all duration-500">
              <h3
                className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] to-[#f4d03f] mb-6 flex items-center gap-3"
                style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
              >
                <FaShieldAlt className="text-[#d4af37] text-4xl drop-shadow-lg" />
                المزايا
              </h3>
              <div className="space-y-5">
                {[
                  { icon: FaTruck, text: "شحن مجاني للطلبات فوق 500 ريال" },
                  {
                    icon: MdOutlineCheckCircle,
                    text: "إرجاع واسترداد سهل خلال 14 يوم",
                  },
                  { icon: FaShieldAlt, text: "ضمان الجودة والأصالة" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#d4af37] to-[#b8941f] flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                      <item.icon className="text-white text-xl" />
                    </div>
                    <p
                      className="text-white text-lg"
                      style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                    >
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Methods */}
            <div className="bg-gradient-to-br from-[#1a0f0a]/90 to-[#2c1810]/90 backdrop-blur-xl rounded-3xl shadow-2xl border-2 border-[#d4af37]/30 p-8 hover:border-[#d4af37]/60 transition-all duration-500">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <FaCreditCard className="text-[#d4af37] text-4xl drop-shadow-lg" />
                  <p
                    className="font-bold text-white text-xl"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  >
                    طرق الدفع الآمنة:
                  </p>
                </div>
                <img
                  src="https://xtratheme.com/wp-content/uploads/2025/07/cards.png"
                  alt="payment"
                  className="h-12 object-contain"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Share */}
            <div className="bg-gradient-to-r from-[#d4af37]/10 to-transparent backdrop-blur-sm rounded-3xl border-2 border-[#d4af37]/30 p-8">
              <div className="flex items-center gap-6 flex-wrap justify-center">
                <p
                  className="font-bold text-white text-xl"
                  style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                >
                  شارك المنتج:
                </p>
                <div className="flex gap-3 flex-wrap">
                  {[
                    { icon: LiaFacebookF, color: "#3b5998", name: "فيسبوك" },
                    { icon: RiTwitterXFill, color: "#000", name: "X" },
                    { icon: FaPinterest, color: "#cb2027", name: "Pinterest" },
                    { icon: FaWhatsapp, color: "#25D366", name: "واتساب" },
                    { icon: MdEmail, color: "#888", name: "البريد" },
                    { icon: FaRegCopy, color: "#888", name: "نسخ" },
                  ].map((social, i) => (
                    <TooltipProvider key={i}>
                      <Tooltip>
                        <TooltipTrigger>
                          <div
                            className="w-14 h-14 rounded-full border-2 border-[#d4af37]/30 bg-[#0a0503]/50 text-[#d4af37] hover:text-white flex items-center justify-center transition-all hover:scale-110 cursor-pointer hover:shadow-xl"
                            style={
                              {
                                "--hover-bg": social.color,
                              } as React.CSSProperties
                            }
                            onMouseEnter={(e) =>
                              (e.currentTarget.style.backgroundColor =
                                social.color)
                            }
                            onMouseLeave={(e) =>
                              (e.currentTarget.style.backgroundColor =
                                "rgba(10, 5, 3, 0.5)")
                            }
                          >
                            <social.icon className="text-xl" />
                          </div>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>شارك على {social.name}</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ==================== Tabs Section ==================== */}
        <div className="mt-20 relative">
          {/* Tabs Navigation */}
          <div className="flex justify-center gap-4 flex-wrap mb-10">
            {tabs.map((tab, i) => (
              <Button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-10 py-7 font-black rounded-full text-lg transition-all duration-300 ${
                  activeTab === tab
                    ? "bg-gradient-to-r from-[#d4af37] via-[#c9a647] to-[#b8941f] text-[#1a0f0a] shadow-2xl scale-110 border-2 border-[#d4af37]"
                    : "bg-[#1a0f0a]/70 backdrop-blur-sm border-2 border-[#d4af37]/30 text-[#d4af37] hover:bg-[#d4af37]/10 hover:scale-105 hover:border-[#d4af37]/60"
                }`}
                style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
              >
                {tab}
              </Button>
            ))}
          </div>

          {/* Tabs Content */}
          <div className="bg-gradient-to-br from-[#1a0f0a]/90 to-[#2c1810]/90 backdrop-blur-xl rounded-3xl shadow-2xl border-2 border-[#d4af37]/30 p-8 md:p-12">
            {/* Description Tab */}
            {activeTab === "الوصف" && (
              <div className="space-y-10">
                {description.map((item, i) => (
                  <div
                    key={i}
                    className="pb-10 border-b-2 border-[#d4af37]/20 last:border-0"
                  >
                    <div className="flex items-center gap-4 mb-6">
                      <GiPerfumeBottle className="text-[#d4af37] text-4xl drop-shadow-lg" />
                      <h2
                        className="text-3xl lg:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] to-[#f4d03f]"
                        style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                      >
                        {item.title}
                      </h2>
                    </div>
                    <p
                      className="text-gray-300 leading-9 text-lg"
                      style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                    >
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Additional Information Tab */}
            {activeTab === "معلومات إضافية" && (
              <div>
                <h2
                  className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] to-[#f4d03f] mb-10 pb-8 border-b-2 border-[#d4af37]/30 flex items-center gap-4"
                  style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                >
                  <GiPerfumeBottle className="text-[#d4af37] text-5xl drop-shadow-lg" />
                  معلومات إضافية
                </h2>
                <div className="space-y-0 rounded-2xl overflow-hidden border-2 border-[#d4af37]/30">
                  {[
                    { label: "الوزن", value: "10 كجم" },
                    { label: "الأبعاد", value: "61 × 52 × 45 سم" },
                    { label: "سنة الإنتاج", value: "2024" },
                    { label: "دليل المستخدم", value: "مرفق في العبوة" },
                    { label: "قابل للإرجاع", value: "حتى 14 يوم" },
                  ].map((item, i) => (
                    <div
                      key={i}
                      className={`flex ${i % 2 === 0 ? "bg-[#d4af37]/5" : "bg-[#0a0503]/30"}`}
                    >
                      <div
                        className="w-1/3 font-bold py-6 px-8 text-white border-r border-[#d4af37]/20"
                        style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                      >
                        {item.label}
                      </div>
                      <div
                        className="w-2/3 py-6 px-8 text-[#d4af37]/80"
                        style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                      >
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Reviews Tab */}
            {activeTab === "التقييمات" && (
              <div>
                <h2
                  className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] to-[#f4d03f] mb-10 pb-8 border-b-2 border-[#d4af37]/30 flex items-center gap-4"
                  style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                >
                  <FaStar className="text-[#d4af37] text-5xl drop-shadow-lg" />
                  {filterReview?.length === 0
                    ? "لا توجد تقييمات"
                    : `${filterReview?.length} تقييم لـ ${firstReview[0]?.product}`}
                </h2>

                {/* Existing Reviews */}
                {filterReview?.length !== 0 && (
                  <div className="space-y-5 mb-10">
                    {firstReview.map((item) => (
                      <div
                        key={item.id}
                        className="bg-gradient-to-r from-[#d4af37]/10 to-transparent border-2 border-[#d4af37]/30 rounded-2xl p-8 hover:border-[#d4af37]/60 transition-all"
                      >
                        <div className="flex justify-between items-start mb-6">
                          <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#d4af37] to-[#b8941f] flex items-center justify-center text-white font-black text-2xl shadow-lg">
                              {item?.customer?.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p
                                className="font-bold text-white text-lg mb-2"
                                style={{
                                  fontFamily: '"Cairo", "Tajawal", sans-serif',
                                }}
                              >
                                {item?.customer}
                              </p>
                              <Rating defaultValue={item?.rating} readOnly>
                                {Array.from({ length: 5 }).map((_, index) => (
                                  <RatingButton
                                    className="text-[#d4af37]"
                                    key={index}
                                  />
                                ))}
                              </Rating>
                            </div>
                          </div>
                        </div>
                        <p
                          className="text-gray-300 leading-relaxed text-lg"
                          style={{
                            fontFamily: '"Cairo", "Tajawal", sans-serif',
                          }}
                        >
                          {item?.comment}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Add Review Form */}
                <div className="bg-gradient-to-r from-[#0a0503]/50 to-[#d4af37]/5 rounded-2xl p-10 border-2 border-[#d4af37]/30 backdrop-blur-sm">
                  <h3
                    className="text-3xl font-black text-white mb-6 flex items-center gap-3"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  >
                    <FaUser className="text-[#d4af37] text-4xl drop-shadow-lg" />
                    أضف تقييمك
                  </h3>
                  <p
                    className="text-[#d4af37]/70 mb-8 text-lg"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  >
                    لن يتم نشر بريدك الإلكتروني. الحقول المطلوبة مميزة بـ *
                  </p>

                  <div className="space-y-8">
                    <div>
                      <p
                        className="font-bold text-white mb-4 text-lg"
                        style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                      >
                        تقييمك *
                      </p>
                      <Rating
                        value={rating}
                        onChange={(_event, value: number) => setRating(value)}
                      >
                        {Array.from({ length: 5 }).map((_, index) => (
                          <RatingButton
                            className="text-[#d4af37]"
                            key={index}
                            size={40}
                            index={index}
                          />
                        ))}
                      </Rating>
                    </div>

                    <div>
                      <p
                        className="font-bold text-white mb-4 text-lg"
                        style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                      >
                        تعليقك *
                      </p>
                      <Textarea
                        placeholder="اكتب تقييمك هنا..."
                        className="min-h-40 rounded-2xl border-2 border-[#d4af37]/30 focus:border-[#d4af37] bg-[#0a0503]/50 text-white placeholder:text-gray-500 text-lg"
                        style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                        value={review}
                        onChange={(e) => setReview(e.target.value)}
                      />
                    </div>

                    <div className="flex items-center gap-3">
                      <Checkbox id="terms" />
                      <Label
                        htmlFor="terms"
                        className="text-white text-lg"
                        style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                      >
                        أوافق على الشروط والأحكام
                      </Label>
                    </div>

                    <button
                      onClick={handleAddReviews}
                      className="px-14 py-6 bg-gradient-to-r from-[#d4af37] via-[#c9a647] to-[#b8941f] hover:from-[#f4d03f] hover:to-[#d4af37] text-[#1a0f0a] font-black rounded-full shadow-2xl hover:shadow-[#d4af37]/50 transition-all text-lg hover:scale-105"
                      style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                    >
                      إرسال التقييم
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Size Guide Tab */}
            {activeTab === "دليل الأحجام" && (
              <div className="overflow-x-auto">
                <h2
                  className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] to-[#f4d03f] mb-10 flex items-center gap-4"
                  style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                >
                  <GiPerfumeBottle className="text-[#d4af37] text-5xl drop-shadow-lg" />
                  دليل الأحجام
                </h2>
                <table className="min-w-full border-2 border-[#d4af37]/30 rounded-2xl overflow-hidden">
                  <thead>
                    <tr className="bg-gradient-to-r from-[#d4af37] via-[#c9a647] to-[#b8941f] text-[#1a0f0a]">
                      {["المقاس", "أمريكا", "أوروبا", "أخرى"].map(
                        (header, i) => (
                          <th
                            key={i}
                            className="px-8 py-5 border-l-2 border-[#1a0f0a]/10 last:border-0 font-black text-lg"
                            style={{
                              fontFamily: '"Cairo", "Tajawal", sans-serif',
                            }}
                          >
                            {header}
                          </th>
                        ),
                      )}
                    </tr>
                  </thead>
                  <tbody className="text-center">
                    {[
                      ["XS", "28-30", "27-29", "34-36"],
                      ["S", "30-32", "29-31", "36-38"],
                      ["M", "32-33", "31-33", "38-40"],
                      ["L", "33-34", "33-36", "40-44"],
                      ["XL", "34-38", "36-40", "44-48"],
                      ["XXL", "38-48", "40-44", "48-50"],
                    ].map((row, i) => (
                      <tr
                        key={i}
                        className={
                          i % 2 === 0 ? "bg-[#d4af37]/5" : "bg-[#0a0503]/30"
                        }
                      >
                        {row.map((cell, j) => (
                          <td
                            key={j}
                            className="px-8 py-5 border-l-2 border-[#d4af37]/10 last:border-0 text-white font-semibold"
                            style={{
                              fontFamily: '"Cairo", "Tajawal", sans-serif',
                            }}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* FAQ Tab */}
            {activeTab === "الأسئلة الشائعة" && (
              <div>
                <h2
                  className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] to-[#f4d03f] mb-10 flex items-center gap-4"
                  style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                >
                  <GiPerfumeBottle className="text-[#d4af37] text-5xl drop-shadow-lg" />
                  الأسئلة الشائعة
                </h2>
                <div className="flex flex-col xl:flex-row gap-10 items-start">
                  <div className="xl:w-1/3">
                    <img
                      src="https://xtratheme.com/wp-content/uploads/2024/04/faq.jpg"
                      alt="FAQ"
                      className="rounded-2xl shadow-2xl w-full border-2 border-[#d4af37]/30"
                      loading="lazy"
                    />
                  </div>

                  <div className="xl:w-2/3 space-y-6">
                    {[
                      {
                        q: "ما هي طرق الدفع المتاحة؟",
                        a: "نقبل جميع طرق الدفع بما في ذلك بطاقات الائتمان/الخصم، PayPal، والتحويل البنكي.",
                      },
                      {
                        q: "هل تقدمون الشحن الدولي؟",
                        a: "نعم، نوفر الشحن الدولي للعديد من الدول. يرجى التحقق من صفحة معلومات الشحن للتفاصيل.",
                      },
                      {
                        q: "كيف يمكنني تتبع طلبي؟",
                        a: "بمجرد شحن طلبك، ستتلقى رقم تتبع عبر البريد الإلكتروني. يمكنك استخدام هذا الرقم لتتبع حالة التسليم.",
                      },
                      {
                        q: "ما هي سياسة الإرجاع الخاصة بكم؟",
                        a: "نوفر سياسة إرجاع سهلة. يمكنك إرجاع المنتج خلال 30 يوماً لاسترداد كامل المبلغ أو الاستبدال.",
                      },
                      {
                        q: "هل المنتجات مشمولة بضمان؟",
                        a: "نعم، معظم منتجاتنا تأتي بضمان من الشركة المصنعة ضد عيوب المواد والصنع.",
                      },
                    ].map((item, i) => (
                      <div
                        key={i}
                        className="bg-gradient-to-r from-[#d4af37]/10 to-transparent border-2 border-[#d4af37]/30 rounded-2xl p-8 hover:border-[#d4af37]/60 transition-all"
                      >
                        <p
                          className="font-bold text-white text-xl mb-4 flex items-start gap-3"
                          style={{
                            fontFamily: '"Cairo", "Tajawal", sans-serif',
                          }}
                        >
                          <span className="text-[#d4af37] text-3xl">•</span>
                          {item.q}
                        </p>
                        <p
                          className="text-gray-300 pr-10 leading-relaxed text-lg"
                          style={{
                            fontFamily: '"Cairo", "Tajawal", sans-serif',
                          }}
                        >
                          {item.a}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Shipping & Returns Tab */}
            {activeTab === "الشحن والإرجاع" && (
              <div>
                <h2
                  className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] to-[#f4d03f] mb-10 flex items-center gap-4"
                  style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                >
                  <FaTruck className="text-[#d4af37] text-5xl drop-shadow-lg" />
                  الشحن والإرجاع
                </h2>

                {/* Shipping Section */}
                <div className="mb-12">
                  <h3
                    className="text-3xl font-bold text-white mb-8"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  >
                    الشحن والتوصيل
                  </h3>
                  <p
                    className="text-gray-300 leading-relaxed mb-8 text-lg"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  >
                    جميع أوقات الشحن المقدرة هي بالإضافة إلى أوقات المعالجة.
                    نقدم خدمة التوصيل في اليوم التالي للطلبات المقدمة قبل الساعة
                    6:30 مساءً من الإثنين إلى الجمعة. الطلبات المقدمة بعد ذلك
                    سيتم توصيلها خلال يومي عمل. هذا يستثني السبت والأحد والعطلات
                    الرسمية.
                  </p>

                  <div className="flex flex-col xl:flex-row gap-8 items-center mb-10">
                    <ul className="flex-1 space-y-4">
                      {[
                        "توصيل مجاني للطلبات فوق 500 ريال",
                        "أوروبا 1-3 أيام - مجاني",
                        "الولايات المتحدة 4-6 أيام - مجاني",
                        "آسيا 3-6 أيام - مجاني",
                        "أفريقيا 5-7 أيام - مجاني",
                        "أستراليا 3-5 أيام - مجاني",
                      ].map((item, i) => (
                        <li key={i} className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#d4af37] to-[#b8941f] flex items-center justify-center flex-shrink-0 shadow-lg">
                            <MdOutlineCheckCircle className="text-white text-xl" />
                          </div>
                          <span
                            className="text-white text-lg"
                            style={{
                              fontFamily: '"Cairo", "Tajawal", sans-serif',
                            }}
                          >
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <img
                      src="https://xtratheme.com/wp-content/uploads/2024/04/shipping.png"
                      alt="Shipping"
                      className="rounded-2xl shadow-2xl w-full xl:w-1/3 border-2 border-[#d4af37]/30"
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Returns Section */}
                <div className="bg-gradient-to-r from-[#0a0503]/50 to-[#d4af37]/5 rounded-2xl p-10 border-2 border-[#d4af37]/30 backdrop-blur-sm">
                  <h3
                    className="text-3xl font-bold text-white mb-8"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  >
                    الإرجاع والاسترداد
                  </h3>
                  <p
                    className="text-gray-300 leading-relaxed text-lg"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  >
                    لدينا سياسة إرجاع لمدة 14 يوماً، مما يعني أن لديك 14 يوماً
                    بعد استلام المنتج لطلب الإرجاع. لكي يكون المنتج مؤهلاً
                    للإرجاع، يجب أن يكون في نفس الحالة التي استلمته بها، غير
                    مستخدم، وفي عبوته الأصلية. ستحتاج أيضاً إلى تأكيد الطلب أو
                    رقم الطلب أو إثبات الشراء. سنقوم بإعلامك بمجرد استلامنا وفحص
                    إرجاعك، وسنخبرك ما إذا تمت الموافقة على الاسترداد أم لا. إذا
                    تمت الموافقة، سيتم استرداد المبلغ تلقائياً إلى طريقة الدفع
                    الأصلية الخاصة بك.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;
