import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { useLoginMutation, useSignupMutation } from "../store/authSlice";
import { useToast } from "../hooks/use-toast";
import { GiPerfumeBottle } from "react-icons/gi";
import { IoSparkles, IoLockClosed, IoMail, IoPerson } from "react-icons/io5";


// Signup form interface
interface ISignup {
  username: string;
  email: string;
  password1: string;
  password2: string;
}

// Validation schema
const schema = yup.object().shape({
  username: yup.string().required("الاسم مطلوب"),
  email: yup
    .string()
    .email("البريد الإلكتروني غير صحيح")
    .required("البريد الإلكتروني مطلوب"),
  password1: yup
    .string()
    .min(6, "كلمة المرور يجب أن تكون 6 أحرف على الأقل")
    .required("كلمة المرور مطلوبة"),
  password2: yup
    .string()
    .oneOf([yup.ref("password1")], "كلمات المرور غير متطابقة")
    .required("تأكيد كلمة المرور مطلوب"),
});

const Signup = () => {
  const { toast } = useToast();
  const nav = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [signup] = useSignupMutation();
  const [login] = useLoginMutation();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ISignup>({
    resolver: yupResolver(schema),
  });
const onSubmit = async (data: ISignup) => {
  try {
    const signupResult = await signup(data);

    // تحقق من نجاح التسجيل
    if (signupResult.error) {
      toast({
        title: "فشل التسجيل ❌",
        description:
          "حدث خطأ، يرجى المحاولة مرة أخرى",
      });
      return;
    }

    // لو التسجيل نجح، سجل دخول تلقائي
    const loginPayload = {
      email: data.email,
      password: data.password1,
    };

    const loginResult = await login(loginPayload);

    if (loginResult.error) {
      toast({
        title: "تم التسجيل لكن فشل الدخول التلقائي",
        description: "يرجى تسجيل الدخول يدوياً",
      });
      nav("/login");
      return;
    }

    // كل حاجة تمام
    localStorage.setItem("username", data.username);

    toast({
      title: "تم التسجيل بنجاح 🎉",
      description: "مرحباً بك في عطور افورا",
    });
    nav("/");
  } catch (err: any) {
    toast({
      title: "فشل التسجيل ❌",
      description:
        err?.data?.message || err?.message || "حدث خطأ، يرجى المحاولة مرة أخرى",
    });
  }
};

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-gradient-to-br from-[#1a0f0a] via-[#2c1810] to-[#1a0f0a] relative overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating Perfume Icons */}
        <GiPerfumeBottle className="absolute top-32 right-20 text-[#d4af37]/5 text-[200px] animate-float-slow" />
        <GiPerfumeBottle className="absolute bottom-20 left-32 text-[#8b6914]/5 text-[150px] animate-float-reverse" />
      </div>

      <div className="relative min-h-screen flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-7xl">
          <div className="grid lg:grid-cols-5 gap-8 items-center">
            {/* ==================== Left: Welcome Section ==================== */}
            <div

              className="lg:col-span-2 space-y-8"
            >
              {/* Brand Header */}
              <div className="space-y-6">
                <div className="inline-flex items-center gap-4 bg-gradient-to-r from-[#d4af37]/10 to-transparent border border-[#d4af37]/30 rounded-2xl px-6 py-4">
                  <GiPerfumeBottle className="text-[#d4af37] text-5xl" />
                  <div>
                    <h3 className="text-2xl font-bold text-[#d4af37]">
                      عطور افورا
                    </h3>
                    <p className="text-[#8b6914] text-sm">أجود أنواع العطور</p>
                  </div>
                </div>

                <div>
                  <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                    انضم إلى
                    <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] to-[#b8941f]">
                      عائلة افورا
                    </span>
                  </h1>
                  <p className="text-white/70 text-xl leading-relaxed">
                    أنشئ حسابك الآن واستمتع بتجربة تسوق استثنائية للعطور الشرقية
                    والفرنسية افورا
                  </p>
                </div>
              </div>

              {/* Benefits */}
              <div className="space-y-4">
                {[
                  {
                    icon: "🎁",
                    title: "عروض حصرية",
                    desc: "احصل على خصومات وعروض خاصة للأعضاء",
                  },
                  {
                    icon: "🚚",
                    title: "شحن مجاني",
                    desc: "للطلبات فوق 500 ريال",
                  },
                  {
                    icon: "⭐",
                    title: "نقاط ولاء",
                    desc: "اكسب نقاط مع كل عملية شراء",
                  },
                ].map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-14 h-14 bg-gradient-to-br from-[#d4af37] to-[#8b6914] rounded-xl flex items-center justify-center text-2xl flex-shrink-0 group-hover:scale-110 -transform">
                      {benefit.icon}
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-lg mb-1">
                        {benefit.title}
                      </h4>
                      <p className="text-white/60">{benefit.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Trust Indicators */}
              <div className="hidden lg:flex items-center gap-6 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#d4af37] mb-1">
                    50K+
                  </div>
                  <div className="text-white/60 text-sm">عميل سعيد</div>
                </div>
                <div className="h-12 w-px bg-[#8b6914]/30"></div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#d4af37] mb-1">
                    1000+
                  </div>
                  <div className="text-white/60 text-sm">منتج فاخر</div>
                </div>
                <div className="h-12 w-px bg-[#8b6914]/30"></div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#d4af37] mb-1">
                    4.9
                  </div>
                  <div className="text-white/60 text-sm">تقييم العملاء</div>
                </div>
              </div>
            </div>

            {/* ==================== Right: Signup Form ==================== */}
            <div
              className="lg:col-span-3"
            >
              <div className="relative">
                {/* Glow */}
                <div className="absolute -inset-6 bg-gradient-to-r from-[#d4af37]/20 via-[#b8941f]/20 to-[#8b6914]/20 rounded-3xl  opacity-50"></div>

                {/* Form Card */}
                <div className="relative bg-gradient-to-br from-[#2c1810] to-[#1a0f0a] border-2 border-[#8b6914]/40 rounded-3xl p-8 lg:p-12 shadow-2xl">
                  {/* Form Header */}
                  <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-[#d4af37]/20 to-[#8b6914]/20 border border-[#d4af37]/30 rounded-full mb-6">
                      <IoSparkles className="text-[#d4af37] text-xl" />
                      <span className="text-[#d4af37] font-bold">
                        انضم إلينا الآن
                      </span>
                    </div>

                    <h2 className="text-4xl font-bold text-white mb-3">
                      إنشاء حساب جديد
                    </h2>
                    <p className="text-white/60">
                      املأ البيانات التالية لإنشاء حسابك
                    </p>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Username */}
                    <div className="space-y-2">
                      <label className="text-white/80 text-sm font-medium flex items-center gap-2">
                        <IoPerson className="text-[#d4af37]" />
                        الاسم الكامل
                        <span className="text-red-500">*</span>
                      </label>
                      <div className="relative group">
                        <input
                          type="text"
                          {...register("username")}
                          className="w-full bg-white/5 border-2 border-[#8b6914]/40 focus:border-[#d4af37] rounded-2xl py-4 px-6 text-white placeholder-white/40 outline-none -all"
                          placeholder="أدخل اسمك الكامل"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37]/5 to-transparent rounded-2xl opacity-0 group-focus-within:opacity-100 -opacity pointer-events-none"></div>
                      </div>
                      {errors.username && (
                        <p
                          className="text-red-400 text-sm flex items-center gap-2"
                        >
                          <span className="w-1.5 h-1.5 bg-red-400 rounded-full"></span>
                          {errors.username.message}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label className="text-white/80 text-sm font-medium flex items-center gap-2">
                        <IoMail className="text-[#d4af37]" />
                        البريد الإلكتروني
                        <span className="text-red-500">*</span>
                      </label>
                      <div className="relative group">
                        <input
                          type="email"
                          {...register("email")}
                          className="w-full bg-white/5 border-2 border-[#8b6914]/40 focus:border-[#d4af37] rounded-2xl py-4 px-6 text-white placeholder-white/40 outline-none -all"
                          placeholder="example@email.com"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37]/5 to-transparent rounded-2xl opacity-0 group-focus-within:opacity-100 -opacity pointer-events-none"></div>
                      </div>
                      {errors.email && (
                        <p
                          className="text-red-400 text-sm flex items-center gap-2"
                        >
                          <span className="w-1.5 h-1.5 bg-red-400 rounded-full"></span>
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    {/* Password & Confirm Password - Grid */}
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Password */}
                      <div className="space-y-2">
                        <label className="text-white/80 text-sm font-medium flex items-center gap-2">
                          <IoLockClosed className="text-[#d4af37]" />
                          كلمة المرور
                          <span className="text-red-500">*</span>
                        </label>
                        <div className="relative group">
                          <input
                            type={showPassword ? "text" : "password"}
                            {...register("password1")}
                            className="w-full bg-white/5 border-2 border-[#8b6914]/40 focus:border-[#d4af37] rounded-2xl py-4 px-6 text-white placeholder-white/40 outline-none -all"
                            placeholder="••••••••"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8b6914] hover:text-[#d4af37] -colors"
                          >
                            {showPassword ? (
                              <FaRegEye size={20} />
                            ) : (
                              <FaRegEyeSlash size={20} />
                            )}
                          </button>
                        </div>
                        {errors.password1 && (
                          <p
                            className="text-red-400 text-sm flex items-center gap-2"
                          >
                            <span className="w-1.5 h-1.5 bg-red-400 rounded-full"></span>
                            {errors.password1.message}
                          </p>
                        )}
                      </div>

                      {/* Confirm Password */}
                      <div className="space-y-2">
                        <label className="text-white/80 text-sm font-medium flex items-center gap-2">
                          <IoLockClosed className="text-[#d4af37]" />
                          تأكيد كلمة المرور
                          <span className="text-red-500">*</span>
                        </label>
                        <div className="relative group">
                          <input
                            type={showConfirmPassword ? "text" : "password"}
                            {...register("password2")}
                            className="w-full bg-white/5 border-2 border-[#8b6914]/40 focus:border-[#d4af37] rounded-2xl py-4 px-6 text-white placeholder-white/40 outline-none -all"
                            placeholder="••••••••"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setShowConfirmPassword(!showConfirmPassword)
                            }
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8b6914] hover:text-[#d4af37] -colors"
                          >
                            {showConfirmPassword ? (
                              <FaRegEye size={20} />
                            ) : (
                              <FaRegEyeSlash size={20} />
                            )}
                          </button>
                        </div>
                        {errors.password2 && (
                          <p
                            className="text-red-400 text-sm flex items-center gap-2"
                          >
                            <span className="w-1.5 h-1.5 bg-red-400 rounded-full"></span>
                            {errors.password2.message}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group relative w-full overflow-hidden mt-8"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37] to-[#8b6914] rounded-2xl opacity-50 group-hover:opacity-75 -opacity"></div>
                      <div className="relative bg-gradient-to-r from-[#d4af37] to-[#b8941f] hover:from-[#b8941f] hover:to-[#d4af37] rounded-2xl py-4 text-[#1a0f0a] font-bold text-lg -all flex items-center justify-center gap-3 shadow-xl">
                        {isSubmitting ? (
                          <>
                            <div className="w-5 h-5 border-2 border-[#1a0f0a]/30 border-t-[#1a0f0a] rounded-full animate-spin"></div>
                            <span>جاري إنشاء الحساب...</span>
                          </>
                        ) : (
                          <>
                            <span>إنشاء حساب</span>
                            <IoSparkles className="group-hover:rotate-12 -transform" />
                          </>
                        )}
                      </div>
                    </button>
                  </form>

                  {/* Divider */}
                  <div className="flex items-center gap-4 my-8">
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#8b6914]/50"></div>
                    <span className="text-white/40 text-sm">أو</span>
                    <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#8b6914]/50"></div>
                  </div>

                  {/* Login Link */}
                  <div className="text-center">
                    <p className="text-white/60 text-sm">
                      لديك حساب بالفعل؟{" "}
                      <a
                        href="/login"
                        className="text-[#d4af37] hover:text-white font-bold -colors"
                      >
                        سجل دخولك
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
