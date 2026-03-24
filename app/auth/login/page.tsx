"use client";

import { useState } from "react";
import { Phone, Lock, Mail } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#f3efe9] flex items-center justify-center">
      
      {/* KHUNG (CARD) */}
      <div className="w-full max-w-md bg-white rounded-xl shadow-xl px-6 py-8 relative">

        {/* Header */}
        <p className="text-gray-800 text-base mb-6">Đăng nhập</p>

        <h1 className="text-3xl font-serif text-gray-800 mb-6">
          Witchy Bakery chào bạn trở lại.
        </h1>

        <p className="text-sm text-gray-500 mb-8">
          Bạn chưa có tài khoản?{" "}
          <Link
            href="/auth/register"
            className="text-[#c8a46b] hover:underline"
          >
            Tạo tài khoản
          </Link>
        </p>

        {/* Phone */}
        <div className="flex items-center border-b border-[#d6c2a3] pb-3 mb-8">
          <Mail size={18} className="text-[#c8a46b] mr-3" />
          <input
            type="Emai"
            placeholder="Nhập Email"
            className="w-full bg-transparent outline-none placeholder:text-[#c8a46b] text-gray-800 text-sm"
          />
        </div>

        {/* Password */}
        <div className="flex items-center border-b border-[#d6c2a3] pb-3 mb-8">
          <Lock size={18} className="text-[#c8a46b] mr-3" />
          <input
            type="Password"
            placeholder="Nhập mật khẩu"
            className="w-full bg-transparent outline-none placeholder:text-[#c8a46b] text-gray-800 text-sm"
          />
        </div>

        {/* Forgot */}
        <div className="text-right mt-2 mb-6">
          <Link
            href="/auth/forgot-password"
            className="text-sm text-[#c8a46b] cursor-pointer hover:underline"
          >
            Quên mật khẩu?
          </Link>
        </div>

        {/* Remember */}
        <div className="flex items-center mb-8">
          <input
            type="checkbox"
            className="w-4 h-4 accent-[#c8a46b]"
          />
          <span className="ml-3 text-sm text-gray-700">
            Ghi nhớ mật khẩu cho lần sau
          </span>
        </div>

        {/* Button */}
        <button className="w-full bg-[#1c1a17] text-white py-4 rounded-md font-semibold tracking-wide hover:opacity-90 transition">
          ĐĂNG NHẬP
        </button>
      </div>
    </div>
  );
}