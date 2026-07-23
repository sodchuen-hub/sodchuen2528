import type { Metadata } from "next";
import { Suspense } from "react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ProductsExplorer } from "@/components/site/products-explorer";

export const metadata: Metadata = {
  title: "สินค้าทั้งหมด",
  description: "เลือกซื้อของใช้ในบ้านและเครื่องมือช่างคุณภาพจากสดชื่น2528 ค้นหา กรอง และเรียงลำดับสินค้าได้ตามต้องการ",
};

export default function ProductsPage() {
  return (
    <section className="container-page py-12 lg:py-16">
      <Breadcrumb items={[{ label: "หน้าแรก", href: "/" }, { label: "สินค้า" }]} />
      <h1 className="mt-5 text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">สินค้าทั้งหมด</h1>
      <p className="mt-3 max-w-xl text-ink-500">ของใช้ในบ้านและเครื่องมือช่างคุณภาพ คัดสรรมาเพื่อคุณโดยเฉพาะ</p>
      <div className="mt-10">
        <Suspense fallback={<div className="py-24 text-center text-ink-400">กำลังโหลดสินค้า...</div>}>
          <ProductsExplorer />
        </Suspense>
      </div>
    </section>
  );
}
