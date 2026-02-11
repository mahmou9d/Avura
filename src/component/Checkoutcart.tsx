// UI Components imports
import { Textarea } from "../components/ui/textarea";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";

// React + hooks
import React, { useEffect, useState } from "react";

// Icons
import { FaArrowRight, FaCartArrowDown } from "react-icons/fa6";
import { IoIosArrowForward } from "react-icons/io";
import { TiHome } from "react-icons/ti";
import { FiChevronUp, FiChevronDown, FiCheck } from "react-icons/fi";
import { GiPerfumeBottle, GiSparkles } from "react-icons/gi";
import { BsGift } from "react-icons/bs";
import {
  FaShoppingBag,
  FaCheckCircle,
  FaUser,
  FaMapMarkerAlt,
  FaPhone,
  FaGlobe,
} from "react-icons/fa";
import { MdPayment } from "react-icons/md";
import { BiSolidShoppingBags } from "react-icons/bi";

// UI popover and command menu components
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "../components/ui/command";

// Redux store hooks + actions
import { useCheckoutMutation, useGetCartQuery } from "../store/cartSlice";

// Form validation + react-hook-form
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

// Navigation and toast hook
import { Link, useNavigate } from "react-router";
import { useToast } from "../hooks/use-toast";
import { useCreateCheckoutSessionMutation } from "../store/checkoutSlice";

// Dropdown options for countries
const frameworks = [
  { value: "saudi-arabia", label: "المملكة العربية السعودية" },
  { value: "uae", label: "الإمارات العربية المتحدة" },
  { value: "egypt", label: "مصر" },
  { value: "qatar", label: "قطر" },
  { value: "kuwait", label: "الكويت" },
  { value: "bahrain", label: "البحرين" },
  { value: "oman", label: "عمان" },
  { value: "morocco", label: "المغرب" },
];

// Validation schema with yup
const schema = yup.object().shape({
  full_name: yup.string().required("الاسم الكامل مطلوب"),
  full_address: yup.string().required("العنوان مطلوب"),
  phone_number: yup
    .string()
    .matches(/^[0-9]+$/, "رقم الهاتف يجب أن يحتوي على أرقام فقط")
    .min(10, "رقم الهاتف يجب أن يكون 10 أرقام على الأقل")
    .required("رقم الهاتف مطلوب"),
  country: yup.string().required("الدولة مطلوبة"),
  order_notes: yup.string().optional(),
});

const Checkoutcart = () => {
  const { toast } = useToast();
  const nav = useNavigate();
  const [checkout, { isLoading: isCheckingOut }] = useCheckoutMutation();
  const [createCheckoutSession] = useCreateCheckoutSessionMutation();

  const [open, setOpen] = React.useState(false);
  const [placeholder, setPlaceholder] = useState(
    "ملاحظات حول طلبك، مثل تعليمات التوصيل الخاصة",
  );
  const [countryValue, setCountryValue] = React.useState("");

  const { data: items, isLoading } = useGetCartQuery();

  const total = items?.items.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0,
  );

  const limit = 500;
  const progress = Math.min(((total as number) / limit) * 100, 100);

  const handleFocus = () => {
    setTimeout(() => {
      setPlaceholder("");
    }, 2000);
  };

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: any) => {
    const payload = {
      ...data,
      items: items?.items?.map((item) => ({
        product_id: item.product_id,
        quantity: item.quantity,
      })),
    };

    checkout(payload)
      .unwrap()
      .then((res) => {
        toast({
          title: "تم تأكيد الطلب بنجاح 🎉",
          description: "جاري تحويلك لإتمام الدفع...",
        });
        console.log("Checkout response:", res);
        createCheckoutSession(res.order_id)
          .unwrap()
          .then((res) => {
            console.log("Returned data: ", res);
            console.log(res.url);
            console.log(res.session_id);
            window.location.href = res.url as string;
          })
          .catch((err) => {
            console.log("Error:", err);
          });
        const orderId = res.order_id;
        window.scrollTo(0, 0);
      })
      .catch((err) => {
        console.log(err);
        toast({
          title: "فشل في إتمام الطلب ❌",
          description: "الرجاء المحاولة مرة أخرى",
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
            <GiPerfumeBottle className="text-[#d4af37] text-9xl rotate-12" />
          </div>
          <div className="absolute bottom-10 left-10">
            <MdPayment className="text-[#d4af37] text-7xl -rotate-12" />
          </div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <GiSparkles className="text-[#d4af37] text-6xl" />
          </div>
        </div>

        <div className="container px-5 mx-auto relative z-10">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-16 bg-gradient-to-r from-transparent to-[#d4af37]"></div>
              <MdPayment className="text-[#d4af37] text-5xl" />
              <div className="h-[2px] w-16 bg-gradient-to-l from-transparent to-[#d4af37]"></div>
            </div>
            <h1 className="text-5xl md:text-6xl text-[#d4af37] font-bold mb-4 font-arabic">
              إتمام الطلب
            </h1>
            <p className="text-[#8b6914] text-lg">
              أنت على بعد خطوة واحدة من الحصول على عطرك المفضل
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
            <span className="text-[#d4af37]">إتمام الطلب</span>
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

      {/* ==================== Checkout Steps ==================== */}
      <div className="container mx-auto px-5 py-12">
        <div className="hidden xl:flex items-center justify-center gap-8 mb-16">
          {/* Step 1 */}
          <Link
            to="/cart"
            className="flex items-center gap-4 opacity-50 hover:opacity-100  group"
          >
            <div className="w-16 h-16 rounded-full border-4 border-[#8b6914]/30 flex items-center justify-center text-[#2c1810] font-bold text-2xl">
              1
            </div>
            <div>
              <p className="text-sm text-[#8b6914]">الخطوة الأولى</p>
              <h3 className="text-xl font-bold text-[#2c1810] group-hover:text-[#d4af37] ">
                سلة المشتريات
              </h3>
            </div>
          </Link>

          <div className="h-[2px] w-24 bg-gradient-to-r from-[#d4af37] to-[#8b6914]/30"></div>

          {/* Step 2 - Active */}
          <div className="flex items-center gap-4 group">
            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#d4af37] to-[#b8941f] flex items-center justify-center text-[#1a0f0a] font-bold text-2xl shadow-xl">
                2
              </div>
              <div className="absolute -top-1 -right-1">
                <GiSparkles className="text-[#d4af37] text-xl" />
              </div>
            </div>
            <div>
              <p className="text-sm text-[#8b6914]">الخطوة الثانية</p>
              <h3 className="text-xl font-bold text-[#2c1810]">إتمام الطلب</h3>
            </div>
          </div>

          <div className="h-[2px] w-24 bg-gradient-to-r from-[#8b6914]/30 to-[#8b6914]/10"></div>

          {/* Step 3 */}
          <div className="flex items-center gap-4 opacity-50">
            <div className="w-16 h-16 rounded-full border-4 border-[#8b6914]/30 flex items-center justify-center text-[#2c1810] font-bold text-2xl">
              3
            </div>
            <div>
              <p className="text-sm text-[#8b6914]">الخطوة الثالثة</p>
              <h3 className="text-xl font-bold text-[#2c1810]">اكتمال الطلب</h3>
            </div>
          </div>
        </div>

        {/* ==================== Main Content ==================== */}
        <div className="flex gap-8 flex-col xl:flex-row">
          {/* ==================== Billing Form - Left ==================== */}
          <div className="xl:w-[65%]">
            <div className="bg-white/80 rounded-3xl shadow-xl border-2 border-[#d4af37]/20 p-8">
              {/* Header */}
              <div className="flex items-center gap-4 mb-8 pb-6 border-b-2 border-[#d4af37]/30">
                <div className="bg-gradient-to-br from-[#d4af37] to-[#b8941f] p-4 rounded-full">
                  <FaUser className="text-[#1a0f0a] text-2xl" />
                </div>
                <h2 className="text-3xl font-bold text-[#2c1810]">
                  بيانات الفواتير
                </h2>
              </div>

              {/* Form */}
              <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
                {/* Full Name */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-[#2c1810] font-bold text-lg">
                    <FaUser className="text-[#d4af37]" />
                    الاسم الكامل
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register("full_name")}
                    className="w-full h-14 rounded-2xl border-2 border-[#d4af37]/30 bg-white px-6 text-[#2c1810] outline-none focus:border-[#d4af37] -all shadow-lg"
                    type="text"
                    placeholder="أدخل اسمك الكامل"
                  />
                  {errors.full_name && (
                    <p className="text-red-500 text-sm flex items-center gap-2">
                      ⚠️ {errors.full_name.message as string}
                    </p>
                  )}
                </div>

                {/* Full Address */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-[#2c1810] font-bold text-lg">
                    <FaMapMarkerAlt className="text-[#d4af37]" />
                    العنوان الكامل
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register("full_address")}
                    className="w-full h-14 rounded-2xl border-2 border-[#d4af37]/30 bg-white px-6 text-[#2c1810] outline-none focus:border-[#d4af37]  shadow-lg"
                    type="text"
                    placeholder="أدخل عنوانك بالتفصيل"
                  />
                  {errors.full_address && (
                    <p className="text-red-500 text-sm flex items-center gap-2">
                      ⚠️ {errors.full_address.message as string}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-[#2c1810] font-bold text-lg">
                    <FaPhone className="text-[#d4af37]" />
                    رقم الهاتف
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    {...register("phone_number")}
                    className="w-full h-14 rounded-2xl border-2 border-[#d4af37]/30 bg-white px-6 text-[#2c1810] outline-none focus:border-[#d4af37]  shadow-lg"
                    type="text"
                    placeholder="05xxxxxxxx"
                  />
                  {errors.phone_number && (
                    <p className="text-red-500 text-sm flex items-center gap-2">
                      ⚠️ {errors.phone_number.message as string}
                    </p>
                  )}
                </div>

                {/* Country Dropdown */}
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-[#2c1810] font-bold text-lg">
                    <FaGlobe className="text-[#d4af37]" />
                    الدولة
                    <span className="text-red-500">*</span>
                  </label>
                  <Popover open={open} onOpenChange={setOpen}>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        aria-expanded={open}
                        className="w-full h-14 px-6 rounded-2xl border-2 border-[#d4af37]/30 bg-white hover:bg-white hover:border-[#d4af37] shadow-lg text-[#2c1810] justify-between text-lg"
                      >
                        {countryValue
                          ? frameworks.find((f) => f.value === countryValue)
                              ?.label
                          : "اختر الدولة"}
                        <div className="mr-2 flex flex-col items-center justify-center opacity-50">
                          <FiChevronUp className="h-3 w-3" />
                          <FiChevronDown className="h-3 w-3 -mt-1" />
                        </div>
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0 rounded-2xl border-2 border-[#d4af37]/30">
                      <Command>
                        <CommandInput
                          placeholder="ابحث عن الدولة..."
                          className="text-right"
                        />
                        <CommandList>
                          <CommandEmpty>لم يتم العثور على الدولة</CommandEmpty>
                          <CommandGroup>
                            {frameworks.map((framework) => (
                              <CommandItem
                                key={framework.value}
                                value={framework.value}
                                onSelect={(currentValue) => {
                                  setCountryValue(currentValue);
                                  setValue("country", currentValue);
                                  setOpen(false);
                                }}
                                className="flex items-center gap-3 cursor-pointer hover:bg-[#d4af37]/10"
                              >
                                <FiCheck
                                  className={`h-5 w-5 text-[#d4af37] ${
                                    countryValue === framework.value
                                      ? "opacity-100"
                                      : "opacity-0"
                                  }`}
                                />
                                <span className="text-[#2c1810] font-medium">
                                  {framework.label}
                                </span>
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>
                  {errors.country && (
                    <p className="text-red-500 text-sm flex items-center gap-2">
                      ⚠️ {errors.country.message as string}
                    </p>
                  )}
                </div>

                {/* Order Notes */}
                <div className="space-y-4 pt-6 border-t-2 border-[#d4af37]/20">
                  <h3 className="text-2xl font-bold text-[#2c1810] flex items-center gap-3">
                    <GiSparkles className="text-[#d4af37]" />
                    معلومات إضافية
                  </h3>
                  <p className="text-[#8b6914]">ملاحظات الطلب (اختياري)</p>
                  <Textarea
                    {...register("order_notes")}
                    placeholder={placeholder}
                    onFocus={handleFocus}
                    className="min-h-32 rounded-2xl border-2 border-[#d4af37]/30 bg-white px-6 py-4 text-[#2c1810] outline-none focus:border-[#d4af37]  shadow-lg resize-none"
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isCheckingOut}
                  className="w-full py-8 text-xl font-bold rounded-full bg-gradient-to-r from-[#d4af37] to-[#b8941f] hover:from-[#b8941f] hover:to-[#d4af37] text-[#1a0f0a] shadow-2xl hover:shadow-3xl flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {isCheckingOut ? (
                    <>
                                          <div className="h-6 w-6 border-4 border-[#d4af37]/20 border-t-[#d4af37] rounded-full animate-spin"></div>
                      جاري المعالجة...
                    </>
                  ) : (
                    <>
                      <FaCheckCircle className="text-2xl" />
                      تأكيد الطلب والدفع
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>

          {/* ==================== Cart Summary - Right ==================== */}
          <div className="xl:w-[35%]">
            <div className="bg-white/80 rounded-3xl shadow-xl border-2 border-[#d4af37]/20 p-8 sticky top-8">
              {/* Header */}
              <div className="flex items-center gap-4 mb-8 pb-6 border-b-2 border-[#d4af37]/30">
                <div className="bg-gradient-to-br from-[#d4af37] to-[#b8941f] p-4 rounded-full">
                  <BiSolidShoppingBags className="text-[#1a0f0a] text-2xl" />
                </div>
                <h2 className="text-3xl font-bold text-[#2c1810]">
                  ملخص الطلب
                </h2>
              </div>

              {/* Products List */}
              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-[#2c1810]/5 to-transparent">
                  <p className="font-bold text-[#2c1810]">المنتج</p>
                  <p className="font-bold text-[#2c1810]">المجموع</p>
                </div>

                {items?.items?.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-[#d4af37]/5 to-transparent border border-[#d4af37]/10"
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <GiPerfumeBottle className="text-[#d4af37] text-xl flex-shrink-0" />
                      <div className="min-w-0">
                        <p className="font-bold text-[#2c1810] truncate">
                          {item.product_name}
                        </p>
                        <p className="text-sm text-[#8b6914]">
                          × {item.quantity}
                        </p>
                      </div>
                    </div>
                    <p className="font-bold text-[#d4af37] flex-shrink-0 mr-2">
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
                  {(total ?? 0).toFixed(2)} ر.س
                </p>
              </div>

              {/* Total */}
              <div className="flex items-center justify-between p-6 rounded-2xl bg-gradient-to-r from-[#d4af37]/20 to-[#b8941f]/20 border-2 border-[#d4af37]/30 mb-6">
                <p className="text-2xl font-bold text-[#2c1810]">الإجمالي</p>
                <p className="text-3xl font-bold bg-gradient-to-r from-[#d4af37] to-[#b8941f] bg-clip-text text-transparent">
                  {(total ?? 0).toFixed(2)} ر.س
                </p>
              </div>

              {/* Free Shipping Progress */}
              {(total ?? 0) < limit && (
                <div className="p-6 rounded-2xl bg-gradient-to-r from-[#d4af37]/10 to-transparent border border-[#d4af37]/20">
                  <div className="flex items-center gap-3 mb-4">
                    <BsGift className="text-[#d4af37] text-2xl" />
                    <p className="text-[#2c1810] font-medium text-sm">
                      أضف{" "}
                      <span className="font-bold text-[#d4af37]">
                        {(limit - (total ?? 0)).toFixed(2)} ر.س
                      </span>{" "}
                      للحصول على شحن مجاني
                    </p>
                  </div>
                  <Progress value={progress} className="h-3 bg-[#8b6914]/20" />
                </div>
              )}

              {(total ?? 0) >= limit && (
                <div className="p-6 rounded-2xl bg-gradient-to-r from-green-50 to-transparent border-2 border-green-500/30">
                  <div className="flex items-center gap-3 text-green-600">
                    <FaCheckCircle className="text-2xl" />
                    <p className="font-bold">مبروك! لديك شحن مجاني 🎉</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkoutcart;
