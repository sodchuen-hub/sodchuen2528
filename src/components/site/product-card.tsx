"use client";

import { useLocale } from "next-intl";
import { motion } from "framer-motion";
import { Eye, Heart } from "lucide-react";
import { Product } from "@/lib/types";
import { productName } from "@/lib/products";
import { formatTHB } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Rating } from "@/components/ui/rating";
import { ProductVisual } from "./product-visual";
import { Link } from "@/i18n/navigation";
import { useWishlist } from "@/context/wishlist-context";
import { useCart } from "@/context/cart-context";
import { useToast } from "@/context/toast-context";
import { t } from "@/lib/ui";
import { cn } from "@/lib/utils";

export function ProductCard({
  product,
  onQuickView,
  index = 0,
}: {
  product: Product;
  onQuickView?: (product: Product) => void;
  index?: number;
}) {
  const locale = useLocale();
  const { has, toggle } = useWishlist();
  const { addItem } = useCart();
  const { push } = useToast();
  const wished = has(product.id);
  const name = productName(product, locale);

  const BADGE_LABEL: Record<string, string> = {
    "best-seller": t(locale, "productCard", "bestSeller"),
    new: t(locale, "productCard", "new"),
    sale: t(locale, "productCard", "sale"),
  };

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
            <ProductVisual icon={product.icon} image={product.image} alt={name} category={product.categorySlug} seed={index} />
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
                title: wished ? t(locale, "productCard", "wishlistRemoved") : t(locale, "productCard", "wishlistAdded"),
                variant: "info",
              });
            }}
            aria-label={t(locale, "productCard", "wishlistAria")}
            className="focus-ring flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-ink-700 shadow-soft backdrop-blur hover:text-error"
          >
            <Heart className={cn("h-4 w-4", wished && "fill-error text-error")} />
          </button>
          {onQuickView && (
            <button
              onClick={() => onQuickView(product)}
              aria-label={t(locale, "productCard", "quickViewAria")}
              className="focus-ring flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-ink-700 shadow-soft backdrop-blur hover:text-brand-600"
            >
              <Eye className="h-4 w-4" />
            </button>
          )}
        </div>

        <button
          onClick={() => {
            addItem(product.id, 1);
            push({ title: t(locale, "productCard", "addedToCart"), description: name });
          }}
          className="focus-ring absolute inset-x-3 bottom-3 translate-y-14 rounded-full bg-ink-900 py-2.5 text-xs font-semibold text-white opacity-0 shadow-elevated transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        >
          {t(locale, "productCard", "addToCart")}
        </button>
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <p className="text-[11px] font-medium uppercase tracking-wide text-ink-400">
          {product.sku}
        </p>
        <Link href={`/products/${product.slug}`} className="focus-ring mt-1">
          <h3 className="line-clamp-2 text-[15px] font-medium leading-snug text-ink-900 transition-colors hover:text-brand-700">
            {name}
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
