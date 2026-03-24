"use client";

import Link from "next/link";
import { Search, ShoppingBag, User } from "lucide-react";
import { useCart } from "@/app/context/CartContext";

export default function Header() {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-9 z-40 w-full border-b bg-white shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4">
        <div className="flex flex-col items-center leading-tight text-[#C8A96A]">
          <span className="text-xs tracking-widest font-light">the</span>
          <Link href="/">
            <span className="md:text-3xl font-bold uppercase tracking-wider">
              WitchyBakery
            </span>
          </Link>
          <span className="text-[10px] tracking-[0.3em] text-gray-400 mt-0.5">
            ORIGINAL VIETNAM
          </span>
        </div>

        <nav className="hidden md:flex pr-30 gap-10 text-gray-700 text-sm">
          <Link href="/products" className="relative group">
            <span className="group-hover:text-[#C8A96A] transition">Sản phẩm</span>
            <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[#C8A96A] group-hover:w-full transition-all duration-300"></span>
          </Link>
          <Link href="/news" className="relative group">
            <span className="group-hover:text-[#C8A96A] transition">Tin tức & bài viết</span>
            <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[#C8A96A] group-hover:w-full transition-all duration-300"></span>
          </Link>
          <Link href="/about" className="relative group">
            <span className="group-hover:text-[#C8A96A] transition">Về chúng tôi</span>
            <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[#C8A96A] group-hover:w-full transition-all duration-300"></span>
          </Link>
          <Link href="/contact" className="relative group">
            <span className="group-hover:text-[#C8A96A] transition">Liên hệ</span>
            <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[#C8A96A] group-hover:w-full transition-all duration-300"></span>
          </Link>
          <Link href="/maplocation" className="relative group">
            <span className="group-hover:text-[#C8A96A] transition">Cửa hàng</span>
            <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[#C8A96A] group-hover:w-full transition-all duration-300"></span>
          </Link>
        </nav>

        <div className="flex items-center gap-10">
          <Link href="/auth/login" className="relative group">
            <span className="group-hover:text-[#C8A96A] text-gray-500 transition">
              <User size={20} />
            </span>
            <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[#C8A96A] group-hover:w-full transition-all duration-300"></span>
          </Link>

          <Link href="/cart" className="relative group">
            <span className="group-hover:text-[#C8A96A] text-gray-500 transition">
              <ShoppingBag size={20} />
            </span>
            <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[#C8A96A] group-hover:w-full transition-all duration-300"></span>
                {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#C8A96A] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {totalItems > 9 ? "9+" : totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
