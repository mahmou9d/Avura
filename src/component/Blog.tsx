import { GiPerfumeBottle } from "react-icons/gi";
import { FaStar, FaQuoteRight } from "react-icons/fa";
import { IoSparkles } from "react-icons/io5";
import { BsDropletFill } from "react-icons/bs";

// ==================== Placeholder Image Component ====================
const PlaceholderImage = ({ type, index }: { type: string; index: number }) => {
  const colors = [
    "from-amber-900 via-amber-700 to-yellow-800",
    "from-rose-900 via-purple-800 to-indigo-900",
    "from-emerald-900 via-teal-700 to-cyan-800",
  ];

  return (
    <div
      className={`w-full h-full bg-gradient-to-br ${colors[index]} relative overflow-hidden`}
    >
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute top-0 left-0 w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%),
                                radial-gradient(circle at 80% 80%, rgba(255,255,255,0.1) 0%, transparent 50%)`,
          }}
        ></div>
      </div>

      {/* Floating Perfume Bottles */}
      <div className="absolute inset-0 flex items-center justify-center">
        <GiPerfumeBottle className="text-white/10 text-[200px] rotate-12 animate-pulse" />
      </div>

      {/* Decorative Drops */}
      {/* <BsDropletFill
        className="absolute top-10 right-10 text-white/20 text-4xl animate-bounce"
        style={{ animationDelay: "0.2s" }}
      />
      <BsDropletFill
        className="absolute bottom-20 left-20 text-white/20 text-3xl animate-bounce"
        style={{ animationDelay: "0.5s" }}
      />
      <BsDropletFill
        className="absolute top-1/2 left-1/3 text-white/20 text-5xl animate-bounce"
        style={{ animationDelay: "0.8s" }}
      /> */}

      {/* Overlay Text */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <GiPerfumeBottle className="text-white/30 text-8xl mx-auto mb-4" />
          <p className="text-white/60 text-2xl font-bold">عطور افورا</p>
        </div>
      </div>
    </div>
  );
};

// ==================== Data ====================
const featuredBlogs = [
  {
    id: 1,
    title: "رحلة العطر من الشرق إلى الغرب",
    description:
      "تاريخ العطور وكيف انتقلت من الحضارات القديمة إلى العالم الحديث",
    author: "د. محمد العطار",
    rating: 4.9,
  },
  {
    id: 2,
    title: "فن صناعة العطور الفاخرة",
    description: "اكتشف أسرار المكونات النادرة وطرق التركيب الفريدة",
    author: "سارة الحسيني",
    rating: 4.8,
  },
  {
    id: 3,
    title: "العود: ذهب العطور",
    description: "كل ما تحتاج معرفته عن أجود أنواع العود وطرق استخدامه",
    author: "خالد السعيد",
    rating: 5.0,
  },
];

const testimonials = [
  {
    id: 1,
    name: "أحمد الشمري",
    feedback: "أفضل موقع للعطور، جودة عالية وخدمة ممتازة",
    stars: 5,
  },
  {
    id: 2,
    name: "نورة العتيبي",
    feedback: "تشكيلة رائعة من العطور الشرقية والفرنسية",
    stars: 5,
  },
  {
    id: 3,
    name: "فهد المطيري",
    feedback: "أسعار منافسة وشحن سريع، أنصح بالتعامل معهم",
    stars: 5,
  },
];

// ==================== Blog Component ====================
const Blog = () => {
  return (
    <div dir="rtl" className="relative overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@400;700&family=Cairo:wght@400;600;700;900&family=Scheherazade+New:wght@400;700&display=swap');
      `}</style>
      {/* Complex Background */}
      <div className="absolute inset-0">
        {/* Floating Decorative Elements */}
        <div className="absolute top-20 right-1/4 text-amber-700/10">
          <GiPerfumeBottle className="text-9xl" />
        </div>
      </div>
      <div className="relative container mx-auto px-4 py-24">
        {/* ==================== Hero Section ==================== */}
        <div className="text-center mb-24">
          <div className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-900/30 via-amber-800/20 to-amber-900/30 border-2 border-amber-700/40 rounded-full mb-10  relative overflow-hidden">
            <IoSparkles className="text-amber-400 text-2xl relative z-10" />
            <span
              className="text-amber-200 font-bold text-lg relative z-10"
              style={{ fontFamily: "'Cairo', sans-serif" }}
            >
              عالم العطور الفاخرة
            </span>
            <IoSparkles className="text-amber-400 text-2xl relative z-10" />
          </div>

          <h1
            className="text-7xl xl:text-8xl font-black text-white mb-8 leading-tight"
            style={{ fontFamily: "'Aref Ruqaa', serif" }}
          >
            اكتشف سحر
            <br />
            <span className="relative inline-block">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600">
                العطور الأصيلة
              </span>
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent"></div>
            </span>
          </h1>

          <p
            className="text-amber-100/70 text-2xl max-w-3xl mx-auto leading-relaxed"
            style={{ fontFamily: "'Cairo', sans-serif" }}
          >
            رحلة عبر عالم الروائح الفاخرة والتراث العريق
          </p>
        </div>

        {/* ==================== Featured Blogs with Creative Layout ==================== */}
        <div className="mb-28">
          {/* First Blog - Large Featured */}
          <div className="mb-10 group relative">
            <div className="relative grid lg:grid-cols-2 gap-0 bg-gradient-to-br from-[#3d2817]/80 via-[#4a3425]/60 to-[#2d1f14]/80 rounded-[3rem] overflow-hidden border-2 border-amber-800/30 group-hover:border-amber-600/50">
              {/* Image Side */}
              <div className="relative h-96 lg:h-auto overflow-hidden">
                <PlaceholderImage type="blog" index={0} />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#3d2817]/90 lg:to-[#3d2817]/70"></div>
              </div>

              {/* Content Side */}
              <div className="p-12 flex flex-col justify-center relative">
                {/* Rating Badge */}
                <div className="inline-flex items-center gap-2 px-5 py-2 bg-amber-900/30  rounded-full border border-amber-700/40 mb-6 w-fit">
                  <FaStar className="text-amber-400 text-lg" />
                  <span className="text-amber-200 font-bold">
                    {featuredBlogs[0].rating}
                  </span>
                </div>

                {/* Author */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-amber-800 rounded-2xl flex items-center justify-center">
                    <GiPerfumeBottle className="text-white text-xl" />
                  </div>
                  <span
                    className="text-amber-400 text-sm font-semibold"
                    style={{ fontFamily: "'Cairo', sans-serif" }}
                  >
                    {featuredBlogs[0].author}
                  </span>
                </div>

                {/* Title */}
                <h2
                  className="text-5xl font-black text-white mb-6 leading-tight "
                  style={{ fontFamily: "'Aref Ruqaa', serif" }}
                >
                  {featuredBlogs[0].title}
                </h2>

                {/* Description */}
                <p
                  className="text-amber-100/60 text-xl leading-relaxed mb-8"
                  style={{ fontFamily: "'Cairo', sans-serif" }}
                >
                  {featuredBlogs[0].description}
                </p>

                {/* CTA */}
                <button className="group/btn inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold rounded-2xl w-fit shadow-xl hover:shadow-2xl hover:shadow-amber-600/40 hover:scale-105">
                  <span style={{ fontFamily: "'Cairo', sans-serif" }}>
                    اقرأ المزيد
                  </span>
                  <span>←</span>
                </button>
              </div>
            </div>
          </div>

          {/* Other Blogs - Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {featuredBlogs.slice(1).map((blog, index) => (
              <div key={blog.id} className="group relative">
                {/* Card */}
                <div className="relative h-full bg-gradient-to-br from-[#3d2817]/70 to-[#2d1f14]/90 rounded-[2rem] overflow-hidden border-2 border-amber-800/30 group-hover:border-amber-600/50">
                  {/* Image Section */}
                  <div className="relative h-72 overflow-hidden">
                    <PlaceholderImage type="blog" index={index + 1} />
                    {/* Rating Badge */}
                    <div className="absolute top-6 right-6 flex items-center gap-2 px-4 py-2.5 bg-[#1a0f0a]/90 rounded-2xl border border-amber-600/40 shadow-lg">
                      <FaStar className="text-amber-400" />
                      <span className="text-white font-bold">
                        {blog.rating}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    {/* Author */}
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-11 h-11 bg-gradient-to-br from-amber-600 to-amber-800 rounded-xl flex items-center justify-center">
                        <GiPerfumeBottle className="text-white text-lg" />
                      </div>
                      <span
                        className="text-amber-400/90 text-sm font-semibold"
                        style={{ fontFamily: "'Cairo', sans-serif" }}
                      >
                        {blog.author}
                      </span>
                    </div>

                    {/* Title */}
                    <h3
                      className="text-white text-3xl font-bold mb-4 leading-tight"
                      style={{ fontFamily: "'Aref Ruqaa', serif" }}
                    >
                      {blog.title}
                    </h3>

                    {/* Description */}
                    <p
                      className="text-amber-100/50 leading-relaxed mb-6"
                      style={{ fontFamily: "'Cairo', sans-serif" }}
                    >
                      {blog.description}
                    </p>

                    {/* Read More */}
                    <div className="flex items-center justify-between pt-6 border-t border-amber-800/30">
                      <button
                        className="text-amber-400 font-bold hover:text-amber-300 flex items-center gap-2"
                        style={{ fontFamily: "'Cairo', sans-serif" }}
                      >
                        <span>اقرأ المزيد</span>
                        <span>←</span>
                      </button>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <FaStar
                            key={i}
                            className={
                              i < Math.floor(blog.rating)
                                ? "text-amber-400"
                                : "text-amber-800/30"
                            }
                            size={14}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ==================== Testimonials Section ==================== */}
        <div className="relative py-20">
          {/* Background Decoration */}
          <div className="absolute inset-0 bg-gradient-to-r from-amber-900/5 via-amber-800/10 to-amber-900/5 rounded-[3rem]"></div>

          <div className="relative">
            {/* Section Title */}
            <div className="text-center mb-20">
              <div className="inline-block relative mb-6">
                
                <h2
                  className="relative text-6xl font-black text-white"
                  style={{ fontFamily: "'Aref Ruqaa', serif" }}
                >
                  آراء
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600">
                    عملائنا
                  </span>
                </h2>
              </div>
              <p
                className="text-amber-100/60 text-xl"
                style={{ fontFamily: "'Cairo', sans-serif" }}
              >
                تجارب حقيقية من محبي العطور الفاخرة
              </p>
            </div>

            {/* Testimonials Grid */}
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="relative group"
                  style={{ perspective: "1000px" }}
                >
                  {/* Quote Icon - Floating */}
                  <div className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-br from-amber-600 to-amber-800 rounded-3xl flex items-center justify-center shadow-2xl shadow-amber-900/50  z-20 border-2 border-amber-400/30">
                    <FaQuoteRight className="text-white text-2xl" />
                  </div>

                  {/* Card */}
                  <div className="relative bg-gradient-to-br from-[#3d2817]/80 to-[#2d1f14]/90 p-10 rounded-[2rem] border-2 border-amber-800/30 h-full  overflow-hidden">
                    {/* Background Pattern */}
                    <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
                      <GiPerfumeBottle className="text-amber-500 text-9xl rotate-12" />
                    </div>

                    {/* Stars */}
                    <div className="flex gap-1 mb-8 relative z-10">
                      {[...Array(testimonial.stars)].map((_, i) => (
                        <FaStar key={i} className="text-amber-400" size={20} />
                      ))}
                    </div>

                    {/* Feedback */}
                    <p
                      className="text-amber-50/80 text-lg leading-relaxed mb-8 italic relative z-10"
                      style={{ fontFamily: "'Scheherazade New', serif" }}
                    >
                      "{testimonial.feedback}"
                    </p>

                    {/* Name */}
                    <div className="flex items-center gap-4 pt-6 border-t border-amber-800/30 relative z-10">
                      <div className="w-14 h-14 bg-gradient-to-br from-amber-600 to-amber-800 rounded-2xl flex items-center justify-center shadow-lg">
                        <span
                          className="text-white font-black text-xl"
                          style={{ fontFamily: "'Cairo', sans-serif" }}
                        >
                          {testimonial.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p
                          className="text-white font-bold text-lg"
                          style={{ fontFamily: "'Cairo', sans-serif" }}
                        >
                          {testimonial.name}
                        </p>
                        <p className="text-amber-400/80 text-sm font-medium">
                          عميل مميز
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ==================== CTA Section ==================== */}
        <div className="mt-28 text-center">
          <div className="relative inline-block">
            {/* Button */}
            <button
              className="relative px-16 py-6 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 hover:from-amber-500 hover:via-amber-400 hover:to-amber-500 text-[#1a0f0a] font-black text-2xl rounded-[2rem] shadow-2xl hover:shadow-amber-500/60 flex items-center gap-4 border-2 border-amber-400/50 overflow-hidden group"
              style={{ fontFamily: "'Cairo', sans-serif" }}
            >
              {/* Content */}
              <GiPerfumeBottle className="text-3xl relative z-10" />
              <span className="relative z-10">تسوق الآن</span>
              <IoSparkles className="text-2xl relative z-10" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
