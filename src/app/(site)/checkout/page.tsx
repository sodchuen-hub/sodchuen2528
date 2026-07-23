"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CreditCard, QrCode, Landmark, Truck, Zap } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { ProductVisual } from "@/components/site/product-visual";
import { useCart } from "@/context/cart-context";
import { formatTHB, cn } from "@/lib/utils";
import { checkoutSchema, CheckoutFormData, provinces } from "@/lib/checkout-schema";
import { setPendingOrder } from "@/lib/order-storage";

const DELIVERY_OPTIONS = [
  { value: "standard", label: "จัดส่งมาตรฐาน", desc: "รับสินค้าใน 2-3 วันทำการ", price: 0, icon: Truck },
  { value: "express", label: "จัดส่งด่วน", desc: "รับสินค้าใน 24 ชั่วโมง", price: 90, icon: Zap },
] as const;

const PAYMENT_OPTIONS = [
  { value: "card", label: "บัตรเครดิต/เดบิต", icon: CreditCard },
  { value: "qr", label: "พร้อมเพย์ / QR", icon: QrCode },
  { value: "transfer", label: "โอนเงินผ่านธนาคาร", icon: Landmark },
] as const;

const FREE_SHIPPING_THRESHOLD = 1000;

export default function CheckoutPage() {
  const router = useRouter();
  const { lines, subtotal, discount, coupon } = useCart();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { deliveryMethod: "standard", paymentMethod: "card" },
  });

  const deliveryMethod = watch("deliveryMethod");
  const paymentMethod = watch("paymentMethod");

  const baseShipping = subtotal - discount >= FREE_SHIPPING_THRESHOLD ? 0 : 50;
  const shipping = baseShipping + (deliveryMethod === "express" ? 90 : 0);
  const total = subtotal - discount + shipping;

  const onSubmit = (data: CheckoutFormData) => {
    if (lines.length === 0) return;
    setPendingOrder({
      customer: data,
      items: lines.map((l) => ({ productId: l.product.id, name: l.product.name, price: l.product.price, quantity: l.quantity })),
      subtotal,
      discount,
      shipping,
      total,
      coupon,
    });
    router.push("/payment");
  };

  if (lines.length === 0) {
    return (
      <div className="container-page py-24 text-center">
        <p className="text-lg font-medium text-ink-900">ไม่มีสินค้าในตะกร้า</p>
        <p className="mt-2 text-sm text-ink-500">กรุณาเลือกสินค้าก่อนดำเนินการชำระเงิน</p>
        <Button className="mt-6" onClick={() => router.push("/products")}>เลือกซื้อสินค้า</Button>
      </div>
    );
  }

  return (
    <div className="container-page py-12 lg:py-16">
      <Breadcrumb items={[{ label: "หน้าแรก", href: "/" }, { label: "ตะกร้าสินค้า", href: "/cart" }, { label: "ชำระเงิน" }]} />
      <h1 className="mt-5 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">ชำระเงิน</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_380px]">
        <div className="space-y-10">
          <section>
            <h2 className="text-lg font-semibold text-ink-900">ข้อมูลผู้สั่งซื้อ</h2>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="fullName">ชื่อ-นามสกุล</Label>
                <Input id="fullName" {...register("fullName")} placeholder="เช่น สมชาย ใจดี" />
                {errors.fullName && <p className="mt-1.5 text-xs text-error">{errors.fullName.message}</p>}
              </div>
              <div>
                <Label htmlFor="phone">เบอร์โทรศัพท์</Label>
                <Input id="phone" {...register("phone")} placeholder="0812345678" />
                {errors.phone && <p className="mt-1.5 text-xs text-error">{errors.phone.message}</p>}
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="email">อีเมล</Label>
                <Input id="email" type="email" {...register("email")} placeholder="you@example.com" />
                {errors.email && <p className="mt-1.5 text-xs text-error">{errors.email.message}</p>}
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-ink-900">ที่อยู่จัดส่ง</h2>
            <div className="mt-5 grid grid-cols-1 gap-5">
              <div>
                <Label htmlFor="address">ที่อยู่</Label>
                <Textarea id="address" rows={3} {...register("address")} placeholder="บ้านเลขที่ ถนน ตำบล/แขวง อำเภอ/เขต" />
                {errors.address && <p className="mt-1.5 text-xs text-error">{errors.address.message}</p>}
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <Label htmlFor="province">จังหวัด</Label>
                  <Select id="province" {...register("province")} defaultValue="">
                    <option value="" disabled>เลือกจังหวัด</option>
                    {provinces.map((p) => <option key={p} value={p}>{p}</option>)}
                  </Select>
                  {errors.province && <p className="mt-1.5 text-xs text-error">{errors.province.message}</p>}
                </div>
                <div>
                  <Label htmlFor="postalCode">รหัสไปรษณีย์</Label>
                  <Input id="postalCode" {...register("postalCode")} placeholder="10110" />
                  {errors.postalCode && <p className="mt-1.5 text-xs text-error">{errors.postalCode.message}</p>}
                </div>
              </div>
              <div>
                <Label htmlFor="note">หมายเหตุถึงผู้จัดส่ง (ถ้ามี)</Label>
                <Textarea id="note" rows={2} {...register("note")} placeholder="เช่น ฝากไว้ที่ป้อมยาม" />
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-ink-900">วิธีจัดส่ง</h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {DELIVERY_OPTIONS.map((opt) => (
                <label
                  key={opt.value}
                  className={cn(
                    "focus-ring flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors",
                    deliveryMethod === opt.value ? "border-brand-600 bg-brand-50/50" : "border-border hover:border-ink-300"
                  )}
                >
                  <input type="radio" value={opt.value} {...register("deliveryMethod")} className="sr-only" />
                  <opt.icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-ink-900">{opt.label}</span>
                      <span className="text-sm text-ink-600">{opt.price === 0 ? "รวมในค่าส่ง" : `+${formatTHB(opt.price)}`}</span>
                    </div>
                    <p className="mt-0.5 text-xs text-ink-500">{opt.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-ink-900">วิธีชำระเงิน</h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {PAYMENT_OPTIONS.map((opt) => (
                <label
                  key={opt.value}
                  className={cn(
                    "focus-ring flex cursor-pointer flex-col items-center gap-2 rounded-xl border p-5 text-center transition-colors",
                    paymentMethod === opt.value ? "border-brand-600 bg-brand-50/50" : "border-border hover:border-ink-300"
                  )}
                >
                  <input type="radio" value={opt.value} {...register("paymentMethod")} className="sr-only" />
                  <opt.icon className="h-6 w-6 text-brand-600" />
                  <span className="text-xs font-medium text-ink-900">{opt.label}</span>
                </label>
              ))}
            </div>
            <p className="mt-3 text-xs text-ink-400">* ระบบชำระเงินนี้จำลองขึ้นเพื่อสาธิตการใช้งานเท่านั้น ไม่มีการตัดเงินจริง</p>
          </section>
        </div>

        <div className="h-fit rounded-2xl border border-border bg-surface-muted/60 p-6">
          <h2 className="text-lg font-semibold text-ink-900">สรุปคำสั่งซื้อ</h2>
          <div className="mt-5 max-h-64 space-y-4 overflow-y-auto pr-1">
            {lines.map(({ product, quantity }) => (
              <div key={product.id} className="flex gap-3">
                <div className="w-14 shrink-0">
                  <ProductVisual icon={product.icon} image={product.image} alt={product.name} category={product.categorySlug} />
                </div>
                <div className="flex-1">
                  <p className="line-clamp-2 text-xs font-medium text-ink-900">{product.name}</p>
                  <p className="mt-1 text-xs text-ink-400">x{quantity}</p>
                </div>
                <p className="shrink-0 text-xs font-medium text-ink-900">{formatTHB(product.price * quantity)}</p>
              </div>
            ))}
          </div>

          <dl className="mt-5 space-y-3 border-t border-border pt-5 text-sm">
            <div className="flex justify-between text-ink-600"><dt>ราคาสินค้ารวม</dt><dd>{formatTHB(subtotal)}</dd></div>
            {discount > 0 && <div className="flex justify-between text-brand-700"><dt>ส่วนลด</dt><dd>-{formatTHB(discount)}</dd></div>}
            <div className="flex justify-between text-ink-600"><dt>ค่าจัดส่ง</dt><dd>{shipping === 0 ? "ฟรี" : formatTHB(shipping)}</dd></div>
          </dl>
          <div className="mt-5 flex justify-between border-t border-border pt-5">
            <span className="text-base font-semibold text-ink-900">ยอดชำระทั้งสิ้น</span>
            <span className="text-xl font-semibold text-ink-900">{formatTHB(total)}</span>
          </div>

          <Button type="submit" size="lg" className="mt-6 w-full" loading={isSubmitting}>
            ยืนยันคำสั่งซื้อ
          </Button>
        </div>
      </form>
    </div>
  );
}
