import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/products";
import { SectionHeading } from "./section-heading";
import { ProductGrid } from "./product-grid";

export function FeaturedProducts() {
  const featured = products.filter((p) => p.badges?.includes("best-seller")).slice(0, 8);
  return (
    <section className="container-page py-20 lg:py-28">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="สินค้าขายดี"
          title="สินค้าที่ลูกค้าไว้วางใจมากที่สุด"
          description="คัดสรรสินค้าคุณภาพจากทุกหมวดหมู่ ที่ลูกค้าสั่งซื้อซ้ำมากที่สุด"
        />
        <Link
          href="/products"
          className="focus-ring group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-ink-900 hover:text-brand-700"
        >
          ดูสินค้าทั้งหมด
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
      <div className="mt-14">
        <ProductGrid products={featured} />
      </div>
    </section>
  );
}
