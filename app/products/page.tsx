"use client";

import { useState, useMemo } from "react";
import { SlidersHorizontal, Search, X } from "lucide-react";
import { products, categories, toppingSubCategories, formatPrice } from "@/app/lib/mockData";
import ProductCard from "@/app/components/products/ProductCard";

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeToppingSub, setActiveToppingSub] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState("default");
  const [searchQuery, setSearchQuery] = useState("");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000000);

  const filtered = useMemo(() => {
    let list = products;

    // Category
    if (activeCategory !== "all") {
      list = list.filter((p) => p.category === activeCategory);
    }

    // Topping sub (simplified – filter by name match)
    if (activeCategory === "topping" && activeToppingSub) {
      const map: Record<string, string[]> = {
        dau: ["dâu", "Dâu"],
        kiwi: ["kiwi", "Kiwi"],
        nho: ["nho", "Nho"],
        xoai: ["xoài", "Xoài", "Xoai"],
      };
      const keywords = map[activeToppingSub] ?? [];
      list = list.filter((p) =>
        keywords.some((k) => p.name.toLowerCase().includes(k.toLowerCase()))
      );
    }

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      );
    }

    // Price
    list = list.filter((p) => p.basePrice >= minPrice && p.basePrice <= maxPrice);

    // Sort
    if (sortBy === "price-asc") list = [...list].sort((a, b) => a.basePrice - b.basePrice);
    if (sortBy === "price-desc") list = [...list].sort((a, b) => b.basePrice - a.basePrice);
    if (sortBy === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    if (sortBy === "reviews") list = [...list].sort((a, b) => b.reviews - a.reviews);

    return list;
  }, [activeCategory, activeToppingSub, sortBy, searchQuery, minPrice, maxPrice]);

  return (
    <main className="min-h-screen page-fade" style={{ background: "var(--background)" }}>
      {/* Hero Banner */}
      <div className="relative bg-[#fdf6ec] border-b border-amber-100 py-14">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-xs tracking-[0.3em] text-[#C8A96A] uppercase mb-3 font-semibold">
            Witchy Bakery
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4" style={{ fontFamily: "var(--font-heading)" }}>
            Cửa hàng bánh kem
          </h1>
          <p className="text-gray-500 max-w-md mx-auto text-sm leading-relaxed">
            Tất cả sản phẩm được làm thủ công mỗi ngày — từ bánh kem đến topping trái cây tươi.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Search bar */}
        <div className="relative max-w-lg mx-auto mb-8">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Tìm kiếm sản phẩm..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-10 py-3 rounded-full border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C8A96A]/40 focus:border-[#C8A96A]"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-3 justify-center mb-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.slug);
                setActiveToppingSub(null);
              }}
              className={`cat-pill px-5 py-2 rounded-full text-sm font-medium ${
                activeCategory === cat.slug ? "active" : "bg-white text-gray-600"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Topping sub-categories */}
        {activeCategory === "topping" && (
          <div className="flex flex-wrap gap-2 justify-center mb-6">
            {toppingSubCategories.map((sub) => (
              <button
                key={sub.id}
                onClick={() => setActiveToppingSub(activeToppingSub === sub.id ? null : sub.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  activeToppingSub === sub.id
                    ? "bg-[#C8A96A]/10 border-[#C8A96A] text-[#C8A96A]"
                    : "bg-white border-gray-200 text-gray-500 hover:border-[#C8A96A]"
                }`}
              >
                {sub.emoji} {sub.name}
              </button>
            ))}
          </div>
        )}

        {/* Toolbar */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-gray-500">
            Tìm thấy <span className="font-semibold text-gray-800">{filtered.length}</span> sản phẩm
          </p>
          <div className="flex items-center gap-3">
            <SlidersHorizontal size={15} className="text-gray-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-[#C8A96A]/30"
            >
              <option value="default">Mặc định</option>
              <option value="price-asc">Giá: Thấp → Cao</option>
              <option value="price-desc">Giá: Cao → Thấp</option>
              <option value="rating">Đánh giá cao nhất</option>
              <option value="reviews">Nhiều đánh giá nhất</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-5xl mb-4">🎂</p>
            <p className="font-medium">Không tìm thấy sản phẩm phù hợp</p>
            <p className="text-sm mt-1">Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
