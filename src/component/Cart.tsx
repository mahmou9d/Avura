// Icons
import { IoIosArrowForward } from "react-icons/io";
import { LiaCartPlusSolid } from "react-icons/lia";
import { GiPerfumeBottle, GiSparkles } from "react-icons/gi";
import { BsGift } from "react-icons/bs";
import { FaShoppingBag, FaCheckCircle } from "react-icons/fa";
import { RiDeleteBin6Line } from "react-icons/ri";

// UI components
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";

// Redux actions
import {
  useEditCartMutation,
  useGetCartQuery,
  useRemoveFromCartMutation,
} from "../store/cartSlice";
import { RootState } from "../store";

// Components
import Product from "./Product";

// Routing
import { Link, useNavigate } from "react-router-dom";

// Custom hook for toast notifications
import { useToast } from "../hooks/use-toast";

// Styles
import "./Header.css";
import { useGetProductsQuery } from "../store/UpdataProductSlice";
import { TiHome } from "react-icons/ti";

// ==================== Component ====================
const Cart = () => {
  const { toast } = useToast();
  const nav = useNavigate();
  const [editCart] = useEditCartMutation();
  const { data: products = [], refetch } = useGetProductsQuery();
  const { data: items } = useGetCartQuery();
  const [removeFromCart] = useRemoveFromCartMutation();

  // ==================== Update Item Quantity ====================
  const updateQuantity = (
    product_id: number,
    type: "inc" | "dec",
    currentQty: number,
  ) => {
    const newQty =
      type === "inc" ? currentQty + 1 : Math.max(1, currentQty - 1);
    const previousQty = currentQty;

    editCart({ product_id, quantity: newQty })
      .unwrap()
      .then(() => {
        toast({
          title: "تم التحديث ✅",
          description: `تم ${type === "inc" ? "زيادة" : "تقليل"} الكمية بنجاح`,
        });
      })
      .catch(() => {
        toast({
          title: "فشل التحديث ❌",
          description: "تم استرجاع الكمية السابقة",
        });
      });
  };

  // ==================== Remove Item ====================
  const removeItem = (product_id: number) => {
    const previousCart = [...(items?.items ?? [])];

    toast({
      title: "تم الحذف من السلة",
      description: "تم حذف المنتج بنجاح",
    });

    removeFromCart({ product_id })
      .unwrap()
      .then(() => {})
      .catch(() => {
        toast({
          title: "فشل الحذف",
          description: "تم استرجاع المنتج",
        });
      });
  };

  // ==================== Calculate Totals ====================
  const limit = 500; // حد الشحن المجاني
  const subtotal = Array.isArray(items?.items)
    ? items?.items.reduce((sum, item) => sum + Number(item.subtotal), 0)
    : 0;
  const total =
    items?.items?.reduce((sum, item) => sum + item.price * item.quantity, 0) ??
    0;
  const progress = Math.min((subtotal / limit) * 100, 100);

  // ==================== Render ====================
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
            <GiPerfumeBottle className="text-[#d4af37] text-9xl rotate-12" />
          </div>
          <div className="absolute bottom-10 left-10">
            <FaShoppingBag className="text-[#d4af37] text-7xl -rotate-12" />
          </div>
        </div>

        <div className="container px-5 mx-auto relative z-10">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-16 bg-gradient-to-r from-transparent to-[#d4af37]"></div>
              <FaShoppingBag className="text-[#d4af37] text-5xl" />
              <div className="h-[2px] w-16 bg-gradient-to-l from-transparent to-[#d4af37]"></div>
            </div>
            <h1 className="text-5xl md:text-6xl text-[#d4af37] font-bold mb-4 font-arabic">
              سلة المشتريات
            </h1>
            <p className="text-[#8b6914] text-lg">
              اختياراتك افورا في انتظار الطلب
            </p>
          </div>

          {/* Breadcrumb */}
          <div className="flex items-center justify-center gap-3 text-white/80 text-sm">
            <TiHome className="text-[#d4af37]" />
            <IoIosArrowForward className="text-[#8b6914]" />
            <span className="hover:text-[#d4af37] cursor-pointer">
              الرئيسية
            </span>
            <IoIosArrowForward className="text-[#8b6914]" />
            <span className="text-[#d4af37]">سلة المشتريات</span>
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

      {/* ==================== If items exist in cart ==================== */}
      {Array.isArray(items?.items) && items?.items.length !== 0 ? (
        <div className="container mx-auto px-5 py-12">
          {/* ==================== Checkout Steps ==================== */}
          <div className="hidden xl:flex items-center justify-center gap-8 mb-16">
            {/* Step 1 - Active */}
            <Link to="/cart" className="flex items-center gap-4 group">
              <div className="relative">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#d4af37] to-[#b8941f] flex items-center justify-center text-[#1a0f0a] font-bold text-2xl shadow-xl">
                  1
                </div>
                <div className="absolute -top-1 -right-1">
                  <GiSparkles className="text-[#d4af37] text-xl" />
                </div>
              </div>
              <div>
                <p className="text-sm text-[#8b6914]">الخطوة الأولى</p>
                <h3 className="text-xl font-bold text-[#2c1810] group-hover:text-[#d4af37]">
                  سلة المشتريات
                </h3>
              </div>
            </Link>
            {/* Step 2 */}
            <Link
              to="/checkout"
              className="flex items-center gap-4 opacity-50 hover:opacity-100  group"
            >
              <div className="w-16 h-16 rounded-full border-4 border-[#8b6914]/30 flex items-center justify-center text-[#2c1810] font-bold text-2xl">
                2
              </div>
              <div>
                <p className="text-sm text-[#8b6914]">الخطوة الثانية</p>
                <h3 className="text-xl font-bold text-[#2c1810] group-hover:text-[#d4af37] ">
                  إتمام الطلب
                </h3>
              </div>
            </Link>
            {/* Step 3 */}
            <div className="flex items-center gap-4 opacity-50">
              <div className="w-16 h-16 rounded-full border-4 border-[#8b6914]/30 flex items-center justify-center text-[#2c1810] font-bold text-2xl">
                3
              </div>
              <div>
                <p className="text-sm text-[#8b6914]">الخطوة الثالثة</p>
                <h3 className="text-xl font-bold text-[#2c1810]">
                  اكتمال الطلب
                </h3>
              </div>
            </div>
          </div>

          {/* ==================== Cart Items Table ==================== */}
          <div className="bg-white/80 rounded-3xl shadow-xl border-2 border-[#d4af37]/20 overflow-hidden mb-12">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gradient-to-r from-[#2c1810] to-[#1a0f0a] hover:from-[#2c1810] hover:to-[#1a0f0a] border-none">
                    <TableHead className="text-[#d4af37] font-bold text-lg text-center"></TableHead>
                    <TableHead className="text-[#d4af37] font-bold text-lg">
                      الصورة
                    </TableHead>
                    <TableHead className="text-[#d4af37] font-bold text-lg">
                      المنتج
                    </TableHead>
                    <TableHead className="text-[#d4af37] font-bold text-lg text-center">
                      السعر
                    </TableHead>
                    <TableHead className="text-[#d4af37] font-bold text-lg text-center">
                      الكمية
                    </TableHead>
                    <TableHead className="text-[#d4af37] font-bold text-lg text-center">
                      المجموع
                    </TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {items?.items.map((item, index) => (
                    <TableRow
                      key={item.product_id}
                      className="border-b border-[#d4af37]/10"
                    >
                      {/* Remove Button */}
                      <TableCell className="text-center">
                        <Button
                          variant="ghost"
                          onClick={() => removeItem(item.product_id)}
                          className="w-12 h-12 rounded-full group"
                        >
                          <RiDeleteBin6Line className="text-2xl text-[#8b6914]" />
                        </Button>
                      </TableCell>

                      {/* Product Image */}
                      <TableCell>
                        <div
                          className="cursor-pointer group"
                          onClick={() => {
                            nav(`/singleProduct/${item.product_id}`);
                            window.scrollTo(0, 0);
                          }}
                        >
                          <div className="relative w-28 h-28 rounded-2xl overflow-hidden border-2 border-[#d4af37]/30 group-hover:border-[#d4af37]">
                            <img
                              src={item.img_url}
                              alt={item.product_name}
                              className="w-full h-full object-cover "
                              loading="lazy"
                            />
                          </div>
                        </div>
                      </TableCell>

                      {/* Product Name */}
                      <TableCell
                        className="cursor-pointer"
                        onClick={() => {
                          nav(`/singleProduct/${item.product_id}`);
                          window.scrollTo(0, 0);
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <GiPerfumeBottle className="text-[#d4af37] text-2xl" />
                          <div>
                            <p className="font-bold text-lg text-[#2c1810] hover:text-[#d4af37]  mb-1">
                              {item.product_name}
                            </p>
                            <p className="text-sm text-[#8b6914]">
                              كود: {item.product_id}
                            </p>
                          </div>
                        </div>
                      </TableCell>

                      {/* Price */}
                      <TableCell className="text-center">
                        <p className="text-lg font-bold text-[#d4af37]">
                          {item.price} ر.س
                        </p>
                      </TableCell>

                      {/* Quantity Controls */}
                      <TableCell>
                        <div className="flex items-center justify-center gap-3">
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() =>
                              updateQuantity(
                                item.product_id,
                                "dec",
                                item.quantity,
                              )
                            }
                            className="w-10 h-10 rounded-full border-2 border-[#d4af37]/30 bg-white hover:bg-gradient-to-r hover:from-[#d4af37] hover:to-[#b8941f] hover:text-[#1a0f0a] hover:border-[#d4af37] text-[#2c1810] font-bold text-xl"
                          >
                            −
                          </Button>

                          <div className="w-16 h-10 rounded-full border-2 border-[#d4af37]/30 flex items-center justify-center bg-gradient-to-r from-[#d4af37]/10 to-transparent">
                            <span className="text-lg font-bold text-[#2c1810]">
                              {item.quantity}
                            </span>
                          </div>

                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() =>
                              updateQuantity(
                                item.product_id,
                                "inc",
                                item.quantity,
                              )
                            }
                            className="w-10 h-10 rounded-full border-2 border-[#d4af37]/30 bg-white hover:bg-gradient-to-r hover:from-[#d4af37] hover:to-[#b8941f] hover:text-[#1a0f0a] hover:border-[#d4af37] text-[#2c1810] font-bold text-xl"
                          >
                            +
                          </Button>
                        </div>
                      </TableCell>

                      {/* Subtotal */}
                      <TableCell className="text-center">
                        <p className="text-xl font-bold bg-gradient-to-r from-[#d4af37] to-[#b8941f] bg-clip-text text-transparent">
                          {(Number(item.price) * item.quantity).toFixed(2)} ر.س
                        </p>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Continue Shopping Button */}
            <div className="p-6 border-t-2 border-[#d4af37]/20 bg-gradient-to-r from-[#f5f0e8] to-white">
              <div className="flex justify-end">
                <Button
                  onClick={() => {
                    nav("/shop");
                    window.scrollTo(0, 0);
                  }}
                  className="flex items-center gap-3 px-8 py-6 bg-white border-2 border-[#d4af37]/30 text-[#2c1810] font-bold rounded-full hover:bg-gradient-to-r hover:from-[#d4af37] hover:to-[#b8941f] hover:text-[#1a0f0a] hover:border-[#d4af37]  text-lg shadow-lg"
                >
                  <FaShoppingBag className="text-xl" />
                  متابعة التسوق
                </Button>
              </div>
            </div>
          </div>

          {/* ==================== Cart Totals Section ==================== */}
          <div className="max-w-2xl mx-auto">
            <div className="bg-white/80 rounded-3xl shadow-xl border-2 border-[#d4af37]/20 p-8">
              {/* Header */}
              <div className="flex items-center gap-4 mb-8 pb-6 border-b-2 border-[#d4af37]/30">
                <div className="bg-gradient-to-br from-[#d4af37] to-[#b8941f] p-4 rounded-full">
                  <FaShoppingBag className="text-[#1a0f0a] text-2xl" />
                </div>
                <h2 className="text-3xl font-bold text-[#2c1810]">
                  ملخص الطلب
                </h2>
              </div>

              {/* Items List */}
              <div className="space-y-4 mb-6">
                {(items?.items ?? []).map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-[#d4af37]/5 to-transparent border border-[#d4af37]/10"
                  >
                    <div className="flex items-center gap-3">
                      <GiPerfumeBottle className="text-[#d4af37] text-xl" />
                      <div>
                        <p className="font-bold text-[#2c1810]">
                          {item.product_name}
                        </p>
                        <p className="text-sm text-[#8b6914]">
                          الكمية: {item.quantity}
                        </p>
                      </div>
                    </div>
                    <p className="font-bold text-lg text-[#d4af37]">
                      {item.price} ر.س
                    </p>
                  </div>
                ))}
              </div>

              {/* Subtotal */}
              <div className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-[#2c1810]/5 to-transparent mb-4">
                <p className="text-lg font-bold text-[#2c1810]">
                  المجموع الفرعي
                </p>
                <p className="text-xl font-bold text-[#d4af37]">
                  {total.toFixed(2)} ر.س
                </p>
              </div>

              {/* Total */}
              <div className="flex items-center justify-between p-6 rounded-2xl bg-gradient-to-r from-[#d4af37]/20 to-[#b8941f]/20 border-2 border-[#d4af37]/30 mb-6">
                <p className="text-2xl font-bold text-[#2c1810]">الإجمالي</p>
                <p className="text-3xl font-bold bg-gradient-to-r from-[#d4af37] to-[#b8941f] bg-clip-text text-transparent">
                  {total.toFixed(2)} ر.س
                </p>
              </div>

              {/* Free Shipping Progress */}
              <div className="mb-6 p-6 rounded-2xl bg-gradient-to-r from-[#d4af37]/10 to-transparent border border-[#d4af37]/20">
                <div className="flex items-center gap-3 mb-4">
                  <BsGift className="text-[#d4af37] text-2xl" />
                  <p className="text-[#2c1810] font-medium">
                    {subtotal >= limit ? (
                      <span className="flex items-center gap-2 text-green-600 font-bold">
                        <FaCheckCircle /> مبروك! لديك شحن مجاني
                      </span>
                    ) : (
                      <>
                        أضف{" "}
                        <span className="font-bold text-[#d4af37]">
                          {(limit - subtotal).toFixed(2)} ر.س
                        </span>{" "}
                        للحصول على شحن مجاني
                      </>
                    )}
                  </p>
                </div>
                <Progress value={progress} className="h-3 bg-[#8b6914]/20" />
              </div>

              {/* Checkout Button */}
              <Button
                onClick={() => {
                  nav("/checkout");
                  window.scrollTo(0, 0);
                }}
                className="w-full py-8 text-xl font-bold rounded-full bg-gradient-to-r from-[#d4af37] to-[#b8941f] hover:from-[#b8941f] hover:to-[#d4af37] text-[#1a0f0a] shadow-2xl hover:shadow-3xl flex items-center justify-center gap-3"
              >
                <FaCheckCircle className="text-2xl" />
                إتمام عملية الشراء
              </Button>
            </div>
          </div>
        </div>
      ) : (
        // ==================== Empty Cart Section ====================
        <div className="container mx-auto px-5 py-20">
          <div className="max-w-3xl mx-auto">
            <div className="bg-white/80 rounded-3xl shadow-xl border-2 border-[#d4af37]/20 p-12 text-center">
              {/* Empty Cart Icon */}
              <div className="relative inline-block mb-8">
                {/* <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37]/20 to-[#b8941f]/20 rounded-full"></div> */}
                <LiaCartPlusSolid className="relative text-[200px] text-[#d4af37]/30" />
              </div>

              {/* Text */}
              <h2 className="text-4xl font-bold text-[#2c1810] mb-4">
                سلة المشتريات فارغة!
              </h2>
              <p className="text-xl text-[#8b6914] mb-8">
                حان الوقت لاختيار عطرك المفضل
              </p>

              {/* Return to Shop Button */}
              <Button
                onClick={() => {
                  nav("/shop");
                  window.scrollTo(0, 0);
                }}
                className="px-12 py-8 text-xl font-bold rounded-full bg-gradient-to-r from-[#d4af37] to-[#b8941f] hover:from-[#b8941f] hover:to-[#d4af37] text-[#1a0f0a] shadow-2xl hover:shadow-3xl  flex items-center justify-center gap-3 mx-auto"
              >
                <GiPerfumeBottle className="text-2xl" />
                تسوق الآن
              </Button>

              {/* Product Suggestions */}
              <div className="hidden xl:block mt-16">
                <div className="mb-8">
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <div className="h-[2px] w-16 bg-gradient-to-r from-transparent to-[#d4af37]"></div>
                    <GiSparkles className="text-[#d4af37] text-3xl" />
                    <div className="h-[2px] w-16 bg-gradient-to-l from-transparent to-[#d4af37]"></div>
                  </div>
                  <h3 className="text-2xl font-bold text-[#2c1810]">
                    قد تكون مهتماً بـ...
                  </h3>
                </div>

                <div className="grid grid-cols-4 gap-6">
                  {products.slice(0, 4).map((product, i) => (
                    <Product key={i} item={product} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ==================== Export Component ====================
export default Cart;
