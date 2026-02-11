import { useRef, useState } from "react";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { Badge } from "../../components/ui/badge";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import {
  useAddProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useGetProductsQuery,
} from "../../store/UpdataProductSlice";

interface IItem {
  name: string;
  description: string;
  original_price: string;
  discount: number;
  stock: number;
  categories: string[];
  tags: string[];
  final_price?: string;
  img: File[];
}

export default function EditProductPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [editopen, setEditopen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const { data: items = [], isLoading, refetch } = useGetProductsQuery();

  const [addProduct, { isLoading: isAdding, isSuccess: isAddSuccess }] =
    useAddProductMutation();
  const [updateProduct, { isLoading: isUpdating, isSuccess: isUpdateSuccess }] =
    useUpdateProductMutation();
  const [deleteProduct] = useDeleteProductMutation();

  const [form, setForm] = useState<IItem>({
    name: "",
    description: "",
    original_price: "",
    discount: 0,
    stock: 0,
    categories: [],
    tags: [],
    final_price: "0",
    img: [],
  });

  const handleDelete = async (id: number) => {
    try {
      await deleteProduct(id).unwrap();
    } catch (error) {
      // Handle error
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setForm((prev) => ({ ...prev, img: Array.from(e.target.files!) }));
    }
  };

  const handleChangePrice = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;

    setForm((prev) => {
      const updated = { ...prev, [name]: value };

      const original = parseFloat(updated.original_price) || 0;
      const discount = parseFloat(updated.discount.toString()) || 0;

      const final = original - (original * discount) / 100;

      return { ...updated, final_price: final.toFixed(2) };
    });
  };

  const handleSave = async () => {
    try {
      if (editopen && editingId) {
        await updateProduct({
          id: editingId,
          data: form,
        }).unwrap();
      } else {
        await addProduct(form).unwrap();
      }

      setForm({
        name: "",
        description: "",
        original_price: "",
        discount: 0,
        stock: 0,
        categories: [],
        tags: [],
        final_price: "0",
        img: [],
      });
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      setEditopen(false);
      setEditingId(null);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const handleEditClick = (item: any) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setEditopen(true);
    setEditingId(item.id);
    setForm({
      name: item.name,
      description: item.description,
      original_price: item.original_price,
      discount: item.discount,
      stock: item.stock,
      categories: item.categories || [],
      tags: item.tags || [],
      final_price: item.final_price,
      img: [],
    });
  };

const categoriesList = [
  "الأكثر مبيعًا",
  "رجالي",
  "نسائي",
  "للجنسين",
  "شرقي",
  "خشبي",
  "زهري",
  "حمضي",
  "بحري",
  "عطور فاخرة",
  "عروض وخصومات",
  "ميني سايز",
];
const tagsList = [
  "عود",
  "مسك",
  "عنبر",
  "فانيليا",
  "ورد",
  "جلد",
  "منعش",
  "شتوي",
  "صيفي",
  "مسائي",
  "يومي",
  "فاخر",
  "قوي",
  "ناعم",
];


  return (
    <div
      className="min-h-screen relative overflow-hidden"
      dir="rtl"
    >
      <div className="relative max-w-[1800px] mx-auto px-6 lg:px-12 py-16">
        {/* ======= HEADER ======= */}
        <div
          className="mb-16 text-center relative"
        >
          <div
            className="inline-block mb-6"
          >
            <div className="relative">
              <h1
                className="text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight mb-4"
                style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
              >
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] via-[#f4d03f] to-[#d4af37] bg-[length:200%_auto] animate-gradient">
                  لوحة إدارة المنتجات
                </span>
              </h1>
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-48 h-1.5 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent rounded-full"></div>
            </div>
          </div>

          <p
            className="text-xl lg:text-2xl text-[#d4af37]/80 font-medium"
            style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
          >
            إدارة منتجاتك بسهولة ومرونة
          </p>
        </div>

        {/* ======= FORM ======= */}
        <div
        >
          <Card className="rounded-3xl shadow-2xl  bg-[#1a0f0a]/80 border-2 border-[#d4af37]/30 mb-16 overflow-hidden hover:border-[#d4af37]/60 -colors -500">
            <div className="relative bg-gradient-to-r from-[#d4af37] via-[#c9a647] to-[#b8941f] p-8 overflow-hidden">
              <h2
                className="relative z-10 text-3xl lg:text-4xl font-black text-[#1a0f0a] flex items-center gap-4"
                style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
              >
                <span className="w-14 h-14 bg-white/30 rounded-2xl flex items-center justify-center shadow-lg text-3xl">
                  {editopen ? "✏️" : "➕"}
                </span>
                {editopen ? "تعديل منتج" : "إضافة منتج جديد"}
              </h2>
            </div>

            <CardContent className="space-y-8 p-8 lg:p-10">
              {/* Name */}
              <div
                className="space-y-3"
              >
                <label
                  className="font-bold text-[#d4af37] text-sm uppercase tracking-wide flex items-center gap-2"
                  style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                >
                  <span className="w-2.5 h-2.5 bg-gradient-to-r from-[#d4af37] to-[#f4d03f] rounded-full shadow-lg"></span>
                  اسم المنتج
                </label>
                <Input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="أدخل اسم المنتج..."
                  className="border-2 border-[#d4af37]/30 bg-[#0a0503]/50 text-white placeholder:text-gray-500 h-14 rounded-2xl focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20 -all"
                  style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                />
              </div>

              {/* Description */}
              <div
                className="space-y-3"
              >
                <label
                  className="font-bold text-[#d4af37] text-sm uppercase tracking-wide flex items-center gap-2"
                  style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                >
                  <span className="w-2.5 h-2.5 bg-gradient-to-r from-[#d4af37] to-[#f4d03f] rounded-full shadow-lg"></span>
                  الوصف
                </label>
                <Textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="اكتب وصف المنتج..."
                  className="border-2 border-[#d4af37]/30 bg-[#0a0503]/50 text-white placeholder:text-gray-500 min-h-[140px] rounded-2xl resize-none focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20 -all"
                  style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                />
              </div>

              {/* Categories + Tags */}
              <div className="grid md:grid-cols-2 gap-8">
                <div
                  className="space-y-3"
                >
                  <label
                    className="font-bold text-[#d4af37] text-sm uppercase tracking-wide flex items-center gap-2"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  >
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-[#d4af37] to-[#f4d03f] rounded-full shadow-lg"></span>
                    التصنيفات
                  </label>
                  <Select
                    value={undefined}
                    onValueChange={(val) =>
                      setForm((prev) => ({
                        ...prev,
                        categories: prev.categories.includes(val)
                          ? prev.categories
                          : [...prev.categories, val],
                      }))
                    }
                  >
                    <SelectTrigger className="h-14 rounded-2xl border-2 border-[#d4af37]/30 bg-[#0a0503]/50 text-white focus:border-[#d4af37]">
                      <SelectValue placeholder="اختر التصنيفات" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {categoriesList.map((cat) => (
                          <SelectItem key={cat} value={cat}>
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  <div className="flex flex-wrap gap-2 mt-4">
                    
                      {form.categories.map((cat, i) => (
                        <div
                          key={i}
                        >
                          <Badge
                            className="bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-[#1a0f0a] cursor-pointer hover:from-[#f4d03f] hover:to-[#d4af37] px-5 py-2.5 text-sm font-bold shadow-lg hover:shadow-xl -all"
                            style={{
                              fontFamily: '"Cairo", "Tajawal", sans-serif',
                            }}
                            onClick={() =>
                              setForm((prev) => ({
                                ...prev,
                                categories: prev.categories.filter(
                                  (c) => c !== cat,
                                ),
                              }))
                            }
                          >
                            {cat} ✕
                          </Badge>
                        </div>
                      ))}
                    
                  </div>
                </div>

                <div
                  className="space-y-3"
                >
                  <label
                    className="font-bold text-[#d4af37] text-sm uppercase tracking-wide flex items-center gap-2"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  >
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-[#b8941f] to-[#8b6914] rounded-full shadow-lg"></span>
                    الوسوم
                  </label>
                  <Select
                    value={undefined}
                    onValueChange={(val) =>
                      setForm((prev) => ({
                        ...prev,
                        tags: prev.tags.includes(val)
                          ? prev.tags
                          : [...prev.tags, val],
                      }))
                    }
                  >
                    <SelectTrigger className="h-14 rounded-2xl border-2 border-[#d4af37]/30 bg-[#0a0503]/50 text-white focus:border-[#d4af37]">
                      <SelectValue placeholder="اختر الوسوم" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {tagsList.map((tag) => (
                          <SelectItem key={tag} value={tag}>
                            {tag}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  <div className="flex flex-wrap gap-2 mt-4">
                    
                      {form.tags.map((tag, i) => (
                        <div
                          key={i}
                        >
                          <Badge
                            className="bg-gradient-to-r from-[#b8941f] to-[#8b6914] text-white cursor-pointer hover:from-[#8b6914] hover:to-[#d4af37] px-5 py-2.5 text-sm font-bold shadow-lg hover:shadow-xl -all"
                            style={{
                              fontFamily: '"Cairo", "Tajawal", sans-serif',
                            }}
                            onClick={() =>
                              setForm((prev) => ({
                                ...prev,
                                tags: prev.tags.filter((t) => t !== tag),
                              }))
                            }
                          >
                            #{tag} ✕
                          </Badge>
                        </div>
                      ))}
                    
                  </div>
                </div>
              </div>

              {/* Prices */}
              <div className="grid md:grid-cols-2 gap-8">
                <div
                  className="space-y-3"
                >
                  <label
                    className="font-bold text-[#d4af37] text-sm uppercase tracking-wide flex items-center gap-2"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  >
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-[#d4af37] to-[#f4d03f] rounded-full shadow-lg"></span>
                    السعر الأصلي
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#d4af37] font-bold text-lg">
                      ر.س
                    </span>
                    <Input
                      name="original_price"
                      type="number"
                      value={form.original_price}
                      onChange={handleChangePrice}
                      placeholder="0.00"
                      className="border-2 border-[#d4af37]/30 bg-[#0a0503]/50 text-white h-16 rounded-2xl pl-20 text-lg font-semibold focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20 -all"
                      style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                    />
                  </div>
                </div>

                <div
                  className="space-y-3"
                >
                  <label
                    className="font-bold text-[#d4af37] text-sm uppercase tracking-wide flex items-center gap-2"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  >
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-[#b8941f] to-[#8b6914] rounded-full shadow-lg"></span>
                    السعر النهائي
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#d4af37] font-bold text-lg">
                      ر.س
                    </span>
                    <Input
                      value={form.final_price}
                      disabled
                      className="border-2 border-[#d4af37]/50 bg-gradient-to-r from-[#d4af37]/10 to-[#b8941f]/10 text-[#d4af37] h-16 rounded-2xl pl-20 text-lg font-black"
                      style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                    />
                  </div>
                </div>
              </div>

              {/* Discount + Stock */}
              <div className="grid md:grid-cols-2 gap-8">
                <div
                  className="space-y-3"
                >
                  <label
                    className="font-bold text-orange-400 text-sm uppercase tracking-wide flex items-center gap-2"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  >
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-orange-500 to-red-500 rounded-full shadow-lg"></span>
                    الخصم (%)
                  </label>
                  <div className="relative">
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-orange-400 font-bold text-lg">
                      %
                    </span>
                    <Input
                      name="discount"
                      type="number"
                      value={form.discount}
                      onChange={handleChangePrice}
                      placeholder="0"
                      className="border-2 border-orange-500/30 bg-[#0a0503]/50 text-white h-16 rounded-2xl pr-12 text-lg font-semibold focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 -all"
                      style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                    />
                  </div>
                </div>

                <div
                  className="space-y-3"
                >
                  <label
                    className="font-bold text-purple-400 text-sm uppercase tracking-wide flex items-center gap-2"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  >
                    <span className="w-2.5 h-2.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-lg"></span>
                    المخزون
                  </label>
                  <Input
                    name="stock"
                    type="number"
                    value={form.stock}
                    onChange={handleChange}
                    placeholder="الكمية المتوفرة"
                    className="border-2 border-purple-500/30 bg-[#0a0503]/50 text-white h-16 rounded-2xl text-lg font-semibold focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 -all"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  />
                </div>
              </div>

              {/* File Upload */}
              <div
                className="space-y-3"
              >
                <label
                  className="font-bold text-pink-400 text-sm uppercase tracking-wide flex items-center gap-2"
                  style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                >
                  <span className="w-2.5 h-2.5 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full shadow-lg"></span>
                  صور المنتج
                </label>
                <div className="relative">
                  <Input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleFileChange}
                    className="border-2 border-pink-500/30 bg-[#0a0503]/50 text-white h-16 rounded-2xl focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 -all file:mr-4 file:py-3 file:px-6 file:rounded-full file:border-0 file:bg-gradient-to-r file:from-pink-500 file:to-rose-500 file:text-white file:font-bold file:shadow-lg hover:file:shadow-xl file:-all"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-4 pt-6">
                <button
                  onClick={handleSave}
                  disabled={isAdding || isUpdating}
                  className="flex-1 py-5 rounded-2xl bg-gradient-to-r from-[#d4af37] via-[#b8941f] to-[#8b6914] text-[#1a0f0a] text-lg font-black shadow-2xl hover:shadow-[#d4af37]/50 disabled:opacity-40 disabled:cursor-not-allowed -all"
                  style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                >
                  {isAdding || isUpdating
                    ? "⏳ جاري الحفظ..."
                    : editopen
                      ? "✓ تحديث المنتج"
                      : "✓ حفظ المنتج"}
                </button>

                {editopen && (
                  <button
                    onClick={() => {
                      setEditopen(false);
                      setEditingId(null);
                      setForm({
                        name: "",
                        description: "",
                        original_price: "",
                        discount: 0,
                        stock: 0,
                        categories: [],
                        tags: [],
                        final_price: "0",
                        img: [],
                      });
                    }}
                    className="px-10 py-5 rounded-2xl bg-gradient-to-r from-gray-600 to-gray-700 text-white font-black shadow-xl hover:shadow-2xl -all"
                    style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                  >
                    ✕ إلغاء
                  </button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* PRODUCTS LIST */}
        <div className="space-y-8">
          <div
          >
            <h2
              className="text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#d4af37] to-[#b8941f] mb-2 flex items-center gap-4"
              style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
            >
              <span className="w-14 h-14 bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-[#1a0f0a] rounded-2xl flex items-center justify-center shadow-xl text-2xl">
                📦
              </span>
              قائمة المنتجات
            </h2>
            <p
              className="text-[#d4af37]/70 text-lg mr-[72px]"
              style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
            >
              {items.length} منتج متوفر
            </p>
          </div>

          <div className="grid gap-6">
            <>
              {items.map((item: any, index: number) => (
                <div
                  key={item.id}
                >
                  <Card className="p-8 border-2 border-[#d4af37]/30 bg-[#1a0f0a]/70 shadow-2xl hover:shadow-[#d4af37]/20 hover:border-[#d4af37]/60 rounded-3xl flex flex-col md:flex-row items-start gap-8 -all -500 overflow-hidden relative group">
                    {/* Decorative glow */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37]/5 via-transparent to-[#b8941f]/5 opacity-0 group-hover:opacity-100 -opacity -500"></div>

                    {/* ========== Image ========== */}
                    <div
                      className="relative w-32 h-32 rounded-2xl overflow-hidden border-4 border-[#d4af37]/50 shadow-2xl flex-shrink-0 group-hover:border-[#d4af37] -colors -300"
                    >
                      <img
                        src={item.img_url || "/placeholder.png"}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                    </div>

                    {/* ========== Info Section ========== */}
                    <div className="flex-1 space-y-4 relative z-10">
                      <div className="flex items-start justify-between gap-4 flex-wrap">
                        <h3
                          className="text-2xl lg:text-3xl font-black text-[#d4af37] flex items-center gap-3"
                          style={{
                            fontFamily: '"Cairo", "Tajawal", sans-serif',
                          }}
                        >
                          {item.name}
                          {item.stock < 10 && (
                            <span
                              className="text-xs bg-gradient-to-r from-red-600 to-pink-600 text-white px-3 py-1.5 rounded-full font-bold shadow-lg"
                            >
                              ⚠️ مخزون منخفض!
                            </span>
                          )}
                        </h3>
                      </div>

                      <p
                        className="text-gray-400 text-base leading-relaxed"
                        style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                      >
                        {item.description}
                      </p>

                      {/* Prices */}
                      <div className="flex flex-wrap gap-3">
                        <Badge className="bg-gradient-to-r from-[#d4af37] to-[#b8941f] text-[#1a0f0a] px-5 py-2.5 text-lg font-black shadow-lg">
                          {item.final_price} ر.س
                        </Badge>
                        <Badge className="bg-gray-700 text-gray-400 line-through px-5 py-2.5 text-lg font-semibold">
                          {item.original_price} ر.س
                        </Badge>
                        {item.discount > 0 && (
                          <Badge className="bg-gradient-to-r from-orange-600 to-red-600 text-white px-5 py-2.5 text-lg font-black shadow-lg animate-pulse">
                            -{item.discount}%
                          </Badge>
                        )}
                      </div>

                      {/* Stock */}
                      <div>
                        <Badge
                          className={`px-5 py-2.5 text-sm font-bold ${
                            item.stock > 50
                              ? "bg-green-900/50 text-green-300 border-2 border-green-500/50"
                              : item.stock > 10
                                ? "bg-yellow-900/50 text-yellow-300 border-2 border-yellow-500/50"
                                : "bg-red-900/50 text-red-300 border-2 border-red-500/50"
                          }`}
                          style={{
                            fontFamily: '"Cairo", "Tajawal", sans-serif',
                          }}
                        >
                          📦 المخزون: {item.stock}
                        </Badge>
                      </div>

                      {/* Categories */}
                      {item.categories && item.categories.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {item.categories.map((cat: string, i: number) => (
                            <Badge
                              key={i}
                              className="bg-[#d4af37]/10 text-[#d4af37] px-4 py-2 border-2 border-[#d4af37]/30 font-semibold"
                              style={{
                                fontFamily: '"Cairo", "Tajawal", sans-serif',
                              }}
                            >
                              {cat}
                            </Badge>
                          ))}
                        </div>
                      )}

                      {/* Tags */}
                      {item.tags && item.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {item.tags.map((tag: string, i: number) => (
                            <Badge
                              key={i}
                              className="bg-blue-900/30 text-blue-300 px-4 py-2 border-2 border-blue-500/30 font-semibold"
                              style={{
                                fontFamily: '"Cairo", "Tajawal", sans-serif',
                              }}
                            >
                              #{tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* ========== Action Buttons ========== */}
                    <div className="flex md:flex-col gap-3 flex-shrink-0 relative z-10">
                      <button
                        onClick={() => handleEditClick(item)}
                        className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-2xl font-bold shadow-xl hover:shadow-2xl -all"
                        style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                      >
                        ✏️ تعديل
                      </button>

                      <button
                        onClick={() => handleDelete(item.id)}
                        className="bg-gradient-to-r from-red-600 to-pink-600 text-white px-8 py-4 rounded-2xl font-bold shadow-xl hover:shadow-2xl -all"
                        style={{ fontFamily: '"Cairo", "Tajawal", sans-serif' }}
                      >
                        🗑️ حذف
                      </button>
                    </div>
                  </Card>
                </div>
              ))}
            </>
          </div>
        </div>
      </div>
    </div>
  );
}
