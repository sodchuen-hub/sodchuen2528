"use client";

import Link from "next/link";
import { Product } from "@/lib/types";
import { formatTHB } from "@/lib/utils";
import { Dialog } from "@/components/ui/dialog";
import { Rating } from "@/components/ui/rating";
import { Button } from "@/components/ui/button";
import { ProductVisual } from "./product-visual";
import { useCart } from "@/context/cart-context";
import { useToast } from "@/context/toast-context";

export function QuickViewModal({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const { addItem } = useCart();
  const { push } = useToast();

  return (
    <Dialog open={Boolean(product)} onClose={onClose} className="max-w-3xl" labelledBy="quick-view-title">
      {product && (
        <div className="grid grid-cols-1 gap-0 sm:grid-cols-2">
          <div className="p-6 sm:p-8">
            <ProductVisual icon={product.icon} image={product.image} alt={product.name} category={product.categorySlug} />
          </div>
          <div className="flex flex-col p-6 sm:p-8 sm:pl-0">
            <p className="text-xs font-medium uppercase tracking-wide text-ink-400">{product.sku}</p>
            <h2 id="quick-view-title" className="mt-1 text-xl font-semibold text-ink-900">{product.name}</h2>
            <div className="mt-2"><Rating value={product.rating} count={product.reviewCount} /></div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-2xl font-semibold text-ink-900">{formatTHB(product.price)}</span>
              {product.compareAtPrice && (
                <span className="text-sm text-ink-400 line-through">{formatTHB(product.compareAtPrice)}</span>
              )}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ink-500">{product.shortDescription}</p>
            <div className="mt-6 flex flex-col gap-3">
              <Button
                onClick={() => {
                  addItem(product.id, 1);
                  push({ title: "เพิ่มลงตะกร้าแล้ว", description: product.name });
                }}
              >
                หยิบใส่ตะกร้า
              </Button>
              <Link href={`/products/${product.slug}`} onClick={onClose}>
                <Button variant="outline" className="w-full">ดูรายละเอียดทั้งหมด</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </Dialog>
  );
}
