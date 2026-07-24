"use client";

import * as React from "react";
import { useLocale } from "next-intl";
import { motion } from "framer-motion";
import { Heart, Minus, Plus, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { Product } from "@/lib/types";
import { productName, productShortDescription, productDescription, productSpecs } from "@/lib/products";
import { formatTHB, cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Rating } from "@/components/ui/rating";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProductVisual } from "./product-visual";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { useToast } from "@/context/toast-context";
import { t, format } from "@/lib/ui";

export function ProductDetailView({ product }: { product: Product }) {
  const locale = useLocale();
  const [activeFrame, setActiveFrame] = React.useState(0);
  const [qty, setQty] = React.useState(1);
  const { addItem } = useCart();
  const { has, toggle } = useWishlist();
  const { push } = useToast();
  const wished = has(product.id);
  const name = productName(product, locale);
  const shortDescription = productShortDescription(product, locale);
  const description = productDescription(product, locale);
  const specs = productSpecs(product, locale);
  // Real photos, if provided, take priority over the icon placeholder.
  const frames = product.images?.length ? product.images : product.image ? [product.image] : [];

  const BADGE_LABEL: Record<string, string> = {
    "best-seller": t(locale, "productDetail", "bestSeller"),
    new: t(locale, "productDetail", "new"),
    sale: t(locale, "productDetail", "sale"),
  };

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
            alt={name}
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
              aria-label={format(t(locale, "productDetail", "galleryImageAria"), { index: i + 1 })}
            >
              <ProductVisual icon={product.icon} image={frames[i]} alt={name} category={product.categorySlug} seed={i} />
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
          {name}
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
                {format(t(locale, "productDetail", "discount"), { percent: Math.round(100 - (product.price / product.compareAtPrice) * 100) })}
              </Badge>
            </>
          )}
        </div>

        <p className="mt-5 max-w-md text-balance leading-relaxed text-ink-500">{shortDescription}</p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <div className="flex items-center rounded-full border border-border-strong">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="focus-ring flex h-12 w-12 items-center justify-center text-ink-600 hover:text-ink-900"
              aria-label={t(locale, "productDetail", "decreaseAria")}
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-10 text-center text-sm font-medium text-ink-900" aria-live="polite">{qty}</span>
            <button
              onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
              className="focus-ring flex h-12 w-12 items-center justify-center text-ink-600 hover:text-ink-900"
              aria-label={t(locale, "productDetail", "increaseAria")}
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <Button
            size="lg"
            className="flex-1 min-w-[180px]"
            onClick={() => {
              addItem(product.id, qty);
              push({ title: t(locale, "productDetail", "addedToCart"), description: `${name} x${qty}` });
            }}
          >
            {t(locale, "productDetail", "addToCart")}
          </Button>

          <button
            onClick={() => {
              toggle(product.id);
              push({ title: wished ? t(locale, "productDetail", "wishlistRemoved") : t(locale, "productDetail", "wishlistAdded"), variant: "info" });
            }}
            className="focus-ring flex h-13 w-13 items-center justify-center rounded-full border border-border-strong text-ink-600 hover:text-error"
            aria-label={t(locale, "productDetail", "wishlistAria")}
          >
            <Heart className={cn("h-5 w-5", wished && "fill-error text-error")} />
          </button>
        </div>

        <p className="mt-3 text-xs text-ink-400">{format(t(locale, "productDetail", "stockLabel"), { count: product.stock })}</p>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="flex items-center gap-2.5 rounded-xl border border-border p-3.5 text-xs text-ink-600">
            <Truck className="h-4 w-4 shrink-0 text-brand-600" /> {t(locale, "productDetail", "delivery")}
          </div>
          <div className="flex items-center gap-2.5 rounded-xl border border-border p-3.5 text-xs text-ink-600">
            <ShieldCheck className="h-4 w-4 shrink-0 text-brand-600" /> {t(locale, "productDetail", "authentic")}
          </div>
          <div className="flex items-center gap-2.5 rounded-xl border border-border p-3.5 text-xs text-ink-600">
            <RotateCcw className="h-4 w-4 shrink-0 text-brand-600" /> {t(locale, "productDetail", "returns")}
          </div>
        </div>

        <div className="mt-10">
          <Tabs defaultValue="description">
            <TabsList>
              <TabsTrigger value="description">{t(locale, "productDetail", "tabDescription")}</TabsTrigger>
              <TabsTrigger value="specs">{t(locale, "productDetail", "tabSpecs")}</TabsTrigger>
              <TabsTrigger value="reviews">{t(locale, "productDetail", "tabReviews")} ({product.reviews.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="description" className="mt-6">
              <ul className="space-y-3">
                {description.map((d, i) => (
                  <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink-600">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                    {d}
                  </li>
                ))}
              </ul>
            </TabsContent>

            <TabsContent value="specs" className="mt-6">
              <dl className="divide-y divide-border rounded-xl border border-border">
                {specs.map((s) => (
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
                      {r.verified && <Badge variant="success">{t(locale, "productDetail", "verifiedPurchase")}</Badge>}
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
