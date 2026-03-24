"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, ShoppingCart, Heart } from "lucide-react";
import { Product, formatPrice } from "@/app/lib/mockData";
import { useCart } from "@/app/context/CartContext";
import { useState } from "react";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const [liked, setLiked] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <Link href={`/products/${product.id}`}>
      <div className="product-card bg-white rounded-2xl overflow-hidden border border-gray-100 group cursor-pointer">
        {/* Image */}
        <div className="relative h-52 overflow-hidden bg-amber-50">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Badge */}
          {product.badge && (
            <span className="absolute top-3 left-3 bg-[#C8A96A] text-white text-[10px] font-bold px-2.5 py-1 rounded-full tracking-wider uppercase">
              {product.badge}
            </span>
          )}
          {/* Wishlist */}
          <button
            onClick={(e) => { e.preventDefault(); setLiked(!liked); }}
            className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center shadow-sm hover:bg-white transition opacity-0 group-hover:opacity-100"
          >
            <Heart
              size={14}
              className={liked ? "fill-red-400 text-red-400" : "text-gray-400"}
            />
          </button>
          {/* Quick add */}
          <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button
              onClick={handleAddToCart}
              className="w-full py-3 flex items-center justify-center gap-2 text-sm font-bold tracking-wide text-white"
              style={{ background: added ? "#5a9e6f" : "#C8A96A" }}
            >
              <ShoppingCart size={15} />
              {added ? "Đã thêm! ✓" : "Thêm vào giỏ"}
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <p className="text-xs text-[#C8A96A] font-semibold tracking-wider uppercase mb-1">
            {product.category === "banh-kem" && "Bánh kem"}
            {product.category === "banh-kem-mini" && "Bánh kem mini"}
            {product.category === "topping" && "Topping"}
            {product.category === "do-uong" && "Đồ uống"}
          </p>
          <h3 className="font-semibold text-gray-800 mb-1 text-[15px] leading-snug line-clamp-2" style={{ fontFamily: "var(--font-heading)" }}>
            {product.name}
          </h3>
          <p className="text-xs text-gray-400 line-clamp-2 mb-3 leading-relaxed">
            {product.description}
          </p>

          <div className="flex items-center justify-between">
            <span className="text-[#C8A96A] font-bold text-base">
              {formatPrice(product.basePrice)}
            </span>
            <div className="flex items-center gap-1">
              <Star size={12} className="fill-amber-400 text-amber-400" />
              <span className="text-xs text-gray-500">{product.rating} ({product.reviews})</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
