"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Star, ShoppingCart, Heart, ChevronLeft,
  Minus, Plus, Truck, Shield, RefreshCw, Info
} from "lucide-react";
import { products, categories, formatPrice } from "@/app/lib/mockData";
import { useCart } from "@/app/context/CartContext";
import ProductCard from "@/app/components/products/ProductCard";

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id === id);
  const [quantity, setQuantity] = useState(1);
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState<"desc" | "info" | "reviews">("desc");

  if (!product) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center gap-4 page-fade">
        <p className="text-5xl">🎂</p>
        <h1 className="text-2xl font-bold text-gray-700">Không tìm thấy sản phẩm</h1>
        <Link href="/products" className="btn-gold px-6 py-2.5 rounded-full text-sm">
          ← Quay lại cửa hàng
        </Link>
      </main>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    for (let i = 0; i < quantity; i++) addToCart(product);
    router.push("/cart");
  };

  return (
    <main className="min-h-screen page-fade" style={{ background: "var(--background)" }}>
      {/* Breadcrumb */}
      <div className="border-b border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-2 text-xs text-gray-400">
          <Link href="/" className="hover:text-[#C8A96A] transition">Trang chủ</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-[#C8A96A] transition">Sản phẩm</Link>
          <span>/</span>
          <span className="text-gray-600 font-medium">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          {/* LEFT – Image */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-amber-50 shadow-sm">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
              {product.badge && (
                <span className="absolute top-4 left-4 bg-[#C8A96A] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {product.badge}
                </span>
              )}
              <button
                onClick={() => setLiked(!liked)}
                className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center shadow-md hover:bg-white transition"
              >
                <Heart size={18} className={liked ? "fill-red-400 text-red-400" : "text-gray-400"} />
              </button>
            </div>
            {/* Thumbnail strip (decorative) */}
            <div className="flex gap-3">
              {[product.image, "/cake1.jpg", "/cake2.jpg"].map((src, i) => (
                <div key={i} className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 cursor-pointer transition ${i === 0 ? "border-[#C8A96A]" : "border-transparent hover:border-gray-300"}`}>
                  <Image src={src} alt="" fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT – Info */}
          <div className="flex flex-col">
            {/* Category tag */}
            <p className="text-xs text-[#C8A96A] font-bold tracking-[0.2em] uppercase mb-2">
              {categories.find((c) => c.slug === product.category)?.name}
            </p>

            <h1 className="text-3xl font-bold text-gray-800 mb-3 leading-tight" style={{ fontFamily: "var(--font-heading)" }}>
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={15}
                    className={i < Math.round(product.rating) ? "fill-amber-400 text-amber-400" : "text-gray-200 fill-gray-200"}
                  />
                ))}
              </div>
              <span className="text-sm font-semibold text-gray-700">{product.rating}</span>
              <span className="text-sm text-gray-400">({product.reviews} đánh giá)</span>
            </div>

            {/* Price */}
            <div className="mb-6">
              <span className="text-3xl font-bold text-[#C8A96A]">{formatPrice(product.basePrice)}</span>
              {product.isCustomizable && (
                <span className="ml-3 text-xs text-gray-400 italic">Giá có thể thay đổi theo yêu cầu</span>
              )}
            </div>

            {/* Short desc */}
            <p className="text-gray-500 text-sm leading-relaxed mb-6 border-l-2 border-[#C8A96A] pl-4">
              {product.description}
            </p>

            {/* Customizable note */}
            {product.isCustomizable && (
              <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 text-sm text-amber-800">
                <Info size={15} className="mt-0.5 shrink-0" />
                <span>Sản phẩm này có thể <strong>tùy chỉnh theo yêu cầu</strong> — chữ, màu sắc, thiết kế. Liên hệ qua Zalo sau khi đặt hàng.</span>
              </div>
            )}

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm font-medium text-gray-700">Số lượng:</span>
              <div className="flex items-center border border-gray-200 rounded-full overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-9 h-9 flex items-center justify-center text-gray-500 hover:bg-gray-100 transition"
                >
                  <Minus size={14} />
                </button>
                <span className="w-10 text-center text-sm font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-9 h-9 flex items-center justify-center text-gray-500 hover:bg-gray-100 transition"
                >
                  <Plus size={14} />
                </button>
              </div>
              <span className="text-sm text-gray-400">
                = <strong className="text-[#C8A96A]">{formatPrice(product.basePrice * quantity)}</strong>
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <button
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-full border-2 border-[#C8A96A] text-[#C8A96A] font-bold text-sm tracking-wide hover:bg-[#C8A96A] hover:text-white transition-all duration-200"
              >
                <ShoppingCart size={16} />
                {added ? "Đã thêm vào giỏ ✓" : "Thêm vào giỏ hàng"}
              </button>
              <button
                onClick={handleBuyNow}
                className="flex-1 btn-gold py-3.5 rounded-full text-sm tracking-wide"
              >
                Mua ngay
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 border-t border-gray-100 pt-6">
              {[
                { icon: <Truck size={18} />, label: "Giao hàng", sub: "Đơn từ 500k" },
                { icon: <Shield size={18} />, label: "An toàn", sub: "100% tươi ngon" },
                { icon: <RefreshCw size={18} />, label: "Bảo đảm", sub: "Hoàn tiền nếu lỗi" },
              ].map((b, i) => (
                <div key={i} className="flex flex-col items-center text-center gap-1.5 text-[#C8A96A]">
                  {b.icon}
                  <span className="text-xs font-bold text-gray-700">{b.label}</span>
                  <span className="text-[10px] text-gray-400">{b.sub}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-14">
          <div className="flex gap-0 border-b border-gray-200 mb-6">
            {(["desc", "info", "reviews"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 text-sm font-medium transition border-b-2 -mb-px ${
                  activeTab === tab
                    ? "border-[#C8A96A] text-[#C8A96A]"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab === "desc" && "Mô tả"}
                {tab === "info" && "Thông tin"}
                {tab === "reviews" && `Đánh giá (${product.reviews})`}
              </button>
            ))}
          </div>

          {activeTab === "desc" && (
            <div className="prose prose-sm max-w-none text-gray-600 leading-relaxed">
              <p>{product.description}</p>
              <p className="mt-4">
                Tất cả sản phẩm tại Witchy Bakery đều được làm thủ công mỗi ngày với nguyên liệu tươi sạch, không chất bảo quản. 
                Chúng tôi cam kết mang đến những chiếc bánh ngon nhất cho mọi dịp đặc biệt của bạn.
              </p>
              <ul className="mt-4 space-y-1 list-disc list-inside text-gray-500">
                <li>Kem tươi nguyên chất, không dầu thực vật</li>
                <li>Bột mì nhập khẩu cao cấp</li>
                <li>Trái cây tươi theo mùa từ Đà Lạt</li>
                <li>Không phẩm màu, không chất bảo quản</li>
              </ul>
            </div>
          )}

          {activeTab === "info" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              {[
                ["Danh mục", categories.find((c) => c.slug === product.category)?.name ?? ""],
                ["Có thể tùy chỉnh", product.isCustomizable ? "Có" : "Không"],
                ["Bảo quản", "Ngăn mát tủ lạnh, dùng trong 2 ngày"],
                ["Giao hàng", "Trong ngày hoặc đặt trước 24h"],
                ["Đặt hàng tối thiểu", "Đặt trước 1 ngày với bánh kem lớn"],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between py-3 border-b border-gray-100">
                  <span className="text-gray-400">{label}</span>
                  <span className="font-medium text-gray-700">{value}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="space-y-4">
              {[
                { name: "Ngọc Linh", rating: 5, date: "12/03/2025", text: "Bánh ngon lắm, kem tươi mịn, không ngọt quá. Giao hàng đúng giờ, đóng gói cẩn thận. Sẽ order lại!" },
                { name: "Minh Tuấn", rating: 5, date: "08/03/2025", text: "Sinh nhật vợ mình đặt bánh này. Vợ thích lắm, bánh đẹp và ngon hơn mình tưởng nhiều. Nhân viên tư vấn nhiệt tình." },
                { name: "Hà Phương", rating: 4, date: "01/03/2025", text: "Bánh ngon, mình order cho mẹ nhân ngày 8/3. Chỉ tiếc là hơi trễ hẹn 15 phút. Nhưng chất lượng thì ổn." },
              ].map((r, i) => (
                <div key={i} className="bg-white rounded-xl p-5 border border-gray-100">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">{r.name}</p>
                      <p className="text-xs text-gray-400">{r.date}</p>
                    </div>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} size={12} className={j < r.rating ? "fill-amber-400 text-amber-400" : "fill-gray-200 text-gray-200"} />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{r.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800" style={{ fontFamily: "var(--font-heading)" }}>
                Sản phẩm tương tự
              </h2>
              <Link href="/products" className="text-sm text-[#C8A96A] font-medium hover:underline flex items-center gap-1">
                Xem tất cả <ChevronLeft size={14} className="rotate-180" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
