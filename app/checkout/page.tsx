"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronLeft, MapPin, Phone, User, Mail,
  CreditCard, Truck, Wallet, Building2, CheckCircle2,
  Calendar, MessageSquare
} from "lucide-react";
import { useCart } from "@/app/context/CartContext";
import { formatPrice } from "@/app/lib/mockData";

const SHIPPING_FEE = 30000;
const SHIPPING_THRESHOLD = 500000;

type PaymentMethod = "cod" | "momo" | "vnpay" | "bank";

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    district: "",
    city: "TP. Hồ Chí Minh",
    note: "",
    deliveryDate: "",
  });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState(false);

  const shippingFee = totalPrice >= SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const finalTotal = totalPrice + shippingFee;

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Vui lòng nhập họ tên";
    if (!form.phone.trim()) e.phone = "Vui lòng nhập số điện thoại";
    else if (!/^(0[3|5|7|8|9])+([0-9]{8})$/.test(form.phone.trim())) e.phone = "Số điện thoại không hợp lệ";
    if (!form.address.trim()) e.address = "Vui lòng nhập địa chỉ";
    if (!form.district.trim()) e.district = "Vui lòng nhập quận / huyện";
    return e;
  };

  const handleSubmit = async () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setPlacing(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1800));
    clearCart();
    setPlacing(false);
    setPlaced(true);
  };

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  // ─── Order placed success screen ───────────────────────────────────────────
  if (placed) {
    return (
      <main className="min-h-screen flex items-center justify-center px-6 page-fade" style={{ background: "var(--background)" }}>
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} className="text-green-500" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-3" style={{ fontFamily: "var(--font-heading)" }}>
            Đặt hàng thành công! 🎉
          </h1>
          <p className="text-gray-500 text-sm leading-relaxed mb-2">
            Cảm ơn bạn đã tin tưởng <strong>Witchy Bakery</strong>!
          </p>
          <p className="text-gray-400 text-sm mb-8">
            Chúng tôi sẽ liên hệ xác nhận đơn qua số <strong>{form.phone}</strong> trong vòng 30 phút.
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-8 text-left text-sm space-y-2">
            <p className="font-semibold text-gray-700">📋 Thông tin đơn hàng</p>
            <p className="text-gray-500"><span className="text-gray-600 font-medium">Người nhận:</span> {form.name}</p>
            <p className="text-gray-500"><span className="text-gray-600 font-medium">Địa chỉ:</span> {form.address}, {form.district}, {form.city}</p>
            <p className="text-gray-500"><span className="text-gray-600 font-medium">Tổng tiền:</span> <span className="text-[#C8A96A] font-bold">{formatPrice(finalTotal)}</span></p>
            <p className="text-gray-500"><span className="text-gray-600 font-medium">Thanh toán:</span> {
              { cod: "Thanh toán khi nhận hàng (COD)", momo: "MoMo", vnpay: "VNPay", bank: "Chuyển khoản ngân hàng" }[paymentMethod]
            }</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-gold px-7 py-3 rounded-full text-sm inline-block">
              Về trang chủ
            </Link>
            <Link href="/products" className="px-7 py-3 rounded-full text-sm border-2 border-[#C8A96A] text-[#C8A96A] font-bold hover:bg-[#C8A96A] hover:text-white transition inline-block">
              Tiếp tục mua sắm
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // ─── Empty cart redirect ────────────────────────────────────────────────────
  if (items.length === 0) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center gap-4 page-fade">
        <p className="text-5xl">🛒</p>
        <h1 className="text-xl font-bold text-gray-700">Giỏ hàng trống</h1>
        <Link href="/products" className="btn-gold px-6 py-2.5 rounded-full text-sm">
          Khám phá sản phẩm
        </Link>
      </main>
    );
  }

  const paymentOptions: { id: PaymentMethod; label: string; sub: string; icon: React.ReactNode }[] = [
    { id: "cod", label: "Thanh toán khi nhận hàng", sub: "COD – Trả tiền mặt khi nhận bánh", icon: <Truck size={18} /> },
    { id: "momo", label: "Ví MoMo", sub: "Quét QR hoặc chuyển số điện thoại", icon: <Wallet size={18} /> },
    { id: "vnpay", label: "VNPay", sub: "Cổng thanh toán VNPay", icon: <CreditCard size={18} /> },
    { id: "bank", label: "Chuyển khoản ngân hàng", sub: "Vietcombank / MB Bank / Techcombank", icon: <Building2 size={18} /> },
  ];

  return (
    <main className="min-h-screen page-fade" style={{ background: "var(--background)" }}>
      {/* Top bar */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800" style={{ fontFamily: "var(--font-heading)" }}>
              Thanh toán
            </h1>
            <p className="text-sm text-gray-400 mt-0.5">Hoàn tất đơn hàng của bạn</p>
          </div>
          <Link href="/cart" className="flex items-center gap-1.5 text-sm text-[#C8A96A] hover:underline font-medium">
            <ChevronLeft size={15} />
            Giỏ hàng
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* Steps */}
        <div className="flex items-center justify-center gap-3 mb-10 text-xs font-semibold">
          {["Giỏ hàng", "Thông tin", "Xác nhận"].map((step, i) => (
            <div key={step} className="flex items-center gap-3">
              <div className={`flex items-center gap-2 ${i === 1 ? "text-[#C8A96A]" : i < 1 ? "text-gray-400" : "text-gray-300"}`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${i === 1 ? "bg-[#C8A96A] text-white" : i < 1 ? "bg-gray-200 text-gray-500" : "bg-gray-100 text-gray-300"}`}>
                  {i + 1}
                </div>
                {step}
              </div>
              {i < 2 && <div className="w-10 h-px bg-gray-200" />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* LEFT – Form */}
          <div className="lg:col-span-3 space-y-6">
            {/* Recipient info */}
            <section className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="text-base font-bold text-gray-800 flex items-center gap-2 mb-5">
                <User size={16} className="text-[#C8A96A]" />
                Thông tin người nhận
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block">
                    Họ và tên *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="Nguyễn Văn A"
                    className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C8A96A]/30 focus:border-[#C8A96A] transition ${errors.name ? "border-red-300 bg-red-50" : "border-gray-200"}`}
                  />
                  {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block">
                    Số điện thoại *
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    placeholder="0901 234 567"
                    className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C8A96A]/30 focus:border-[#C8A96A] transition ${errors.phone ? "border-red-300 bg-red-50" : "border-gray-200"}`}
                  />
                  {errors.phone && <p className="text-xs text-red-400 mt-1">{errors.phone}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block">
                    Email (tùy chọn)
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="email@example.com"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C8A96A]/30 focus:border-[#C8A96A] transition"
                  />
                </div>
              </div>
            </section>

            {/* Delivery address */}
            <section className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="text-base font-bold text-gray-800 flex items-center gap-2 mb-5">
                <MapPin size={16} className="text-[#C8A96A]" />
                Địa chỉ giao hàng
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block">
                    Địa chỉ cụ thể *
                  </label>
                  <input
                    type="text"
                    value={form.address}
                    onChange={(e) => handleChange("address", e.target.value)}
                    placeholder="Số nhà, tên đường, phường/xã..."
                    className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C8A96A]/30 focus:border-[#C8A96A] transition ${errors.address ? "border-red-300 bg-red-50" : "border-gray-200"}`}
                  />
                  {errors.address && <p className="text-xs text-red-400 mt-1">{errors.address}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block">
                      Quận / Huyện *
                    </label>
                    <input
                      type="text"
                      value={form.district}
                      onChange={(e) => handleChange("district", e.target.value)}
                      placeholder="Quận 1, Bình Thạnh..."
                      className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C8A96A]/30 focus:border-[#C8A96A] transition ${errors.district ? "border-red-300 bg-red-50" : "border-gray-200"}`}
                    />
                    {errors.district && <p className="text-xs text-red-400 mt-1">{errors.district}</p>}
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block">
                      Thành phố
                    </label>
                    <select
                      value={form.city}
                      onChange={(e) => handleChange("city", e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C8A96A]/30 focus:border-[#C8A96A] bg-white"
                    >
                      <option>TP. Hồ Chí Minh</option>
                      <option>Bình Dương</option>
                      <option>Đồng Nai</option>
                      <option>Long An</option>
                    </select>
                  </div>
                </div>
              </div>
            </section>

            {/* Delivery time */}
            <section className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="text-base font-bold text-gray-800 flex items-center gap-2 mb-5">
                <Calendar size={16} className="text-[#C8A96A]" />
                Thời gian giao hàng
              </h2>
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5 block">
                  Ngày giao mong muốn (tùy chọn)
                </label>
                <input
                  type="datetime-local"
                  value={form.deliveryDate}
                  onChange={(e) => handleChange("deliveryDate", e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C8A96A]/30 focus:border-[#C8A96A] transition"
                />
                <p className="text-xs text-gray-400 mt-2">Nếu không chọn, chúng tôi sẽ giao sớm nhất có thể trong ngày.</p>
              </div>
            </section>

            {/* Note */}
            <section className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="text-base font-bold text-gray-800 flex items-center gap-2 mb-4">
                <MessageSquare size={16} className="text-[#C8A96A]" />
                Ghi chú đơn hàng
              </h2>
              <textarea
                value={form.note}
                onChange={(e) => handleChange("note", e.target.value)}
                placeholder="Yêu cầu đặc biệt về bánh, trang trí, nến, chữ trên bánh... (ví dụ: Sinh nhật bé Minh, 5 tuổi, chủ đề khủng long)"
                rows={3}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#C8A96A]/30 focus:border-[#C8A96A] transition resize-none"
              />
            </section>

            {/* Payment method */}
            <section className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="text-base font-bold text-gray-800 flex items-center gap-2 mb-5">
                <CreditCard size={16} className="text-[#C8A96A]" />
                Phương thức thanh toán
              </h2>
              <div className="space-y-3">
                {paymentOptions.map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      paymentMethod === opt.id
                        ? "border-[#C8A96A] bg-amber-50"
                        : "border-gray-100 hover:border-gray-200"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={opt.id}
                      checked={paymentMethod === opt.id}
                      onChange={() => setPaymentMethod(opt.id)}
                      className="accent-[#C8A96A]"
                    />
                    <div className={`${paymentMethod === opt.id ? "text-[#C8A96A]" : "text-gray-400"}`}>
                      {opt.icon}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{opt.label}</p>
                      <p className="text-xs text-gray-400">{opt.sub}</p>
                    </div>
                  </label>
                ))}
              </div>

              {/* Bank info */}
              {paymentMethod === "bank" && (
                <div className="mt-4 bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800 space-y-1">
                  <p className="font-bold mb-2">Thông tin chuyển khoản:</p>
                  <p>Ngân hàng: <strong>Vietcombank</strong></p>
                  <p>Số TK: <strong>1234 5678 9012</strong></p>
                  <p>Chủ TK: <strong>NGUYEN THI WITCHY</strong></p>
                  <p>Nội dung: <strong>WITCHY + số điện thoại của bạn</strong></p>
                </div>
              )}
            </section>
          </div>

          {/* RIGHT – Summary */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 sticky top-24">
              <h2 className="text-base font-bold text-gray-800 mb-5" style={{ fontFamily: "var(--font-heading)" }}>
                Đơn hàng của bạn
              </h2>

              {/* Items */}
              <div className="space-y-3 mb-5 max-h-64 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.product.id} className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-amber-50 shrink-0">
                      <Image src={item.product.image} alt={item.product.name} fill className="object-cover" />
                      <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-[#C8A96A] text-white text-[9px] font-bold rounded-full flex items-center justify-center w-5 h-5">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-gray-700 line-clamp-1">{item.product.name}</p>
                      <p className="text-xs text-gray-400">{formatPrice(item.price)} × {item.quantity}</p>
                    </div>
                    <p className="text-xs font-bold text-[#C8A96A] shrink-0">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="border-t border-dashed border-gray-200 pt-4 space-y-2.5 text-sm">
                <div className="flex justify-between text-gray-500">
                  <span>Tạm tính</span>
                  <span className="font-medium">{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Phí giao hàng</span>
                  <span className={`font-medium ${shippingFee === 0 ? "text-green-500" : ""}`}>
                    {shippingFee === 0 ? "Miễn phí" : formatPrice(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-gray-800 text-base pt-2 border-t border-gray-100">
                  <span>Tổng cộng</span>
                  <span className="text-[#C8A96A] text-xl">{formatPrice(finalTotal)}</span>
                </div>
              </div>

              {/* Place order */}
              <button
                onClick={handleSubmit}
                disabled={placing}
                className="btn-gold w-full py-4 rounded-full text-sm tracking-wide mt-6 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {placing ? (
                  <>
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Đang xử lý...
                  </>
                ) : (
                  "Đặt hàng ngay →"
                )}
              </button>

              <p className="text-center text-xs text-gray-400 mt-3">
                Bằng cách đặt hàng, bạn đồng ý với{" "}
                <Link href="#" className="underline hover:text-[#C8A96A]">điều khoản dịch vụ</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
