"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag, ChevronLeft, Tag } from "lucide-react";
import { useCart } from "@/app/context/CartContext";
import { formatPrice } from "@/app/lib/mockData";
import { useState } from "react";

const SHIPPING_THRESHOLD = 500000;
const SHIPPING_FEE = 30000;

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart();
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState("");

  const discount = couponApplied ? Math.floor(totalPrice * 0.1) : 0;
  const shippingFee = totalPrice >= SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const finalTotal = totalPrice - discount + shippingFee;

  const handleCoupon = () => {
    if (coupon.trim().toUpperCase() === "WITCHY10") {
      setCouponApplied(true);
      setCouponError("");
    } else {
      setCouponError("Mã giảm giá không hợp lệ hoặc đã hết hạn.");
      setCouponApplied(false);
    }
  };

  if (items.length === 0) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center gap-5 page-fade" style={{ background: "var(--background)" }}>
        <div className="text-center">
          <div className="w-24 h-24 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-5">
            <ShoppingBag size={36} className="text-[#C8A96A]" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2" style={{ fontFamily: "var(--font-heading)" }}>
            Giỏ hàng của bạn đang trống
          </h1>
          <p className="text-gray-400 text-sm mb-6">Hãy khám phá những chiếc bánh ngon của chúng tôi nhé!</p>
          <Link
            href="/products"
            className="btn-gold inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm"
          >
            <ShoppingBag size={15} />
            Khám phá sản phẩm
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen page-fade" style={{ background: "var(--background)" }}>
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800" style={{ fontFamily: "var(--font-heading)" }}>
              Giỏ hàng
            </h1>
            <p className="text-sm text-gray-400 mt-0.5">{items.length} sản phẩm trong giỏ</p>
          </div>
          <Link href="/products" className="flex items-center gap-1.5 text-sm text-[#C8A96A] hover:underline font-medium">
            <ChevronLeft size={15} />
            Tiếp tục mua sắm
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT – Cart items */}
          <div className="lg:col-span-2 space-y-4">
            {/* Free shipping bar */}
            {totalPrice < SHIPPING_THRESHOLD && (
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-amber-800 font-medium">
                    Mua thêm <strong>{formatPrice(SHIPPING_THRESHOLD - totalPrice)}</strong> để được miễn phí giao hàng!
                  </span>
                  <span className="text-amber-600 font-bold">
                    {Math.round((totalPrice / SHIPPING_THRESHOLD) * 100)}%
                  </span>
                </div>
                <div className="h-2 bg-amber-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#C8A96A] rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(100, (totalPrice / SHIPPING_THRESHOLD) * 100)}%` }}
                  />
                </div>
              </div>
            )}
            {totalPrice >= SHIPPING_THRESHOLD && (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-4 text-sm text-green-700 font-medium text-center">
                🎉 Bạn được miễn phí giao hàng!
              </div>
            )}

            {/* Items */}
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              {/* Table header */}
              <div className="hidden sm:grid grid-cols-12 px-6 py-3 bg-gray-50 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                <span className="col-span-6">Sản phẩm</span>
                <span className="col-span-2 text-center">Đơn giá</span>
                <span className="col-span-2 text-center">Số lượng</span>
                <span className="col-span-2 text-right">Thành tiền</span>
              </div>

              <div className="divide-y divide-gray-50">
                {items.map((item) => (
                  <div key={item.product.id} className="grid grid-cols-12 gap-4 items-center px-6 py-5">
                    {/* Product */}
                    <div className="col-span-12 sm:col-span-6 flex items-center gap-4">
                      <Link href={`/products/${item.product.id}`} className="shrink-0">
                        <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-amber-50">
                          <Image src={item.product.image} alt={item.product.name} fill className="object-cover" />
                        </div>
                      </Link>
                      <div className="flex-1 min-w-0">
                        <Link href={`/products/${item.product.id}`}>
                          <h3 className="text-sm font-semibold text-gray-800 hover:text-[#C8A96A] transition line-clamp-2 leading-snug">
                            {item.product.name}
                          </h3>
                        </Link>
                        <p className="text-xs text-gray-400 mt-0.5">{formatPrice(item.price)}/cái</p>
                      </div>
                    </div>

                    {/* Unit price */}
                    <div className="hidden sm:block col-span-2 text-center text-sm text-gray-600 font-medium">
                      {formatPrice(item.price)}
                    </div>

                    {/* Quantity */}
                    <div className="col-span-7 sm:col-span-2 flex justify-center">
                      <div className="flex items-center border border-gray-200 rounded-full overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center text-gray-400 hover:bg-gray-50 hover:text-[#C8A96A] transition"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center text-gray-400 hover:bg-gray-50 hover:text-[#C8A96A] transition"
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                    </div>

                    {/* Subtotal + remove */}
                    <div className="col-span-5 sm:col-span-2 flex items-center justify-end gap-3">
                      <span className="text-sm font-bold text-[#C8A96A]">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="w-7 h-7 flex items-center justify-center rounded-full text-gray-300 hover:bg-red-50 hover:text-red-400 transition"
                        title="Xóa"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Clear cart */}
            <div className="flex justify-end">
              <button
                onClick={clearCart}
                className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-red-400 transition"
              >
                <Trash2 size={13} />
                Xóa tất cả
              </button>
            </div>
          </div>

          {/* RIGHT – Order summary */}
          <div className="space-y-4">
            {/* Coupon */}
            <div className="bg-white rounded-2xl border border-gray-100 p-5">
              <h3 className="text-sm font-bold text-gray-700 flex items-center gap-2 mb-3">
                <Tag size={14} className="text-[#C8A96A]" />
                Mã giảm giá
              </h3>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Nhập mã..."
                  className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#C8A96A]/30 focus:border-[#C8A96A]"
                />
                <button
                  onClick={handleCoupon}
                  className="px-4 py-2 bg-gray-800 text-white text-xs font-bold rounded-lg hover:bg-[#C8A96A] transition"
                >
                  Áp dụng
                </button>
              </div>
              {couponApplied && (
                <p className="text-xs text-green-600 font-medium mt-2">✓ Mã WITCHY10 — Giảm 10%</p>
              )}
              {couponError && (
                <p className="text-xs text-red-400 mt-2">{couponError}</p>
              )}
              <p className="text-xs text-gray-400 mt-2 italic">Thử mã: WITCHY10</p>
            </div>

            {/* Summary */}
            <div className="bg-white rounded-2xl border border-gray-100 p-5 sticky top-24">
              <h3 className="text-base font-bold text-gray-800 mb-4" style={{ fontFamily: "var(--font-heading)" }}>
                Tóm tắt đơn hàng
              </h3>

              <div className="space-y-3 text-sm mb-5">
                <div className="flex justify-between text-gray-600">
                  <span>Tạm tính ({items.reduce((s, i) => s + i.quantity, 0)} sản phẩm)</span>
                  <span className="font-medium">{formatPrice(totalPrice)}</span>
                </div>
                {couponApplied && (
                  <div className="flex justify-between text-green-600">
                    <span>Giảm giá (10%)</span>
                    <span className="font-medium">- {formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>Phí giao hàng</span>
                  <span className={`font-medium ${shippingFee === 0 ? "text-green-600" : ""}`}>
                    {shippingFee === 0 ? "Miễn phí" : formatPrice(shippingFee)}
                  </span>
                </div>
                <div className="border-t border-dashed border-gray-200 pt-3 flex justify-between font-bold text-gray-800 text-base">
                  <span>Tổng cộng</span>
                  <span className="text-[#C8A96A] text-lg">{formatPrice(finalTotal)}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="btn-gold w-full py-3.5 rounded-full flex items-center justify-center gap-2 text-sm tracking-wide"
              >
                Tiến hành thanh toán →
              </Link>

              <div className="mt-4 flex flex-col gap-2">
                <p className="text-center text-xs text-gray-400">Thanh toán an toàn qua</p>
                <div className="flex justify-center gap-3 text-xs font-bold text-gray-500">
                  <span className="bg-gray-100 px-2.5 py-1 rounded">COD</span>
                  <span className="bg-gray-100 px-2.5 py-1 rounded">MoMo</span>
                  <span className="bg-gray-100 px-2.5 py-1 rounded">VNPay</span>
                  <span className="bg-gray-100 px-2.5 py-1 rounded">Chuyển khoản</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
