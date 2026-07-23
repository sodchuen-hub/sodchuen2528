"use client";

import * as React from "react";
import { Product } from "@/lib/types";
import { ProductCard } from "./product-card";
import { QuickViewModal } from "./quick-view-modal";

export function ProductGrid({ products, className }: { products: Product[]; className?: string }) {
  const [quickView, setQuickView] = React.useState<Product | null>(null);

  return (
    <>
      <div className={className ?? "grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4"}>
        {products.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} onQuickView={setQuickView} />
        ))}
      </div>
      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </>
  );
}
