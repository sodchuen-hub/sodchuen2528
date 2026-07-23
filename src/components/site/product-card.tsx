"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, Heart } from "lucide-react";
import { Product } from "@/lib/types";
import { formatTHB } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Rating } from "@/components/ui/rating";
import { ProductVisual } from "./product-visual";
import { useWishlist } from "@/context/wishlist-context";
import { useCart } from "@/context/cart-context";
import { useToast } from "@/context/toast-context";
import { cn } from "@/lib/utils";

const BADGE_LABEL: Record<string, string> = {
  "best-seller": "ขายดี",
  new: "สินค้าใหม่",
  sale: "ลดราคา",
};

export function ProductCard({
  product,
  onQuickView,
  index = 0,
}: {
  product: Product;
  onQuickView?: (product: Product) => void;
  index?: number;
}) {
  const { has, toggle } = useWishlist();
  const { addItem } = useCart();
  const { push } = useToast();
  const wished = has(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 8) * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col"
    >
      <div className="relative overflow-hidden rounded-2xl">
        <Link href={`/products/${product.slug}`} className="focus-ring block">
          <motion.div whileHover={{ scale: 1.045 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
            <ProductVisual
              icon={product.icon}
              image={product.image}
              alt={product.name}
              category={product.categorySlug}
              seed={index}
            />
          </motion.div>
        </Link>

        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.badges?.map((b) => (
            <Badge key={b} variant={b === "sale" ? "error" : b === "new" ? "info" : "dark"}>
              {BADGE_LABEL[b]}
            </Badge>
          ))}
        </div>

        <div className="absolute right-3 top-3 flex flex-col gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <button
            onClick={() => {
              toggle(product.id);
              push({
                title: wished ? "นำออกจากรายการที่ถูกใจ" : "เพิ่มในรายการที่ถูกใจแล้ว",
                variant: "info",
              });
            }}
            aria-label="เพิ่มในรายการที่ถูกใจ"
            className="focus-ring flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-ink-700 shadow-soft backdrop-blur hover:text-error"
          >
            <Heart className={cn("h-4 w-4", wished && "fill-error text-error")} />
          </button>
          {onQuickView && (
            <button
              onClick={() => onQuickView(product)}
              aria-label="ดูตัวอย่างสินค้าอย่างรวดเร็ว"
              className="focus-ring flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-ink-700 shadow-soft backdrop-blur hover:text-brand-600"
            >
              <Eye className="h-4 w-4" />
            </button>
          )}
        </div>

        <button
          onClick={() => {
            addItem(product.id, 1);
            push({ title: "เพิ่มลงตะกร้าแล้ว", description: product.name });
          }}
          className="focus-ring absolute inset-x-3 bottom-3 translate-y-14 rounded-full bg-ink-900 py-2.5 text-xs font-semibold text-white opacity-0 shadow-elevated transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        >
          หยิบใส่ตะกร้า
        </button>
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <p className="text-[11px] font-medium uppercase tracking-wide text-ink-400">
          {product.sku}
        </p>
        <Link href={`/products/${product.slug}`} className="focus-ring mt-1">
          <h3 className="line-clamp-2 text-[15px] font-medium leading-snug text-ink-900 transition-colors hover:text-brand-700">
            {product.name}
          </h3>
        </Link>
        <div className="mt-1.5">
          <Rating value={product.rating} count={product.reviewCount} />
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-base font-semibold text-ink-900">{formatTHB(product.price)}</span>
          {product.compareAtPrice && (
            <span className="text-xs text-ink-400 line-through">{formatTHB(product.compareAtPrice)}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
