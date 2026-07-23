"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Heart, Minus, Plus, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { Product } from "@/lib/types";
import { formatTHB, cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Rating } from "@/components/ui/rating";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProductVisual } from "./product-visual";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { useToast } from "@/context/toast-context";

const BADGE_LABEL: Record<string, string> = { "best-seller": "ขายดี", new: "สินค้าใหม่", sale: "ลดราคา" };

export function ProductDetailView({ product }: { product: Product }) {
  const [activeFrame, setActiveFrame] = React.useState(0);
  const [qty, setQty] = React.useState(1);
  const { addItem } = useCart();
  const { has, toggle } = useWishlist();
  const { push } = useToast();
  const wished = has(product.id);
  // Real photos, if provided, take priority over the icon placeholder.
  const frames = product.images?.length ? product.images : product.image ? [product.image] : [];

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
      <div>
        <motion.div
          key={activeFrame}
          initial={{ opacity: 0.4, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <ProductVisual
            icon={product.icon}
            image={frames[activeFrame] ?? frames[0]}
            alt={product.name}
            category={product.categorySlug}
            seed={activeFrame}
            className="cursor-zoom-in"
          />
        </motion.div>
        <div className="mt-4 grid grid-cols-4 gap-3">
          {Array.from({ length: product.gallery }).map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveFrame(i)}
              className={cn(
                "focus-ring overflow-hidden rounded-xl transition-all",
                activeFrame === i ? "ring-2 ring-brand-600 ring-offset-2" : "opacity-70 hover:opacity-100"
              )}
              aria-label={`ดูภาพสินค้าที่ ${i + 1}`}
            >
              <ProductVisual icon={product.icon} image={frames[i]} alt={product.name} category={product.categorySlug} seed={i} />
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex flex-wrap items-center gap-2">
          {product.badges?.map((b) => (
            <Badge key={b} variant={b === "sale" ? "error" : b === "new" ? "info" : "dark"}>
              {BADGE_LABEL[b]}
            </Badge>
          ))}
          <span className="text-xs font-medium uppercase tracking-wide text-ink-400">{product.sku}</span>
        </div>

        <h1 className="mt-3 text-balance text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
          {product.name}
        </h1>

        <div className="mt-3">
          <Rating value={product.rating} count={product.reviewCount} size={16} />
        </div>

        <div className="mt-5 flex items-baseline gap-3">
          <span className="text-3xl font-semibold text-ink-900">{formatTHB(product.price)}</span>
          {product.compareAtPrice && (
            <>
              <span className="text-base text-ink-400 line-through">{formatTHB(product.compareAtPrice)}</span>
              <Badge variant="error">
                ลด {Math.round(100 - (product.price / product.compareAtPrice) * 100)}%
              </Badge>
            </>
          )}
        </div>

        <p className="mt-5 max-w-md text-balance leading-relaxed text-ink-500">{product.shortDescription}</p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <div className="flex items-center rounded-full border border-border-strong">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="focus-ring flex h-12 w-12 items-center justify-center text-ink-600 hover:text-ink-900"
              aria-label="ลดจำนวน"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-10 text-center text-sm font-medium text-ink-900" aria-live="polite">{qty}</span>
            <button
              onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
              className="focus-ring flex h-12 w-12 items-center justify-center text-ink-600 hover:text-ink-900"
              aria-label="เพิ่มจำนวน"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <Button
            size="lg"
            className="flex-1 min-w-[180px]"
            onClick={() => {
              addItem(product.id, qty);
              push({ title: "เพิ่มลงตะกร้าแล้ว", description: `${product.name} x${qty}` });
            }}
          >
            หยิบใส่ตะกร้า
          </Button>

          <button
            onClick={() => {
              toggle(product.id);
              push({ title: wished ? "นำออกจากรายการที่ถูกใจ" : "เพิ่มในรายการที่ถูกใจแล้ว", variant: "info" });
            }}
            className="focus-ring flex h-13 w-13 items-center justify-center rounded-full border border-border-strong text-ink-600 hover:text-error"
            aria-label="เพิ่มในรายการที่ถูกใจ"
          >
            <Heart className={cn("h-5 w-5", wished && "fill-error text-error")} />
          </button>
        </div>

        <p className="mt-3 text-xs text-ink-400">คงเหลือในสต็อก {product.stock} ชิ้น</p>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="flex items-center gap-2.5 rounded-xl border border-border p-3.5 text-xs text-ink-600">
            <Truck className="h-4 w-4 shrink-0 text-brand-600" /> จัดส่ง 1-3 วันทำการ
          </div>
          <div className="flex items-center gap-2.5 rounded-xl border border-border p-3.5 text-xs text-ink-600">
            <ShieldCheck className="h-4 w-4 shrink-0 text-brand-600" /> สินค้าของแท้ 100%
          </div>
          <div className="flex items-center gap-2.5 rounded-xl border border-border p-3.5 text-xs text-ink-600">
            <RotateCcw className="h-4 w-4 shrink-0 text-brand-600" /> เปลี่ยน/คืนได้ใน 7 วัน
          </div>
        </div>

        <div className="mt-10">
          <Tabs defaultValue="description">
            <TabsList>
              <TabsTrigger value="description">รายละเอียดสินค้า</TabsTrigger>
              <TabsTrigger value="specs">ข้อมูลจำเพาะ</TabsTrigger>
              <TabsTrigger value="reviews">รีวิว ({product.reviews.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="description" className="mt-6">
              <ul className="space-y-3">
                {product.description.map((d, i) => (
                  <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink-600">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                    {d}
                  </li>
                ))}
              </ul>
            </TabsContent>

            <TabsContent value="specs" className="mt-6">
              <dl className="divide-y divide-border rounded-xl border border-border">
                {product.specs.map((s) => (
                  <div key={s.label} className="grid grid-cols-2 gap-4 px-5 py-3.5 text-sm">
                    <dt className="text-ink-500">{s.label}</dt>
                    <dd className="font-medium text-ink-900">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </TabsContent>

            <TabsContent value="reviews" className="mt-6 space-y-5">
              {product.reviews.map((r) => (
                <div key={r.id} className="rounded-xl border border-border p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-ink-900">{r.author}</p>
                      <Rating value={r.rating} size={12} className="mt-1" />
                    </div>
                    <div className="text-right">
                      {r.verified && <Badge variant="success">ยืนยันการซื้อ</Badge>}
                      <p className="mt-1 text-xs text-ink-400">{r.date}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm font-medium text-ink-900">{r.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-600">{r.body}</p>
                </div>
              ))}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
