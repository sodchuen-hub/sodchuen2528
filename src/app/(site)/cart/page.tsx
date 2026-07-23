"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Minus, Plus, Tag, Trash2 } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProductVisual } from "@/components/site/product-visual";
import { useCart } from "@/context/cart-context";
import { useToast } from "@/context/toast-context";
import { formatTHB } from "@/lib/utils";

const FREE_SHIPPING_THRESHOLD = 1000;
const SHIPPING_FEE = 50;

export default function CartPage() {
  const { lines, subtotal, updateQuantity, removeItem, coupon, applyCoupon, removeCoupon, discount } = useCart();
  const { push } = useToast();
  const [couponInput, setCouponInput] = React.useState("");

  const shipping = subtotal - discount >= FREE_SHIPPING_THRESHOLD || lines.length === 0 ? 0 : SHIPPING_FEE;
  const taxIncluded = Math.round((subtotal - discount) - (subtotal - discount) / 1.07);
  const grandTotal = subtotal - discount + shipping;

  return (
    <div className="container-page py-12 lg:py-16">
      <Breadcrumb items={[{ label: "หน้าแรก", href: "/" }, { label: "ตะกร้าสินค้า" }]} />
      <h1 className="mt-5 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">ตะกร้าสินค้า</h1>

      {lines.length === 0 ? (
        <div className="mt-16 flex flex-col items-center rounded-2xl border border-dashed border-border-strong py-24 text-center">
          <p className="text-lg font-medium text-ink-900">ตะกร้าของคุณว่างเปล่า</p>
          <p className="mt-2 text-sm text-ink-500">เลือกชมสินค้าคุณภาพจากสดชื่น2528 แล้วเริ่มช้อปกันเลย</p>
          <Link href="/products" className="mt-6">
            <Button>เลือกซื้อสินค้า</Button>
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_380px]">
          <div>
            <div className="hidden grid-cols-[80px_1fr_120px_120px_40px] gap-4 border-b border-border pb-3 text-xs font-medium uppercase tracking-wide text-ink-400 sm:grid">
              <span>สินค้า</span>
              <span></span>
              <span className="text-center">จำนวน</span>
              <span className="text-right">ราคารวม</span>
              <span></span>
            </div>
            <AnimatePresence initial={false}>
              {lines.map(({ product, quantity }) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-[80px_1fr] items-center gap-4 border-b border-border py-5 sm:grid-cols-[80px_1fr_120px_120px_40px]"
                >
                  <Link href={`/products/${product.slug}`} className="w-20">
                    <ProductVisual icon={product.icon} image={product.image} alt={product.name} category={product.categorySlug} />
                  </Link>
                  <div>
                    <Link href={`/products/${product.slug}`} className="focus-ring line-clamp-2 text-sm font-medium text-ink-900 hover:text-brand-700">
                      {product.name}
                    </Link>
                    <p className="mt-1 text-xs text-ink-400">{formatTHB(product.price)} / ชิ้น</p>
                    <div className="mt-2 flex items-center gap-3 sm:hidden">
                      <QtyStepper value={quantity} onChange={(q) => updateQuantity(product.id, q)} />
                      <button onClick={() => removeItem(product.id)} className="focus-ring text-ink-400 hover:text-error" aria-label="ลบสินค้า">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <div className="hidden justify-center sm:flex">
                    <QtyStepper value={quantity} onChange={(q) => updateQuantity(product.id, q)} />
                  </div>
                  <p className="hidden text-right text-sm font-medium text-ink-900 sm:block">
                    {formatTHB(product.price * quantity)}
                  </p>
                  <button
                    onClick={() => removeItem(product.id)}
                    className="focus-ring hidden text-ink-400 hover:text-error sm:flex sm:justify-center"
                    aria-label="ลบสินค้า"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>

            <Link href="/products" className="focus-ring mt-8 inline-flex items-center gap-2 text-sm font-medium text-ink-700 hover:text-brand-700">
              <ArrowLeft className="h-4 w-4" /> เลือกซื้อสินค้าต่อ
            </Link>
          </div>

          <div className="h-fit rounded-2xl border border-border bg-surface-muted/60 p-6">
            <h2 className="text-lg font-semibold text-ink-900">สรุปคำสั่งซื้อ</h2>

            <div className="mt-5">
              {coupon ? (
                <div className="flex items-center justify-between rounded-xl bg-brand-50 px-4 py-3 text-sm text-brand-700">
                  <span className="flex items-center gap-2"><Tag className="h-4 w-4" /> ใช้คูปอง {coupon}</span>
                  <button onClick={removeCoupon} className="focus-ring font-medium underline">ยกเลิก</button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Input
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="กรอกโค้ดส่วนลด"
                    aria-label="โค้ดส่วนลด"
                  />
                  <Button
                    variant="outline"
                    onClick={() => {
                      const res = applyCoupon(couponInput);
                      push({ title: res.message, variant: res.ok ? "success" : "error" });
                      if (res.ok) setCouponInput("");
                    }}
                  >
                    ใช้โค้ด
                  </Button>
                </div>
              )}
              <p className="mt-2 text-xs text-ink-400">ลองใช้โค้ด SODCHUEN10, WELCOME50 หรือ FRESH100</p>
            </div>

            <dl className="mt-6 space-y-3 border-t border-border pt-5 text-sm">
              <div className="flex justify-between text-ink-600">
                <dt>ราคาสินค้ารวม</dt>
                <dd>{formatTHB(subtotal)}</dd>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-brand-700">
                  <dt>ส่วนลด</dt>
                  <dd>-{formatTHB(discount)}</dd>
                </div>
              )}
              <div className="flex justify-between text-ink-600">
                <dt>ค่าจัดส่ง</dt>
                <dd>{shipping === 0 ? "ฟรี" : formatTHB(shipping)}</dd>
              </div>
              <div className="flex justify-between text-ink-400">
                <dt>ภาษีมูลค่าเพิ่ม (รวมในราคาแล้ว)</dt>
                <dd>{formatTHB(taxIncluded)}</dd>
              </div>
            </dl>

            <div className="mt-5 flex justify-between border-t border-border pt-5">
              <span className="text-base font-semibold text-ink-900">ยอดรวมทั้งสิ้น</span>
              <span className="text-xl font-semibold text-ink-900">{formatTHB(grandTotal)}</span>
            </div>

            {shipping > 0 && (
              <p className="mt-3 text-xs text-ink-400">
                ซื้อเพิ่มอีก {formatTHB(FREE_SHIPPING_THRESHOLD - (subtotal - discount))} เพื่อรับส่งฟรี
              </p>
            )}

            <Link href="/checkout" className="mt-6 block">
              <Button size="lg" className="w-full">ดำเนินการชำระเงิน</Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

function QtyStepper({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="flex h-9 items-center rounded-full border border-border-strong">
      <button onClick={() => onChange(value - 1)} className="focus-ring flex h-9 w-9 items-center justify-center text-ink-600 hover:text-ink-900" aria-label="ลดจำนวน">
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="w-8 text-center text-sm font-medium">{value}</span>
      <button onClick={() => onChange(value + 1)} className="focus-ring flex h-9 w-9 items-center justify-center text-ink-600 hover:text-ink-900" aria-label="เพิ่มจำนวน">
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
