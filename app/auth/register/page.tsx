"use client";

import Link from "next/link";
import { User, Mail, Phone, Lock } from "lucide-react";
import { useState } from "react";

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-[#f3efe9] flex items-center justify-center">
      
      {/* CARD */}
      <div className="w-full max-w-md bg-white rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.1)] px-6 py-8 relative">

        {/* Title nhỏ */}
        <p className="text-gray-800 text-base mb-6">Đăng ký</p>

        {/* Title lớn */}
        <h1 className="text-3xl font-serif text-gray-800 mb-6">
          Tạo tài khoản mới.
        </h1>

        <p className="text-sm text-gray-500 mb-8">
          Bạn đã có tài khoản?{" "}
          <Link
            href="/auth/login"
            className="text-[#c8a46b] hover:underline"
          >
            Đăng nhập
          </Link>
        </p>

        {/* FORM */}
        <form className="flex flex-col">

          {/* Name */}
          <div className="flex items-center border-b border-[#d6c2a3] pb-3 mb-8">
            <User size={18} className="text-[#c8a46b] mr-3" />
            <input
              type="text"
              placeholder="Họ và tên"
              className="w-full bg-transparent outline-none placeholder:text-[#c8a46b] text-gray-800 text-sm"
            />
          </div>

          {/* Email */}
          <div className="flex items-center border-b border-[#d6c2a3] pb-3 mb-8">
            <Mail size={18} className="text-[#c8a46b] mr-3" />
            <input
              type="email"
              placeholder="Email"
              className="w-full bg-transparent outline-none placeholder:text-[#c8a46b] text-gray-800 text-sm"
            />
          </div>

          {/* Phone */}
          <div className="flex items-center border-b border-[#d6c2a3] pb-3 mb-8">
            <Phone size={18} className="text-[#c8a46b] mr-3" />
            <input
              type="text"
              placeholder="Số điện thoại"
              className="w-full bg-transparent outline-none placeholder:text-[#c8a46b] text-gray-800 text-sm"
            />
          </div>

          {/* Password */}
          <div className="flex items-center border-b border-[#d6c2a3] pb-3 mb-8">
            <Lock size={18} className="text-[#c8a46b] mr-3" />
            <input
              type="password"
              placeholder="Mật khẩu"
              className="w-full bg-transparent outline-none placeholder:text-[#c8a46b] text-gray-800 text-sm"
            />
          </div>

          {/* Confirm Password */}
          <div className="flex items-center border-b border-[#d6c2a3] pb-3 mb-10">
            <Lock size={18} className="text-[#c8a46b] mr-3" />
            <input
              type="password"
              placeholder="Xác nhận mật khẩu"
              className="w-full bg-transparent outline-none placeholder:text-[#c8a46b] text-gray-800 text-sm"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-[#1c1a17] text-white py-4 rounded-md font-semibold tracking-wide hover:opacity-90 transition"
          >
            ĐĂNG KÝ
          </button>

        </form>
      </div>
    </div>
  );
}