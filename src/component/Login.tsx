import * as yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";
import { Button } from "../components/ui/button";
import { useNavigate } from "react-router-dom";
import { useLoginMutation } from "../store/authSlice";
import { useToast } from "../hooks/use-toast";
import { GiPerfumeBottle } from "react-icons/gi";
import { IoSparkles, IoLockClosed, IoMail } from "react-icons/io5";


// Type for login form inputs
interface ILogin {
  email: string;
  password: string;
}

// Validation schema using Yup
const schema = yup.object().shape({
  email: yup
    .string()
    .email("البريد الإلكتروني غير صحيح")
    .required("البريد الإلكتروني مطلوب"),
  password: yup
    .string()
    .min(6, "كلمة المرور يجب أن تكون 6 أحرف على الأقل")
    .required("كلمة المرور مطلوبة"),
});

const Login = () => {
  const { toast } = useToast();
  const nav = useNavigate();
  const [login, { isLoading }] = useLoginMutation();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ILogin>({
    resolver: yupResolver(schema),
  });


const onSubmit = async (data: ILogin) => {
  try {
    const result = await login(data).unwrap();

    // تأكد إن الـ login نجح فعلاً
    if (result) {
      toast({
        title: "تم تسجيل الدخول بنجاح 🎉",
        description: "مرحباً بعودتك",
      });
      nav("/");
    }
  } catch (err: any) {
    toast({
      title: "فشل تسجيل الدخول ❌",
      description:
        err?.data?.message ||
        err?.message ||
        "البريد الإلكتروني أو كلمة المرور غير صحيحة",
    });
  }
};


  return (
    <div
      dir="rtl"
      className="min-h-screen bg-gradient-to-br from-[#1a0f0a] via-[#2c1810] to-[#1a0f0a] relative overflow-hidden flex items-center justify-center py-12 px-4"
    >
      {/* Floating Perfume Bottles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <GiPerfumeBottle className="absolute top-20 right-20 text-[#d4af37]/10 text-9xl animate-float" />
        <GiPerfumeBottle className="absolute bottom-32 left-32 text-[#8b6914]/10 text-7xl animate-float-delayed" />
      </div>

      <div className="relative w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center">
        {/* ==================== Left Side: Branding ==================== */}
        <div
          className="hidden lg:flex flex-col justify-center space-y-8"
        >
          {/* Logo & Title */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="relative">
                {/* <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37] to-[#8b6914] -2xl opacity-50"></div> */}
                <GiPerfumeBottle className="relative text-[#d4af37] text-8xl" />
              </div>
              <div>
                <h1 className="text-6xl font-bold text-white">عطور افورا</h1>
                <p className="text-[#8b6914] text-lg mt-2">أجود أنواع العطور</p>
              </div>
            </div>

            <div className="h-1 w-32 bg-gradient-to-r from-[#d4af37] to-transparent rounded-full"></div>

            <p className="text-white/70 text-xl leading-relaxed max-w-lg">
              انضم إلى عالم الروائح افورا واستمتع بتجربة تسوق استثنائية للعطور
              الشرقية والفرنسية الأصيلة
            </p>
          </div>

          {/* Features */}
          <div className="space-y-4">
            {[
              { icon: "✓", text: "منتجات أصلية 100%" },
              { icon: "✓", text: "شحن مجاني للطلبات فوق 500 ريال" },
              { icon: "✓", text: "أفضل الأسعار وعروض حصرية" },
            ].map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-4"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-[#d4af37] to-[#8b6914] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">
                    {feature.icon}
                  </span>
                </div>
                <p className="text-white/80 text-lg">{feature.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ==================== Right Side: Login Form ==================== */}
        <div

          className="relative"
        >
          {/* Form Container */}
          <div className="relative bg-gradient-to-br from-[#2c1810] to-[#1a0f0a] border-2 border-[#8b6914]/40 rounded-3xl p-8 lg:p-12 shadow-2xl">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-[#d4af37]/20 to-[#8b6914]/20 border border-[#d4af37]/30 rounded-full mb-6">
                <IoSparkles className="text-[#d4af37] text-xl" />
                <span className="text-[#d4af37] font-bold">مرحباً بعودتك</span>
              </div>

              <h2 className="text-4xl font-bold text-white mb-3">
                تسجيل الدخول
              </h2>
              <p className="text-white/60">سجل دخولك للوصول إلى حسابك</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Email Input */}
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
                    className="w-full bg-white/5 border-2 border-[#8b6914]/40 focus:border-[#d4af37] rounded-2xl py-4 px-6 text-white placeholder-white/40 outline-none -all -300"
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

              {/* Password Input */}
              <div className="space-y-2">
                <label className="text-white/80 text-sm font-medium flex items-center gap-2">
                  <IoLockClosed className="text-[#d4af37]" />
                  كلمة المرور
                  <span className="text-red-500">*</span>
                </label>
                <div className="relative group">
                  <input
                    type={showPassword ? "text" : "password"}
                    {...register("password")}
                    className="w-full bg-white/5 border-2 border-[#8b6914]/40 focus:border-[#d4af37] rounded-2xl py-4 px-6 text-white placeholder-white/40 outline-none -all -300"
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
                  <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37]/5 to-transparent rounded-2xl opacity-0 group-focus-within:opacity-100 -opacity pointer-events-none"></div>
                </div>
                {errors.password && (
                  <p
                    className="text-red-400 text-sm flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-red-400 rounded-full"></span>
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Forgot Password */}
              <div className="flex justify-end">
                <a
                  href="/forgot-password"
                  className="text-[#d4af37] hover:text-white text-sm -colors"
                >
                  نسيت كلمة المرور؟
                </a>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="group relative w-full overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37] to-[#8b6914] rounded-2xl -lg opacity-50 group-hover:opacity-75 -opacity"></div>
                <div className="relative bg-gradient-to-r from-[#d4af37] to-[#b8941f] hover:from-[#b8941f] hover:to-[#d4af37] rounded-2xl py-4 px-8 text-[#1a0f0a] font-bold text-lg -all -300 flex items-center justify-center gap-3 shadow-xl">
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-[#1a0f0a]/30 border-t-[#1a0f0a] rounded-full animate-spin"></div>
                      <span>جاري تسجيل الدخول...</span>
                    </>
                  ) : (
                    <>
                      <span>تسجيل الدخول</span>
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

            {/* Signup Link */}
            <div className="text-center">
              <p className="text-white/60 text-sm">
                ليس لديك حساب؟{" "}
                <a
                  href="/signup"
                  className="text-[#d4af37] hover:text-white font-bold -colors"
                >
                  سجل الآن
                </a>
              </p>
            </div>

            {/* Mobile Logo */}
            <div className="lg:hidden mt-8 pt-8 border-t border-[#8b6914]/30 flex items-center justify-center gap-3">
              <GiPerfumeBottle className="text-[#d4af37] text-3xl" />
              <div>
                <p className="text-white font-bold text-lg">عطور افورا</p>
                <p className="text-[#8b6914] text-xs">أجود أنواع العطور</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(-5deg); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Login;
